import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import {
  docComment,
  itemTypeName,
  literalUnion,
} from "../src/emit-shared.js";
import { emitTypescript, namespaceClassName } from "../src/emit-ts.js";
import type { IR, SkuEntry } from "../src/ir-types.js";
import {
  arr,
  ir,
  nullableFieldsSku,
  obj,
  sameNameShapesSku,
  sku,
  str,
} from "./factories.js";

const here = dirname(fileURLToPath(import.meta.url));

function loadSampleIr(): IR {
  const raw = readFileSync(join(here, "..", "ir.sample.json"), "utf8");
  return JSON.parse(raw) as IR;
}

/** Strip the outDir prefix so snapshots are stable regardless of the default root. */
async function emitRelative(ir: IR): Promise<Record<string, string>> {
  const files = await emitTypescript(ir, "");
  const out: Record<string, string> = {};
  for (const [path, content] of Object.entries(files)) {
    out[path.replace(/^\/+/, "")] = content;
  }
  return out;
}

describe("emitTypescript golden output", () => {
  it("emits the full file map for the 3-SKU sample IR", async () => {
    const files = await emitRelative(loadSampleIr());
    expect(Object.keys(files).sort()).toMatchInlineSnapshot(`
      [
        "client.ts",
        "index.ts",
        "platforms/amazon.ts",
        "platforms/facebook.ts",
        "platforms/threads.ts",
        "sku-map.ts",
      ]
    `);
    // Full-content golden via an external snapshot file (kept out of this file for size).
    expect(files).toMatchSnapshot();
  });

  it("is deterministic (two runs byte-identical)", async () => {
    const ir = loadSampleIr();
    const a = await emitTypescript(ir, "out");
    const b = await emitTypescript(ir, "out");
    expect(a).toEqual(b);
    // And byte-identical per file.
    for (const key of Object.keys(a)) {
      expect(a[key]).toBe(b[key]);
    }
  });
});

describe("generated-header + hard rules", () => {
  it("every emitted file leads with the exact generated header", async () => {
    const files = await emitRelative(loadSampleIr());
    for (const content of Object.values(files)) {
      expect(
        content.startsWith(
          "// Generated - do not edit. Regenerate with: pnpm generate",
        ),
      ).toBe(true);
    }
  });

  it("emits no em dash or en dash anywhere", async () => {
    const files = await emitRelative(loadSampleIr());
    for (const content of Object.values(files)) {
      expect(content).not.toMatch(/[\u2014\u2013]/);
    }
  });

  it("uses named exports only (no export default)", async () => {
    const files = await emitRelative(loadSampleIr());
    for (const content of Object.values(files)) {
      expect(content).not.toMatch(/export\s+default/);
    }
  });
});

describe("naming edge cases", () => {
  it("google_ads -> googleAds namespace class GoogleAdsNamespace", () => {
    expect(namespaceClassName("google_ads")).toBe("GoogleAdsNamespace");
  });

  it("item type name singularizes the array property (amazon reviews items -> Item)", () => {
    expect(itemTypeName("amazon_reviews", "items")).toBe("AmazonReviewsItem");
  });

  it("item type name for facebook ads -> FacebookAdsSearchAd", () => {
    expect(itemTypeName("facebook_ads_search", "ads")).toBe(
      "FacebookAdsSearchAd",
    );
  });

  it("does not singularize a single-character property name", () => {
    // "s" is length 1, so it is left intact and title-cased to "S".
    expect(itemTypeName("x_y", "s")).toBe("XYS");
  });

  it("falls back to Item when the property name is empty", () => {
    expect(itemTypeName("x_y", "")).toBe("XYItem");
  });

  it("emits iterAdsSearch for the paginated facebook SKU", async () => {
    const files = await emitRelative(loadSampleIr());
    expect(files["platforms/facebook.ts"]).toContain("iterAdsSearch(");
    expect(files["platforms/facebook.ts"]).toContain(
      "Paginator<FacebookAdsSearchAd, RunResult<FacebookAdsSearchData>>",
    );
  });

  it("does not emit iterators for non-paginated SKUs", async () => {
    const files = await emitRelative(loadSampleIr());
    expect(files["platforms/amazon.ts"]).not.toContain("Paginator");
    expect(files["platforms/threads.ts"]).not.toContain("Paginator");
    expect(files["platforms/amazon.ts"]).not.toContain("iter");
  });
});

