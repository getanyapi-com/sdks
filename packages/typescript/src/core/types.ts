// Handwritten runtime core: shared types for @getanyapi/sdk.
// See SPEC.md sections 2.1, 2.3, 2.7. Named exports only; zero runtime deps.

/**
 * The normalized run envelope returned by /v1/run/{slug}.
 */
export interface RunResult<T> {
  /** Discriminated on `found`. */
  output: Output<T>;
  /** Always the literal "AnyAPI". Upstream providers are never named. */
  provider: "AnyAPI";
  /** Amount charged in USD for this call. */
  costUsd: number;
  /**
   * Number of result rows returned. Always present on the wire: the gateway's field
   * carries no `omitempty`, and a metadata-only replay preserves the original count.
   */
  items: number;
  /**
   * True when the gateway served a stored response for a repeated Idempotency-Key instead
   * of running the SKU again. A replay is not billed twice. Always present on the wire.
   *
   * A replay whose stored payload is no longer retained (a 24h TTL expiry, or a payload
   * that exceeded the storage size cap) arrives with the metadata only and `output` null,
   * which {@link unwrap} rejects. See SPEC 2.3.
   */
  replayed: boolean;
  /**
   * Opaque handle to the full unshaped result, cached for about 15 minutes, so it can be
   * re-read and re-shaped for free via GET /v1/results/{id}. Absent when the gateway did
   * not cache the result.
   */
  resultId?: string;
  /**
   * Why a requested jq reshape did not apply. The run was still billed and `output` carries
   * the full unshaped result. Absent when no jq was requested or it succeeded.
   */
  jqError?: string;
  /** Optional server nudge when a large result was returned untrimmed. */
  hint?: string;
}

export type RequestStatus =
  "queued" | "running" | "succeeded" | "failed" | "expired";
export interface RequestSnapshot<T = unknown> {
  requestId: string;
  sku: string;
  status: RequestStatus;
  createdAt: string;
  completedAt?: string;
  expiresAt?: string;
  retryAfterSeconds?: number;
  result?: RunResult<T>;
  error?: { code: string };
  resultExpired?: boolean;
}

/**
 * Why a call answered `found: false`. The gateway owns this vocabulary and can add a word
 * after a release is published, so `NotFoundReason` names the words known at release for
 * autocomplete but accepts any string, which arrives exactly as the gateway sent it.
 * - `not_found`: the source states the target does not exist, or returned nothing for it.
 * - `suspended`: the platform has suspended the account.
 * - `unavailable`: the platform did not show this to the source: it may not exist, or it may
 *   be visible only to signed-in users.
 * - `sign_in_required`: the platform shows this only to signed-in users, so the source could
 *   not read it.
 * - `too_long`: the video is too long to transcribe.
 * - `banned`: the platform has banned the community.
 * - `private`: the community is private, so only its approved members can see it.
 */
export const NOT_FOUND_REASONS = [
  "not_found",
  "suspended",
  "unavailable",
  "sign_in_required",
  "too_long",
  "banned",
  "private",
] as const;
export type NotFoundReason = (typeof NOT_FOUND_REASONS)[number] | (string & {});

/**
 * Discriminated union on `found`. When found is false, data is null and `reason` says why
 * (absent only on a response from a gateway older than the field).
 */
export type Output<T> =
  | { found: true; data: T }
  | { found: false; data: null; reason?: NotFoundReason };

/**
 * The conditional run envelope for an operation whose response has no `{ found, data }`
 * wrapper (SPEC 1.2 erratum). If a future generated operation uses this shape, its data
 * object is returned directly as `output`; there is no not-found branch to discriminate.
 */
