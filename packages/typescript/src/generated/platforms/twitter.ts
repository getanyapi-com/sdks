// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for X / Twitter Account Status (twitter.account_status).
 */
export interface TwitterAccountStatusInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `protected`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("id" | "protected" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * The X (Twitter) username, without the @ prefix (e.g. nasa).
   */
  username: string;
}

/**
 * The `data` payload of X / Twitter Account Status (twitter.account_status).
 */
export interface TwitterAccountStatusData {
  /**
   * Numeric X user id of the account, as a string; null when the serving source does not report it or there is no account.
   */
  id?: string | null;
  /**
   * For an active account, whether its posts are protected (visible only to approved followers); null when the serving source does not report it.
   */
  protected?: boolean | null;
  /**
   * active: the account exists and can be viewed or followed. suspended: X has suspended it. not_found: no account uses this username now (never created, deactivated, or renamed). Populated whenever the provider has data for the entity.
   * One of: active, suspended, not_found.
   */
  status: "active" | "suspended" | "not_found" | (string & {});
  /**
   * The username that was checked, as sent.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * Input for X / Twitter Affiliates (twitter.affiliates).
 */
export interface TwitterAffiliatesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Handle of the organization account, without the leading @ (e.g. X).
   */
  handle: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `bio`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on an account that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    "bio" | "createdUtc" | "location" | "verified" | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterAffiliatesItem {
  /**
   * URL of the affiliated account's profile image, or null when the serving source does not report it.
   */
  avatarUrl?: string | null;
  /**
   * The affiliated account's profile bio (some sources leave links in it shortened to t.co), or null when the serving source does not report it.
   */
  bio?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) the affiliated account was created. Multiply by 1000 for a JS Date in milliseconds. Null when the serving source does not report it.
   */
  createdUtc?: number | null;
  /**
   * How many followers the affiliated account has, or null when the serving source does not report it.
   */
  followers?: number | null;
  /**
   * How many accounts the affiliated account follows, or null when the serving source does not report it.
   */
  following?: number | null;
  /**
   * Numeric X user id of the affiliated account, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * The affiliated account's self-reported location, or null when the serving source does not report it.
   */
  location?: string | null;
  /**
   * The affiliated account's display name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * How many posts the affiliated account has made, or null when the serving source does not report it.
   */
  tweets?: number | null;
  /**
   * The affiliated account's handle, without the @. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * Whether the affiliated account has a blue (paid) verification checkmark, or null when the serving source does not report it.
   */
  verified?: boolean | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Affiliates (twitter.affiliates).
 */
export interface TwitterAffiliatesData {
  /**
   * Accounts affiliated with the organization, as listed on its Affiliates tab. Empty when the account has no affiliates. Populated whenever the provider has data for the entity.
   */
  items: TwitterAffiliatesItem[];
  /**
   * Opaque cursor for the next page of affiliates, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for X / Twitter Article (twitter.article).
 */
export interface TwitterArticleInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `entities` or `height`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on an article that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("entities" | "height" | "width" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Canonical x.com or twitter.com URL of the public wrapper post for an X Article.
   */
  url: string;
}

export interface TwitterArticleContentBlock {
  /**
   * Entity references within the block text.
   */
  entities?: TwitterArticleEntitie[];
  /**
   * Image height in pixels when supplied.
   * Range: minimum 0.
   */
  height?: number;
  /**
   * Canonical image URL for an image block.
   * Format: uri.
   */
  image?: string;
  /**
   * Formatting ranges within the block text.
   */
  inlineStyles?: TwitterArticleInlineStyle[];
  /**
   * Text content for a text-bearing block.
   */
  text?: string;
  /**
   * Block type reported by X, such as unstyled, header-two, image, divider, blockquote, or list item. Populated whenever the provider has data for the entity.
   */
  type: string;
  /**
   * Image width in pixels when supplied.
   * Range: minimum 0.
   */
  width?: number;
  [extra: string]: unknown;
}

export interface TwitterArticleEntitie {
  /**
   * Upstream entity table key.
   * Range: minimum 0.
   */
  key: number;
  /**
   * Entity character length.
   * Range: minimum 0.
   */
  length: number;
  /**
   * Zero-based character offset.
   * Range: minimum 0.
   */
  offset: number;
  [extra: string]: unknown;
}

export interface TwitterArticleInlineStyle {
  /**
   * Formatted character length.
   * Range: minimum 0.
   */
  length: number;
  /**
   * Zero-based character offset.
   * Range: minimum 0.
   */
  offset: number;
  /**
   * Inline style name reported by X.
   */
  style: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Article (twitter.article).
 */
export interface TwitterArticleData {
  /**
   * Article author profile at retrieval time. Populated whenever the provider has data for the entity.
   */
  author: {
    /**
     * Profile avatar image URL.
     * Format: uri.
     */
    avatarUrl?: string;
    /**
     * Profile biography.
     */
    bio?: string;
    /**
     * Whether the account has X blue verification.
     */
    blueVerified?: boolean;
    /**
     * Profile cover image URL when available.
     * Format: uri.
     */
    coverUrl?: string;
    /**
     * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
     */
    createdUtc?: number;
    /**
     * Follower count at retrieval time.
     * Range: minimum 0.
     */
    followers?: number;
    /**
     * Following count at retrieval time.
     * Range: minimum 0.
     */
    following?: number;
    /**
     * Current X handle without @. Populated whenever the provider has data for the entity.
     */
    handle: string;
    /**
     * Stable numeric X user ID. Populated whenever the provider has data for the entity.
     */
    id: string;
    /**
     * Self-reported profile location.
     */
    location?: string;
    /**
     * Number of media items the author has published.
     */
    mediaCount?: number;
    /**
     * Profile display name.
     */
    name?: string;
    /**
     * Number of posts the author has published.
     */
    posts?: number;
    /**
     * Canonical public X profile URL. Populated whenever the provider has data for the entity.
     * Format: uri.
     */
    url: string;
    /**
     * Whether the account has legacy verification.
     */
    verified?: boolean;
  };
  /**
   * Ordered, explicitly normalized article blocks. Unknown future block types remain representable through type and optional fields. Populated whenever the provider has data for the entity.
   */
  contentBlocks: TwitterArticleContentBlock[];
  /**
   * Canonical article cover image URL when available.
   * Format: uri.
   */
  coverImage?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Stable X Article entity ID. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Wrapper post like count at retrieval time.
   * Range: minimum 0.
   */
  likes?: number;
  /**
   * Preview text supplied by X.
   */
  previewText?: string;
  /**
   * Wrapper post quote count at retrieval time.
   * Range: minimum 0.
   */
  quotes?: number;
  /**
   * Wrapper post reply count at retrieval time.
   * Range: minimum 0.
   */
  replies?: number;
  /**
   * Article title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Wrapper post view count at retrieval time.
   * Range: minimum 0.
   */
  views?: number;
}

/**
 * Input for Twitter Community (twitter.community).
 */
export interface TwitterCommunityInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `createdUtc`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a community that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: ("createdUtc" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Community URL (e.g. https://x.com/i/communities/1926186499399139650).
   */
  url: string;
}

export interface TwitterCommunityRule {
  /**
   * Name of the rule.
   */
  name?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Twitter Community (twitter.community).
 */
export interface TwitterCommunityData {
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Some sources give only the day, then it is midnight UTC of that day.
   */
  createdUtc: number;
  /**
   * Handle of the account that created the community. Populated whenever the provider has data for the entity.
   */
  creatorHandle: string;
  /**
   * Community description text. Populated whenever the provider has data for the entity.
   */
  description: string;
  /**
   * Community identifier. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * How members join, e.g. "open" or "restricted". Populated whenever the provider has data for the entity.
   */
  joinPolicy: string;
  /**
   * Number of members in the community.
   */
  memberCount: number;
  /**
   * Community name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Whether the community is marked not-safe-for-work.
   */
  nsfw?: boolean;
  /**
   * Rules the community publishes.
   */
  rules?: TwitterCommunityRule[];
  [extra: string]: unknown;
}

/**
 * Input for X / Twitter Community Media (twitter.community_media).
 */
export interface TwitterCommunityMediaInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Community URL (e.g. https://x.com/i/communities/1926186499399139650).
   */
  url: string;
}

export interface TwitterCommunityMediaTweet {
  /**
   * Handle of the account that posted, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  authorHandle: string;
  /**
   * Numeric X user id of the account that posted, as a string.
   */
  authorId?: string;
  /**
   * Display name of the account that posted.
   */
  authorName?: string;
  /**
   * Bookmark count.
   */
  bookmarks?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Numeric post id, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Language code X detected for the post.
   */
  lang?: string;
  /**
   * Like count.
   */
  likes?: number;
  /**
   * Photo, video, and GIF attachments on the post; empty for a post whose only media is a link preview card. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  media?: TwitterCommunityMediaMedia[];
  /**
   * Quote count.
   */
  quotes?: number;
  /**
   * Reply count.
   */
  replies?: number;
  /**
   * Repost count.
   */
  retweets?: number;
  /**
   * Text of the post. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Link to the post on x.com. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * View count.
   */
  views?: number;
  [extra: string]: unknown;
}

export interface TwitterCommunityMediaMedia {
  /**
   * Pixel height of the media item, when the source reports it.
   */
  height?: number;
  /**
   * One of photo, video, or gif.
   */
  type: string;
  /**
   * Image URL. For a video or GIF this is the poster frame.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  /**
   * Pixel width of the media item, when the source reports it.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Community Media (twitter.community_media).
 */
export interface TwitterCommunityMediaData {
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
  /**
   * Posts on the community's Media tab, newest first. A post whose only media is a link preview card is included with an empty media list. Populated whenever the provider has data for the entity.
   */
  tweets: TwitterCommunityMediaTweet[];
}

/**
 * Input for X / Twitter Community Members (twitter.community_members).
 */
export interface TwitterCommunityMembersInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `followers`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on an account that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    "bio" | "followers" | "following" | "location" | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Community URL (e.g. https://x.com/i/communities/1926186499399139650).
   */
  url: string;
}

export interface TwitterCommunityMembersItem {
  /**
   * URL of the account's profile image.
   */
  avatarUrl?: string;
  /**
   * The account's profile bio. Null when the serving source does not report it.
   */
  bio?: string | null;
  /**
   * When the account was created. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Some sources give only the day, then it is midnight UTC of that day. Null when the serving source does not report it.
   */
  createdUtc?: number | null;
  /**
   * How many followers this account has. Null when the serving source does not report it.
   */
  followers?: number | null;
  /**
   * How many accounts this account follows. Null when the serving source does not report it.
   */
  following?: number | null;
  /**
   * Numeric X user id of the account, as a string.
   */
  id?: string;
  /**
   * The account's self-reported location. Null when the serving source does not report it.
   */
  location?: string | null;
  /**
   * The account's display name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * The account's @ handle, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Community Members (twitter.community_members).
 */
export interface TwitterCommunityMembersData {
  /**
   * The community's members. Populated whenever the provider has data for the entity.
   */
  items: TwitterCommunityMembersItem[];
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for X / Twitter Community Moderators (twitter.community_moderators).
 */
export interface TwitterCommunityModeratorsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `followers`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on an account that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    "bio" | "followers" | "following" | "location" | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Community URL (e.g. https://x.com/i/communities/1926186499399139650).
   */
  url: string;
}

export interface TwitterCommunityModeratorsItem {
  /**
   * URL of the account's profile image.
   */
  avatarUrl?: string;
  /**
   * The account's profile bio. Null when the serving source does not report it.
   */
  bio?: string | null;
  /**
   * When the account was created. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Some sources give only the day, then it is midnight UTC of that day. Null when the serving source does not report it.
   */
  createdUtc?: number | null;
  /**
   * How many followers this account has. Null when the serving source does not report it.
   */
  followers?: number | null;
  /**
   * How many accounts this account follows. Null when the serving source does not report it.
   */
  following?: number | null;
  /**
   * Numeric X user id of the account, as a string.
   */
  id?: string;
  /**
   * The account's self-reported location. Null when the serving source does not report it.
   */
  location?: string | null;
  /**
   * The account's display name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * The account's @ handle, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Community Moderators (twitter.community_moderators).
 */
export interface TwitterCommunityModeratorsData {
  /**
   * The community's moderators. Populated whenever the provider has data for the entity.
   */
  items: TwitterCommunityModeratorsItem[];
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for X / Twitter Community Note (twitter.community_notes).
 */
export interface TwitterCommunityNotesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full URL of the X (Twitter) post to read the community note of (e.g. https://x.com/Polymarket/status/2127786720607265240).
   */
  url: string;
}

/**
 * The `data` payload of X / Twitter Community Note (twitter.community_notes).
 */
export interface TwitterCommunityNotesData {
  /**
   * Whether X shows a community note on the post.
   */
  hasNote: boolean;
  /**
   * Full URLs of the links the note cites, in the order they appear. Empty when the post has no note or the note cites none.
   */
  links?: string[];
  /**
   * The post's numeric id, as a string. Populated whenever the provider has data for the entity.
   */
  postId: string;
  /**
   * The note's text as X shows it, with long links shortened. Null when the post has no note.
   */
  text?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for Twitter Community Tweets (twitter.community_tweets).
 */
export interface TwitterCommunityTweetsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * top returns ranked tweets chosen by the source; the time window they cover varies by source. latest returns the newest tweets first; fewer sources serve it and it can cost more.
   * One of: top, latest.
   * Default: top.
   */
  sort?: "top" | "latest";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Community URL (e.g. https://x.com/i/communities/1926186499399139650).
   */
  url: string;
}

export interface TwitterCommunityTweetsTweet {
  /**
   * Populated whenever the provider has data for the entity.
   */
  authorHandle: string;
  /**
   * Display name of the account that posted.
   */
  authorName?: string;
  /**
   * Whether the posting account carries an X blue verification badge.
   */
  authorVerified?: boolean;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  favoriteCount: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Two-letter language code X detected for the post.
   */
  lang?: string;
  quoteCount: number;
  replyCount: number;
  retweetCount: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * View count of the post.
   */
  views?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Twitter Community Tweets (twitter.community_tweets).
 */
export interface TwitterCommunityTweetsData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  tweets: TwitterCommunityTweetsTweet[];
}

/**
 * Input for X / Twitter Follow Relationship (twitter.follow_relationship).
 */
export interface TwitterFollowRelationshipInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * The first account's X username, without the @ prefix (e.g. elonmusk).
   */
  sourceUsername: string;
  /**
   * The second account's X username, without the @ prefix (e.g. nasa).
   */
  targetUsername: string;
}

/**
 * The `data` payload of X / Twitter Follow Relationship (twitter.follow_relationship).
 */
export interface TwitterFollowRelationshipData {
  /**
   * Whether the source account follows the target account.
   */
  sourceFollowsTarget: boolean;
  /**
   * The first account's username as X spells it. Populated whenever the provider has data for the entity.
   */
  sourceUsername: string;
  /**
   * Whether the target account follows the source account.
   */
  targetFollowsSource: boolean;
  /**
   * The second account's username as X spells it. Populated whenever the provider has data for the entity.
   */
  targetUsername: string;
  [extra: string]: unknown;
}

/**
 * Input for X / Twitter Follower IDs (twitter.follower_ids).
 */
export interface TwitterFollowerIdsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * The X (Twitter) username, without the @ prefix (e.g. nasa).
   */
  username: string;
}

/**
 * The `data` payload of X / Twitter Follower IDs (twitter.follower_ids).
 */
export interface TwitterFollowerIdsData {
  /**
   * Numeric X user ids of the accounts that follow the account, as strings, newest first; up to 5,000 per page. Populated whenever the provider has data for the entity.
   */
  ids: string[];
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for X / Twitter Followers (twitter.followers).
 */
export interface TwitterFollowersInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; pass it to fetch the next page of followers.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Accepted but does not change the page: every call returns one full native page of followers (up to 200, depending on the source), never trimmed, so follow nextCursor to continue exactly where this response ended.
   * Range: minimum 1, maximum 100000.
   * Default: 200.
   */
  limit?: number;
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `bio`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    "bio" | "following" | "listedCount" | "tweets" | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * The X (Twitter) username to fetch followers for, without the @ prefix (e.g. elonmusk).
   */
  username: string;
  /**
   * Set true to list only followers with a verified badge, from X's Verified followers tab. Default false lists every follower.
   * Default: false.
   */
  verifiedOnly?: boolean;
}

export interface TwitterFollowersItem {
  /**
   * URL of the account's profile image (may be empty). Populated whenever the provider has data for the entity.
   */
  avatarUrl: string;
  /**
   * The account's profile bio/description.
   */
  bio?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the account was created. Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * How many followers this account has.
   */
  followers: number;
  /**
   * How many accounts this account follows.
   */
  following?: number;
  /**
   * Numeric X user id of the account, as a string.
   */
  id?: string;
  /**
   * Number of public lists the account appears on. Null when the serving source does not report it.
   */
  listedCount?: number | null;
  /**
   * The account's self-reported location (may be empty).
   */
  location: string;
  /**
   * The account's display name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * How many posts this account has published. Null when the serving source does not report it.
   */
  tweets?: number | null;
  /**
   * The account's @ handle, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * Whether the account is verified.
   */
  verified: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Followers (twitter.followers).
 */
export interface TwitterFollowersData {
  /**
   * Follower records, normalized to a compact shape. Populated whenever the provider has data for the entity.
   */
  items: TwitterFollowersItem[];
  /**
   * Opaque cursor for the next page of followers, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for X / Twitter Following (twitter.following).
 */
export interface TwitterFollowingInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; pass it to fetch the next page of followed accounts.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Accepted but does not change the page: every call returns one full native page of followed accounts (about 50), never trimmed, so follow nextCursor to continue exactly where this response ended.
   * Range: minimum 1, maximum 100000.
   * Default: 200.
   */
  limit?: number;
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `location`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: ("createdUtc" | "location" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * The X (Twitter) username to fetch the following list for, without the @ prefix (e.g. elonmusk).
   */
  username: string;
}

export interface TwitterFollowingItem {
  /**
   * URL of the account's profile image (may be empty). Populated whenever the provider has data for the entity.
   */
  avatarUrl: string;
  /**
   * The account's profile bio/description.
   */
  bio: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the account was created. Multiply by 1000 for a JS Date in milliseconds. Some sources give only the day, then it is midnight UTC of that day.
   */
  createdUtc?: number;
  /**
   * How many followers this account has.
   */
  followers: number;
  /**
   * How many accounts this account follows.
   */
  following: number;
  /**
   * Numeric X user id of the account, as a string.
   */
  id?: string;
  /**
   * The account's self-reported location (may be empty).
   */
  location?: string;
  /**
   * The account's display name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Number of posts the account has published.
   */
  posts?: number;
  /**
   * The account's @ handle, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Following (twitter.following).
 */
export interface TwitterFollowingData {
  /**
   * Followed-account records, normalized to a compact shape. Populated whenever the provider has data for the entity.
   */
  items: TwitterFollowingItem[];
  /**
   * Opaque cursor for the next page of followed accounts, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for X / Twitter Following IDs (twitter.following_ids).
 */
export interface TwitterFollowingIdsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * The X (Twitter) username, without the @ prefix (e.g. nasa).
   */
  username: string;
}

/**
 * The `data` payload of X / Twitter Following IDs (twitter.following_ids).
 */
export interface TwitterFollowingIdsData {
  /**
   * Numeric X user ids of the accounts followed by the account, as strings, newest first; up to 5,000 per page. Populated whenever the provider has data for the entity.
   */
  ids: string[];
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for X / Twitter Hashflags (twitter.hashflags).
 */
export interface TwitterHashflagsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterHashflagsHashflag {
  /**
   * UTC epoch timestamp in seconds (Unix time) the hashflag stops showing. Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  endsUtc?: number | null;
  /**
   * The hashtag text, without the #. Populated whenever the provider has data for the entity.
   */
  hashtag: string;
  /**
   * URL of the custom emoji image shown beside the hashtag. Populated whenever the provider has data for the entity.
   */
  image: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the hashflag becomes active. Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  startsUtc?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Hashflags (twitter.hashflags).
 */
export interface TwitterHashflagsData {
  /**
   * Every hashflag X currently publishes. Populated whenever the provider has data for the entity.
   */
  hashflags: TwitterHashflagsHashflag[];
}

/**
 * Input for X / Twitter Hidden Replies (twitter.hidden_replies).
 */
export interface TwitterHiddenRepliesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; pass it to fetch the next page of hidden replies.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full URL of the X (Twitter) post whose hidden replies to list (e.g. https://x.com/Starbucks/status/1887644358511321371).
   */
  url: string;
}

export interface TwitterHiddenRepliesItem {
  /**
   * Handle of the post's author, without the @ prefix. Empty when the source omits it.
   */
  authorHandle?: string;
  /**
   * Display name of the post's author. Empty when the source omits it.
   */
  authorName?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number;
  /**
   * The post's numeric id, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Number of likes on the post. Null when the source does not report it.
   */
  likeCount?: number | null;
  /**
   * Number of quote posts of the post. Null when the source does not report it.
   */
  quoteCount?: number | null;
  /**
   * Number of replies to the post. Null when the source does not report it.
   */
  replyCount?: number | null;
  /**
   * Number of reposts of the post. Null when the source does not report it.
   */
  repostCount?: number | null;
  /**
   * The post's text. Empty for a media-only post with no text.
   */
  text: string;
  /**
   * Canonical x.com URL of the post, with tracking query params stripped. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Number of views of the post. Null when the source does not report it.
   */
  viewCount?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Hidden Replies (twitter.hidden_replies).
 */
export interface TwitterHiddenRepliesData {
  /**
   * Replies the post's author has hidden, one page at a time. Populated whenever the provider has data for the entity.
   */
  items: TwitterHiddenRepliesItem[];
  /**
   * Opaque cursor for the next page of hidden replies, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for X / Twitter Highlights (twitter.highlights).
 */
export interface TwitterHighlightsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Twitter/X handle without the leading @.
   */
  handle: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterHighlightsTweet {
  /**
   * Handle of the account that posted, or null when the serving source does not report it.
   */
  authorHandle?: string | null;
  /**
   * Numeric X user id of the account that posted, as a string, or null when the serving source does not report it.
   */
  authorId?: string | null;
  /**
   * Avatar image URL of the account that posted, or null when the serving source does not report it.
   */
  authorImage?: string | null;
  /**
   * Display name of the account that posted, or null when the serving source does not report it.
   */
  authorName?: string | null;
  /**
   * Number of bookmarks, or null when the serving source does not report it.
   */
  bookmarks?: number | null;
  /**
   * Id of the conversation the post belongs to, as a string, or null when the serving source does not report it.
   */
  conversationId?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * The post's numeric tweet ID, represented as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Whether X marks the post as pinned on the profile, or null when the serving source does not publish it.
   */
  isPinned?: boolean | null;
  /**
   * Whether X marks the record as a reply. Certified Posts-tab captures use this for self-thread continuations, or null when the serving source does not report it.
   */
  isReply?: boolean | null;
  /**
   * Language code reported for the post, when available, or null when the serving source does not report it.
   */
  lang?: string | null;
  /**
   * Number of likes, or null when the serving source does not report it.
   */
  likes?: number | null;
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none. An attachment the serving source returns with no image or video address is left out.
   */
  media?: TwitterHighlightsMedia[];
  /**
   * Number of quote posts, or null when the serving source does not report it.
   */
  quotes?: number | null;
  /**
   * Number of replies, or null when the serving source does not report it.
   */
  replies?: number | null;
  /**
   * Number of reposts or retweets, or null when the serving source does not report it.
   */
  retweets?: number | null;
  /**
   * Client the post was sent from, e.g. "Twitter Web App", or null when the serving source does not report it.
   */
  source?: string | null;
  /**
   * The post text. Empty for media-only posts. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Canonical x.com URL of the post. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * Number of views, or null when the serving source does not report it.
   */
  views?: number | null;
  [extra: string]: unknown;
}

export interface TwitterHighlightsMedia {
  /**
   * Pixel height of the media item, when the source reports it.
   */
  height?: number;
  /**
   * One of photo, video, or gif.
   */
  type: string;
  /**
   * Image URL. For a video or GIF this is the poster frame when the serving source gives one, otherwise the video file. X media URLs on pbs.twimg.com are publicly fetchable without authentication.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  /**
   * Pixel width of the media item, when the source reports it.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Highlights (twitter.highlights).
 */
export interface TwitterHighlightsData {
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Posts on the account's Highlights tab, newest first. Empty when the account has highlighted nothing. Populated whenever the provider has data for the entity.
   */
  tweets: TwitterHighlightsTweet[];
}

/**
 * Input for X / Twitter Job (twitter.job).
 */
export interface TwitterJobInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Job URL (e.g. https://x.com/i/jobs/1914529810732474369) or the bare numeric job id.
   */
  url: string;
}

/**
 * The `data` payload of X / Twitter Job (twitter.job).
 */
export interface TwitterJobData {
  /**
   * The employer's own application page. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  applyUrl?: string | null;
  /**
   * X's id for the hiring company.
   */
  companyId?: string | null;
  /**
   * Company logo image URL.
   */
  companyLogo?: string | null;
  /**
   * Name of the hiring company. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  companyName?: string | null;
  /**
   * Full job description as plain text, one paragraph per line. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  description?: string;
  /**
   * Numeric job id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Where the job is based, as the employer wrote it; several places are separated by semicolons. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  location?: string | null;
  /**
   * Work arrangement as X reports it, e.g. "onsite", "remote" or "hybrid".
   */
  locationType?: string | null;
  /**
   * Handle of the account that posted the job, without the @.
   */
  postedByHandle?: string | null;
  /**
   * Numeric X user id of the account that posted the job.
   */
  postedById?: string | null;
  /**
   * Team or department the job belongs to.
   */
  team?: string | null;
  /**
   * Job title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Canonical x.com URL of the job listing. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * Input for X / Twitter List (twitter.list).
 */
export interface TwitterListInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Numeric X list id, the number at the end of https://x.com/i/lists/<id> (e.g. 1585430245762441216).
   */
  listId: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * The `data` payload of X / Twitter List (twitter.list).
 */
export interface TwitterListData {
  /**
   * When the list was created. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * The list's description (may be empty).
   */
  description?: string;
  /**
   * How many accounts follow the list.
   */
  followerCount?: number;
  /**
   * Numeric X list id, as a string. The list lives at https://x.com/i/lists/<id>. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * How many accounts are members of the list.
   */
  memberCount?: number;
  /**
   * The list's name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Numeric X user id of the list's owner, as a string.
   */
  ownerId?: string;
  /**
   * Handle of the list's owner, without the @ prefix.
   */
  ownerUsername?: string;
  /**
   * Whether the list is private.
   */
  private?: boolean;
  [extra: string]: unknown;
}

/**
 * Input for X / Twitter List Followers (twitter.list_followers).
 */
export interface TwitterListFollowersInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Numeric X list id, the number at the end of https://x.com/i/lists/<id> (e.g. 1585430245762441216).
   */
  listId: string;
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterListFollowersItem {
  /**
   * URL of the account's profile image.
   */
  avatarUrl?: string;
  /**
   * The account's profile bio.
   */
  bio?: string;
  /**
   * When the account was created. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * How many followers this account has.
   */
  followers?: number;
  /**
   * How many accounts this account follows.
   */
  following?: number;
  /**
   * Numeric X user id of the account, as a string.
   */
  id?: string;
  /**
   * The account's self-reported location.
   */
  location?: string;
  /**
   * The account's display name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * The account's @ handle, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter List Followers (twitter.list_followers).
 */
export interface TwitterListFollowersData {
  /**
   * The list's followers. Populated whenever the provider has data for the entity.
   */
  items: TwitterListFollowersItem[];
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for X / Twitter List Members (twitter.list_members).
 */
export interface TwitterListMembersInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Numeric X list id, the number at the end of https://x.com/i/lists/<id> (e.g. 1585430245762441216).
   */
  listId: string;
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `createdUtc`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on an account that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: ("createdUtc" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterListMembersItem {
  /**
   * URL of the account's profile image.
   */
  avatarUrl?: string;
  /**
   * The account's profile bio.
   */
  bio?: string;
  /**
   * When the account was created. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Some sources give only the day, then it is midnight UTC of that day.
   */
  createdUtc?: number;
  /**
   * How many followers this account has.
   */
  followers?: number;
  /**
   * How many accounts this account follows.
   */
  following?: number;
  /**
   * Numeric X user id of the account, as a string.
   */
  id?: string;
  /**
   * The account's self-reported location.
   */
  location?: string;
  /**
   * The account's display name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * The account's @ handle, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter List Members (twitter.list_members).
 */
export interface TwitterListMembersData {
  /**
   * The list's members. Populated whenever the provider has data for the entity.
   */
  items: TwitterListMembersItem[];
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for X / Twitter List Tweets (twitter.list_tweets).
 */
export interface TwitterListTweetsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Numeric X list id, the number at the end of https://x.com/i/lists/<id> (e.g. 1585430245762441216).
   */
  listId: string;
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterListTweetsTweet {
  /**
   * Handle of the account that posted, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  authorHandle: string;
  /**
   * Numeric X user id of the account that posted, as a string.
   */
  authorId?: string;
  /**
   * Display name of the account that posted.
   */
  authorName?: string;
  /**
   * Bookmark count.
   */
  bookmarks?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Numeric post id, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Language code X detected for the post.
   */
  lang?: string;
  /**
   * Like count.
   */
  likes?: number;
  /**
   * Quote count.
   */
  quotes?: number;
  /**
   * Reply count.
   */
  replies?: number;
  /**
   * Repost count.
   */
  retweets?: number;
  /**
   * Text of the post. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Link to the post on x.com. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * View count.
   */
  views?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter List Tweets (twitter.list_tweets).
 */
export interface TwitterListTweetsData {
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
  /**
   * Posts on the list's timeline in the order X shows them there, which is recent first but not strictly by post time. Populated whenever the provider has data for the entity.
   */
  tweets: TwitterListTweetsTweet[];
}

/**
 * Input for X / Twitter Live Status (twitter.live_status).
 */
export interface TwitterLiveStatusInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * The X (Twitter) username, without the @ prefix (e.g. nasa).
   */
  username: string;
}

/**
 * The `data` payload of X / Twitter Live Status (twitter.live_status).
 */
export interface TwitterLiveStatusData {
  /**
   * Id of the live broadcast; null when the account is not live.
   */
  broadcastId?: string | null;
  /**
   * Whether the account is broadcasting live on X right now.
   */
  live: boolean;
  /**
   * UTC epoch timestamp in seconds (Unix time) the live broadcast started. Multiply by 1000 for a JS Date in milliseconds. Null when not live.
   */
  startedUtc?: number | null;
  /**
   * The username that was checked, as sent.
   */
  username: string;
  /**
   * How many people are watching the live broadcast; null when not live.
   */
  viewers?: number | null;
  [extra: string]: unknown;
}

/**
 * Input for X / Twitter Place (twitter.place).
 */
export interface TwitterPlaceInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * X place id, a 16-character hex string as returned by twitter.places or found on a geotagged post.
   */
  placeId: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * The `data` payload of X / Twitter Place (twitter.place).
 */
export interface TwitterPlaceData {
  /**
   * Country name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  country?: string | null;
  /**
   * ISO 3166-1 alpha-2 country code. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  countryCode?: string | null;
  /**
   * Full place name with its region or country, e.g. "Paris, France". Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  fullName?: string | null;
  /**
   * X place id (a 16-character hex string). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Latitude of the place's center. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  latitude?: number | null;
  /**
   * Longitude of the place's center. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  longitude?: number | null;
  /**
   * Short place name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Kind of place as X reports it, e.g. "city", "admin", "country" or "poi". Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  placeType?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for X / Twitter Place Search (twitter.places).
 */
export interface TwitterPlacesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Place name to search for, e.g. a city, region or landmark.
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterPlacesPlace {
  /**
   * Country name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  country?: string | null;
  /**
   * ISO 3166-1 alpha-2 country code. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  countryCode?: string | null;
  /**
   * Full place name with its region or country, e.g. "Paris, France". Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  fullName?: string | null;
  /**
   * X place id (a 16-character hex string). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Latitude of the place's center. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  latitude?: number | null;
  /**
   * Longitude of the place's center. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  longitude?: number | null;
  /**
   * Short place name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Kind of place as X reports it, e.g. "city", "admin", "country" or "poi". Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  placeType?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Place Search (twitter.places).
 */
export interface TwitterPlacesData {
  /**
   * Places matching the query, in X's order (up to 20). Populated whenever the provider has data for the entity.
   */
  places: TwitterPlacesPlace[];
}

/**
 * Input for Twitter Profile (twitter.profile).
 */
export interface TwitterProfileInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Twitter/X handle without the leading @.
   */
  handle: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `likesCount`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be null on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "affiliatesCount"
    | "likesCount"
    | "listedCount"
    | "verificationType"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * The `data` payload of Twitter Profile (twitter.profile).
 */
export interface TwitterProfileData {
  /**
   * Number of affiliated accounts an organization account lists. Null for an account without affiliates, or when the serving source does not report it.
   */
  affiliatesCount?: number | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  avatarUrl: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  bio: string;
  /**
   * Profile banner image URL of the account.
   */
  coverUrl?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the account was created. Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  displayName: string;
  followers: number;
  following: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Numeric X user id of the account, as a string.
   */
  id?: string;
  /**
   * Number of posts the account has liked. Null when the serving source does not report it.
   */
  likesCount?: number | null;
  /**
   * Number of public lists the account appears on. Null when the serving source does not report it.
   */
  listedCount?: number | null;
  /**
   * Location text on the account's profile.
   */
  location?: string;
  /**
   * Number of media items the account has posted.
   */
  mediaCount?: number;
  /**
   * Ids of the posts pinned to the account's profile.
   */
  pinnedPostIds?: string[];
  /**
   * Whether the account is protected (private).
   */
  private?: boolean;
  tweets: number;
  /**
   * Organization verification X shows on the account, such as Business or Government. Null when the account has none, or when the serving source does not report it.
   */
  verificationType?: string | null;
  verified: boolean;
  website: string;
  [extra: string]: unknown;
}

/**
 * Input for X / Twitter Profile About (twitter.profile_about).
 */
export interface TwitterProfileAboutInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Twitter/X handle without the leading @.
   */
  handle: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `accountBasedInAccurate`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on an account that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "accountBasedInAccurate"
    | "createdUtc"
    | "identityVerified"
    | "private"
    | "verifiedSinceUtc"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * The `data` payload of X / Twitter Profile About (twitter.profile_about).
 */
export interface TwitterProfileAboutData {
  /**
   * The country or region X shows the account as based in on its About this account page, e.g. "Europe" or "United States". Null when X shows none. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  accountBasedIn?: string | null;
  /**
   * Whether X marks the based-in location as accurate (false when X notes it may be affected by a VPN or travel), or null when the serving source does not report it.
   */
  accountBasedInAccurate?: boolean | null;
  /**
   * URL of the account's profile image, or null when the serving source does not report it.
   */
  avatarUrl?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) the account was created. Multiply by 1000 for a JS Date in milliseconds. Some sources give only the day, then it is midnight UTC of that day. Null when the serving source does not report it.
   */
  createdUtc?: number | null;
  /**
   * The account's display name, or null when the serving source does not report it.
   */
  displayName?: string | null;
  /**
   * The account's handle, without the @. Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Numeric X user id of the account, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Whether the account holder verified their government ID with X, or null when the serving source does not report it.
   */
  identityVerified?: boolean | null;
  /**
   * Whether the account is protected (private), or null when the serving source does not report it.
   */
  private?: boolean | null;
  /**
   * Where X says the account was created, e.g. "Europe App Store" or "Web", or null when the serving source does not report it.
   */
  signupSource?: string | null;
  /**
   * How many times the account has changed its username, or null when the serving source does not report it.
   */
  usernameChanges?: number | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) of the last username change. Multiply by 1000 for a JS Date in milliseconds. Null when the account never changed it or the serving source does not report it.
   */
  usernameLastChangedUtc?: number | null;
  /**
   * Whether the account has a blue (paid) verification checkmark, or null when the serving source does not report it.
   */
  verified?: boolean | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) the account has been verified since. Multiply by 1000 for a JS Date in milliseconds. Null when it is not verified or the serving source does not report it.
   */
  verifiedSinceUtc?: number | null;
  [extra: string]: unknown;
}

/**
 * Input for X / Twitter Post Quotes (twitter.quotes).
 */
export interface TwitterQuotesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; pass it to fetch the next page of quote posts.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full URL of the X (Twitter) post whose quote posts to list (e.g. https://x.com/NASA/status/2128596701346767117).
   */
  url: string;
}

export interface TwitterQuotesItem {
  /**
   * Handle of the post's author, without the @ prefix. Empty when the source omits it.
   */
  authorHandle?: string;
  /**
   * Display name of the post's author. Empty when the source omits it.
   */
  authorName?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number;
  /**
   * The post's numeric id, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Number of likes on the post. Null when the source does not report it.
   */
  likeCount?: number | null;
  /**
   * Number of quote posts of the post. Null when the source does not report it.
   */
  quoteCount?: number | null;
  /**
   * Number of replies to the post. Null when the source does not report it.
   */
  replyCount?: number | null;
  /**
   * Number of reposts of the post. Null when the source does not report it.
   */
  repostCount?: number | null;
  /**
   * The post's text. Empty for a media-only post with no text.
   */
  text: string;
  /**
   * Canonical x.com URL of the post, with tracking query params stripped. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Number of views of the post. Null when the source does not report it.
   */
  viewCount?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Post Quotes (twitter.quotes).
 */
export interface TwitterQuotesData {
  /**
   * Posts that quote the requested post, one page at a time. Populated whenever the provider has data for the entity.
   */
  items: TwitterQuotesItem[];
  /**
   * Opaque cursor for the next page of quote posts, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for X / Twitter Post Replies (twitter.replies).
 */
export interface TwitterRepliesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; pass it to fetch the next page of replies.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Most replies to return (1-40, default 40). Ignored on sources that page: each call returns one full page of up to about 36 replies, never trimmed; follow nextCursor for more. Sources that cannot page return up to `limit` replies in one call with no nextCursor, and per-result ones cost less at lower limits; a source that bills its native page may cost up to the advertised request price.
   * Range: minimum 1, maximum 40.
   */
  limit?: number;
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `nextCursor`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    | "authorId"
    | "authorImage"
    | "authorVerified"
    | "bookmarkCount"
    | "lang"
    | "nextCursor"
    | "place"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full URL of the X (Twitter) post to fetch replies for (e.g. https://x.com/nasa/status/1846987139428634858).
   */
  url: string;
}

export interface TwitterRepliesItem {
  /**
   * Screen name / handle of the reply's author, without the @ prefix.
   */
  authorHandle?: string;
  /**
   * Numeric X user id of the reply's author, as a string. Null when the serving source does not report it.
   */
  authorId?: string | null;
  /**
   * Avatar image URL of the reply's author. Null when the serving source does not report it.
   */
  authorImage?: string | null;
  /**
   * Display name of the reply's author. Empty when the upstream omits it.
   */
  authorName?: string;
  /**
   * Whether the reply's author carries an X blue verification badge. Null when the serving source does not report it.
   */
  authorVerified?: boolean | null;
  /**
   * Number of bookmarks of this reply. Null when the serving source does not report it.
   */
  bookmarkCount?: number | null;
  /**
   * Id of the conversation the reply belongs to, as a string.
   */
  conversationId?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number;
  /**
   * The reply's numeric tweet ID, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Language code X detected for the reply. Null when the serving source does not report it.
   */
  lang?: string | null;
  /**
   * Number of likes on this reply.
   */
  likeCount?: number;
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none. An attachment the serving source returns with no image or video address is left out.
   */
  media?: TwitterRepliesMedia[];
  /**
   * Place the author tagged on the reply. Null when the reply has no tagged place, or when the serving source does not report it.
   */
  place?: {
    /**
     * Country name.
     */
    country?: string;
    /**
     * Two-letter country code.
     */
    countryCode?: string;
    /**
     * Full name of the place, such as Stockholm, Sweden.
     */
    fullName?: string;
    /**
     * Short name of the place, such as a city.
     */
    name?: string;
    /**
     * Kind of place X reports, such as city or country.
     */
    placeType?: string;
  } | null;
  /**
   * Number of quote tweets of this reply.
   */
  quoteCount?: number;
  /**
   * Number of replies to this reply.
   */
  replyCount?: number;
  /**
   * Number of reposts/retweets of this reply.
   */
  repostCount?: number;
  /**
   * The reply's text. Empty for media-only replies with no text.
   */
  text: string;
  /**
   * Canonical x.com URL of the reply, with tracking query params stripped. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Number of views of this reply. Null when the source does not report it, as for posts older than X view counts.
   */
  viewCount?: number | null;
  [extra: string]: unknown;
}

export interface TwitterRepliesMedia {
  /**
   * Length of a video in milliseconds. Absent when the serving source does not report it.
   */
  durationMs?: number;
  /**
   * Pixel height of the media item, when the lane reports it.
   */
  height?: number;
  /**
   * One of photo, video, or gif.
   */
  type: string;
  /**
   * Image URL. For a video or GIF this is the poster/thumbnail frame. X media URLs on pbs.twimg.com are publicly fetchable without authentication; append ?name=orig for the full-resolution original.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  /**
   * Pixel width of the media item, when the lane reports it.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Post Replies (twitter.replies).
 */
export interface TwitterRepliesData {
  /**
   * Reply records for the requested post. Populated whenever the provider has data for the entity.
   */
  items: TwitterRepliesItem[];
  /**
   * Opaque cursor for the next page of replies, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for X / Twitter Post Reposters (twitter.retweeters).
 */
export interface TwitterRetweetersInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; pass it to fetch the next page of reposters.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `avatarUrl`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be empty on an account that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    "avatarUrl" | "createdUtc" | "location" | "verified" | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full URL of the X (Twitter) post whose reposters to list (e.g. https://x.com/NASA/status/2128596701346767117).
   */
  url: string;
}

export interface TwitterRetweetersItem {
  /**
   * URL of the account's profile image. Null when the source does not report it.
   */
  avatarUrl?: string | null;
  /**
   * The account's profile bio. Empty when it has none.
   */
  bio?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the account was created. Multiply by 1000 for a JS Date in milliseconds. Some sources give only the day, then it is midnight UTC of that day. Null when the source does not report it.
   */
  createdUtc?: number | null;
  /**
   * How many followers the account has. Null when the source does not report it.
   */
  followers?: number | null;
  /**
   * How many accounts the account follows. Null when the source does not report it.
   */
  following?: number | null;
  /**
   * Numeric X user id of the account, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * The account's self-reported location. Null when the source does not report it.
   */
  location?: string | null;
  /**
   * The account's display name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * The account's @ handle, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * Whether the account shows X's blue verified check. Null when the source does not report it.
   */
  verified?: boolean | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Post Reposters (twitter.retweeters).
 */
export interface TwitterRetweetersData {
  /**
   * Accounts that reposted the post, one page at a time. Populated whenever the provider has data for the entity.
   */
  items: TwitterRetweetersItem[];
  /**
   * Opaque cursor for the next page of reposters, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for X / Twitter Search (twitter.search).
 */
export interface TwitterSearchInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; pass it to fetch the next page of search results.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Search query using X (Twitter) advanced-search syntax. IMPORTANT: bare terms are ANDed - a tweet must contain EVERY word, so a list of loosely related keywords matches nothing; use one short phrase or OR between alternatives (e.g. 'anyapi OR getanyapi'). When an operator follows an OR list, put the list in parentheses, e.g. '(anyapi OR getanyapi) -filter:replies': without them X applies the operator to the last alternative only, so such a query still runs as X reads it and the response's hint carries the corrected query. You can embed X advanced-search operators directly in the query to filter results: from:username and to:username (author or recipient), since:YYYY-MM-DD and until:YYYY-MM-DD (date range), min_faves:N, min_retweets:N, min_replies:N (engagement floors), "exact phrase", -term to exclude, filter:media and filter:links and -filter:replies (content filters), lang:en, near:city, and geocode:lat,long,radius. Examples: 'from:OpenAI', 'AI agents min_faves:500 -filter:replies', 'nvidia since:2026-01-01 until:2026-03-01'. since:YYYY-MM-DD starts at 00:00 UTC of that day; for another time zone, send since_time: with a Unix time in seconds instead. until:YYYY-MM-DD usually includes the whole day you name, as on X, in the time zone of the searching account, so posts can reach into the next day in UTC; for an exact end, send until_time: with a Unix time in seconds. Only some sources honor max_id:, until_time:, until: with a time (until:2026-01-31_12:00:00_UTC), filter:media, filter:quote and filter:nativeretweets, so a search with one of them can cost more, and is refused with no charge when those sources are busy; to page back through results, follow nextCursor instead of sending max_id:. A query with no matches returns an empty items array; prefer the fewest words that identify the topic.
   */
  query: string;
  /**
   * Which posts to return: 'Latest' (newest first, the default), 'Top' (most popular), 'Photos' (newest posts with images), or 'Videos' (newest posts with video). Photos and Videos search your query as written with filter:images or filter:videos added after it, so they cost the same as a Latest search.
   * One of: Latest, Top, Photos, Videos.
   * Default: Latest.
   */
  queryType?: "Latest" | "Top" | "Photos" | "Videos";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `quotedPost`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    | "authorBio"
    | "authorCreatedUtc"
    | "authorFollowing"
    | "authorLocation"
    | "authorTweetCount"
    | "authorVerificationType"
    | "inReplyToId"
    | "inReplyToUserId"
    | "inReplyToUsername"
    | "media"
    | "quotedPost"
    | "retweetedPost"
    | "source"
    | "viewCount"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterSearchItem {
  /**
   * Profile bio of the account that posted. Null when the account shows none or the serving source does not report it.
   */
  authorBio?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) the posting account was created. Multiply by 1000 for a JS Date in milliseconds. Null when the serving source does not report it.
   */
  authorCreatedUtc?: number | null;
  /**
   * Follower count of the account that posted.
   */
  authorFollowers?: number;
  /**
   * How many accounts the posting account follows. Null when the serving source does not report it.
   */
  authorFollowing?: number | null;
  /**
   * Numeric X user id of the account that posted, as a string.
   */
  authorId?: string;
  /**
   * Avatar image URL of the account that posted.
   */
  authorImage?: string;
  /**
   * Location text on the posting account's profile. Null when the account shows none or the serving source does not report it.
   */
  authorLocation?: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorName?: string;
  /**
   * How many posts the posting account has made. Null when the serving source does not report it.
   */
  authorTweetCount?: number | null;
  /**
   * Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorUsername?: string;
  /**
   * Kind of verification the posting account holds, such as Business or Government. Null when it holds none of these or the serving source does not report it.
   */
  authorVerificationType?: string | null;
  authorVerified?: boolean;
  bookmarkCount?: number;
  conversationId?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Id of the post this post directly replies to, as a string, or null when the post is not a reply or the serving source does not report it.
   */
  inReplyToId?: string | null;
  /**
   * Numeric X user id of the account this post directly replies to, as a string, or null when the post is not a reply or the serving source does not report it.
   */
  inReplyToUserId?: string | null;
  /**
   * Username of the account this post directly replies to, without the @, or null when the post is not a reply or the serving source does not report it.
   */
  inReplyToUsername?: string | null;
  isReply?: boolean;
  lang?: string;
  likeCount?: number;
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none, and left out of the post when it has some but the serving source does not report them. An attachment the serving source returns with no image or video address is left out.
   */
  media?: TwitterSearchMedia[];
  quoteCount?: number;
  /**
   * The post this post quotes, with its id, url, text and author username, and where the serving source reports them its author name, creation time, engagement counts and media. Null when the post quotes nothing, when it is a retweet (the retweeted post's own quote is not repeated here), or when the serving source does not report the quoted post. Some sources report only its id and url, without its text or author; name quotedPost in requireFields to be served only by a source that reports all four.
   */
  quotedPost?: {
    /**
     * Display name of the account that posted the quoted post.
     */
    authorName?: string;
    /**
     * Username of the account that posted the quoted post, without the @.
     */
    authorUsername?: string;
    /**
     * Bookmark count of the quoted post.
     */
    bookmarkCount?: number;
    /**
     * UTC epoch timestamp in seconds (Unix time) the quoted post was created. Multiply by 1000 for a JS Date in milliseconds.
     */
    createdUtc?: number;
    /**
     * Id of the quoted post, as a string.
     */
    id?: string;
    /**
     * Like count of the quoted post.
     */
    likeCount?: number;
    /**
     * Photo, video, and GIF attachments on the quoted post.
     */
    media?: TwitterSearchMedia[];
    /**
     * Quote count of the quoted post.
     */
    quoteCount?: number;
    /**
     * Reply count of the quoted post.
     */
    replyCount?: number;
    /**
     * Retweet count of the quoted post.
     */
    retweetCount?: number;
    /**
     * Text of the quoted post.
     */
    text?: string;
    /**
     * Link to the quoted post on X.
     */
    url?: string;
    /**
     * View count of the quoted post.
     */
    viewCount?: number;
  } | null;
  replyCount?: number;
  retweetCount?: number;
  /**
   * The post this post retweets, with its id, url, text and author username, and where the serving source reports them its author name, creation time, engagement counts and media. Null when the post is not a retweet or the serving source does not report the retweeted post. Some sources report only its id and url, without its text or author; name retweetedPost in requireFields to be served only by a source that reports all four. The post's own text is unchanged: on a retweet some sources give it as "RT @user: ...".
   */
  retweetedPost?: {
    /**
     * Display name of the account that posted the retweeted post.
     */
    authorName?: string;
    /**
     * Username of the account that posted the retweeted post, without the @.
     */
    authorUsername?: string;
    /**
     * Bookmark count of the retweeted post.
     */
    bookmarkCount?: number;
    /**
     * UTC epoch timestamp in seconds (Unix time) the retweeted post was created. Multiply by 1000 for a JS Date in milliseconds.
     */
    createdUtc?: number;
    /**
     * Id of the retweeted post, as a string.
     */
    id?: string;
    /**
     * Like count of the retweeted post.
     */
    likeCount?: number;
    /**
     * Photo, video, and GIF attachments on the retweeted post.
     */
    media?: TwitterSearchMedia[];
    /**
     * Quote count of the retweeted post.
     */
    quoteCount?: number;
    /**
     * Reply count of the retweeted post.
     */
    replyCount?: number;
    /**
     * Retweet count of the retweeted post.
     */
    retweetCount?: number;
    /**
     * Text of the retweeted post.
     */
    text?: string;
    /**
     * Link to the retweeted post on X.
     */
    url?: string;
    /**
     * View count of the retweeted post.
     */
    viewCount?: number;
  } | null;
  /**
   * Client the post was sent from, e.g. "Twitter Web App". Null when the serving source does not report it.
   */
  source?: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Number of views. Null when the source does not report it, as for posts older than X view counts.
   */
  viewCount?: number | null;
  [extra: string]: unknown;
}

export interface TwitterSearchMedia {
  /**
   * Length of the video in milliseconds. Present only for videos whose source reports it.
   */
  durationMs?: number;
  /**
   * Pixel height of the media item, when the lane reports it.
   */
  height?: number;
  /**
   * One of photo, video, or gif.
   */
  type: string;
  /**
   * Image URL. For a video or GIF this is the poster/thumbnail frame. X media URLs on pbs.twimg.com are publicly fetchable without authentication; append ?name=orig for the full-resolution original.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  /**
   * Pixel width of the media item, when the lane reports it.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Search (twitter.search).
 */
export interface TwitterSearchData {
  /**
   * Tweet records: text, author profile, timestamp, and engagement metrics (likes, retweets, replies, views). Populated whenever the provider has data for the entity.
   */
  items: TwitterSearchItem[];
  /**
   * Opaque cursor for the next page of search results, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for X / Twitter Community Search (twitter.search_communities).
 */
export interface TwitterSearchCommunitiesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; pass it to fetch the next page of communities.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Keyword to match against X (Twitter) community names and topics (e.g. artificial intelligence).
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterSearchCommunitiesCommunitie {
  /**
   * Community identifier. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Number of members in the community.
   */
  memberCount: number;
  /**
   * Community name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Whether the community is flagged as not safe for work.
   */
  nsfw: boolean;
  /**
   * The community's primary topic label (may be empty).
   */
  topic: string;
  /**
   * Canonical URL of the community on X. Pass it to twitter.community or twitter.community_tweets. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Community Search (twitter.search_communities).
 */
export interface TwitterSearchCommunitiesData {
  /**
   * Matching X (Twitter) communities. Search returns a summary record; pass url to twitter.community for the full detail, or to twitter.community_tweets for its posts. Populated whenever the provider has data for the entity.
   */
  communities: TwitterSearchCommunitiesCommunitie[];
  /**
   * Opaque cursor for the next page of communities, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
}

/**
 * Input for X / Twitter Search Lists (twitter.search_lists).
 */
export interface TwitterSearchListsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Keyword to match against list names and descriptions.
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterSearchListsItem {
  /**
   * When the list was created. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * The list's description (may be empty).
   */
  description?: string;
  /**
   * How many accounts follow the list.
   */
  followerCount?: number;
  /**
   * Numeric X list id, as a string. The list lives at https://x.com/i/lists/<id>. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * How many accounts are members of the list.
   */
  memberCount?: number;
  /**
   * The list's name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Numeric X user id of the list's owner, as a string.
   */
  ownerId?: string;
  /**
   * Handle of the list's owner, without the @ prefix.
   */
  ownerUsername?: string;
  /**
   * Whether the list is private.
   */
  private?: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Search Lists (twitter.search_lists).
 */
export interface TwitterSearchListsData {
  /**
   * Lists matching the keyword. Populated whenever the provider has data for the entity.
   */
  items: TwitterSearchListsItem[];
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for X / Twitter User Search (twitter.search_users).
 */
export interface TwitterSearchUsersInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; pass it to fetch the next page of accounts.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Keyword to match against X (Twitter) handles, display names, and profile bios. This is the People tab of X search: pass a topic ('ai agents'), a name ('Elon Musk'), or a handle ('openai') and get back accounts, not posts. Use twitter.search for posts.
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `listedCount`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: ("canDm" | "listedCount" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterSearchUsersUser {
  /**
   * URL of the account's profile image. Populated whenever the provider has data for the entity.
   */
  avatarUrl: string;
  /**
   * The account's profile bio/description (may be empty).
   */
  bio: string;
  /**
   * Whether the account accepts direct messages; null when the serving source does not return it. Name it in requireFields to be served by a source that does.
   */
  canDm?: boolean | null;
  /**
   * Profile banner image URL of the account.
   */
  coverUrl?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number;
  /**
   * How many followers this account has.
   */
  followers: number;
  /**
   * How many accounts this account follows.
   */
  following: number;
  /**
   * The account's numeric X user id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Number of public lists the account appears on; null when the serving source does not return it. Name it in requireFields to be served by a source that does.
   */
  listedCount?: number | null;
  /**
   * The account's self-reported location (may be empty); null when the serving source does not return locations. Name it in requireFields to be served by a source that does.
   */
  location: string | null;
  /**
   * The account's display name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * How many posts this account has published.
   */
  posts: number;
  /**
   * Canonical URL of the account's X profile. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  profileUrl: string;
  /**
   * The account's @ handle, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * Whether the account carries the blue verification check.
   */
  verified: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter User Search (twitter.search_users).
 */
export interface TwitterSearchUsersData {
  /**
   * Opaque cursor for the next page of accounts, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Matching X (Twitter) accounts, normalized to a compact profile record. Populated whenever the provider has data for the entity.
   */
  users: TwitterSearchUsersUser[];
}

/**
 * Input for X / Twitter Similar Accounts (twitter.similar_accounts).
 */
export interface TwitterSimilarAccountsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * The X (Twitter) username, without the @ prefix (e.g. nasa).
   */
  username: string;
}

export interface TwitterSimilarAccountsItem {
  /**
   * URL of the account's profile image.
   */
  avatarUrl?: string;
  /**
   * The account's profile bio.
   */
  bio?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the account was created. Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * How many followers this account has.
   */
  followers?: number;
  /**
   * How many accounts this account follows.
   */
  following?: number;
  /**
   * Numeric X user id of the account, as a string.
   */
  id?: string;
  /**
   * The account's self-reported location (may be empty).
   */
  location?: string;
  /**
   * The account's display name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * The account's @ handle, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * Whether the account has a verified badge.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Similar Accounts (twitter.similar_accounts).
 */
export interface TwitterSimilarAccountsData {
  /**
   * Accounts X recommends as similar, in X's order. Empty when X lists none.
   */
  items: TwitterSimilarAccountsItem[];
}

/**
 * Input for X / Twitter Space (twitter.space).
 */
export interface TwitterSpaceInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `speakers`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a Space that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "admins"
    | "avatarUrl"
    | "createdUtc"
    | "hostId"
    | "name"
    | "scheduledStartUtc"
    | "speakers"
    | "streamUrl"
    | "username"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Space URL (e.g. https://x.com/i/spaces/1OyKAVveDNnGb) or the bare Space id.
   */
  url: string;
}

export interface TwitterSpaceAdmin {
  /**
   * Profile image URL.
   */
  avatarUrl?: string | null;
  /**
   * Numeric X user id.
   */
  id?: string | null;
  /**
   * Display name.
   */
  name?: string | null;
  /**
   * Handle, without the @.
   */
  username: string;
  [extra: string]: unknown;
}

export interface TwitterSpaceSpeaker {
  /**
   * Profile image URL.
   */
  avatarUrl?: string | null;
  /**
   * Numeric X user id.
   */
  id?: string | null;
  /**
   * Display name.
   */
  name?: string | null;
  /**
   * Handle, without the @.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Space (twitter.space).
 */
export interface TwitterSpaceData {
  /**
   * Host and co-hosts of the Space.
   */
  admins?: TwitterSpaceAdmin[] | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) the Space ended, or null while it runs. Multiply by 1000 for a JS Date in milliseconds.
   */
  endedUtc?: number | null;
  /**
   * Handle of the host, without the @. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hostHandle?: string | null;
  /**
   * Numeric X user id of the host.
   */
  hostId?: string | null;
  /**
   * Display name of the host. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hostName?: string | null;
  /**
   * Space id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Total listeners who joined while the Space was live.
   */
  liveListenerCount?: number | null;
  /**
   * Whether the host kept a replay of the Space.
   */
  replayAvailable?: boolean | null;
  /**
   * Number of times the replay was played.
   */
  replayViewCount?: number | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) the Space was scheduled to start, or null when it was not scheduled. Multiply by 1000 for a JS Date in milliseconds.
   */
  scheduledStartUtc?: number | null;
  /**
   * Accounts on stage as speakers (not the hosts).
   */
  speakers?: TwitterSpaceSpeaker[] | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) the Space started, or null before it starts. Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  startedUtc?: number | null;
  /**
   * Space state as X reports it, e.g. "Running", "Ended" or "NotStarted". Populated whenever the provider has data for the entity.
   */
  state: string;
  /**
   * The live HLS playlist (.m3u8) URL of the Space's audio while the Space is live, else null. Null also when the serving source does not report it; name streamUrl in requireFields to be served by a source that does.
   */
  streamUrl?: string | null;
  /**
   * Space title; empty or null when the host set none. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  title?: string | null;
  /**
   * Canonical x.com URL of the Space. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * Input for X / Twitter Tweet Thread (twitter.thread).
 */
export interface TwitterThreadInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Canonical x.com or twitter.com status URL with a numeric tweet ID. Any tweet in the self-thread can be supplied; the provider resolves the thread root.
   */
  url: string;
}

export interface TwitterThreadTweet {
  /**
   * Populated whenever the provider has data for the entity.
   */
  authorHandle: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  authorId: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  authorName: string;
  /**
   * Bookmark count of the post.
   */
  bookmarkCount?: number;
  conversationId: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  inReplyToId: string | null;
  /**
   * Whether the post is a reply to another post.
   */
  isReply?: boolean;
  /**
   * Two-letter language code X detected for the post.
   */
  lang?: string;
  /**
   * Like count of the post.
   */
  likeCount?: number;
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none. An attachment the serving source returns with no image or video address is left out.
   */
  media?: TwitterThreadMedia[];
  /**
   * Quote count of the post.
   */
  quoteCount?: number;
  /**
   * Reply count of the post.
   */
  replyCount?: number;
  /**
   * Repost count of the post.
   */
  repostCount?: number;
  /**
   * Client the post was sent from, e.g. "Twitter Web App".
   */
  source?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * View count of the post.
   */
  viewCount?: number;
  [extra: string]: unknown;
}

export interface TwitterThreadMedia {
  /**
   * Pixel height of the media item, when the lane reports it.
   */
  height?: number;
  /**
   * One of photo, video, or gif.
   */
  type: string;
  /**
   * Image URL. For a video or GIF this is the poster/thumbnail frame. X media URLs on pbs.twimg.com are publicly fetchable without authentication; append ?name=orig for the full-resolution original.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  /**
   * Pixel width of the media item, when the lane reports it.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Tweet Thread (twitter.thread).
 */
export interface TwitterThreadData {
  author: {
    /**
     * Avatar image URL of the author.
     */
    avatarUrl?: string;
    /**
     * Bio text on the author's profile.
     */
    bio?: string;
    /**
     * Whether the author carries an X blue verification badge.
     */
    blueVerified?: boolean;
    /**
     * Profile banner image URL of the author.
     */
    coverUrl?: string;
    /**
     * UTC epoch timestamp in seconds (Unix time) the author's account was created. Multiply by 1000 for a JS Date in milliseconds.
     */
    createdUtc?: number;
    /**
     * Follower count of the author.
     */
    followers?: number;
    /**
     * Number of accounts the author follows.
     */
    following?: number;
    /**
     * Populated whenever the provider has data for the entity.
     */
    handle: string;
    /**
     * Populated whenever the provider has data for the entity.
     */
    id: string;
    /**
     * Location text on the author's profile.
     */
    location?: string;
    /**
     * Populated whenever the provider has data for the entity.
     */
    name: string;
    /**
     * Canonical X profile URL of the thread's author.
     */
    url?: string;
    /**
     * Whether the author carries a legacy X verification badge.
     */
    verified?: boolean;
  };
  /**
   * Whether the provider reached the end of the self-thread without hitting its internal cap.
   */
  complete: boolean;
  /**
   * Conversation ID shared by the self-thread tweets. Populated whenever the provider has data for the entity.
   */
  conversationId: string;
  /**
   * Number of tweets returned in the self-thread.
   */
  threadLength: number;
  /**
   * Ordered self-thread tweets. Replies from other users are excluded. Populated whenever the provider has data for the entity.
   */
  tweets: TwitterThreadTweet[];
}

/**
 * Input for X / Twitter Trend Locations (twitter.trend_locations).
 */
export interface TwitterTrendLocationsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `parentId`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a location that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("parentId" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterTrendLocationsLocation {
  /**
   * Country name; empty or null for worldwide. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  country?: string | null;
  /**
   * ISO 3166-1 alpha-2 country code; null for worldwide. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  countryCode?: string | null;
  /**
   * Location id (Yahoo WOEID) X files this location under. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Location name; pass it to twitter.trends as its location. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Location id of the enclosing location (a town's country).
   */
  parentId?: string | null;
  /**
   * Kind of location, e.g. "Supername" (worldwide), "Country" or "Town". Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  placeType?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Trend Locations (twitter.trend_locations).
 */
export interface TwitterTrendLocationsData {
  /**
   * Every place X publishes trends for, worldwide first. Populated whenever the provider has data for the entity.
   */
  locations: TwitterTrendLocationsLocation[];
}

/**
 * Input for X / Twitter Trends (twitter.trends).
 */
export interface TwitterTrendsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Maximum number of ranked trends to return (1-50, default 50).
   * Range: minimum 1, maximum 50.
   * Default: 50.
   */
  limit?: number;
  /**
   * Country name, city name, or ISO country code. Omit for worldwide trends.
   */
  location?: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `promoted`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a trend that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("isHashtag" | "promoted" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterTrendsItem {
  /**
   * Whether the trend text is a hashtag.
   */
  isHashtag?: boolean;
  /**
   * Trend text displayed by X. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Whether X marks the trend as promoted.
   */
  promoted?: boolean;
  /**
   * Search query corresponding to the trend. Populated whenever the provider has data for the entity.
   */
  query: string;
  /**
   * One-based position in X's trend ranking. Populated whenever the provider has data for the entity.
   * Range: minimum 1.
   */
  rank: number;
  /**
   * X search URL for the trend.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter Trends (twitter.trends).
 */
export interface TwitterTrendsData {
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  asOfUtc: number;
  /**
   * Current trends in X's own ranking order. Distinct ranks may carry the same trend name. Populated whenever the provider has data for the entity.
   */
  items: TwitterTrendsItem[];
  /**
   * Resolved X trend-location name. Populated whenever the provider has data for the entity.
   */
  location: string;
  /**
   * Resolved Yahoo WOEID used by X, exposed as a stable location identifier. Populated whenever the provider has data for the entity.
   */
  locationId: string;
}

/**
 * Input for Twitter Tweet (twitter.tweet).
 */
export interface TwitterTweetInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `videoUrl` or `width`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a tweet that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "authorFollowers"
    | "authorVerificationType"
    | "durationMs"
    | "height"
    | "inReplyToId"
    | "inReplyToUserId"
    | "inReplyToUsername"
    | "quotedPost"
    | "retweetedPost"
    | "videoUrl"
    | "width"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Canonical x.com or twitter.com status URL with a numeric tweet ID, including /i/web/status and media-share variants.
   */
  url: string;
}

export interface TwitterTweetMedia {
  /**
   * Length of a video in milliseconds. Absent on photos and GIFs, and when the serving source does not report it.
   */
  durationMs?: number;
  /**
   * Pixel height of the media item. Absent when the serving source does not report it.
   */
  height?: number;
  /**
   * One of photo, video, or gif.
   */
  type: string;
  /**
   * Image URL. For a video or GIF this is the poster/thumbnail frame. X media URLs on pbs.twimg.com are publicly fetchable without authentication; append ?name=orig for the full-resolution original.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  /**
   * Pixel width of the media item. Absent when the serving source does not report it.
   */
  width?: number;
  [extra: string]: unknown;
}

export interface TwitterTweetMedia2 {
  /**
   * Pixel height of the media item, when the source reports it.
   */
  height?: number;
  /**
   * One of photo, video, or gif.
   */
  type: string;
  /**
   * Image URL. For a video or GIF this is the poster/thumbnail frame.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  /**
   * Pixel width of the media item, when the source reports it.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Twitter Tweet (twitter.tweet).
 */
export interface TwitterTweetData {
  /**
   * Follower count of the account that posted, or null when the serving source does not report it.
   */
  authorFollowers?: number | null;
  /**
   * Handle of the account that posted.
   */
  authorHandle?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  authorId: string;
  /**
   * Avatar image URL of the account that posted.
   */
  authorImage?: string;
  /**
   * Display name of the account that posted.
   */
  authorName?: string;
  /**
   * Organization verification X shows on the posting account, Business or Government, or null when the account has none or the serving source does not report it.
   */
  authorVerificationType?: string | null;
  /**
   * Whether the posting account carries an X blue verification badge.
   */
  authorVerified?: boolean;
  bookmarks: number;
  /**
   * Id of the conversation the post belongs to, as a string: on a reply, the id of the post the conversation started with. Null when the serving source does not report it.
   */
  conversationId?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Id of the post this post directly replies to, as a string, or null when the post is not a reply.
   */
  inReplyToId?: string | null;
  /**
   * Numeric X user id of the account this post directly replies to, as a string, or null when the post is not a reply or the serving source does not report it.
   */
  inReplyToUserId?: string | null;
  /**
   * Username of the account this post directly replies to, without the @, or null when the post is not a reply or the serving source does not report it.
   */
  inReplyToUsername?: string | null;
  /**
   * Two-letter language code X detected for the post.
   */
  lang?: string;
  likes: number;
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none. An attachment the serving source returns with no image or video address is left out.
   */
  media?: TwitterTweetMedia[];
  /**
   * The post this post quotes, with its id, url, text and author username, and, where the serving source reports them, its author's display name, creation time, engagement counts and media. Null when the post quotes nothing, when it is a retweet (the retweeted post's own quote is not repeated here), or when the serving source does not report the quoted post. Some sources report only its id and url, without its text or author; name quotedPost in requireFields to be served only by a source that reports all four.
   */
  quotedPost?: {
    /**
     * Display name of the account that posted the quoted post.
     */
    authorName?: string;
    /**
     * Username of the account that posted the quoted post, without the @.
     */
    authorUsername?: string;
    /**
     * Number of bookmarks of the quoted post.
     */
    bookmarks?: number;
    /**
     * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
     */
    createdUtc?: number;
    /**
     * Id of the quoted post, as a string.
     */
    id?: string;
    /**
     * Number of likes on the quoted post.
     */
    likes?: number;
    /**
     * Photo, video, and GIF attachments on the quoted post. Empty when it has none.
     */
    media?: TwitterTweetMedia2[];
    /**
     * Number of quote posts of the quoted post.
     */
    quotes?: number;
    /**
     * Number of replies to the quoted post.
     */
    replies?: number;
    /**
     * Number of reposts of the quoted post.
     */
    retweets?: number;
    /**
     * Text of the quoted post.
     */
    text?: string;
    /**
     * Link to the quoted post on X.
     */
    url?: string;
    /**
     * Number of views of the quoted post.
     */
    views?: number;
  } | null;
  quotes: number;
  replies: number;
  /**
   * The post this post retweets, with its id, url, text and author username, and, where the serving source reports them, its author's display name, creation time, engagement counts and media. Null when the post is not a retweet or the serving source does not report the retweeted post. Some sources report only its id and url, without its text or author; name retweetedPost in requireFields to be served only by a source that reports all four. The post's own text is unchanged: on a retweet some sources give it as "RT @user: ...".
   */
  retweetedPost?: {
    /**
     * Display name of the account that posted the retweeted post.
     */
    authorName?: string;
    /**
     * Username of the account that posted the retweeted post, without the @.
     */
    authorUsername?: string;
    /**
     * Number of bookmarks of the retweeted post.
     */
    bookmarks?: number;
    /**
     * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
     */
    createdUtc?: number;
    /**
     * Id of the retweeted post, as a string.
     */
    id?: string;
    /**
     * Number of likes on the retweeted post.
     */
    likes?: number;
    /**
     * Photo, video, and GIF attachments on the retweeted post. Empty when it has none.
     */
    media?: TwitterTweetMedia2[];
    /**
     * Number of quote posts of the retweeted post.
     */
    quotes?: number;
    /**
     * Number of replies to the retweeted post.
     */
    replies?: number;
    /**
     * Number of reposts of the retweeted post.
     */
    retweets?: number;
    /**
     * Text of the retweeted post.
     */
    text?: string;
    /**
     * Link to the retweeted post on X.
     */
    url?: string;
    /**
     * Number of views of the retweeted post.
     */
    views?: number;
  } | null;
  retweets: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * View count, or null when X does not report one for this tweet. Distinct from 0, which means the tweet has no views.
   */
  views: number | null;
  [extra: string]: unknown;
}

/**
 * Input for Twitter Tweet Transcript (twitter.tweet_transcript).
 */
export interface TwitterTweetTranscriptInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Tweet URL of the video to transcribe (e.g. https://x.com/TheoVon/status/1916982720317821050).
   */
  url: string;
}

/**
 * The `data` payload of Twitter Tweet Transcript (twitter.tweet_transcript).
 */
export interface TwitterTweetTranscriptData {
  transcript: string;
  [extra: string]: unknown;
}

/**
 * Input for X / Twitter User Articles (twitter.user_articles).
 */
export interface TwitterUserArticlesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Twitter/X handle without the leading @.
   */
  handle: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `conversationId`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: ("conversationId" | "isPinned" | "source" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterUserArticlesTweet {
  /**
   * Id of the X Article, as a string. The article reads at https://x.com/i/article/<articleId>. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  articleId?: string;
  /**
   * Handle of the account that posted, or null when the serving source does not report it.
   */
  authorHandle?: string | null;
  /**
   * Numeric X user id of the account that posted, as a string, or null when the serving source does not report it.
   */
  authorId?: string | null;
  /**
   * Avatar image URL of the account that posted, or null when the serving source does not report it.
   */
  authorImage?: string | null;
  /**
   * Display name of the account that posted, or null when the serving source does not report it.
   */
  authorName?: string | null;
  /**
   * Number of bookmarks, or null when the serving source does not report it.
   */
  bookmarks?: number | null;
  /**
   * Id of the conversation the post belongs to, as a string, or null when the serving source does not report it.
   */
  conversationId?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * The post's numeric tweet ID, represented as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Whether X marks the post as pinned on the profile, or null when the serving source does not publish it.
   */
  isPinned?: boolean | null;
  /**
   * Whether X marks the record as a reply. Certified Posts-tab captures use this for self-thread continuations, or null when the serving source does not report it.
   */
  isReply?: boolean | null;
  /**
   * Language code reported for the post, when available, or null when the serving source does not report it.
   */
  lang?: string | null;
  /**
   * Number of likes, or null when the serving source does not report it.
   */
  likes?: number | null;
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none.
   */
  media?: TwitterUserArticlesMedia[];
  /**
   * The opening text of the article as X previews it, or null when the serving source does not report it.
   */
  previewText?: string | null;
  /**
   * Number of quote posts, or null when the serving source does not report it.
   */
  quotes?: number | null;
  /**
   * Number of replies, or null when the serving source does not report it.
   */
  replies?: number | null;
  /**
   * Number of reposts or retweets, or null when the serving source does not report it.
   */
  retweets?: number | null;
  /**
   * Client the post was sent from, e.g. "Twitter Web App", or null when the serving source does not report it.
   */
  source?: string | null;
  /**
   * The post text. Empty for media-only posts. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * The article's title, or null when the serving source does not report it. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  title?: string | null;
  /**
   * Canonical x.com URL of the post. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * Number of views, or null when the serving source does not report it.
   */
  views?: number | null;
  [extra: string]: unknown;
}

export interface TwitterUserArticlesMedia {
  /**
   * Pixel height of the media item, when the source reports it.
   */
  height?: number;
  /**
   * One of photo, video, or gif.
   */
  type: string;
  /**
   * Image URL. For a video or GIF this is the poster frame when the serving source gives one, otherwise the video file. X media URLs on pbs.twimg.com are publicly fetchable without authentication.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  /**
   * Pixel width of the media item, when the source reports it.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter User Articles (twitter.user_articles).
 */
export interface TwitterUserArticlesData {
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Articles the account published, newest first, each as the post that published it with the article's title and preview. Populated whenever the provider has data for the entity.
   */
  tweets: TwitterUserArticlesTweet[];
}

/**
 * Input for X / Twitter User Lists (twitter.user_lists).
 */
export interface TwitterUserListsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * owned returns the lists the account created; memberships returns the lists other accounts have added it to.
   * One of: owned, memberships.
   * Default: owned.
   */
  type?: "owned" | "memberships";
  /**
   * The X (Twitter) username, without the @ prefix (e.g. swyx).
   */
  username: string;
}

export interface TwitterUserListsItem {
  /**
   * When the list was created. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * The list's description (may be empty).
   */
  description?: string;
  /**
   * How many accounts follow the list.
   */
  followerCount?: number;
  /**
   * Numeric X list id, as a string. The list lives at https://x.com/i/lists/<id>. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * How many accounts are members of the list.
   */
  memberCount?: number;
  /**
   * The list's name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Numeric X user id of the list's owner, as a string.
   */
  ownerId?: string;
  /**
   * Handle of the list's owner, without the @ prefix.
   */
  ownerUsername?: string;
  /**
   * Whether the list is private.
   */
  private?: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter User Lists (twitter.user_lists).
 */
export interface TwitterUserListsData {
  /**
   * The account's lists. Populated whenever the provider has data for the entity.
   */
  items: TwitterUserListsItem[];
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for X / Twitter User Media (twitter.user_media).
 */
export interface TwitterUserMediaInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Twitter/X handle without the leading @.
   */
  handle: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `conversationId`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    "conversationId" | "isPinned" | "isReply" | "source" | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterUserMediaTweet {
  /**
   * Handle of the account that posted, or null when the serving source does not report it.
   */
  authorHandle?: string | null;
  /**
   * Numeric X user id of the account that posted, as a string, or null when the serving source does not report it.
   */
  authorId?: string | null;
  /**
   * Avatar image URL of the account that posted, or null when the serving source does not report it.
   */
  authorImage?: string | null;
  /**
   * Display name of the account that posted, or null when the serving source does not report it.
   */
  authorName?: string | null;
  /**
   * Number of bookmarks, or null when the serving source does not report it.
   */
  bookmarks?: number | null;
  /**
   * Id of the conversation the post belongs to, as a string, or null when the serving source does not report it.
   */
  conversationId?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * The post's numeric tweet ID, represented as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Whether X marks the post as pinned on the profile, or null when the serving source does not publish it.
   */
  isPinned?: boolean | null;
  /**
   * Whether X marks the record as a reply. Certified Posts-tab captures use this for self-thread continuations, or null when the serving source does not report it.
   */
  isReply?: boolean | null;
  /**
   * Language code reported for the post, when available, or null when the serving source does not report it.
   */
  lang?: string | null;
  /**
   * Number of likes, or null when the serving source does not report it.
   */
  likes?: number | null;
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none. An attachment the serving source returns with no image or video address is left out.
   */
  media?: TwitterUserMediaMedia[];
  /**
   * Number of quote posts, or null when the serving source does not report it.
   */
  quotes?: number | null;
  /**
   * Number of replies, or null when the serving source does not report it.
   */
  replies?: number | null;
  /**
   * Number of reposts or retweets, or null when the serving source does not report it.
   */
  retweets?: number | null;
  /**
   * Client the post was sent from, e.g. "Twitter Web App", or null when the serving source does not report it.
   */
  source?: string | null;
  /**
   * The post text. Empty for media-only posts. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Canonical x.com URL of the post. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * Number of views, or null when the serving source does not report it.
   */
  views?: number | null;
  [extra: string]: unknown;
}

export interface TwitterUserMediaMedia {
  /**
   * Pixel height of the media item, when the source reports it.
   */
  height?: number;
  /**
   * One of photo, video, or gif.
   */
  type: string;
  /**
   * Image URL. For a video or GIF this is the poster frame when the serving source gives one, otherwise the video file. X media URLs on pbs.twimg.com are publicly fetchable without authentication.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  /**
   * Pixel width of the media item, when the source reports it.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter User Media (twitter.user_media).
 */
export interface TwitterUserMediaData {
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Posts from the account's Media tab, newest first, each with its photo, video, or GIF attachments in media. Populated whenever the provider has data for the entity.
   */
  tweets: TwitterUserMediaTweet[];
}

/**
 * Input for X / Twitter User Posts (twitter.user_posts).
 */
export interface TwitterUserPostsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Twitter/X handle without the leading @.
   */
  handle: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `isPinned`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a tweet that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    | "inReplyToId"
    | "inReplyToUserId"
    | "inReplyToUsername"
    | "isPinned"
    | "quotedPost"
    | "retweetedPost"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterUserPostsTweet {
  /**
   * Handle of the account that posted.
   */
  authorHandle?: string;
  /**
   * Numeric X user id of the account that posted, as a string.
   */
  authorId?: string;
  /**
   * Avatar image URL of the account that posted.
   */
  authorImage?: string;
  /**
   * Display name of the account that posted.
   */
  authorName?: string;
  /**
   * Number of bookmarks.
   */
  bookmarks: number;
  /**
   * Id of the conversation the post belongs to, as a string.
   */
  conversationId?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * The post's numeric tweet ID, represented as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Id of the post this post directly replies to, as a string, or null when the post is not a reply or the serving source does not report it.
   */
  inReplyToId?: string | null;
  /**
   * Numeric X user id of the account this post directly replies to, as a string, or null when the post is not a reply or the serving source does not report it.
   */
  inReplyToUserId?: string | null;
  /**
   * Username of the account this post directly replies to, without the @, or null when the post is not a reply or the serving source does not report it.
   */
  inReplyToUsername?: string | null;
  /**
   * Whether X marks the post as pinned on the profile, or null when the serving source does not publish it.
   */
  isPinned: boolean | null;
  /**
   * Whether X marks the record as a reply. Certified Posts-tab captures use this for self-thread continuations.
   */
  isReply?: boolean;
  /**
   * Language code reported for the post, when available.
   */
  lang?: string;
  /**
   * Number of likes.
   */
  likes: number;
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none. An attachment the serving source returns with no image or video address is left out.
   */
  media?: TwitterUserPostsMedia[];
  /**
   * The post this post quotes, with its id, url, text and author username, and, where the serving source reports them, its author's display name, creation time, engagement counts and media. Null when the post quotes nothing, when it is a retweet (the retweeted post's own quote is not repeated here), or when the serving source does not report the quoted post. Some sources report only its id and url, without its text or author; name quotedPost in requireFields to be served only by a source that reports all four.
   */
  quotedPost?: {
    /**
     * Display name of the account that posted the quoted post.
     */
    authorName?: string;
    /**
     * Username of the account that posted the quoted post, without the @.
     */
    authorUsername?: string;
    /**
     * Number of bookmarks of the quoted post.
     */
    bookmarks?: number;
    /**
     * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
     */
    createdUtc?: number;
    /**
     * Id of the quoted post, as a string.
     */
    id?: string;
    /**
     * Number of likes on the quoted post.
     */
    likes?: number;
    /**
     * Photo, video, and GIF attachments on the quoted post. Empty when it has none.
     */
    media?: TwitterUserPostsMedia[];
    /**
     * Number of quote posts of the quoted post.
     */
    quotes?: number;
    /**
     * Number of replies to the quoted post.
     */
    replies?: number;
    /**
     * Number of reposts of the quoted post.
     */
    retweets?: number;
    /**
     * Text of the quoted post.
     */
    text?: string;
    /**
     * Link to the quoted post on X.
     */
    url?: string;
    /**
     * Number of views of the quoted post.
     */
    views?: number;
  } | null;
  /**
   * Number of quote posts.
   */
  quotes?: number;
  /**
   * Number of replies.
   */
  replies: number;
  /**
   * The post this post retweets, with its id, url, text and author username, and, where the serving source reports them, its author's display name, creation time, engagement counts and media. Null when the post is not a retweet or the serving source does not report the retweeted post. Some sources report only its id and url, without its text or author; name retweetedPost in requireFields to be served only by a source that reports all four. The post's own text is unchanged: on a retweet some sources give it as "RT @user: ...".
   */
  retweetedPost?: {
    /**
     * Display name of the account that posted the retweeted post.
     */
    authorName?: string;
    /**
     * Username of the account that posted the retweeted post, without the @.
     */
    authorUsername?: string;
    /**
     * Number of bookmarks of the retweeted post.
     */
    bookmarks?: number;
    /**
     * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
     */
    createdUtc?: number;
    /**
     * Id of the retweeted post, as a string.
     */
    id?: string;
    /**
     * Number of likes on the retweeted post.
     */
    likes?: number;
    /**
     * Photo, video, and GIF attachments on the retweeted post. Empty when it has none.
     */
    media?: TwitterUserPostsMedia[];
    /**
     * Number of quote posts of the retweeted post.
     */
    quotes?: number;
    /**
     * Number of replies to the retweeted post.
     */
    replies?: number;
    /**
     * Number of reposts of the retweeted post.
     */
    retweets?: number;
    /**
     * Text of the retweeted post.
     */
    text?: string;
    /**
     * Link to the retweeted post on X.
     */
    url?: string;
    /**
     * Number of views of the retweeted post.
     */
    views?: number;
  } | null;
  /**
   * Number of reposts or retweets.
   */
  retweets: number;
  /**
   * Client the post was sent from, e.g. "Twitter Web App".
   */
  source?: string;
  /**
   * The post text. Empty for media-only posts. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Canonical x.com URL of the post. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * Number of views.
   */
  views: number;
  [extra: string]: unknown;
}

export interface TwitterUserPostsMedia {
  height?: number;
  /**
   * One of photo, video, or gif.
   */
  type: string;
  /**
   * Image URL. For a video or GIF this is the poster/thumbnail frame. X media URLs on pbs.twimg.com are publicly fetchable without authentication; append ?name=orig for the full-resolution original.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter User Posts (twitter.user_posts).
 */
export interface TwitterUserPostsData {
  /**
   * Opaque cursor for the next native Posts-tab page, or null when no more pages are available.
   */
  nextCursor: string | null;
  /**
   * Posts in profile order. A pinned post may appear before otherwise reverse-chronological results. Populated whenever the provider has data for the entity.
   */
  tweets: TwitterUserPostsTweet[];
}

/**
 * Input for X / Twitter User Replies (twitter.user_replies).
 */
export interface TwitterUserRepliesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Twitter/X handle without the leading @.
   */
  handle: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `isPinned`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: ("isPinned" | "source" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterUserRepliesTweet {
  /**
   * Handle of the account that posted, or null when the serving source does not report it.
   */
  authorHandle?: string | null;
  /**
   * Numeric X user id of the account that posted, as a string, or null when the serving source does not report it.
   */
  authorId?: string | null;
  /**
   * Avatar image URL of the account that posted, or null when the serving source does not report it.
   */
  authorImage?: string | null;
  /**
   * Display name of the account that posted, or null when the serving source does not report it.
   */
  authorName?: string | null;
  /**
   * Number of bookmarks, or null when the serving source does not report it.
   */
  bookmarks?: number | null;
  /**
   * Id of the conversation the post belongs to, as a string, or null when the serving source does not report it.
   */
  conversationId?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * The post's numeric tweet ID, represented as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Whether X marks the post as pinned on the profile, or null when the serving source does not publish it.
   */
  isPinned?: boolean | null;
  /**
   * Whether X marks the record as a reply. Certified Posts-tab captures use this for self-thread continuations, or null when the serving source does not report it.
   */
  isReply?: boolean | null;
  /**
   * Language code reported for the post, when available, or null when the serving source does not report it.
   */
  lang?: string | null;
  /**
   * Number of likes, or null when the serving source does not report it.
   */
  likes?: number | null;
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none. An attachment the serving source returns with no image or video address is left out.
   */
  media?: TwitterUserRepliesMedia[];
  /**
   * Number of quote posts, or null when the serving source does not report it.
   */
  quotes?: number | null;
  /**
   * Number of replies, or null when the serving source does not report it.
   */
  replies?: number | null;
  /**
   * Number of reposts or retweets, or null when the serving source does not report it.
   */
  retweets?: number | null;
  /**
   * Client the post was sent from, e.g. "Twitter Web App", or null when the serving source does not report it.
   */
  source?: string | null;
  /**
   * The post text. Empty for media-only posts. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Canonical x.com URL of the post. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * Number of views, or null when the serving source does not report it.
   */
  views?: number | null;
  [extra: string]: unknown;
}

export interface TwitterUserRepliesMedia {
  /**
   * Pixel height of the media item, when the source reports it.
   */
  height?: number;
  /**
   * One of photo, video, or gif.
   */
  type: string;
  /**
   * Image URL. For a video or GIF this is the poster frame when the serving source gives one, otherwise the video file. X media URLs on pbs.twimg.com are publicly fetchable without authentication.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  /**
   * Pixel width of the media item, when the source reports it.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter User Replies (twitter.user_replies).
 */
export interface TwitterUserRepliesData {
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Replies the account wrote, newest first. Each is a reply by the account; a page can hold fewer posts than the source's page size when the source mixes in other posts, which are left out. Populated whenever the provider has data for the entity.
   */
  tweets: TwitterUserRepliesTweet[];
}

/**
 * Input for X / Twitter User Reposts (twitter.user_reposts).
 */
export interface TwitterUserRepostsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Twitter/X handle without the leading @.
   */
  handle: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterUserRepostsTweet {
  /**
   * Handle of the account that posted, or null when the serving source does not report it.
   */
  authorHandle?: string | null;
  /**
   * Numeric X user id of the account that posted, as a string, or null when the serving source does not report it.
   */
  authorId?: string | null;
  /**
   * Avatar image URL of the account that posted, or null when the serving source does not report it.
   */
  authorImage?: string | null;
  /**
   * Display name of the account that posted, or null when the serving source does not report it.
   */
  authorName?: string | null;
  /**
   * Number of bookmarks, or null when the serving source does not report it.
   */
  bookmarks?: number | null;
  /**
   * Id of the conversation the post belongs to, as a string, or null when the serving source does not report it.
   */
  conversationId?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * The post's numeric tweet ID, represented as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Whether X marks the post as pinned on the profile, or null when the serving source does not publish it.
   */
  isPinned?: boolean | null;
  /**
   * Whether X marks the record as a reply. Certified Posts-tab captures use this for self-thread continuations, or null when the serving source does not report it.
   */
  isReply?: boolean | null;
  /**
   * Language code reported for the post, when available, or null when the serving source does not report it.
   */
  lang?: string | null;
  /**
   * Number of likes, or null when the serving source does not report it.
   */
  likes?: number | null;
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none.
   */
  media?: TwitterUserRepostsMedia[];
  /**
   * Number of quote posts, or null when the serving source does not report it.
   */
  quotes?: number | null;
  /**
   * Number of replies, or null when the serving source does not report it.
   */
  replies?: number | null;
  /**
   * Id of the repost itself, as a string, or null when the serving source does not report it.
   */
  repostId?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) the account reposted the post. Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  repostedUtc?: number;
  /**
   * Number of reposts or retweets, or null when the serving source does not report it.
   */
  retweets?: number | null;
  /**
   * Client the post was sent from, e.g. "Twitter Web App", or null when the serving source does not report it.
   */
  source?: string | null;
  /**
   * The post text. Empty for media-only posts. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Canonical x.com URL of the post. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * Number of views, or null when the serving source does not report it.
   */
  views?: number | null;
  [extra: string]: unknown;
}

export interface TwitterUserRepostsMedia {
  /**
   * Pixel height of the media item, when the source reports it.
   */
  height?: number;
  /**
   * One of photo, video, or gif.
   */
  type: string;
  /**
   * Image URL. For a video or GIF this is the poster frame when the serving source gives one, otherwise the video file. X media URLs on pbs.twimg.com are publicly fetchable without authentication.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  /**
   * Pixel width of the media item, when the source reports it.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter User Reposts (twitter.user_reposts).
 */
export interface TwitterUserRepostsData {
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Posts the account reposted, newest repost first. Each record is the original post; repostedUtc says when the account reposted it. Populated whenever the provider has data for the entity.
   */
  tweets: TwitterUserRepostsTweet[];
}

/**
 * Input for X / Twitter User Subscriptions (twitter.user_subscriptions).
 */
export interface TwitterUserSubscriptionsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * The X (Twitter) username, without the @ prefix (e.g. nasa).
   */
  username: string;
}

export interface TwitterUserSubscriptionsItem {
  /**
   * URL of the account's profile image.
   */
  avatarUrl?: string;
  /**
   * The account's profile bio.
   */
  bio?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the account was created. Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * How many followers this account has.
   */
  followers?: number;
  /**
   * How many accounts this account follows.
   */
  following?: number;
  /**
   * Numeric X user id of the account, as a string.
   */
  id?: string;
  /**
   * The account's self-reported location (may be empty).
   */
  location?: string;
  /**
   * The account's display name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * The account's @ handle, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * Whether the account has a verified badge.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter User Subscriptions (twitter.user_subscriptions).
 */
export interface TwitterUserSubscriptionsData {
  /**
   * Creator accounts this account subscribes to. Empty when it subscribes to none.
   */
  items: TwitterUserSubscriptionsItem[];
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for X / Twitter User Tweets and Replies (twitter.user_tweets).
 */
export interface TwitterUserTweetsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Twitter/X handle without the leading @.
   */
  handle: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source usually serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `isPinned`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    | "inReplyToId"
    | "inReplyToUserId"
    | "inReplyToUsername"
    | "isPinned"
    | "media"
    | "quotedPost"
    | "retweetedPost"
    | "views"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TwitterUserTweetsTweet {
  /**
   * Handle of the account that posted.
   */
  authorHandle?: string;
  /**
   * Numeric X user id of the account that posted, as a string.
   */
  authorId?: string;
  /**
   * Avatar image URL of the account that posted.
   */
  authorImage?: string;
  /**
   * Display name of the account that posted.
   */
  authorName?: string;
  bookmarks: number;
  /**
   * Id of the conversation the post belongs to, as a string: on a reply, the id of the post the conversation started with. Null when the serving source does not report it.
   */
  conversationId?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Id of the post this post directly replies to, as a string, or null when the post is not a reply or the serving source does not report it.
   */
  inReplyToId?: string | null;
  /**
   * Numeric X user id of the account this post directly replies to, as a string, or null when the post is not a reply or the serving source does not report it.
   */
  inReplyToUserId?: string | null;
  /**
   * Username of the account this post directly replies to, without the @, or null when the post is not a reply or the serving source does not report it.
   */
  inReplyToUsername?: string | null;
  /**
   * Whether X marks the post as pinned on the profile, or null when the serving source does not publish it.
   */
  isPinned: boolean | null;
  isReply?: boolean;
  lang?: string;
  likes: number;
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none, and left out of the post when it has some but the serving source does not report them. An attachment the serving source returns with no image or video address is left out.
   */
  media?: TwitterUserTweetsMedia[];
  /**
   * The post this post quotes, with its id, url, text and author username, and, where the serving source reports them, its author's display name, creation time, engagement counts and media. Null when the post quotes nothing, when it is a retweet (the retweeted post's own quote is not repeated here), or when the serving source does not report the quoted post. Some sources report only its id and url, without its text or author; name quotedPost in requireFields to be served only by a source that reports all four.
   */
  quotedPost?: {
    /**
     * Display name of the account that posted the quoted post.
     */
    authorName?: string;
    /**
     * Username of the account that posted the quoted post, without the @.
     */
    authorUsername?: string;
    /**
     * Number of bookmarks of the quoted post.
     */
    bookmarks?: number;
    /**
     * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
     */
    createdUtc?: number;
    /**
     * Id of the quoted post, as a string.
     */
    id?: string;
    /**
     * Number of likes on the quoted post.
     */
    likes?: number;
    /**
     * Photo, video, and GIF attachments on the quoted post. Empty when it has none.
     */
    media?: TwitterUserTweetsMedia[];
    /**
     * Number of quote posts of the quoted post.
     */
    quotes?: number;
    /**
     * Number of replies to the quoted post.
     */
    replies?: number;
    /**
     * Number of reposts of the quoted post.
     */
    retweets?: number;
    /**
     * Text of the quoted post.
     */
    text?: string;
    /**
     * Link to the quoted post on X.
     */
    url?: string;
    /**
     * Number of views of the quoted post.
     */
    views?: number;
  } | null;
  quotes?: number;
  replies: number;
  /**
   * The post this post retweets, with its id, url, text and author username, and, where the serving source reports them, its author's display name, creation time, engagement counts and media. Null when the post is not a retweet or the serving source does not report the retweeted post. Some sources report only its id and url, without its text or author; name retweetedPost in requireFields to be served only by a source that reports all four. The post's own text is unchanged: on a retweet some sources give it as "RT @user: ...".
   */
  retweetedPost?: {
    /**
     * Display name of the account that posted the retweeted post.
     */
    authorName?: string;
    /**
     * Username of the account that posted the retweeted post, without the @.
     */
    authorUsername?: string;
    /**
     * Number of bookmarks of the retweeted post.
     */
    bookmarks?: number;
    /**
     * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
     */
    createdUtc?: number;
    /**
     * Id of the retweeted post, as a string.
     */
    id?: string;
    /**
     * Number of likes on the retweeted post.
     */
    likes?: number;
    /**
     * Photo, video, and GIF attachments on the retweeted post. Empty when it has none.
     */
    media?: TwitterUserTweetsMedia[];
    /**
     * Number of quote posts of the retweeted post.
     */
    quotes?: number;
    /**
     * Number of replies to the retweeted post.
     */
    replies?: number;
    /**
     * Number of reposts of the retweeted post.
     */
    retweets?: number;
    /**
     * Text of the retweeted post.
     */
    text?: string;
    /**
     * Link to the retweeted post on X.
     */
    url?: string;
    /**
     * Number of views of the retweeted post.
     */
    views?: number;
  } | null;
  retweets: number;
  /**
   * Client the post was sent from, e.g. "Twitter Web App".
   */
  source?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Number of views. Null when the serving source does not report it.
   */
  views: number | null;
  [extra: string]: unknown;
}

export interface TwitterUserTweetsMedia {
  height?: number;
  /**
   * One of photo, video, or gif.
   */
  type: string;
  /**
   * Image URL. For a video or GIF this is the poster/thumbnail frame. X media URLs on pbs.twimg.com are publicly fetchable without authentication; append ?name=orig for the full-resolution original.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of X / Twitter User Tweets and Replies (twitter.user_tweets).
 */
export interface TwitterUserTweetsData {
  /**
   * Opaque cursor for the next page when the selected lane supports pagination, otherwise null.
   */
  nextCursor?: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  tweets: TwitterUserTweetsTweet[];
}

/**
 * Typed methods for the twitter platform. Attached to the AnyAPI client as
 * `client.twitter`.
 */
export class TwitterNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * X / Twitter Account Status
   *
   * Check whether an X (Twitter) username belongs to an active account, a suspended one, or none at all (never created, deactivated or renamed), and whether an active account is protected, by username.
   *
   * @example
   * const res = await client.twitter.accountStatus({ username: "nasa" });
   */
  accountStatus(
    input: TwitterAccountStatusInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterAccountStatusData>> {
    return this._core.run("twitter.account_status", input, options);
  }

  /**
   * X / Twitter Affiliates
   *
   * List the accounts affiliated with an organization's X (Twitter) account, as shown on its Affiliates tab, with each account's bio, follower counts and verification. Follow nextCursor for more.
   *
   * @example
   * const res = await client.twitter.affiliates({ handle: "X" });
   */
  affiliates(
    input: TwitterAffiliatesInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterAffiliatesData>> {
    return this._core.run("twitter.affiliates", input, options);
  }

  /**
   * Iterate every result of X / Twitter Affiliates across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterAffiliates(
    input: TwitterAffiliatesInput,
    options?: RequestOptions,
  ): Paginator<TwitterAffiliatesItem, RunResult<TwitterAffiliatesData>> {
    return paginate<TwitterAffiliatesItem, RunResult<TwitterAffiliatesData>>(
      this._core,
      "twitter.affiliates",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * X / Twitter Article
   *
   * Get a public X long-form article from its wrapper post URL, including its author, engagement, cover image, and structured content blocks.
   *
   * @example
   * const res = await client.twitter.article({ url: "https://x.com/Decentralisedco/status/1905545699552375179" });
   */
  article(
    input: TwitterArticleInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterArticleData>> {
    return this._core.run("twitter.article", input, options);
  }

  /**
   * Twitter Community
   *
   * Fetch a Twitter/X community's public details (name, description, member count, join policy) by URL.
   *
   * @example
   * const res = await client.twitter.community({ url: "https://x.com/i/communities/1926186499399139650" });
   */
  community(
    input: TwitterCommunityInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterCommunityData>> {
    return this._core.run("twitter.community", input, options);
  }

  /**
   * X / Twitter Community Media
   *
   * Fetch the Media tab of a public X (Twitter) community by its URL, as X shows it: posts with photos, videos or GIFs, plus posts whose only media is a link preview card, which come back with an empty media list. Cursor pagination.
   *
   * @example
   * const res = await client.twitter.communityMedia({ url: "https://x.com/i/communities/1926186499399139650" });
   */
  communityMedia(
    input: TwitterCommunityMediaInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterCommunityMediaData>> {
    return this._core.run("twitter.community_media", input, options);
  }

  /**
   * Iterate every result of X / Twitter Community Media across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterCommunityMedia(
    input: TwitterCommunityMediaInput,
    options?: RequestOptions,
  ): Paginator<
    TwitterCommunityMediaTweet,
    RunResult<TwitterCommunityMediaData>
  > {
    return paginate<
      TwitterCommunityMediaTweet,
      RunResult<TwitterCommunityMediaData>
    >(
      this._core,
      "twitter.community_media",
      input as unknown as Record<string, unknown>,
      "tweets",
      false,
      options,
    );
  }

  /**
   * X / Twitter Community Members
   *
   * Fetch the members of a public X (Twitter) community by its URL, with cursor pagination. Each call returns one full page of accounts; follow nextCursor for more.
   *
   * @example
   * const res = await client.twitter.communityMembers({ url: "https://x.com/i/communities/1926186499399139650" });
   */
  communityMembers(
    input: TwitterCommunityMembersInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterCommunityMembersData>> {
    return this._core.run("twitter.community_members", input, options);
  }

  /**
   * Iterate every result of X / Twitter Community Members across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterCommunityMembers(
    input: TwitterCommunityMembersInput,
    options?: RequestOptions,
  ): Paginator<
    TwitterCommunityMembersItem,
    RunResult<TwitterCommunityMembersData>
  > {
    return paginate<
      TwitterCommunityMembersItem,
      RunResult<TwitterCommunityMembersData>
    >(
      this._core,
      "twitter.community_members",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * X / Twitter Community Moderators
   *
   * Fetch the moderators of a public X (Twitter) community by its URL, with cursor pagination. Each call returns one full page of accounts; follow nextCursor for more.
   *
   * @example
   * const res = await client.twitter.communityModerators({ url: "https://x.com/i/communities/1926186499399139650" });
   */
  communityModerators(
    input: TwitterCommunityModeratorsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterCommunityModeratorsData>> {
    return this._core.run("twitter.community_moderators", input, options);
  }

  /**
   * Iterate every result of X / Twitter Community Moderators across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterCommunityModerators(
    input: TwitterCommunityModeratorsInput,
    options?: RequestOptions,
  ): Paginator<
    TwitterCommunityModeratorsItem,
    RunResult<TwitterCommunityModeratorsData>
  > {
    return paginate<
      TwitterCommunityModeratorsItem,
      RunResult<TwitterCommunityModeratorsData>
    >(
      this._core,
      "twitter.community_moderators",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * X / Twitter Community Note
   *
   * Read the community note X shows on any public X (Twitter) post, by post URL: whether the post carries a note, the note's text, and the full links the note cites.
   *
   * @example
   * const res = await client.twitter.communityNotes({ url: "https://x.com/Polymarket/status/2127786720607265240" });
   */
  communityNotes(
    input: TwitterCommunityNotesInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterCommunityNotesData>> {
    return this._core.run("twitter.community_notes", input, options);
  }

  /**
   * Twitter Community Tweets
   *
   * List tweets posted in a Twitter/X community by URL: top tweets by default, or the newest with sort=latest.
   *
   * @example
   * const res = await client.twitter.communityTweets({ url: "https://x.com/i/communities/1926186499399139650" });
   */
  communityTweets(
    input: TwitterCommunityTweetsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterCommunityTweetsData>> {
    return this._core.run("twitter.community_tweets", input, options);
  }

  /**
   * X / Twitter Follow Relationship
   *
   * Check whether one public X (Twitter) account follows another and whether the other follows it back, by the two usernames.
   *
   * @example
   * const res = await client.twitter.followRelationship({ sourceUsername: "elonmusk", targetUsername: "nasa" });
   */
  followRelationship(
    input: TwitterFollowRelationshipInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterFollowRelationshipData>> {
    return this._core.run("twitter.follow_relationship", input, options);
  }

  /**
   * X / Twitter Follower IDs
   *
   * List the numeric X user ids of the accounts that follow a public X (Twitter) account, by username: ids only, up to 5,000 per call, with cursor pagination. For names and handles use twitter.followers.
   *
   * @example
   * const res = await client.twitter.followerIds({ username: "nasa" });
   */
  followerIds(
    input: TwitterFollowerIdsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterFollowerIdsData>> {
    return this._core.run("twitter.follower_ids", input, options);
  }

  /**
   * Iterate every result of X / Twitter Follower IDs across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterFollowerIds(
    input: TwitterFollowerIdsInput,
    options?: RequestOptions,
  ): Paginator<string, RunResult<TwitterFollowerIdsData>> {
    return paginate<string, RunResult<TwitterFollowerIdsData>>(
      this._core,
      "twitter.follower_ids",
      input as unknown as Record<string, unknown>,
      "ids",
      false,
      options,
    );
  }

  /**
   * X / Twitter Followers
   *
   * Fetch the follower list of any public X (Twitter) account by username with cursor pagination. Limit is a per-page maximum and a native page holds up to 200 accounts; follow the response's nextCursor for more.
   *
   * @example
   * const res = await client.twitter.followers({ username: "nasa", limit: 200 });
   */
  followers(
    input: TwitterFollowersInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterFollowersData>> {
    return this._core.run("twitter.followers", input, options);
  }

  /**
   * Iterate every result of X / Twitter Followers across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterFollowers(
    input: TwitterFollowersInput,
    options?: RequestOptions,
  ): Paginator<TwitterFollowersItem, RunResult<TwitterFollowersData>> {
    return paginate<TwitterFollowersItem, RunResult<TwitterFollowersData>>(
      this._core,
      "twitter.followers",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * X / Twitter Following
   *
   * List the accounts a public X (Twitter) account follows by username with cursor pagination. Limit is a per-page maximum; follow the response's nextCursor for more.
   *
   * @example
   * const res = await client.twitter.following({ username: "nasa", limit: 200 });
   */
  following(
    input: TwitterFollowingInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterFollowingData>> {
    return this._core.run("twitter.following", input, options);
  }

  /**
   * Iterate every result of X / Twitter Following across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterFollowing(
    input: TwitterFollowingInput,
    options?: RequestOptions,
  ): Paginator<TwitterFollowingItem, RunResult<TwitterFollowingData>> {
    return paginate<TwitterFollowingItem, RunResult<TwitterFollowingData>>(
      this._core,
      "twitter.following",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * X / Twitter Following IDs
   *
   * List the numeric X user ids of the accounts followed by a public X (Twitter) account, by username: ids only, up to 5,000 per call, with cursor pagination. For names and handles use twitter.following.
   *
   * @example
   * const res = await client.twitter.followingIds({ username: "nasa" });
   */
  followingIds(
    input: TwitterFollowingIdsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterFollowingIdsData>> {
    return this._core.run("twitter.following_ids", input, options);
  }

  /**
   * Iterate every result of X / Twitter Following IDs across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterFollowingIds(
    input: TwitterFollowingIdsInput,
    options?: RequestOptions,
  ): Paginator<string, RunResult<TwitterFollowingIdsData>> {
    return paginate<string, RunResult<TwitterFollowingIdsData>>(
      this._core,
      "twitter.following_ids",
      input as unknown as Record<string, unknown>,
      "ids",
      false,
      options,
    );
  }

  /**
   * X / Twitter Hashflags
   *
   * List X (Twitter) hashflags: the branded hashtags that show a custom emoji next to them, each with its emoji image and the dates it is active.
   *
   * @example
   * const res = await client.twitter.hashflags({});
   */
  hashflags(
    input: TwitterHashflagsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterHashflagsData>> {
    return this._core.run("twitter.hashflags", input, options);
  }

  /**
   * X / Twitter Hidden Replies
   *
   * List the replies the author of any public X (Twitter) post has hidden, by post URL, as structured records: author, text, and engagement, with cursor pagination. A post with no hidden replies returns an empty list.
   *
   * @example
   * const res = await client.twitter.hiddenReplies({ url: "https://x.com/Starbucks/status/1887644358511321371" });
   */
  hiddenReplies(
    input: TwitterHiddenRepliesInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterHiddenRepliesData>> {
    return this._core.run("twitter.hidden_replies", input, options);
  }

  /**
   * Iterate every result of X / Twitter Hidden Replies across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterHiddenReplies(
    input: TwitterHiddenRepliesInput,
    options?: RequestOptions,
  ): Paginator<TwitterHiddenRepliesItem, RunResult<TwitterHiddenRepliesData>> {
    return paginate<
      TwitterHiddenRepliesItem,
      RunResult<TwitterHiddenRepliesData>
    >(
      this._core,
      "twitter.hidden_replies",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * X / Twitter Highlights
   *
   * Get the posts an X (Twitter) account has added to the Highlights tab of its profile, newest first, with engagement and media. Highlights are an X Premium feature, so most accounts have none. Follow nextCursor for more.
   *
   * @example
   * const res = await client.twitter.highlights({ handle: "X" });
   */
  highlights(
    input: TwitterHighlightsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterHighlightsData>> {
    return this._core.run("twitter.highlights", input, options);
  }

  /**
   * Iterate every result of X / Twitter Highlights across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterHighlights(
    input: TwitterHighlightsInput,
    options?: RequestOptions,
  ): Paginator<TwitterHighlightsTweet, RunResult<TwitterHighlightsData>> {
    return paginate<TwitterHighlightsTweet, RunResult<TwitterHighlightsData>>(
      this._core,
      "twitter.highlights",
      input as unknown as Record<string, unknown>,
      "tweets",
      false,
      options,
    );
  }

  /**
   * X / Twitter Job
   *
   * Get one job listing posted on X (Twitter) by URL or id: title, full description, location and work arrangement, team, the employer's apply link, and the company and account that posted it.
   *
   * @example
   * const res = await client.twitter.job({ url: "https://x.com/i/jobs/1914529810732474369" });
   */
  job(
    input: TwitterJobInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterJobData>> {
    return this._core.run("twitter.job", input, options);
  }

  /**
   * X / Twitter List
   *
   * Fetch one public X (Twitter) list by its numeric id: name, description, owner, member count and follower count.
   *
   * @example
   * const res = await client.twitter.list({ listId: "1585430245762441216" });
   */
  list(
    input: TwitterListInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterListData>> {
    return this._core.run("twitter.list", input, options);
  }

  /**
   * X / Twitter List Followers
   *
   * Fetch the followers of a public X (Twitter) list by its numeric id, with cursor pagination. Each call returns one full page of accounts; follow nextCursor for more.
   *
   * @example
   * const res = await client.twitter.listFollowers({ listId: "1585430245762441216" });
   */
  listFollowers(
    input: TwitterListFollowersInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterListFollowersData>> {
    return this._core.run("twitter.list_followers", input, options);
  }

  /**
   * Iterate every result of X / Twitter List Followers across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterListFollowers(
    input: TwitterListFollowersInput,
    options?: RequestOptions,
  ): Paginator<TwitterListFollowersItem, RunResult<TwitterListFollowersData>> {
    return paginate<
      TwitterListFollowersItem,
      RunResult<TwitterListFollowersData>
    >(
      this._core,
      "twitter.list_followers",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * X / Twitter List Members
   *
   * Fetch the members of a public X (Twitter) list by its numeric id, with cursor pagination. Each call returns one full page of accounts; follow nextCursor for more.
   *
   * @example
   * const res = await client.twitter.listMembers({ listId: "1585430245762441216" });
   */
  listMembers(
    input: TwitterListMembersInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterListMembersData>> {
    return this._core.run("twitter.list_members", input, options);
  }

  /**
   * Iterate every result of X / Twitter List Members across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterListMembers(
    input: TwitterListMembersInput,
    options?: RequestOptions,
  ): Paginator<TwitterListMembersItem, RunResult<TwitterListMembersData>> {
    return paginate<TwitterListMembersItem, RunResult<TwitterListMembersData>>(
      this._core,
      "twitter.list_members",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * X / Twitter List Tweets
   *
   * Fetch the timeline of a public X (Twitter) list by its numeric id: the newest posts from the list's members, with cursor pagination. Each call returns one full page; follow nextCursor for more.
   *
   * @example
   * const res = await client.twitter.listTweets({ listId: "1585430245762441216" });
   */
  listTweets(
    input: TwitterListTweetsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterListTweetsData>> {
    return this._core.run("twitter.list_tweets", input, options);
  }

  /**
   * Iterate every result of X / Twitter List Tweets across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterListTweets(
    input: TwitterListTweetsInput,
    options?: RequestOptions,
  ): Paginator<TwitterListTweetsTweet, RunResult<TwitterListTweetsData>> {
    return paginate<TwitterListTweetsTweet, RunResult<TwitterListTweetsData>>(
      this._core,
      "twitter.list_tweets",
      input as unknown as Record<string, unknown>,
      "tweets",
      false,
      options,
    );
  }

  /**
   * X / Twitter Live Status
   *
   * Check whether a public X (Twitter) account is broadcasting live right now, by username, with the live broadcast's id, start time and viewer count when it is.
   *
   * @example
   * const res = await client.twitter.liveStatus({ username: "TRTWorld" });
   */
  liveStatus(
    input: TwitterLiveStatusInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterLiveStatusData>> {
    return this._core.run("twitter.live_status", input, options);
  }

  /**
   * X / Twitter Place
   *
   * Get one X (Twitter) place by its place id: name, full name, place type, country and center coordinates.
   *
   * @example
   * const res = await client.twitter.place({ placeId: "09f6a7707f18e0b1" });
   */
  place(
    input: TwitterPlaceInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterPlaceData>> {
    return this._core.run("twitter.place", input, options);
  }

  /**
   * X / Twitter Place Search
   *
   * Search X (Twitter) places by name: the cities, regions, countries and points of interest X tags posts with, each with its place id, full name, type, country and center coordinates.
   *
   * @example
   * const res = await client.twitter.places({ query: "Paris" });
   */
  places(
    input: TwitterPlacesInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterPlacesData>> {
    return this._core.run("twitter.places", input, options);
  }

  /**
   * Twitter Profile
   *
   * Fetch a Twitter/X account's public profile (followers, tweets, bio, verification) by handle.
   *
   * @example
   * const res = await client.twitter.profile({ handle: "nasa" });
   */
  profile(
    input: TwitterProfileInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterProfileData>> {
    return this._core.run("twitter.profile", input, options);
  }

  /**
   * X / Twitter Profile About
   *
   * Get the About this account page of an X (Twitter) account: the country or region it is based in, where it was created, how many times it changed its username and when, and since when it has been verified.
   *
   * @example
   * const res = await client.twitter.profileAbout({ handle: "levelsio" });
   */
  profileAbout(
    input: TwitterProfileAboutInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterProfileAboutData>> {
    return this._core.run("twitter.profile_about", input, options);
  }

  /**
   * X / Twitter Post Quotes
   *
   * List the quote posts of any public X (Twitter) post, by post URL, as structured records: author, text, and engagement, with cursor pagination. Each call returns one page; follow nextCursor for more.
   *
   * @example
   * const res = await client.twitter.quotes({ url: "https://x.com/NASA/status/2128596701346767117" });
   */
  quotes(
    input: TwitterQuotesInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterQuotesData>> {
    return this._core.run("twitter.quotes", input, options);
  }

  /**
   * Iterate every result of X / Twitter Post Quotes across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterQuotes(
    input: TwitterQuotesInput,
    options?: RequestOptions,
  ): Paginator<TwitterQuotesItem, RunResult<TwitterQuotesData>> {
    return paginate<TwitterQuotesItem, RunResult<TwitterQuotesData>>(
      this._core,
      "twitter.quotes",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * X / Twitter Post Replies
   *
   * Fetch the replies to any X (Twitter) post URL as structured records: author, text, and engagement. An empty result is valid and does not assert whether the target post exists.
   *
   * @example
   * const res = await client.twitter.replies({ url: "https://x.com/jack/status/20" });
   */
  replies(
    input: TwitterRepliesInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterRepliesData>> {
    return this._core.run("twitter.replies", input, options);
  }

  /**
   * Iterate every result of X / Twitter Post Replies across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterReplies(
    input: TwitterRepliesInput,
    options?: RequestOptions,
  ): Paginator<TwitterRepliesItem, RunResult<TwitterRepliesData>> {
    return paginate<TwitterRepliesItem, RunResult<TwitterRepliesData>>(
      this._core,
      "twitter.replies",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * X / Twitter Post Reposters
   *
   * List the accounts that reposted (retweeted) any public X (Twitter) post, by post URL, with cursor pagination. Each call returns one page of accounts; follow nextCursor for more. X shows only part of a large repost list.
   *
   * @example
   * const res = await client.twitter.retweeters({ url: "https://x.com/NASA/status/2128596701346767117" });
   */
  retweeters(
    input: TwitterRetweetersInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterRetweetersData>> {
    return this._core.run("twitter.retweeters", input, options);
  }

  /**
   * Iterate every result of X / Twitter Post Reposters across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterRetweeters(
    input: TwitterRetweetersInput,
    options?: RequestOptions,
  ): Paginator<TwitterRetweetersItem, RunResult<TwitterRetweetersData>> {
    return paginate<TwitterRetweetersItem, RunResult<TwitterRetweetersData>>(
      this._core,
      "twitter.retweeters",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * X / Twitter Search
   *
   * Search X (Twitter) with full advanced-search syntax (operators like from:, since:, until:, min_faves: work inline in the query) and get structured tweets with text, author, engagement, and cursor pagination. Every call returns one full native page of about 20 tweets; follow nextCursor for more.
   *
   * @example
   * const res = await client.twitter.search({ query: "openai" });
   */
  search(
    input: TwitterSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterSearchData>> {
    return this._core.run("twitter.search", input, options);
  }

  /**
   * Iterate every result of X / Twitter Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearch(
    input: TwitterSearchInput,
    options?: RequestOptions,
  ): Paginator<TwitterSearchItem, RunResult<TwitterSearchData>> {
    return paginate<TwitterSearchItem, RunResult<TwitterSearchData>>(
      this._core,
      "twitter.search",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * X / Twitter Community Search
   *
   * Search X (Twitter) communities by keyword and get their id, name, topic, and member count with cursor pagination. This is how you find a community URL to pass to twitter.community or twitter.community_tweets.
   *
   * @example
   * const res = await client.twitter.searchCommunities({ query: "artificial intelligence" });
   */
  searchCommunities(
    input: TwitterSearchCommunitiesInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterSearchCommunitiesData>> {
    return this._core.run("twitter.search_communities", input, options);
  }

  /**
   * Iterate every result of X / Twitter Community Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchCommunities(
    input: TwitterSearchCommunitiesInput,
    options?: RequestOptions,
  ): Paginator<
    TwitterSearchCommunitiesCommunitie,
    RunResult<TwitterSearchCommunitiesData>
  > {
    return paginate<
      TwitterSearchCommunitiesCommunitie,
      RunResult<TwitterSearchCommunitiesData>
    >(
      this._core,
      "twitter.search_communities",
      input as unknown as Record<string, unknown>,
      "communities",
      false,
      options,
    );
  }

  /**
   * X / Twitter Search Lists
   *
   * Search public X (Twitter) lists by keyword, with cursor pagination: each match's name, description, owner, member count and follower count.
   *
   * @example
   * const res = await client.twitter.searchLists({ query: "AI" });
   */
  searchLists(
    input: TwitterSearchListsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterSearchListsData>> {
    return this._core.run("twitter.search_lists", input, options);
  }

  /**
   * Iterate every result of X / Twitter Search Lists across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchLists(
    input: TwitterSearchListsInput,
    options?: RequestOptions,
  ): Paginator<TwitterSearchListsItem, RunResult<TwitterSearchListsData>> {
    return paginate<TwitterSearchListsItem, RunResult<TwitterSearchListsData>>(
      this._core,
      "twitter.search_lists",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * X / Twitter User Search
   *
   * Search X (Twitter) accounts by keyword - the People tab of X search. Matches handles, display names, and profile bios, and returns normalized profile records with follower, following, and post counts plus cursor pagination. Use twitter.search for posts.
   *
   * @example
   * const res = await client.twitter.searchUsers({ query: "ai agents" });
   */
  searchUsers(
    input: TwitterSearchUsersInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterSearchUsersData>> {
    return this._core.run("twitter.search_users", input, options);
  }

  /**
   * Iterate every result of X / Twitter User Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchUsers(
    input: TwitterSearchUsersInput,
    options?: RequestOptions,
  ): Paginator<TwitterSearchUsersUser, RunResult<TwitterSearchUsersData>> {
    return paginate<TwitterSearchUsersUser, RunResult<TwitterSearchUsersData>>(
      this._core,
      "twitter.search_users",
      input as unknown as Record<string, unknown>,
      "users",
      false,
      options,
    );
  }

  /**
   * X / Twitter Similar Accounts
   *
   * List the accounts X recommends as similar to a public X (Twitter) account, by username. One page of usually 10 to 20 accounts; X lists none for some accounts, which returns an empty list.
   *
   * @example
   * const res = await client.twitter.similarAccounts({ username: "nasa" });
   */
  similarAccounts(
    input: TwitterSimilarAccountsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterSimilarAccountsData>> {
    return this._core.run("twitter.similar_accounts", input, options);
  }

  /**
   * X / Twitter Space
   *
   * Get one X (Twitter) Space by URL or id: its title, state, host, start, end and scheduled times, live listener and replay counts, whether a replay is available, and the admins and speakers on stage.
   *
   * @example
   * const res = await client.twitter.space({ url: "https://x.com/i/spaces/1OyKAVveDNnGb" });
   */
  space(
    input: TwitterSpaceInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterSpaceData>> {
    return this._core.run("twitter.space", input, options);
  }

  /**
   * X / Twitter Tweet Thread
   *
   * Resolve the linear self-thread containing an X (Twitter) post, from its root through the author's linked continuations. This excludes replies from other users.
   *
   * @example
   * const res = await client.twitter.thread({ url: "https://x.com/SpaceX/status/1732824684683784516" });
   */
  thread(
    input: TwitterThreadInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterThreadData>> {
    return this._core.run("twitter.thread", input, options);
  }

  /**
   * X / Twitter Trend Locations
   *
   * List every place X (Twitter) publishes trends for, worldwide, by country and by city, each with its X location id (WOEID); pass a location name to twitter.trends as its location.
   *
   * @example
   * const res = await client.twitter.trendLocations({});
   */
  trendLocations(
    input: TwitterTrendLocationsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterTrendLocationsData>> {
    return this._core.run("twitter.trend_locations", input, options);
  }

  /**
   * X / Twitter Trends
   *
   * Get current X (Twitter) trends for worldwide, a country, or a city in X ranking order, including the resolved location.
   *
   * @example
   * const res = await client.twitter.trends({ limit: 10, location: "US" });
   */
  trends(
    input: TwitterTrendsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterTrendsData>> {
    return this._core.run("twitter.trends", input, options);
  }

  /**
   * Twitter Tweet
   *
   * Fetch a single Twitter/X tweet by URL with its full text and engagement counts (likes, retweets, replies, quotes, bookmarks, views).
   *
   * @example
   * const res = await client.twitter.tweet({ url: "https://x.com/SpaceX/status/1732824684683784516" });
   */
  tweet(
    input: TwitterTweetInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterTweetData>> {
    return this._core.run("twitter.tweet", input, options);
  }

  /**
   * Twitter Tweet Transcript
   *
   * Extract the spoken transcript from a Twitter/X video tweet by URL, for videos of up to two minutes. A longer video can come back not found with reason too_long.
   *
   * @example
   * const res = await client.twitter.tweetTranscript({ url: "https://x.com/TheoVon/status/1916982720317821050" });
   */
  tweetTranscript(
    input: TwitterTweetTranscriptInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterTweetTranscriptData>> {
    return this._core.run("twitter.tweet_transcript", input, options);
  }

  /**
   * X / Twitter User Articles
   *
   * List the long-form X Articles an X (Twitter) account has published, newest first: each article's title, preview text and id with the post that published it and its engagement. Follow nextCursor for more.
   *
   * @example
   * const res = await client.twitter.userArticles({ handle: "satyanadella" });
   */
  userArticles(
    input: TwitterUserArticlesInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterUserArticlesData>> {
    return this._core.run("twitter.user_articles", input, options);
  }

  /**
   * Iterate every result of X / Twitter User Articles across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterUserArticles(
    input: TwitterUserArticlesInput,
    options?: RequestOptions,
  ): Paginator<TwitterUserArticlesTweet, RunResult<TwitterUserArticlesData>> {
    return paginate<
      TwitterUserArticlesTweet,
      RunResult<TwitterUserArticlesData>
    >(
      this._core,
      "twitter.user_articles",
      input as unknown as Record<string, unknown>,
      "tweets",
      false,
      options,
    );
  }

  /**
   * X / Twitter User Lists
   *
   * Fetch the public X (Twitter) lists an account owns, or the lists it has been added to as a member, with cursor pagination.
   *
   * @example
   * const res = await client.twitter.userLists({ username: "swyx", type: "owned" });
   */
  userLists(
    input: TwitterUserListsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterUserListsData>> {
    return this._core.run("twitter.user_lists", input, options);
  }

  /**
   * Iterate every result of X / Twitter User Lists across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterUserLists(
    input: TwitterUserListsInput,
    options?: RequestOptions,
  ): Paginator<TwitterUserListsItem, RunResult<TwitterUserListsData>> {
    return paginate<TwitterUserListsItem, RunResult<TwitterUserListsData>>(
      this._core,
      "twitter.user_lists",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * X / Twitter User Media
   *
   * Get the posts with photos or videos from an X (Twitter) account's Media tab, with each attachment's image and video links, engagement, and cursor pagination.
   *
   * @example
   * const res = await client.twitter.userMedia({ handle: "NASA" });
   */
  userMedia(
    input: TwitterUserMediaInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterUserMediaData>> {
    return this._core.run("twitter.user_media", input, options);
  }

  /**
   * Iterate every result of X / Twitter User Media across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterUserMedia(
    input: TwitterUserMediaInput,
    options?: RequestOptions,
  ): Paginator<TwitterUserMediaTweet, RunResult<TwitterUserMediaData>> {
    return paginate<TwitterUserMediaTweet, RunResult<TwitterUserMediaData>>(
      this._core,
      "twitter.user_media",
      input as unknown as Record<string, unknown>,
      "tweets",
      false,
      options,
    );
  }

  /**
   * X / Twitter User Posts
   *
   * Get an X (Twitter) account's profile Posts-tab timeline by handle. Results follow profile order: a pinned post may appear first, followed by otherwise reverse-chronological authored posts, reposts, quotes, and self-thread continuations.
   *
   * @example
   * const res = await client.twitter.userPosts({ handle: "levelsio" });
   */
  userPosts(
    input: TwitterUserPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterUserPostsData>> {
    return this._core.run("twitter.user_posts", input, options);
  }

  /**
   * Iterate every result of X / Twitter User Posts across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterUserPosts(
    input: TwitterUserPostsInput,
    options?: RequestOptions,
  ): Paginator<TwitterUserPostsTweet, RunResult<TwitterUserPostsData>> {
    return paginate<TwitterUserPostsTweet, RunResult<TwitterUserPostsData>>(
      this._core,
      "twitter.user_posts",
      input as unknown as Record<string, unknown>,
      "tweets",
      false,
      options,
    );
  }

  /**
   * X / Twitter User Replies
   *
   * Get the replies an X (Twitter) account wrote to other posts, newest first, with engagement, the conversation each belongs to, and cursor pagination. Only replies are returned: the account's standalone posts and the posts it answered are left out.
   *
   * @example
   * const res = await client.twitter.userReplies({ handle: "levelsio" });
   */
  userReplies(
    input: TwitterUserRepliesInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterUserRepliesData>> {
    return this._core.run("twitter.user_replies", input, options);
  }

  /**
   * Iterate every result of X / Twitter User Replies across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterUserReplies(
    input: TwitterUserRepliesInput,
    options?: RequestOptions,
  ): Paginator<TwitterUserRepliesTweet, RunResult<TwitterUserRepliesData>> {
    return paginate<TwitterUserRepliesTweet, RunResult<TwitterUserRepliesData>>(
      this._core,
      "twitter.user_replies",
      input as unknown as Record<string, unknown>,
      "tweets",
      false,
      options,
    );
  }

  /**
   * X / Twitter User Reposts
   *
   * Get the posts an X (Twitter) account reposted, newest repost first: each original post with its author, text, engagement and media, plus when the account reposted it. Follow nextCursor for more.
   *
   * @example
   * const res = await client.twitter.userReposts({ handle: "elonmusk" });
   */
  userReposts(
    input: TwitterUserRepostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterUserRepostsData>> {
    return this._core.run("twitter.user_reposts", input, options);
  }

  /**
   * Iterate every result of X / Twitter User Reposts across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterUserReposts(
    input: TwitterUserRepostsInput,
    options?: RequestOptions,
  ): Paginator<TwitterUserRepostsTweet, RunResult<TwitterUserRepostsData>> {
    return paginate<TwitterUserRepostsTweet, RunResult<TwitterUserRepostsData>>(
      this._core,
      "twitter.user_reposts",
      input as unknown as Record<string, unknown>,
      "tweets",
      false,
      options,
    );
  }

  /**
   * X / Twitter User Subscriptions
   *
   * List the creators a public X (Twitter) account pays to subscribe to (X Subscriptions, formerly Super Follows), by username, with cursor pagination. An account that subscribes to nobody returns an empty list.
   *
   * @example
   * const res = await client.twitter.userSubscriptions({ username: "BillyM2k" });
   */
  userSubscriptions(
    input: TwitterUserSubscriptionsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterUserSubscriptionsData>> {
    return this._core.run("twitter.user_subscriptions", input, options);
  }

  /**
   * Iterate every result of X / Twitter User Subscriptions across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterUserSubscriptions(
    input: TwitterUserSubscriptionsInput,
    options?: RequestOptions,
  ): Paginator<
    TwitterUserSubscriptionsItem,
    RunResult<TwitterUserSubscriptionsData>
  > {
    return paginate<
      TwitterUserSubscriptionsItem,
      RunResult<TwitterUserSubscriptionsData>
    >(
      this._core,
      "twitter.user_subscriptions",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * X / Twitter User Tweets and Replies
   *
   * Get the tweets and replies authored by an X (Twitter) account, with engagement, views, language, and cursor pagination. Every call returns one full native page of about 20 tweets; follow nextCursor for more.
   *
   * @example
   * const res = await client.twitter.userTweets({ handle: "levelsio" });
   */
  userTweets(
    input: TwitterUserTweetsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitterUserTweetsData>> {
    return this._core.run("twitter.user_tweets", input, options);
  }

  /**
   * Iterate every result of X / Twitter User Tweets and Replies across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterUserTweets(
    input: TwitterUserTweetsInput,
    options?: RequestOptions,
  ): Paginator<TwitterUserTweetsTweet, RunResult<TwitterUserTweetsData>> {
    return paginate<TwitterUserTweetsTweet, RunResult<TwitterUserTweetsData>>(
      this._core,
      "twitter.user_tweets",
      input as unknown as Record<string, unknown>,
      "tweets",
      false,
      options,
    );
  }
}