describe("literalUnion + enum emission", () => {
  it("renders a TS literal union preserving order", () => {
    expect(literalUnion(["helpful", "recent"])).toBe('"helpful" | "recent"');
  });

  it("emits input enum properties as closed literal unions", async () => {
    const files = await emitRelative(loadSampleIr());
    expect(files["platforms/amazon.ts"]).toContain(
      'sort?: "helpful" | "recent";',
    );
  });

  it("emits output enum properties as open literal unions so new gateway values stay compatible", async () => {
    const files = await emitRelative(
      ir([
        {
          slug: "status.check",
          platform: "status",
          action: "check",
          operationId: "status_check",
          name: "Status Check",
          category: "",
          description: "Check status.",
          tsNamespace: "status",
          tsMethod: "check",
          tsIterMethod: null,
          pyNamespace: "status",
          pyMethod: "check",
          pyIterMethod: null,
          inputTypeName: "StatusCheckInput",
          outputTypeName: "StatusCheckData",
          example: null,
          input: {
            kind: "object",
            properties: {
              mode: { kind: "string", enum: ["fast", "deep"], default: null, format: null },
            },
            required: ["mode"],
            open: false,
          },
          output: {
            envelope: "found-data",
            data: {
              kind: "object",
              properties: {
                state: { kind: "string", enum: ["active", "paused"], default: null, format: null },
                tags: {
                  kind: "array",
                  items: { kind: "string", enum: ["a", "b"], default: null, format: null },
                  mustPopulate: false,
                },
              },
              required: ["state"],
              open: false,
            },
          },
          pagination: {
            paginated: false,
            itemsField: null,
            cursorInputField: null,
            nextCursorField: null,
          },
        },
      ]),
    );
    const platform = files["platforms/status.ts"]!;
    expect(platform).toContain('mode: "fast" | "deep";');
    expect(platform).toContain('state: "active" | "paused" | (string & {});');
    expect(platform).toContain('tags?: ("a" | "b" | (string & {}))[];');
  });

  it("emits input.requireFields as an open string union while keeping other input enums closed", async () => {
    const files = await emitRelative(
      ir([
        sku({
          slug: "twitter.profile",
          operationId: "twitter_profile",
          inputTypeName: "TwitterProfileInput",
          outputTypeName: "TwitterProfileData",
          input: obj(
            {
              sort: str({ enum: ["recent", "top"] }),
              requireFields: arr(str({ enum: ["bio", "verified"] })),
            },
            [],
          ),
        }),
      ]),
    );
    const platform = files["platforms/twitter.ts"]!;
    expect(platform).toContain('sort?: "recent" | "top";');
    expect(platform).toContain(
      'requireFields?: ("bio" | "verified" | (string & {}))[];',
    );
  });

  it("splits shared input/output item interfaces when an enum makes output open", async () => {
    const contactWithEnum = () =>
      obj({ status: str({ enum: ["active", "paused"] }) }, ["status"]);
    const files = await emitRelative(
      ir([
        sku({
          slug: "shared.contacts",
          operationId: "shared_contacts",
          name: "Shared Contacts",
          description: "Input and output share an object-array shape with an enum.",
          inputTypeName: "SharedContactsInput",
          outputTypeName: "SharedContactsData",
          input: obj({ contacts: arr(contactWithEnum()) }, ["contacts"]),
          output: {
            envelope: "found-data",
            data: obj({ contacts: arr(contactWithEnum()) }, ["contacts"]),
          },
        }),
      ]),
    );
    const platform = files["platforms/shared.ts"]!;
    expect(platform).toContain("export interface SharedContactsContact {");
    expect(platform).toContain("export interface SharedContactsContact2 {");
    expect(platform).toContain('status: "active" | "paused";');
    expect(platform).toContain('status: "active" | "paused" | (string & {});');
    expect(platform).toContain("contacts: SharedContactsContact[];");
    expect(platform).toContain("contacts: SharedContactsContact2[];");
  });
});