export interface BareRunResult<T> {
  /** The data payload directly (no found/data wrapper). */
  output: T;
  /** Always the literal "AnyAPI". Upstream providers are never named. */
  provider: "AnyAPI";
  /** Amount charged in USD for this call. */
  costUsd: number;
  /**
   * Number of result rows returned. Always present on the wire: the gateway's field
   * carries no `omitempty`, and a metadata-only replay preserves the original count.
   */
  items: number;
  /**
   * True when the gateway served a stored response for a repeated Idempotency-Key instead
   * of running the SKU again. A replay is not billed twice. Always present on the wire.
   *
   * A replay whose stored payload is no longer retained (a 24h TTL expiry, or a payload
   * that exceeded the storage size cap) arrives with the metadata only and `output` null,
   * which {@link unwrap} rejects. See SPEC 2.3.
   */
  replayed: boolean;
  /**
   * Opaque handle to the full unshaped result, cached for about 15 minutes, so it can be
   * re-read and re-shaped for free via GET /v1/results/{id}. Absent when the gateway did
   * not cache the result.
   */
  resultId?: string;
  /**
   * Why a requested jq reshape did not apply. The run was still billed and `output` carries
   * the full unshaped result. Absent when no jq was requested or it succeeded.
   */
  jqError?: string;
  /** Optional server nudge when a large result was returned untrimmed. */
  hint?: string;
}

/**
 * Message for a replay whose stored payload the gateway no longer holds. Kept as a constant
 * so the runtime and its tests cannot drift apart on the wording.
 */
const OUTPUT_NOT_RETAINED =
  "the run output was not retained: this response is an idempotent replay whose stored " +
  "payload has expired or was too large to store, so only the run metadata came back. " +
  "Re-run the request without the idempotency key (or with a fresh one) to fetch the data again.";

/**
 * Return the data payload when found, or throw ResultNotFoundError when the upstream had no
 * matching entity. Narrows Output<T> to T.
 *
 * Put RunResult first: it also matches BareRunResult<Output<T>>, which would infer
 * the entire envelope instead of the data payload. Bare results return output directly.
 *
 * Either shape throws AnyAPIError when `output` is null: an idempotent replay can outlive
 * its stored payload, and the caller must not receive `null` typed as T. See SPEC 2.3.
 */
export function unwrap<T>(result: RunResult<T>): T;
export function unwrap<T>(result: BareRunResult<T>): T;
export function unwrap<T>(result: RunResult<T> | BareRunResult<T>): T {
  const output = (result as { output: unknown }).output;
  // A metadata-only replay: the run happened and was not re-billed, but the payload is gone.
  if (output === null || output === undefined) {
    throw new AnyAPIError(OUTPUT_NOT_RETAINED, 200);
  }
  // Found-data envelope: an object carrying a boolean `found` discriminator.
  if (
    output !== null &&
    typeof output === "object" &&
    "found" in (output as Record<string, unknown>)
  ) {
    const env = output as { found: boolean; data: T };
    if (env.found) {
      return env.data;
    }
    // Imported lazily-shaped through the errors module to keep this file dependency-light.
    throw new ResultNotFoundError("no matching result was found", 404);
  }
  // Bare result: output IS the data payload.
  return output as T;
}

/**
 * Per-request options shaping the response and controlling retry/timeout. See SPEC 2.7.
 */
export interface RequestOptions {
  /** Keep only these keys on each result item (dotted paths descend). Shrinks the response, not the cost. */
  fields?: string[];
  /** Cap result rows returned (wire max_items). Does not change cost. On iterators, caps total items yielded. */
  maxItems?: number;
  /** Return only a structural outline instead of full data. Does not change cost. */
  summary?: boolean;
  /** Override the client per-request timeout (ms) for this call. */
  timeoutMs?: number;
  /** AbortSignal to cancel this request. */
  signal?: AbortSignal;
  /** Override the client maxRetries for this call. */
  maxRetries?: number;
  /** Override the client maxInProgressWaitMs for this call. */
  maxInProgressWaitMs?: number;
  /** Override the generated Idempotency-Key for this billed POST. */
  idempotencyKey?: string;
}

export type StartOptions = RequestOptions;

/**
 * Client construction options. See SPEC 2.1.
 */
