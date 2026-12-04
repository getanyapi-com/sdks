import { describe, expect, it } from "vitest";
import { withoutCatalogPrices, withoutOpenapiPrices } from "../src/fetch.js";

describe("snapshot refresh drops customer prices (live discovery owns them)", () => {
  it("removes pricing from every catalog row and lane", () => {
    const offer = { model: "flat", unit: "request", maxUsd: 0.01 };
    expect(
      withoutCatalogPrices({
        apis: [
          {
            slug: "x.y",
            provider: "AnyAPI",
            pricing: { from: offer, failoverMaxUsd: 0.01 },
            lanes: [{ source: { id: "a" }, pricing: offer }],
            notServingSources: [{ source: { id: "b" }, pricing: offer }],
          },
        ],
      }),
    ).toEqual({
      apis: [
        {
          slug: "x.y",
          provider: "AnyAPI",
          lanes: [{ source: { id: "a" } }],
          notServingSources: [{ source: { id: "b" } }],
        },
      ],
    });
  });

  it("removes the Price paragraph and payment amounts, keeping the rest", () => {
    const spec = withoutOpenapiPrices({
      paths: {
        "/v1/run/x.y": {
          post: {
            description:
              "Prose.\n\n**Price:** \\$1.00 per 1,000 requests.\n\n**Catalog:** [live price](https://getanyapi.com/api/x/y).",
            "x-payment-info": {
              price: { amount: "0.001" },
              rails: [{ scheme: "x402", pricing: { amount: "0.001" } }],
            },
          },
        },
      },
    }) as { paths: Record<string, { post: Record<string, unknown> }> };
    const op = spec.paths["/v1/run/x.y"]!.post;
    expect(op.description).toBe(
      "Prose.\n\n**Catalog:** [live price](https://getanyapi.com/api/x/y).",
    );
    expect(op["x-payment-info"]).toEqual({ rails: [{ scheme: "x402" }] });
  });
});