describe("paginated scalar arrays (twitter.follower_ids regression)", () => {
  it("emits Paginator<string, ...> instead of a nonexistent hoisted interface", async () => {
    const files = await emitRelative(
      ir([
        {
          slug: "twitter.follower_ids",
          platform: "twitter",
          action: "follower_ids",
          operationId: "twitter_follower_ids",
          name: "X / Twitter Follower IDs",
          category: "social",
          description: "Follower user IDs.",
          tsNamespace: "twitter",
          tsMethod: "followerIds",
          tsIterMethod: "iterFollowerIds",
          pyNamespace: "twitter",
          pyMethod: "follower_ids",
          pyIterMethod: "iter_follower_ids",
          inputTypeName: "TwitterFollowerIdsInput",
          outputTypeName: "TwitterFollowerIdsData",
          example: { username: "jack" },
          input: {
            kind: "object",
            properties: {
              username: { kind: "string", enum: null, default: null, format: null },
              cursor: { kind: "string", enum: null, default: null, format: null },
            },
            required: ["username"],
            open: false,
          },
          output: {
            envelope: "found-data",
            data: {
              kind: "object",
              properties: {
                ids: {
                  kind: "array",
                  items: { kind: "string", enum: null, default: null, format: null },
                  mustPopulate: true,
                },
                nextCursor: {
                  kind: "string",
                  nullable: true,
                  enum: null,
                  default: null,
                  format: null,
                },
              },
              required: ["ids"],
              open: false,
            },
          },
          pagination: {
            paginated: true,
            itemsField: "ids",
            cursorInputField: "cursor",
            nextCursorField: "nextCursor",
          },
        },
      ]),
    );
    const platform = files["platforms/twitter.ts"]!;
    expect(platform).toContain("ids: string[];");
    expect(platform).toContain(
      "Paginator<string, RunResult<TwitterFollowerIdsData>>",
    );
    expect(platform).toContain(
      "paginate<string, RunResult<TwitterFollowerIdsData>>",
    );
    expect(platform).not.toContain("TwitterFollowerIdsId");
  });

  it("uses the disambiguated item interface name when input claimed the base name", async () => {
    const base = sameNameShapesSku();
    const paginated = {
      ...base,
      tsIterMethod: "iterName",
      pagination: {
        paginated: true,
        itemsField: "contacts",
        cursorInputField: "cursor",
        nextCursorField: "nextCursor",
      },
    };
    const platform = (await emitRelative(ir([paginated])))["platforms/same.ts"]!;
    expect(platform).toContain(
      "Paginator<SameNameContact2, RunResult<SameNameData>>",
    );
  });
});

describe("nullable SchemaNode emission", () => {
  it("keeps requiredness independent and binds an item union inside the array", async () => {
    const files = await emitRelative(ir([nullableFieldsSku()]));
    const platform = files["platforms/nullable.ts"]!;

    expect(platform).toContain("nextCursor: string | null;");
    expect(platform).toContain("optionalCursor?: string | null;");
    expect(platform).toContain(
      "organizations: (NullableFieldsOrganization | null)[];",
    );
    expect(platform).not.toContain("nextCursor?: string | null;");
    expect(platform).not.toContain(
      "organizations: NullableFieldsOrganization[] | null;",
    );
  });
});

describe("same-name hoisted shapes", () => {
  it("gives a different shape its own interface instead of merging it", async () => {
    const platform = (await emitRelative(ir([sameNameShapesSku()])))[
      "platforms/same.ts"
    ]!;

    expect(platform.match(/^export interface SameNameContact /gm)).toHaveLength(1);
    expect(platform).toContain("export interface SameNameContact2 {");
    expect(platform).toContain("custom?: {} | null;");
    // Input and the owner's identical item share the first name; the data row takes the second.
    expect(platform.match(/contacts\??: SameNameContact\[\];/g)).toHaveLength(2);
    expect(platform).toContain("contacts?: SameNameContact2[];");
  });
});

describe("open record index signatures", () => {
  it("adds [extra: string]: unknown to open item records", async () => {
    const files = await emitRelative(loadSampleIr());
    // The amazon review item is an open object.
    const amazon = files["platforms/amazon.ts"]!;
    const itemBlock = amazon.slice(
      amazon.indexOf("interface AmazonReviewsItem"),
    );
    expect(itemBlock).toContain("[extra: string]: unknown;");
  });

  it("adds the index signature to an open data object (threads)", async () => {
    const files = await emitRelative(loadSampleIr());
    expect(files["platforms/threads.ts"]).toContain(
      "[extra: string]: unknown;",
    );
  });

  it("does NOT add the index signature to closed data objects (facebook data)", async () => {
    const files = await emitRelative(loadSampleIr());
    const fb = files["platforms/facebook.ts"]!;
    // FacebookAdsSearchData is closed; the item record FacebookAdsSearchAd is open.
    const dataBlock = fb.slice(
      fb.indexOf("interface FacebookAdsSearchData"),
      fb.indexOf("export class"),
    );
    expect(dataBlock).not.toContain("[extra: string]: unknown;");
  });
});