export interface ClientOptions {
  /** Your AnyAPI key. Falls back to process.env.ANYAPI_API_KEY when omitted. */
  apiKey?: string;
  /**
   * Run without an API key, free, from a small daily allowance per network. For trying an
   * API, not for shipped code: runs beyond the allowance are refused with a sign-up link,
   * and account methods need a key. ANYAPI_API_KEY is not read. Cannot be set with `apiKey`.
   */
  keyless?: boolean;
  /** Gateway base URL. Defaults to "https://api.getanyapi.com". */
  baseUrl?: string;
  /** Custom fetch implementation. Defaults to globalThis.fetch. */
  fetch?: typeof fetch;
  /** Max retry attempts for retryable failures (429 + retry-safe network). Default 2. */
  maxRetries?: number;
  /**
   * Per-request timeout in milliseconds. Default 300000, matching the gateway's own
   * execution budget: the slowest lane declares a 240s per-attempt ceiling, so a
   * smaller default can abort a run the server was still going to answer.
   */
  timeoutMs?: number;
  /** Send Idempotency-Key on billed POSTs. Default "auto"; use "off" as a kill switch. */
  idempotency?: "auto" | "off";
  /**
   * Total milliseconds one run() call may block waiting out a 409 `idempotency_in_progress`
   * (the gateway is still executing the run this key claims). Default 60000. Set 0 to
   * surface that 409 immediately. This is a whole-call budget across every in-progress
   * wait, separate from the 8000ms ordinary-backoff ceiling.
   */
  maxInProgressWaitMs?: number;
}

/**
 * Account profile returned by /v1/me (internal-only fields dropped). See SPEC 2.7.
 */
export interface AccountProfile {
  id: string;
  email?: string;
  status: string;
  createdAt: string;
  onboardingComplete: boolean;
}

/** Category-only browse options. Ranked queries belong to search(). See SPEC 2.7. */
export interface CatalogOptions {
  category?: string;
}

/** The per-unit USD price at each value of one input field, and how units are billed. */
export interface RateOffer {
  field: string;
  perUnitUsd: Record<string, number>;
  billedUnit: string;
  billedPerUnit: number;
  addedBilledUnits: number;
}

/** An alternative file charge; the call pays the lower of this and the offer's maximum. */
export interface FilePrice {
  baseUsd: number;
  perGbUsd: number;
}

/** A fixed per-request discovery offer. */
export interface FlatPricingOffer {
  model: "flat";
  unit: "request";
  /** USD billed for ONE request. */
  maxUsd: number;
  /** The same maximum quoted per 1,000 requests, as published by the gateway. */
  maxPer1kUsd: number;
  filePrice?: FilePrice;
}

/** A capped base-plus-unit discovery offer. */
export interface LinearPricingOffer {
  model: "linear";
  unit: string;
  baseUsd: number;
  perUnitUsd: number;
  /** USD billed for ONE request at the cap. */
  maxUsd: number;
  /** The same maximum quoted per 1,000 requests, as published by the gateway. */
  maxPer1kUsd: number;
  rates?: RateOffer;
  filePrice?: FilePrice;
}

export type PricingOffer = FlatPricingOffer | LinearPricingOffer;

export interface DiscoveryPricing {
  from: PricingOffer;
  failoverMaxUsd: number;
  /** The failover ceiling quoted per 1,000 requests, as published by the gateway. */
  failoverMaxPer1kUsd: number;
}

export type DiscoveryExecutionMode = "sync" | "durable";

export interface DiscoveryExecution {
  mode: DiscoveryExecutionMode;
}

export interface DiscoverySource {
  id: string;
  name: string;
  kind: "anonymous" | "brand";
  artworkKey: string;
}

export interface LaneHealth {
  window: string;
  uptimePct: number;
  latencyP50Ms: number;
  uptimeSample: number;
  latencySample: number;
  requests: number;
  servedRequests: number;
}

/** One field's count: records served while the field was in the API's schema, and how many filled it. */
export interface FieldFill {
  field: string;
  records: number;
  filled: number;
}

/**
 * What one source returned to customers over a trailing window, per field.
 * Detail only (`describe`), and only for a source that returned a record then.
 * A field is filled when present and not null, "", [] or {}; 0 and false fill.
 */
