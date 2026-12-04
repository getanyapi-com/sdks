// Snapshot refresh: re-fetch the public openapi.json and catalog snapshots and write them
// back to the repo root with deterministic, stable pretty-printed formatting. The IR
// extractor reads only these committed snapshots (never the network).

import { writeFileSync } from "node:fs";
import { openapiPath, catalogPath } from "./paths.js";

const OPENAPI_URL = "https://api.getanyapi.com/openapi.json";
const CATALOG_URL = "https://api.getanyapi.com/catalog";

async function fetchJson(url: string): Promise<unknown> {
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) {
    throw new Error(`fetch ${url} failed: HTTP ${res.status}`);
  }
  return res.json();
}

// Deterministic pretty-print: 2-space indent, trailing newline. Preserves the upstream
// key order (JSON.parse -> JSON.stringify keeps insertion order for string keys).
function pretty(value: unknown): string {
  return JSON.stringify(value, null, 2) + "\n";
}

// Customer prices live in AnyAPI's production database and change without a
// deploy, so a committed copy is wrong as soon as a lane is repriced. The
// snapshots keep everything else; callers read prices from live discovery.
type Json = Record<string, unknown>;
const isRecord = (value: unknown): value is Json =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function withoutPricing(value: unknown): unknown {
  if (!isRecord(value)) return value;
  const { pricing: _pricing, ...rest } = value;
  return rest;
}

export function withoutCatalogPrices(catalog: unknown): unknown {
  if (!isRecord(catalog) || !Array.isArray(catalog.apis)) return catalog;
  const lanes = (value: unknown) =>
    Array.isArray(value) ? value.map(withoutPricing) : value;
  return {
    ...catalog,
    apis: catalog.apis.map((api) => {
      if (!isRecord(api)) return api;
      const rest = withoutPricing(api) as Json;
      return {
        ...rest,
        ...(rest.lanes === undefined ? {} : { lanes: lanes(rest.lanes) }),
        ...(rest.notServingSources === undefined
          ? {}
          : { notServingSources: lanes(rest.notServingSources) }),
      };
    }),
  };
}

const PRICE_PARAGRAPH = /\n*\*\*Price:\*\*[\s\S]*?(?=\n\n|$)/;

export function withoutOpenapiPrices(openapi: unknown): unknown {
  if (!isRecord(openapi) || !isRecord(openapi.paths)) return openapi;
  for (const item of Object.values(openapi.paths)) {
    if (!isRecord(item)) continue;
    for (const op of Object.values(item)) {
      if (!isRecord(op)) continue;
      if (typeof op.description === "string") {
        op.description = op.description.replace(PRICE_PARAGRAPH, "").trim();
      }
      const info = op["x-payment-info"];
      if (isRecord(info)) {
        delete info.price;
        if (Array.isArray(info.rails)) {
          for (const rail of info.rails) if (isRecord(rail)) delete rail.pricing;
        }
      }
    }
  }
  return openapi;
}

export async function refreshSnapshots(): Promise<void> {
  const [openapi, catalog] = await Promise.all([
    fetchJson(OPENAPI_URL),
    fetchJson(CATALOG_URL),
  ]);
  writeFileSync(openapiPath, pretty(withoutOpenapiPrices(openapi)));
  writeFileSync(catalogPath, pretty(withoutCatalogPrices(catalog)));
  const paths = (openapi as { paths?: Record<string, unknown> }).paths ?? {};
  const runCount = Object.keys(paths).filter((p) => p.startsWith("/v1/run/")).length;
  const apis = (catalog as { apis?: unknown[] }).apis ?? [];
  // eslint-disable-next-line no-console
  console.log(
    `Refreshed snapshots: openapi.json (${runCount} run paths), catalog.json (${apis.length} entries).`,
  );
}