describe("doc-comment prices", () => {
  it("states no price in a method doc comment (live discovery owns prices)", async () => {
    const files = await emitRelative(loadSampleIr());
    expect(files["platforms/amazon.ts"]).not.toContain("Price:");
  });
});

describe("example emission", () => {
  it("emits an @example call as an idiomatic TS object literal (S4)", async () => {
    const files = await emitRelative(loadSampleIr());
    // Unquoted identifier keys, space after colon, required fields (product) first.
    expect(files["platforms/amazon.ts"]).toContain(
      'const res = await client.amazon.reviews({ product: "B07FZ8S74R", limit: 3 });',
    );
  });

  it("omits the @example block when a SKU has no example", async () => {
    const ir = loadSampleIr();
    const sku = ir.skus.find((s) => s.slug === "threads.profile")!;
    sku.example = null;
    const files = await emitTypescript(ir, "");
    const threads = Object.entries(files).find(([p]) =>
      p.endsWith("threads.ts"),
    )![1];
    expect(threads).not.toContain("@example");
  });
});

describe("paginated without itemsField emits no iterator", () => {
  it("suppresses the iterator when itemsField is null even if paginated", async () => {
    const ir = loadSampleIr();
    const fb = ir.skus.find((s) => s.slug === "facebook.ads_search")!;
    fb.pagination.itemsField = null;
    fb.tsIterMethod = null;
    const files = await emitTypescript(ir, "");
    const platform = Object.entries(files).find(([p]) =>
      p.endsWith("facebook.ts"),
    )![1];
    expect(platform).not.toContain("iterAdsSearch");
    expect(platform).not.toContain("Paginator");
    expect(platform).not.toContain("paginate");
    // The plain run method is still present.
    expect(platform).toContain("adsSearch(");
  });
});

describe("sku-map + client", () => {
  it("maps every slug to its input/data types", async () => {
    const files = await emitRelative(loadSampleIr());
    // Collapse whitespace so prettier line-wrapping does not break the assertion.
    const map = files["sku-map.ts"]!.replace(/\s+/g, " ");
    expect(map).toContain(
      '"amazon.reviews": { input: AmazonReviewsInput; data: AmazonReviewsData; result: RunResult<AmazonReviewsData>; };',
    );
    // The facebook entry wraps across lines under prettier; assert the key and all refs.
    expect(map).toMatch(
      /"facebook\.ads_search": \{ input: FacebookAdsSearchInput; data: FacebookAdsSearchData; result: RunResult<FacebookAdsSearchData>;? \};/,
    );
  });

  it("client attaches each platform as a lazy getter", async () => {
    const files = await emitRelative(loadSampleIr());
    const client = files["client.ts"]!;
    expect(client).toContain("get amazon(): AmazonNamespace");
    expect(client).toContain("extends AnyAPIBase");
  });

  it("puts the explicit result type first in the unknown-slug run overload", async () => {
    const files = await emitRelative(loadSampleIr());
    expect(files["client.ts"]).toContain(
      "run<T = unknown, S extends string = string>(",
    );
  });
});

describe("shared helper: docComment", () => {
  it("normalizes an em dash to a hyphen and blank-lines empty strings", () => {
    const out = docComment(["a \u2014 b", "", "c"]);
    expect(out).toContain(" * a - b");
    expect(out).toContain("\n *\n");
    expect(out).not.toMatch(/[\u2014\u2013]/);
  });
});

// --------------------------------------------------------------------------------------
// Compile smoke test: emitted output + minimal stub core must pass `tsc --noEmit`.
// Proves the emitted code type-checks without the real core (which lands on another
// branch). Stubs are built from the SPEC section 2 frozen signatures.
// --------------------------------------------------------------------------------------

