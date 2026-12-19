// Handwritten core barrel. Re-exports the public core surface by name (SPEC 0.4) so the
// generated barrel (src/generated/index.ts) and the emitted platform files can pull core
// types and helpers from one path. Named exports only; no runtime deps.
// See SPEC.md section 2.

export { AnyAPI } from "./client.js";
export type { ClientCore } from "./client.js";

export { unwrap, NOT_FOUND_REASONS } from "./types.js";
export type {
  RunResult,
  BareRunResult,
  Output,
  NotFoundReason,
  RequestOptions,
  RequestSnapshot,
  RequestStatus,
  StartOptions,
  ClientOptions,
  AccountProfile,
  CatalogOptions,
  FlatPricingOffer,
  LinearPricingOffer,
  RateOffer,
  FilePrice,
  PricingOffer,
  DiscoveryPricing,
  DiscoveryExecutionMode,
  DiscoveryExecution,
  DiscoverySource,
  LaneHealth,
  DiscoveryLane,
  FieldFill,
  SourceFills,
  ObservedCapabilityName,
  ObservedCapability,
  SourceObserved,
  DiscoveryLatency,
  CatalogEntry,
  SearchOptions,
  HighlightField,
  CatalogSearchResult,
  CatalogSearchResults,
  AgentSignupOptions,
  AgentSignupResult,
} from "./types.js";

export { agentSignup } from "./account.js";

export { paginate } from "./pagination.js";
export type { Paginator } from "./pagination.js";

export {
  AnyAPIError,
  BadRequestError,
  AuthenticationError,
  InsufficientBalanceError,
  NotFoundError,
  ResultNotFoundError,
  RateLimitedError,
  UpstreamError,
  ConnectionError,
  TimeoutError,
  RequestPendingError,
} from "./errors.js";
