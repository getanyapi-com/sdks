import { describe, expect, it } from "vitest";
import {
  buildIr,
  buildIrFromDocuments,
  requireAnyApiDiscovery,
  serializeIr,
  stripGatewayNotes,
} from "../src/ir.js";
import type { ArrayNode, ObjectNode } from "../src/types.js";
import { validateIr } from "../src/validate.js";
import {
  fixtureSku,
  stagedOperation,
  syntheticExtractorDocuments,
  syntheticExtractorIr,
} from "./extractor-fixture.js";

const liveIr = buildIr();
const fixtureIr = syntheticExtractorIr();

describe("IR top-level shape (SPEC 1.1)", () => {
  it("has a valid frozen header and derives cardinality from the snapshot", () => {
    expect(liveIr.version).toBe(1);
    expect(liveIr.generatedFrom).toBe("openapi.json snapshot");
    expect(liveIr.openapiVersion.length).toBeGreaterThan(0);
    expect(liveIr.baseUrl).toBe("https://api.getanyapi.com");
    expect(liveIr.skus.length).toBeGreaterThan(0);
  });

  it("covers a unique catalog sorted ascending by slug", () => {
    const slugs = liveIr.skus.map((sku) => sku.slug);
    expect(slugs).toEqual([...slugs].sort());
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("validates the complete current snapshot against ir.schema.json", () => {
    expect(() => validateIr(liveIr)).not.toThrow();
  });

  it("carries no customer price, which live discovery owns", () => {
    for (const sku of liveIr.skus) {
      expect(Object.keys(sku), sku.slug).not.toContain("pricing");
    }
  });
});

describe("synthetic extractor rules", () => {
  it("normalizes identity, naming, example, and generated price prose", () => {
    const sku = fixtureSku(fixtureIr, "fixture.flat");
    expect(sku).toMatchObject({
      platform: "fixture",
      action: "flat",
      operationId: "fixture_flat",
      name: "Fixture Flat",
      category: "fixture",
      description: "Fixture Flat description.",
      tsNamespace: "fixture",
      tsMethod: "flat",
      pyNamespace: "fixture",
      pyMethod: "flat",
      inputTypeName: "FixtureFlatInput",
      outputTypeName: "FixtureFlatData",
      example: { product: "fixture-product" },
    });
  });

  it("cracks found/data into a closed object with an open item record", () => {
    const sku = fixtureSku(fixtureIr, "fixture.flat");
    expect(sku.output.envelope).toBe("found-data");
    const data = sku.output.data as ObjectNode;
    expect(data.open).toBe(false);
    expect(data.required).toEqual(["items"]);
    const items = data.properties["items"] as ArrayNode;
    expect(items.kind).toBe("array");
    expect(items.mustPopulate).toBe(true);
    const item = items.items as ObjectNode;
    expect(item.open).toBe(true);
    expect(item.mustPopulate).toEqual(["text"]);
  });

  it("detects pagination and emits iterator names from a cursor pair", () => {
    const sku = fixtureSku(fixtureIr, "fixture.linear");
    expect(sku.tsIterMethod).toBe("iterLinear");
    expect(sku.pyIterMethod).toBe("iter_linear");
    expect(sku.pagination).toEqual({
      paginated: true,
      itemsField: "ads",
      cursorInputField: "cursor",
      nextCursorField: "nextCursor",
    });
  });

  it("uses an unwrapped, open object for a bare response", () => {
    const sku = fixtureSku(fixtureIr, "fixture.bare");
    expect(sku.output.envelope).toBe("bare");
    expect((sku.output.data as ObjectNode).open).toBe(true);
    expect(sku.example).toBeNull();
  });
});

describe("operation selection: staged operations are not runnable methods", () => {
  // The gateway keeps publishing a staged SKU's schema in OpenAPI, marked
  // x-anyapi-availability: "staged", while discovery drops its row because nothing
  // can call it. Generation skips exactly that marker; an active operation without
  // a discovery row still fails, so no operation is generated without one.
  it("excludes a staged operation with no discovery row and leaves active SKUs unchanged", () => {
    const docs = syntheticExtractorDocuments();
    docs.openapi.paths["/v1/run/fixture.staged"] = stagedOperation(
      "fixture_staged",
      "Fixture Staged",
    );
    // Other availability markers stay callable and are generated as before.
    docs.openapi.paths["/v1/run/fixture.flat"]!.post = {
      ...(docs.openapi.paths["/v1/run/fixture.flat"]!.post as object),
      "x-anyapi-availability": "beta",
    };
    const mixed = buildIrFromDocuments(docs.openapi, docs.catalog);
    expect(mixed.skus.map((sku) => sku.slug)).toEqual([
      "fixture.bare",
      "fixture.flat",
      "fixture.linear",
    ]);
    expect(mixed).toEqual(fixtureIr);
  });

  it("still fails an active operation whose discovery row is missing", () => {
    const docs = syntheticExtractorDocuments();
    docs.catalog.apis = docs.catalog.apis.filter(
      (api) => api.slug !== "fixture.linear",
    );
    expect(() => buildIrFromDocuments(docs.openapi, docs.catalog)).toThrow(
      "SKU fixture.linear: missing catalog discovery entry",
    );
  });
});

describe("determinism (SPEC 1.1)", () => {
  it("serializes byte-identically across two extractions", () => {
    expect(serializeIr(buildIr())).toBe(serializeIr(buildIr()));
    expect(serializeIr(syntheticExtractorIr())).toBe(
      serializeIr(syntheticExtractorIr()),
    );
  });
});

describe("discovery rows and generated price prose", () => {
  it.each([
    "Useful API description. **Price:** billed per result - \\$1.00 maximum.",
    "Useful API description.\n\n**Routing:** one lane.\n\n**Catalog:** [live price](https://getanyapi.com/api/x).",
  ])("removes the gateway's appended notes from method docs %#", (description) => {
    expect(stripGatewayNotes(description)).toBe("Useful API description.");
  });

  it("accepts an AnyAPI discovery row with no price", () => {
    expect(() =>
      requireAnyApiDiscovery({ slug: "x", provider: "AnyAPI" }, "fixture.ok"),
    ).not.toThrow();
  });

  it.each([
    [undefined, "missing catalog discovery entry"],
    [{ slug: "x", provider: "Other" }, "provider must be AnyAPI"],
  ])("rejects a missing or non-AnyAPI discovery row %#", (entry, message) => {
    expect(() => requireAnyApiDiscovery(entry, "fixture.bad")).toThrow(message);
  });
});

describe("public-boundary invariants", () => {
  // The invariant is that no INTERNAL ACCOUNTING KEY reaches a customer, which
  // is how the gateway states it too (`collectViolations` in
  // server/internal/test/contractjson/public_json.go walks keys, not values).
  // A substring scan of the whole document also fails on ordinary English in a
  // schema description - "Accounts credited as coauthors of the post" on the
  // Instagram post SKUs - which says nothing about how we bill.
  function creditKeyPaths(value: unknown, path = "$"): string[] {
    if (Array.isArray(value)) {
      return value.flatMap((child, index) => creditKeyPaths(child, `${path}[${index}]`));
    }
    if (value === null || typeof value !== "object") return [];
    return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) => {
      const childPath = `${path}.${key}`;
      const here = key.toLowerCase().includes("credit") ? [childPath] : [];
      return [...here, ...creditKeyPaths(child, childPath)];
    });
  }

  it("has no credit key or em/en dash in the serialized live IR", () => {
    expect(creditKeyPaths(liveIr)).toEqual([]);
    expect(serializeIr(liveIr)).not.toMatch(/[\u2014\u2013]/);
  });
});