const STUB_TYPES = `// stub core types (SPEC section 2)
export interface RunResult<T> {
  output: Output<T>;
  provider: "AnyAPI";
  costUsd: number;
  items?: number;
  replayed: boolean;
  resultId?: string;
  jqError?: string;
  hint?: string;
}
export declare const NOT_FOUND_REASONS: readonly ["not_found", "suspended", "unavailable", "sign_in_required", "too_long", "banned", "private"];
export type NotFoundReason = (typeof NOT_FOUND_REASONS)[number];
export type Output<T> =
  | { found: true; data: T }
  | { found: false; data: null; reason?: NotFoundReason };
export interface RequestOptions {
  fields?: string[];
  maxItems?: number;
  summary?: boolean;
  timeoutMs?: number;
  signal?: AbortSignal;
  maxRetries?: number;
}
export type RequestStatus = "queued" | "running" | "succeeded" | "failed" | "expired";
export interface RequestSnapshot<T = unknown> {
  requestId: string; sku: string; status: RequestStatus; createdAt: string;
  result?: RunResult<T>; retryAfterSeconds?: number; resultExpired?: boolean;
}
export interface StartOptions extends RequestOptions { idempotencyKey?: string; }
export interface BareRunResult<T> {
  output: T; provider: "AnyAPI"; costUsd: number; items?: number;
  replayed: boolean; resultId?: string; jqError?: string; hint?: string;
}
export interface Paginator<Item, Page> extends AsyncIterable<Item> {
  pages(): AsyncIterable<Page>;
}
export interface ClientCore {
  run<T>(slug: string, input: unknown, options?: RequestOptions): Promise<RunResult<T>>;
}
export interface ClientOptions {
  apiKey?: string;
  baseUrl?: string;
  fetch?: typeof fetch;
  maxRetries?: number;
  timeoutMs?: number;
}
export interface AccountProfile {
  id: string; email?: string; status: string; createdAt: string; onboardingComplete: boolean;
}
export interface CatalogOptions { category?: string; }
export interface FlatPricingOffer { model: "flat"; unit: "request"; maxUsd: number; }
export interface LinearPricingOffer { model: "linear"; unit: string; baseUsd: number; perUnitUsd: number; maxUsd: number; }
export type PricingOffer = FlatPricingOffer | LinearPricingOffer;
export interface DiscoveryPricing { from: PricingOffer; failoverMaxUsd: number; }
export type DiscoveryExecutionMode = "sync" | "durable";
export interface DiscoveryExecution { mode: DiscoveryExecutionMode; }
export interface DiscoverySource { id: string; name: string; kind: "anonymous" | "brand"; artworkKey: string; }
export interface LaneHealth { window: string; uptimePct: number; latencyP50Ms: number; uptimeSample: number; latencySample: number; requests: number; servedRequests: number; }
export interface DiscoveryLane { pricing: PricingOffer; source: DiscoverySource; health?: LaneHealth; }
export interface DiscoveryLatency { window: string; p50Ms: number; p95Ms: number; p99Ms: number; sample: number; basis: "service_time_excludes_caller_requested_delay"; }
export interface CatalogEntry {
  id: string; slug: string; name: string; category: string; description: string;
  method: "POST"; path: string; execution: DiscoveryExecution; provider: "AnyAPI";
  pricing: DiscoveryPricing; lanes: DiscoveryLane[]; heavy: boolean; tryEligible: boolean;
  tryMaxItems?: number; failover?: boolean; excludesCallerDelay?: boolean;
  latency?: DiscoveryLatency | null;
}
export interface SearchOptions { query: string; category?: string; platform?: string; limit?: number; }
export interface HighlightField { path: string; type: string; why?: string; }
export interface CatalogSearchResult { slug: string; platformId: string; name: string; description: string; category: string; method: "POST"; path: string; execution: DiscoveryExecution; provider: "AnyAPI"; pricing: DiscoveryPricing; tryMaxItems?: number; failover: boolean; excludesCallerDelay?: boolean; relevance: number; highlightFields?: HighlightField[]; }
export interface CatalogSearchResults { results: CatalogSearchResult[]; total: number; ranking: "semantic" | "keyword"; }
export interface AgentSignupOptions {
  baseUrl?: string; fetch?: typeof fetch; sponsorEmail?: string; label?: string;
}
export interface AgentSignupResult {
  secret: string; capUsd: number;
}
`;

const STUB_PAGINATION = `// stub pagination helper (SPEC 2.5)
import type { BareRunResult, ClientCore, Paginator, RequestOptions, RunResult } from "./types.js";
export function paginate<Item, Page extends RunResult<unknown> | BareRunResult<unknown>>(
  _core: ClientCore,
  _slug: string,
  _input: unknown,
  _itemsField: string,
  _bare: boolean,
  _options?: RequestOptions,
): Paginator<Item, Page> {
  throw new Error("stub");
}
`;

