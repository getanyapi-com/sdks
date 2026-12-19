import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { AnyAPI } from "../src/index.js";
import type { SourceFills, SourceObserved } from "../src/index.js";
import { mockFetch } from "./helpers.js";

type Detail = Record<string, unknown> & { lanes: Record<string, unknown>[] };

const golden = JSON.parse(
  readFileSync(
    new URL("../../../testdata/discovery-v1.json", import.meta.url),
    "utf8",
  ),
) as { rest: { detail: Record<string, Detail> } };

const fills: SourceFills = {
  window: "30d",
  since: "2026-12-09",
  unit: "record",
  records: 4834519,
  fields: [
    { field: "link", records: 4834519, filled: 4834519 },
    { field: "currency", records: 4834519, filled: 0 },
  ],
};

const observedWire = {
  window: "30d",
  since: "2026-12-19",
  capabilities: [
    { capability: "page_depth", bucket: "1", attempts: 128, matched: 116 },
    {
      capability: "page_depth",
      condition: "has_site_operator",
      bucket: "1",
      attempts: 255,
      matched: 60,
    },
    { capability: "redirect_links", attempts: 177, matched: 50 },
    { capability: "future_measure", attempts: 9, matched: 9, extra: true },
  ],
};

async function describeWith(lane0: Record<string, unknown>) {
  const body = structuredClone(golden.rest.detail["linear.data"]!);
  body.lanes[0] = { ...body.lanes[0], ...lane0 };
  const { fetch } = mockFetch([{ body }]);
  return new AnyAPI({ apiKey: "k", fetch }).describe("linear.data");
}

describe("describe: measured per-source evidence", () => {
  it("reads fills and observed, dropping unknown capability names", async () => {
    const entry = await describeWith({ fills, observed: observedWire });
    const expected: SourceObserved = {
      window: "30d",
      since: "2026-12-19",
      capabilities: observedWire.capabilities.slice(0, 3) as SourceObserved["capabilities"],
    };
    expect(entry.lanes[0]!.fills).toEqual(fills);
    expect(entry.lanes[0]!.observed).toEqual(expected);
  });

  it("leaves both absent when the gateway sends none or null", async () => {
    const entry = await describeWith({ fills: null });
    expect("fills" in entry.lanes[0]!).toBe(false);
    expect("observed" in entry.lanes[0]!).toBe(false);
    expect("observed" in entry.lanes[1]!).toBe(false);
  });

  it("rejects a malformed known shape", async () => {
    await expect(
      describeWith({ fills: { ...fills, records: "many" } }),
    ).rejects.toThrow("api.lanes[0].fills.records");
    await expect(
      describeWith({
        observed: {
          ...observedWire,
          capabilities: [{ capability: "page_depth", attempts: -1, matched: 0 }],
        },
      }),
    ).rejects.toThrow("api.lanes[0].observed.capabilities[0].attempts");
  });
});