export interface SourceFills {
  window: string;
  /** Observation start, a UTC day as YYYY-MM-DD. */
  since: string;
  unit: string;
  records: number;
  fields: FieldFill[];
}

/** The measured capabilities this SDK understands; others are dropped on read. */
export type ObservedCapabilityName = "redirect_links" | "page_depth";

/**
 * One capability's count on a source: `attempts` answers observed, `matched` how many showed it.
 *
 * - `redirect_links`: `matched` counts answers holding a Google redirect link in place of the
 *   destination; only answers with at least one result count.
 * - `page_depth`: `bucket` is the page asked for ("1", "2-5", "6-10", "11-30", "31+") and
 *   `matched` counts answers found with at least one record; `condition` names input conditions
 *   that held, such as "has_site_operator" for a query with a `site:` operator.
 */
export interface ObservedCapability {
  capability: ObservedCapabilityName;
  condition?: string;
  bucket?: string;
  attempts: number;
  matched: number;
}

/**
 * What one source's answers to customers showed of each measured capability over a trailing
 * window. Detail only (`describe`), and only for a source with an observation then.
 */
export interface SourceObserved {
  window: string;
  /** Observation start, a UTC day as YYYY-MM-DD. */
  since: string;
  capabilities: ObservedCapability[];
}

export interface DiscoveryLane {
  pricing: PricingOffer;
  source: DiscoverySource;
  health?: LaneHealth;
  /** Detail-only measured per-field fill counts. */
  fills?: SourceFills;
  /** Detail-only measured capabilities. */
  observed?: SourceObserved;
}

export interface DiscoveryLatency {
  window: string;
  p50Ms: number;
  p95Ms: number;
  p99Ms: number;
  sample: number;
  basis: "service_time_excludes_caller_requested_delay";
}

/** One customer-safe API returned by catalog() or describe(). */
export interface CatalogEntry {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  method: "POST";
  path: string;
  execution: DiscoveryExecution;
  provider: "AnyAPI";
  pricing: DiscoveryPricing;
  lanes: DiscoveryLane[];
  heavy: boolean;
  tryEligible: boolean;
  tryMaxItems?: number;
  failover?: boolean;
  excludesCallerDelay?: boolean;
  inputSchema?: Record<string, unknown>;
  outputSchema?: Record<string, unknown>;
  /** Detail-only successful end-to-end latency. Null when no sample is available. */
  latency?: DiscoveryLatency | null;
}

/**
 * Ranked catalog search accepts any non-empty combination of query, category and
 * platform, so a scope with no query at all ("every reddit API") is expressible.
 * At least one of the three is required; see `AnyAPI.search`.
 */
export interface SearchOptions {
  query?: string;
  category?: string;
  platform?: string;
  limit?: number;
}

export interface HighlightField {
  path: string;
  type: string;
  why?: string;
}

export interface CatalogSearchResult {
  slug: string;
  platformId: string;
  name: string;
  description: string;
  category: string;
  method: "POST";
  path: string;
  execution: DiscoveryExecution;
  provider: "AnyAPI";
  pricing: DiscoveryPricing;
  tryMaxItems?: number;
  failover: boolean;
  excludesCallerDelay?: boolean;
  relevance: number;
  highlightFields?: HighlightField[];
}

export interface CatalogSearchResults {
  results: CatalogSearchResult[];
  total: number;
  ranking: "semantic" | "keyword";
}

/**
 * Options for standalone agent self-signup (no key required). See SPEC 2.7.
 */
export interface AgentSignupOptions {
  /** Gateway base URL. Defaults to "https://api.getanyapi.com". */
  baseUrl?: string;
  /** Custom fetch implementation. Defaults to globalThis.fetch. */
  fetch?: typeof fetch;
  /** Optional human verification channel. */
  sponsorEmail?: string;
  /** Optional key label. */
  label?: string;
}

/**
 * Result of a successful agent self-signup. See SPEC 2.7.
 */
export interface AgentSignupResult {
  /** The API key, returned once. */
  secret: string;
  /** Per-key spend cap in USD. */
  capUsd: number;
}

import { AnyAPIError, ResultNotFoundError } from "./errors.js";