const STUB_CLIENT = `// stub core AnyAPI base (SPEC 2.1)
import type { ClientCore, ClientOptions, RequestOptions, RunResult } from "./types.js";
export class AnyAPI {
  protected readonly _core: ClientCore;
  constructor(_options?: ClientOptions) {
    this._core = { run: () => Promise.reject(new Error("stub")) };
  }
  run<T = unknown>(_slug: string, _input: unknown, _options?: RequestOptions): Promise<RunResult<T>> {
    return Promise.reject(new Error("stub"));
  }
}
`;

const STUB_CORE_INDEX = `// stub core barrel
export { AnyAPI } from "./client.js";
export { paginate } from "./pagination.js";
export * from "./types.js";
export declare function agentSignup(options?: import("./types.js").AgentSignupOptions): Promise<import("./types.js").AgentSignupResult>;
export declare function unwrap<T>(result: import("./types.js").RunResult<T>): T;
export declare class AnyAPIError extends Error { readonly status: number; readonly requestId?: string; constructor(message: string, status: number, requestId?: string); }
export declare class BadRequestError extends AnyAPIError {}
export declare class AuthenticationError extends AnyAPIError {}
export declare class InsufficientBalanceError extends AnyAPIError {}
export declare class NotFoundError extends AnyAPIError {}
export declare class ResultNotFoundError extends NotFoundError {}
export declare class RateLimitedError extends AnyAPIError {}
export declare class UpstreamError extends AnyAPIError {}
export declare class ConnectionError extends AnyAPIError {}
export declare class TimeoutError extends AnyAPIError {}
export declare class RequestPendingError extends TimeoutError {}
`;

const TSCONFIG = JSON.stringify(
  {
    compilerOptions: {
      target: "ES2022",
      module: "ESNext",
      moduleResolution: "Bundler",
      lib: ["ES2022", "DOM"],
      strict: true,
      noUncheckedIndexedAccess: true,
      skipLibCheck: true,
      noEmit: true,
      verbatimModuleSyntax: true,
    },
    include: ["src"],
  },
  null,
  2,
);

describe("compile smoke test (tsc --noEmit over emitted + stub core)", () => {
  it("emitted output preserves inferred and explicit run result types", async () => {
    const ir = loadSampleIr();
    // Emit under a temp `src/generated` root so relative `../../core` resolves.
    const dir = mkdtempSync(join(tmpdir(), "anyapi-emit-"));
    try {
      const srcDir = join(dir, "src");
      const coreDir = join(srcDir, "core");
      mkdirSync(coreDir, { recursive: true });
      writeFileSync(join(coreDir, "types.ts"), STUB_TYPES);
      writeFileSync(join(coreDir, "pagination.ts"), STUB_PAGINATION);
      writeFileSync(join(coreDir, "client.ts"), STUB_CLIENT);
      writeFileSync(join(coreDir, "index.ts"), STUB_CORE_INDEX);

      const files = await emitTypescript(ir, join(srcDir, "generated"));
      for (const [path, content] of Object.entries(files)) {
        mkdirSync(dirname(path), { recursive: true });
        writeFileSync(path, content);
      }
      writeFileSync(
        join(srcDir, "run-usage.ts"),
        [
          'import { AnyAPI } from "./generated/index.js";',
          'import type { RunResult } from "./generated/index.js";',
          "",
          "declare const client: AnyAPI;",
          "",
          "async function verifyRunTypes(): Promise<void> {",
          '  const inferred = await client.run("amazon.reviews", { product: "B0" });',
          "  if (inferred.output.found) {",
          "    void inferred.output.data.items;",
          "  }",
          "",
          '  const explicit = await client.run<{ value: string }>("custom.result", {});',
          "  const expected: RunResult<{ value: string }> = explicit;",
          "  if (expected.output.found) {",
          "    void expected.output.data.value;",
          "  }",
          "}",
          "",
          "void verifyRunTypes;",
          "",
        ].join("\n"),
      );
      writeFileSync(join(dir, "tsconfig.json"), TSCONFIG);

      const tscBin = fileURLToPath(
        new URL("../node_modules/typescript/bin/tsc", import.meta.url),
      );
      // Throws (non-zero exit) with the tsc diagnostics captured if type-checking fails.
      execFileSync(process.execPath, [tscBin, "--noEmit", "-p", dir], {
        encoding: "utf8",
        stdio: "pipe",
      });
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }, 60000);
});

// A tiny SkuEntry factory smoke to keep the imported type referenced.
const _typeGuard: SkuEntry | null = null;
void _typeGuard;
