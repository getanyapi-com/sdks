// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for TikTok Ad Library Ad (tiktok.ad_library_ad).
 */
export interface TiktokAdLibraryAdInput {
  /**
   * ID or link of the ad: a Creative Center Top Ads ad (19 digits, e.g. 7184210176052101121) or an Ads Library ad (16 digits, e.g. 1823872659482674). Likes, comments, shares, CTR and cost exist only for Creative Center ads and are 0 for Ads Library ads.
   */
  adId: string;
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

/**
 * The `data` payload of TikTok Ad Library Ad (tiktok.ad_library_ad).
 */
export interface TiktokAdLibraryAdData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  adId: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  adTitle: string;
  brandName: string;
  comments: number;
  cost: number;
  /**
   * Countries the ad ran in, as two-letter country codes. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  countries?: string[];
  /**
   * Populated whenever the provider has data for the entity.
   */
  coverUrl: string;
  ctr: number;
  /**
   * Ad creative duration in seconds.
   */
  durationSeconds?: number;
  /**
   * Pixel height of the ad video.
   */
  height?: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  industry: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  landingPage: string;
  likes: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  objective: string;
  shares: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  videoUrl: string;
  /**
   * Pixel width of the ad video.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * Input for TikTok Ad Library Search (tiktok.ad_library_search).
 */
export interface TiktokAdLibrarySearchInput {
  /**
   * Advertiser name to list ads for (e.g. Spotify). Provide advertiserName or query, never both.
   */
  advertiserName?: string;
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque cursor from a previous response's nextCursor. Omit it for the first page.
   */
  cursor?: string;
  /**
   * Number of days of library history to search, from 1 to 365.
   * Range: minimum 1, maximum 365.
   */
  days?: number;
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
   * Keyword to search ad titles and content (e.g. spotify). Provide query or advertiserName, never both.
   */
  query?: string;
  /**
   * Two-letter region code for TikTok's Commercial Content Library, such as DE, FR, GB or IT. Each region holds a different set of ads. Omit it to take the library's own default region, DE. Coverage is the EU and EEA; a non-EU code such as US is not served.
   */
  region?: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `status`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on an ad that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: ("format" | "status" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokAdLibrarySearchAd {
  /**
   * TikTok ad id. Populated whenever the provider has data for the entity.
   */
  adId: string;
  /**
   * Ad title as shown in TikTok's ad library. Populated whenever the provider has data for the entity.
   */
  adTitle: string;
  /**
   * Advertiser name on the ad.
   */
  brandName: string;
  /**
   * Cover image URL of the ad's first video. Populated whenever the provider has data for the entity.
   */
  coverUrl: string;
  /**
   * Audience size band TikTok publishes for the ad, for example "100K-200K".
   */
  estimatedAudience: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) when TikTok first showed the ad. Multiply by 1000 for a JS Date in milliseconds.
   */
  firstShownUtc?: number;
  /**
   * TikTok's creative format code for the ad, as the ad library reports it. Null when the serving source does not report it.
   */
  format?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) when TikTok last showed the ad. Multiply by 1000 for a JS Date in milliseconds.
   */
  lastShownUtc?: number;
  /**
   * TikTok's audit status code for the ad, as the ad library reports it. Null when the serving source does not report it.
   */
  status?: string | null;
  /**
   * Link to the ad's detail page in TikTok's public Ads Library.
   */
  url?: string;
  /**
   * Playable URL of the ad's first video. Populated whenever the provider has data for the entity.
   */
  videoUrl: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Ad Library Search (tiktok.ad_library_search).
 */
export interface TiktokAdLibrarySearchData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  ads: TiktokAdLibrarySearchAd[];
  hasMore: boolean;
  /**
   * Opaque cursor for the next page of ads, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  total: number;
}

/**
 * Input for TikTok Ad Transparency Search (tiktok.ad_transparency_search).
 */
export interface TiktokAdTransparencySearchInput {
  /**
   * TikTok Commercial Content Library advertiser ID. Provide advertiserId or query.
   */
  advertiserId?: string;
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Search cursor from a previous response's nextCursor.
   */
  cursor?: string;
  /**
   * Number of days of Commercial Content Library history to search, from 1 to 365. Defaults to 30.
   * Range: minimum 1, maximum 365.
   * Default: 30.
   */
  days?: number;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Maximum number of ads to return, from 1 to 50. Defaults to 50. TikTok's library gives at most 12 ads per page, so one call returns up to 12 whatever higher limit you send; pass nextCursor as cursor for the next ones. Billing is flat per request.
   * Range: minimum 1, maximum 50.
   * Default: 50.
   */
  limit?: number;
  /**
   * Zero-based result offset. Defaults to 0.
   * Range: minimum 0.
   * Default: 0.
   */
  offset?: number;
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
   * Keyword to search in TikTok's EU Commercial Content Library. Provide query or advertiserId.
   */
  query?: string;
  /**
   * Region code for the transparency search. Defaults to DE.
   * Default: DE.
   */
  region?: string;
  /**
   * Upstream sort expression. Defaults to last_shown_date,desc.
   * Default: last_shown_date,desc.
   */
  sort?: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokAdTransparencySearchAd {
  /**
   * Ad title as shown in TikTok's ad library.
   */
  adTitle?: string;
  /**
   * Advertiser display name associated with the ad. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  advertiserName?: string;
  /**
   * Estimated audience size band the ad reached, as a range string.
   */
  estimatedAudience?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the ad was first shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  firstShownUtc?: number;
  /**
   * Commercial Content Library creative format code for the ad. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  format?: string;
  /**
   * TikTok Commercial Content Library ad identifier. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Signed cover image URL exactly as returned by the Commercial Content Library. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the ad was last shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  lastShownUtc?: number;
  /**
   * Commercial Content Library audit status code for the ad. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  status?: string;
  /**
   * Signed video asset URL exactly as returned by the Commercial Content Library. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  videoUrl?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Ad Transparency Search (tiktok.ad_transparency_search).
 */
export interface TiktokAdTransparencySearchData {
  /**
   * Commercial Content Library ad records returned for the search. Populated whenever the provider has data for the entity.
   */
  ads: TiktokAdTransparencySearchAd[];
  /**
   * Whether the Commercial Content Library reports more matching ads. Populated whenever the provider has data for the entity.
   */
  hasMore: boolean;
  /**
   * Search cursor to pass as cursor on a subsequent request, or null when there is no next page. Populated whenever the provider has data for the entity.
   */
  nextCursor: string | null;
  /**
   * Zero-based result offset reported for this page.
   */
  offset: number;
  /**
   * Region code applied to this transparency search. Populated whenever the provider has data for the entity.
   */
  region: string;
  /**
   * Total number of matching ads reported by the Commercial Content Library. Populated whenever the provider has data for the entity.
   */
  total: number;
}

/**
 * Input for TikTok Audience Demographics (tiktok.audience_demographics).
 */
export interface TiktokAudienceDemographicsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * TikTok username without the leading @ (e.g. "shakira").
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
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokAudienceDemographicsAudienceLocation {
  count: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  country: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  countryCode: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  percentage: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Audience Demographics (tiktok.audience_demographics).
 */
export interface TiktokAudienceDemographicsData {
  audienceLocations: TiktokAudienceDemographicsAudienceLocation[];
}

/**
 * Input for TikTok Comment Replies (tiktok.comment_replies).
 */
export interface TiktokCommentRepliesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * TikTok comment ID (the comment's cid from the comments endpoint).
   */
  commentId: string;
  /**
   * Pagination cursor from a previous response.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `authorUserId`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a reply that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: ("authorUserId" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * TikTok video URL the comment belongs to, on tiktok.com: a video or photo post (https://www.tiktok.com/@<user>/video/<id> or /photo/<id>) or a vm.tiktok.com, vt.tiktok.com or tiktok.com/t/ share link. A /video/ or /photo/ link without the post's numeric id, a profile link (https://www.tiktok.com/@<user>), a /@<user>/<id> link without /video/, a video file link (tiktokcdn.com) or a link to any other site is refused as invalid input, with no charge.
   */
  url: string;
}

export interface TiktokCommentRepliesComment {
  /**
   * Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * Reply author's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  authorImage?: string;
  /**
   * Reply author's display name.
   */
  authorName?: string;
  /**
   * Reply author's numeric TikTok user id. Null when the serving source does not report it.
   */
  authorUserId?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  likes: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Identifier of the video the reply belongs to.
   */
  videoId?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Comment Replies (tiktok.comment_replies).
 */
export interface TiktokCommentRepliesData {
  comments: TiktokCommentRepliesComment[];
  /**
   * Opaque cursor for the next page of comments, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
}

/**
 * Input for TikTok Followers (tiktok.followers).
 */
export interface TiktokFollowersInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor, to fetch the next page of followers.
   */
  cursor?: string;
  /**
   * TikTok username whose followers to list, without the @ prefix (e.g. stoolpresidente).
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `secUid`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a follower that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: ("secUid" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokFollowersFollower {
  avatarUrl: string;
  /**
   * Account bio text.
   */
  bio?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the account was created. Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  followerCount: number;
  followingCount: number;
  /**
   * Total likes the account has received. Null when the serving source does not report it.
   */
  likeCount?: number | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  nickname: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  region: string;
  /**
   * TikTok's sec_uid for the account. Pass it to tiktok.profile_reposts or tiktok.profile_playlists. Null when the serving source does not report it.
   */
  secUid?: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  userId: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * Number of videos the account has posted. Null when the serving source does not report it.
   */
  videoCount?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Followers (tiktok.followers).
 */
export interface TiktokFollowersData {
  followers: TiktokFollowersFollower[];
  /**
   * Opaque cursor for the next page of followers, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  total: number;
}

/**
 * Input for TikTok Following (tiktok.following).
 */
export interface TiktokFollowingInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response.
   */
  cursor?: string;
  /**
   * TikTok username without the leading @ (e.g. "stoolpresidente").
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
   * Deprecated; send `requireFields: ["nextCursor"]` instead, which does exactly the same thing. Set true if you intend to page through results, so the request is only served by a source that can return a nextCursor. Omit it and routing is unchanged, with the cheapest source serving. This can raise your price: when the cheapest source cannot page, a source that can serves, and you are quoted and charged its price. It stays accepted so callers that already send it keep working.
   */
  requireCursor?: boolean;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `secUid` or `instagramUrl`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    "instagramUrl" | "nextCursor" | "secUid" | "youtubeUrl" | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokFollowingFollowing {
  /**
   * Account avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  avatarUrl?: string;
  bio: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the account was created. Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  displayName: string;
  followers: number;
  /**
   * Number of accounts this account follows.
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
   * Instagram profile the account links on TikTok. Null when it links none or the serving source does not report it.
   */
  instagramUrl?: string | null;
  /**
   * Total likes the account has received.
   */
  likes?: number;
  /**
   * Whether the account is private.
   */
  private?: boolean;
  /**
   * Populated whenever the provider has data for the entity.
   */
  region: string;
  /**
   * TikTok's sec_uid for the account. Pass it to tiktok.profile_reposts or tiktok.profile_playlists. Null when the serving source does not report it.
   */
  secUid?: string | null;
  videos: number;
  /**
   * YouTube channel the account links on TikTok. Null when it links none or the serving source does not report it.
   */
  youtubeUrl?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Following (tiktok.following).
 */
export interface TiktokFollowingData {
  following: TiktokFollowingFollowing[];
  /**
   * Opaque cursor for the next page of followed accounts, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for TikTok Hashtag Videos (tiktok.hashtag_videos).
 */
export interface TiktokHashtagVideosInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; pass it to fetch the next page of videos.
   */
  cursor?: string;
  /**
   * TikTok hashtag to fetch videos for, without the # prefix (e.g. booktok). Spaces are removed, since a hashtag cannot contain one.
   */
  hashtag: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Requested page size (1-20, default 20). Some sources always return a whole page, which can contain more than 20 videos. When present, nextCursor continues after the whole page.
   * Range: minimum 1, maximum 20.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `playCount`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a video that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. A source that returns only a rounded or shortened value for a field does not count as returning it. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    | "authorVerified"
    | "commentCount"
    | "likeCount"
    | "nextCursor"
    | "playCount"
    | "shareCount"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokHashtagVideosItem {
  /**
   * The author's follower count at the time of the request; the serving source may round large counts. Null when the serving source does not report it.
   */
  authorFollowers?: number | null;
  /**
   * Username of the video's creator, without the @ prefix. Empty when the upstream omits it.
   */
  authorHandle?: string;
  /**
   * Author's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  authorImage?: string;
  /**
   * Author's display name.
   */
  authorName?: string;
  /**
   * Author's numeric TikTok user id.
   */
  authorUserId?: string;
  /**
   * Whether the author's account carries a TikTok verification badge.
   */
  authorVerified?: boolean;
  /**
   * Number of times the video was saved.
   */
  collectCount?: number;
  /**
   * Number of comments on the video. Some sources round large counts (27.7M instead of 27,712,408); name the field in requireFields to be served only by a source that returns the exact count.
   */
  commentCount?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number;
  /**
   * Video duration in seconds.
   */
  durationSeconds?: number;
  /**
   * Hashtags carried in the caption, without the leading #. Empty when the post uses none; @-mentions are excluded. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * The video's numeric TikTok ID, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * URL of the video's cover/thumbnail image. Signed and short-lived, so the query string is load-bearing and kept intact. Empty when the upstream omits it.
   */
  image?: string;
  /**
   * Number of likes on the video. Some sources round large counts (27.7M instead of 27,712,408); name the field in requireFields to be served only by a source that returns the exact count.
   */
  likeCount?: number;
  /**
   * Number of views/plays of the video. Some sources round large counts (27.7M instead of 27,712,408); name the field in requireFields to be served only by a source that returns the exact count.
   */
  playCount?: number;
  /**
   * Number of shares of the video. Some sources round large counts (27.7M instead of 27,712,408); name the field in requireFields to be served only by a source that returns the exact count.
   */
  shareCount?: number;
  /**
   * Credited author of the sound. Null when the serving source does not report it.
   */
  soundAuthor?: string | null;
  /**
   * Id of the sound the video uses. Pass it to tiktok.song or tiktok.song_videos as clipId. Null when the serving source does not report it.
   */
  soundClipId?: string | null;
  /**
   * Name of the sound. "original sound" means the creator's own audio rather than a licensed track. Null when the serving source does not report it.
   */
  soundTitle?: string | null;
  /**
   * The video caption text. Empty for videos with no caption.
   */
  text?: string;
  /**
   * Canonical tiktok.com URL of the video, with tracking query params stripped. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Playable video URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  videoUrl?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Hashtag Videos (tiktok.hashtag_videos).
 */
export interface TiktokHashtagVideosData {
  /**
   * TikTok video records for the hashtag. New and old videos are mixed and not sorted by date; createdUtc says when each was posted. Populated whenever the provider has data for the entity.
   */
  items: TiktokHashtagVideosItem[];
  /**
   * Opaque cursor for the next page of videos, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for TikTok Live (tiktok.live).
 */
export interface TiktokLiveInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * TikTok username without the leading @ (e.g. "thejustalex").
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `followers` or `following`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a creator that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("followers" | "following" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * The `data` payload of TikTok Live (tiktok.live).
 */
export interface TiktokLiveData {
  /**
   * Host's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  avatarUrl?: string;
  /**
   * Host's bio text.
   */
  bio?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  coverUrl: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  displayName: string;
  enterCount: number;
  /**
   * Host's follower count.
   */
  followers?: number;
  /**
   * Number of accounts the host follows.
   */
  following?: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Whether the host's account is private.
   */
  private?: boolean;
  /**
   * Populated whenever the provider has data for the entity.
   */
  roomId: string;
  /**
   * Host's opaque secondary TikTok user id.
   */
  secUid?: string;
  startTime: number;
  status: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Host's numeric TikTok user id.
   */
  userId?: string;
  /**
   * Whether the host's account carries a TikTok verification badge.
   */
  verified?: boolean;
  viewers: number;
  [extra: string]: unknown;
}

/**
 * Input for TikTok Photos (tiktok.photos).
 */
export interface TiktokPhotosInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `authorFollowers`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. A source that returns only a rounded value for a count, such as 1.6M views reported as 1600000, does not count as returning it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "authorFollowers"
    | "comments"
    | "likes"
    | "shares"
    | "views"
    | "watermarkedImage"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full TikTok photo-mode post URL. TikTok serves slideshow posts under the same /video/<id> path as videos, so the normal share link works.
   */
  url: string;
}

export interface TiktokPhotosImage {
  /**
   * Pixel height of the image.
   */
  height?: number;
  /**
   * The image without TikTok's watermark or the creator's handle. A signed, short-lived TikTok CDN URL, so fetch it promptly; the query params are the signature and must be kept intact. Despite the .jpeg in the path this is often served as HEIC, so transcode if you need broad browser support. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  image: string;
  /**
   * The same image carrying TikTok's watermark and the creator's handle. Signed and short-lived on the same terms as image. Absent when the serving source does not return it.
   * Format: uri.
   */
  watermarkedImage?: string;
  /**
   * Pixel width of the image.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Photos (tiktok.photos).
 */
export interface TiktokPhotosData {
  /**
   * The author's follower count at the time of the request. Null when the serving source does not report it. Some sources round it for large accounts; name it in requireFields when you need the exact count.
   */
  authorFollowers?: number | null;
  /**
   * Author's TikTok handle, without the leading @.
   */
  authorHandle?: string;
  /**
   * Author's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  authorImage?: string;
  /**
   * Author's display name.
   */
  authorName?: string;
  /**
   * Author's numeric TikTok user id.
   */
  authorUserId?: string;
  /**
   * Post caption.
   */
  caption?: string;
  /**
   * Comment count. Exact on some sources; others report the rounded figure TikTok shows on the web for counts of 10,000 or more (1,643,868 as 1600000). Name it in requireFields when you need the exact count.
   */
  comments?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * Hashtags carried in the caption, without the leading #. Empty when the post uses none; @-mentions are excluded.
   */
  hashtags?: string[];
  /**
   * TikTok post id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Every image in the post, in the order the creator arranged them. Populated whenever the provider has data for the entity.
   */
  images: TiktokPhotosImage[];
  /**
   * Like count. Exact on some sources; others report the rounded figure TikTok shows on the web for counts of 10,000 or more (1,643,868 as 1600000). Name it in requireFields when you need the exact count.
   */
  likes?: number;
  /**
   * Two-letter region code the post was published from.
   */
  region?: string;
  /**
   * Save count.
   */
  saves?: number;
  /**
   * Share count. Exact on some sources; others report the rounded figure TikTok shows on the web for counts of 10,000 or more (1,643,868 as 1600000). Name it in requireFields when you need the exact count.
   */
  shares?: number;
  /**
   * Credited author of the sound. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundAuthor?: string;
  /**
   * Id of the sound the post uses. Pass it to tiktok.song or tiktok.song_videos as clipId. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundClipId?: string;
  /**
   * Name of the sound. "original sound" means the creator's own audio rather than a licensed track. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundTitle?: string;
  /**
   * Canonical TikTok URL of the photo post.
   */
  url?: string;
  /**
   * View count. Exact on some sources; others report the rounded figure TikTok shows on the web for counts of 10,000 or more (1,643,868 as 1600000). Name it in requireFields when you need the exact count.
   */
  views?: number;
}

/**
 * Input for TikTok Playlist Videos (tiktok.playlist_videos).
 */
export interface TiktokPlaylistVideosInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor.
   */
  cursor?: string;
  /**
   * TikTok playlist id. Use it when tiktok.profile_playlists handed you the id.
   */
  id?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Requested page size (1-30, default 20). Some sources ignore it: each call then returns one full page of up to 30 videos, never trimmed; follow nextCursor for more.
   * Range: minimum 1, maximum 30.
   * Default: 20.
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
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full TikTok playlist URL. The playlist id is the numeric run at the end.
   */
  url?: string;
}

export interface TiktokPlaylistVideosVideo {
  /**
   * Handle of the account that posted the video, without the leading @. Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * The author's follower count at the time of the request. TikTok rounds this for large accounts.
   */
  authorFollowers?: number;
  /**
   * Author's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorImage?: string;
  /**
   * The author's display name, which is not the handle and can contain any characters.
   */
  authorName?: string;
  /**
   * The author's TikTok sec_uid. Pass it straight to tiktok.profile_reposts or tiktok.profile_playlists to pivot to that creator without a tiktok.profile lookup.
   */
  authorSecUid?: string;
  /**
   * Author's numeric TikTok user id. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorUserId?: string;
  authorVerified?: boolean;
  /**
   * Populated whenever the provider has data for the entity.
   */
  caption: string;
  comments: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Video length in seconds.
   */
  durationSeconds?: number;
  /**
   * Hashtags carried in the caption, without the leading #. Empty when the post uses none; @-mentions are excluded.
   */
  hashtags?: string[];
  /**
   * TikTok video id. Pass it to tiktok.video as id for the full record. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * URL of the video's cover image. A signed, short-lived TikTok CDN URL - the query params are load-bearing, so keep the URL intact. Absent when the upstream provides no cover.
   */
  image?: string;
  likes: number;
  /**
   * Accounts @mentioned in the caption, each as the handle with its leading @. Empty when the post mentions none.
   */
  mentions?: string[];
  saves?: number;
  shares: number;
  /**
   * Credited author of the sound.
   */
  soundAuthor?: string;
  /**
   * Id of the sound the post uses. Pass it to tiktok.song or tiktok.song_videos as clipId.
   */
  soundClipId?: string;
  /**
   * Name of the sound. "original sound" means the creator's own audio rather than a licensed track.
   */
  soundTitle?: string;
  /**
   * Canonical TikTok URL of the video. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  /**
   * Playable video URL, or null when TikTok returns none. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  videoUrl?: string | null;
  views: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Playlist Videos (tiktok.playlist_videos).
 */
export interface TiktokPlaylistVideosData {
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Videos in the playlist, in the order TikTok lists them.
   */
  videos: TiktokPlaylistVideosVideo[];
}

/**
 * Input for TikTok Profile (tiktok.profile).
 */
export interface TiktokProfileInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * TikTok username without the leading @ (e.g. "stoolpresidente").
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `createdUtc`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on an account that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("createdUtc" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * The `data` payload of TikTok Profile (tiktok.profile).
 */
export interface TiktokProfileData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  avatarUrl: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  bio: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  displayName: string;
  /**
   * The single link the account publishes in its bio, normalized to an absolute URL. Absent when the account publishes no link. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  externalUrl?: string;
  followers: number;
  following: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  handle: string;
  likes: number;
  /**
   * Whether the account is private.
   */
  private?: boolean;
  /**
   * TikTok's sec_uid: the opaque account identifier TikTok's own web and app endpoints key on, and the id most third-party TikTok tools ask for.
   */
  secUid?: string;
  /**
   * TikTok's numeric internal user id for the account. Unlike the handle it never changes, so store it as the account's key. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  userId?: string;
  verified: boolean;
  videos: number;
  [extra: string]: unknown;
}

/**
 * Input for TikTok Profile Contact Info (tiktok.profile_contact).
 */
export interface TiktokProfileContactInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * TikTok username without the leading @.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `domain` or `sourceUrl`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    "domain" | "domainHealth" | "private" | "sourceUrl" | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokProfileContactEmail {
  /**
   * The email address's own domain. Absent when the source that served the request does not report it.
   */
  domain?: string;
  /**
   * The source's verdict on whether the address can receive mail: healthy or unhealthy from a domain-level check, deliverable, risky or missing from a mailbox-level one. Which vocabulary you get varies with the source that served the request. Absent when the source gives no verdict for the address.
   */
  domainHealth?: string;
  /**
   * The email address as published.
   */
  email: string;
  /**
   * Where the address was read: the TikTok bio itself (tiktok_bio), the profile's email button (tiktok_email_button), a page the profile links to (linked_page, website), or, when none of those shows one, the YouTube channel or Instagram bio the creator links to (youtube_channel, instagram_bio). An address read off a linked page may belong to a brand or a partner rather than the creator. The exact word varies with the source that served the request. Absent when the source lists the address without its origin.
   */
  sourceType?: string;
  /**
   * The page the address was read from. Absent for an address read from the TikTok bio itself.
   */
  sourceUrl?: string;
  [extra: string]: unknown;
}

export interface TiktokProfileContactSocialLink {
  /**
   * The platform the link points at, for example instagram, youtube, facebook.
   */
  platform: string;
  /**
   * The account URL on that platform.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Profile Contact Info (tiktok.profile_contact).
 */
export interface TiktokProfileContactData {
  /**
   * Profile picture URL. TikTok signs this URL, so it expires; re-fetch rather than storing it.
   */
  avatarUrl?: string;
  /**
   * Profile biography text.
   */
  bio?: string;
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Every public email the source publishes for the creator, each labelled with where it came from. Some sources report only the address they judge best, so a single entry does not mean a single address exists. Never empty: a creator with no public email returns found false instead. Populated whenever the provider has data for the entity.
   */
  emails: TiktokProfileContactEmail[];
  /**
   * The single link the account publishes in its bio. Absent when the account publishes no link.
   */
  externalUrl?: string;
  /**
   * Follower count.
   */
  followers?: number;
  /**
   * Number of accounts this account follows.
   */
  following?: number;
  /**
   * TikTok username without the leading @. Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Total likes across the account's videos.
   */
  likes?: number;
  /**
   * The address the upstream considers the creator's best contact, chosen from emails. Absent when no email was found.
   */
  primaryEmail?: string;
  /**
   * Whether the account is private. Null when the source that served the request does not report it.
   */
  private?: boolean | null;
  /**
   * Canonical URL of the TikTok profile.
   */
  profileUrl?: string;
  /**
   * Whether the account sells through TikTok Shop.
   */
  seller?: boolean;
  /**
   * Other social accounts found for the creator. Empty when none were found.
   */
  socialLinks?: TiktokProfileContactSocialLink[];
  /**
   * TikTok's numeric internal user id for the account. Unlike the handle it never changes, so store it as the account's key.
   */
  userId?: string;
  /**
   * Whether the account carries TikTok's verified badge.
   */
  verified?: boolean;
  /**
   * Number of videos the account has published.
   */
  videos?: number;
  [extra: string]: unknown;
}

/**
 * Input for TikTok Profile Playlists (tiktok.profile_playlists).
 */
export interface TiktokProfilePlaylistsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Requested page size (1-30, default 20). Some sources ignore it: each call then returns one full page of up to 30 playlists, never trimmed; follow nextCursor for more.
   * Range: minimum 1, maximum 30.
   * Default: 20.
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
   * TikTok's opaque sec_uid for the account. TikTok's own endpoint keys on it and will not accept a handle; call tiktok.profile with the handle first and read secUid off its response.
   */
  secUid: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokProfilePlaylistsPlaylist {
  /**
   * Playlist cover image. A signed, short-lived TikTok CDN URL - the query params are load-bearing, so keep the URL intact.
   */
  coverUrl?: string;
  /**
   * Handle of the account that owns the playlist, without the leading @. Useful because this SKU is keyed by secUid rather than handle.
   */
  creatorHandle?: string;
  /**
   * Playlist id. Pass it to tiktok.playlist_videos as id to list the videos in it. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Number of videos TikTok reports in the playlist.
   */
  videoCount: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Profile Playlists (tiktok.profile_playlists).
 */
export interface TiktokProfilePlaylistsData {
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  playlists: TiktokProfilePlaylistsPlaylist[];
}

/**
 * Input for TikTok Profile Region (tiktok.profile_region).
 */
export interface TiktokProfileRegionInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * TikTok username without the leading @ (e.g. "stoolpresidente").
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
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * The `data` payload of TikTok Profile Region (tiktok.profile_region).
 */
export interface TiktokProfileRegionData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  profileUrl: string;
  /**
   * The country TikTok lists for the account, as a two-letter code, e.g. US. It is not where a video was posted from, and not where the viewer is. Populated whenever the provider has data for the entity.
   */
  region: string;
  [extra: string]: unknown;
}

/**
 * Input for TikTok Profile Reposts (tiktok.profile_reposts).
 */
export interface TiktokProfileRepostsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Requested page size (1-30, default 30). Some sources ignore it: each call then returns one full page of up to 30 reposts, never trimmed; follow nextCursor for more.
   * Range: minimum 1, maximum 30.
   * Default: 30.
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
   * TikTok's opaque sec_uid for the account. TikTok's own endpoint keys on it and will not accept a handle; call tiktok.profile with the handle first and read secUid off its response.
   */
  secUid: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokProfileRepostsVideo {
  /**
   * Handle of the account that posted the video, without the leading @. Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * The author's follower count at the time of the request. TikTok rounds this for large accounts.
   */
  authorFollowers?: number;
  /**
   * Author's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorImage?: string;
  /**
   * The author's display name, which is not the handle and can contain any characters.
   */
  authorName?: string;
  /**
   * The author's TikTok sec_uid. Pass it straight to tiktok.profile_reposts or tiktok.profile_playlists to pivot to that creator without a tiktok.profile lookup.
   */
  authorSecUid?: string;
  /**
   * Author's numeric TikTok user id. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorUserId?: string;
  authorVerified?: boolean;
  /**
   * Populated whenever the provider has data for the entity.
   */
  caption: string;
  comments: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Video length in seconds.
   */
  durationSeconds?: number;
  /**
   * Hashtags carried in the caption, without the leading #. Empty when the post uses none; @-mentions are excluded.
   */
  hashtags?: string[];
  /**
   * TikTok video id. Pass it to tiktok.video as id for the full record. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * URL of the video's cover image. A signed, short-lived TikTok CDN URL - the query params are load-bearing, so keep the URL intact. Absent when the upstream provides no cover.
   */
  image?: string;
  likes: number;
  /**
   * Name of the place the post is tagged at, or null when it has no location tag.
   */
  locationName?: string | null;
  /**
   * Accounts @mentioned in the caption, each as the handle with its leading @. Empty when the post mentions none.
   */
  mentions?: string[];
  saves?: number;
  shares: number;
  /**
   * Credited author of the sound.
   */
  soundAuthor?: string;
  /**
   * Id of the sound the post uses. Pass it to tiktok.song or tiktok.song_videos as clipId.
   */
  soundClipId?: string;
  /**
   * Name of the sound. "original sound" means the creator's own audio rather than a licensed track.
   */
  soundTitle?: string;
  /**
   * Canonical TikTok URL of the video. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  /**
   * Playable video URL, or null when TikTok returns none. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  videoUrl?: string | null;
  views: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Profile Reposts (tiktok.profile_reposts).
 */
export interface TiktokProfileRepostsData {
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Videos the creator reposted, newest first. Reposts are other accounts' videos, so author is usually not the creator you asked about.
   */
  videos: TiktokProfileRepostsVideo[];
}

/**
 * Input for TikTok Profile Videos (tiktok.profile_videos).
 */
export interface TiktokProfileVideosInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor.
   */
  cursor?: string;
  /**
   * TikTok username without the leading @.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `locationName`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a video that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    | "authorFollowers"
    | "authorVerified"
    | "comments"
    | "downloads"
    | "likes"
    | "locationAddress"
    | "locationLat"
    | "locationLng"
    | "locationName"
    | "paidPartnership"
    | "region"
    | "shares"
    | "soundUrl"
    | "views"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokProfileVideosVideo {
  /**
   * The author's follower count at the time of the request. Some sources round large counts; name `authorFollowers` in requireFields to be served only by a source that returns the exact count. Null when the serving source does not report it.
   */
  authorFollowers?: number | null;
  /**
   * Author's TikTok handle, without the leading @.
   */
  authorHandle?: string;
  /**
   * Author's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  authorImage?: string;
  /**
   * Author's display name.
   */
  authorName?: string;
  /**
   * Author's numeric TikTok user id.
   */
  authorUserId?: string;
  /**
   * Whether the author's account carries a TikTok verification badge. Null when the serving source does not report it.
   */
  authorVerified?: boolean | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  caption: string;
  /**
   * Number of comments. Some sources round large counts (48.5K instead of 48,536); name `comments` in requireFields to be served only by a source that returns the exact count.
   */
  comments: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Number of times the video was downloaded. Null when the serving source does not report it.
   */
  downloads?: number | null;
  /**
   * Video duration in seconds.
   */
  durationSeconds?: number;
  /**
   * Hashtags carried in the caption, without the leading #. Empty when the post uses none; @-mentions are excluded.
   */
  hashtags?: string[];
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * URL of the video's cover/thumbnail image. A signed, short-lived TikTok CDN URL (typically expires within about a day; query params are load-bearing and kept intact), often served as HEIC rather than JPEG, so fetch it promptly and transcode if you need broad browser support. Absent when the upstream provides no cover.
   */
  image?: string;
  /**
   * Whether the video is pinned to the top of the creator's profile grid.
   */
  isPinned?: boolean;
  /**
   * Number of likes. Some sources round large counts (2.9M instead of 2,884,604); name `likes` in requireFields to be served only by a source that returns the exact count.
   */
  likes: number;
  /**
   * Address of the place the video is tagged at, as TikTok gives it, such as 300 E Green St, Pasadena, CA 91101, USA. For a city or region tag it can be the region alone. Absent when the video has no location tag. Null when the serving source does not report it.
   */
  locationAddress?: string | null;
  /**
   * Latitude of the tagged place, in decimal degrees. Absent when the video has no location tag. Null when the serving source does not report it.
   */
  locationLat?: number | null;
  /**
   * Longitude of the tagged place, in decimal degrees. Absent when the video has no location tag. Null when the serving source does not report it.
   */
  locationLng?: number | null;
  /**
   * Name of the place the video is tagged at. Absent when the video has no location tag. Null when the serving source does not report it.
   */
  locationName?: string | null;
  /**
   * Whether the video is labeled as a paid partnership. Null when the serving source does not report it.
   */
  paidPartnership?: boolean | null;
  /**
   * Two-letter code of the region the video was posted from, such as US. Absent when the source sends none for the video. Null when the serving source does not report it.
   */
  region?: string | null;
  saves?: number;
  /**
   * Number of shares. Some sources round large counts (35.9K instead of 35,923); name `shares` in requireFields to be served only by a source that returns the exact count.
   */
  shares?: number;
  /**
   * Credited author of the sound. Null when the serving source does not report it.
   */
  soundAuthor?: string | null;
  /**
   * Id of the sound the video uses. Pass it to tiktok.song or tiktok.song_videos as clipId. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundClipId?: string;
  /**
   * Name of the sound. "original sound" means the creator's own audio rather than a licensed track. Null when the serving source does not report it.
   */
  soundTitle?: string | null;
  /**
   * Audio file URL of the sound. Signed and short-lived, so keep the query string. Null when the serving source does not report it.
   */
  soundUrl?: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Playable video URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  videoUrl?: string;
  /**
   * Number of plays. Some sources round large counts (32.7M instead of 32,736,400); name `views` in requireFields to be served only by a source that returns the exact count.
   */
  views: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Profile Videos (tiktok.profile_videos).
 */
export interface TiktokProfileVideosData {
  /**
   * Opaque cursor for the next page of videos, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  videos: TiktokProfileVideosVideo[];
}

/**
 * Input for TikTok Hashtag Search (tiktok.search_hashtag).
 */
export interface TiktokSearchHashtagInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response.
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
   * Hashtag or keyword to search for (without the leading #). Spaces are removed, since a hashtag cannot contain one.
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `locationName`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a video that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: ("locationName" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokSearchHashtagVideo {
  /**
   * Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * Author's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  authorImage?: string;
  /**
   * Author's display name.
   */
  authorName?: string;
  /**
   * Author's numeric TikTok user id.
   */
  authorUserId?: string;
  /**
   * Whether the author's account carries a TikTok verification badge.
   */
  authorVerified?: boolean;
  /**
   * Populated whenever the provider has data for the entity.
   */
  caption: string;
  comments: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number;
  /**
   * Video duration in seconds.
   */
  durationSeconds?: number;
  /**
   * Hashtags carried in the caption, without the leading #. Empty when the post uses none; @-mentions are excluded. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * URL of the video's cover image. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  image?: string;
  likes: number;
  /**
   * Name of the place the video is tagged at, or null when it has no location tag or the serving source does not report it.
   */
  locationName?: string | null;
  /**
   * Save count.
   */
  saves?: number;
  shares: number;
  /**
   * Credited author of the sound. Null when the serving source does not report it.
   */
  soundAuthor?: string | null;
  /**
   * Id of the sound the video uses. Pass it to tiktok.song or tiktok.song_videos as clipId. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundClipId?: string;
  /**
   * Name of the sound. "original sound" means the creator's own audio rather than a licensed track. Null when the serving source does not report it.
   */
  soundTitle?: string | null;
  /**
   * Canonical TikTok URL of the video.
   */
  url?: string;
  /**
   * Playable video URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  videoUrl?: string;
  views: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Hashtag Search (tiktok.search_hashtag).
 */
export interface TiktokSearchHashtagData {
  /**
   * Opaque cursor for the next page of videos, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  videos: TiktokSearchHashtagVideo[];
}

/**
 * Input for TikTok Keyword Search (tiktok.search_keyword).
 */
export interface TiktokSearchKeywordInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response.
   */
  cursor?: string;
  /**
   * Time frame filter, in days back from now. Use a canonical JSON integer that is nonnegative: 0 for any time, 1 for the past 24 hours, 7 for the past week, 30 for the past month, 90 for the past three months, or 180 for the past six months. Any other number is not guaranteed to filter anything. Legacy numeric strings remain accepted.
   */
  datePosted?: unknown;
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
   * The keyword to search TikTok for.
   */
  query: string;
  /**
   * Deprecated: name `nextCursor` in `requireFields` instead, which is the field this flag is translated into. It stays accepted so callers that already send it keep working. Sending it routes you to a source that returns a pagination cursor, which can raise your price when the cheapest source cannot page.
   */
  requireCursor?: boolean;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `nextCursor`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a record that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "aiGenerated"
    | "authorFollowers"
    | "authorVerified"
    | "captionLanguage"
    | "downloads"
    | "locationAddress"
    | "locationLat"
    | "locationLng"
    | "locationName"
    | "nextCursor"
    | "soundUrl"
    | (string & {})
  )[];
  /**
   * Sort order: relevance, most-liked, date-posted.
   * One of: relevance, most-liked, date-posted.
   * Default: relevance.
   */
  sortBy?: "relevance" | "most-liked" | "date-posted";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokSearchKeywordVideo {
  /**
   * Whether TikTok labels the video as AI-generated content. Null when the serving source does not report it.
   */
  aiGenerated?: boolean | null;
  /**
   * Username (handle) of the account that posted, without the @ prefix.
   */
  author?: string;
  /**
   * The author's follower count at the time of the request. Null when the serving source does not report it.
   */
  authorFollowers?: number | null;
  /**
   * Author's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorImage?: string;
  /**
   * Author's display name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorName?: string;
  /**
   * Author's numeric TikTok user id. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorUserId?: string;
  /**
   * Whether the author's account carries a TikTok verification badge. Null when the serving source does not report it.
   */
  authorVerified?: boolean | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  caption: string;
  /**
   * Language TikTok detected for the caption, as a code such as en. Absent when TikTok could not determine it. Null when the serving source does not report it.
   */
  captionLanguage?: string | null;
  comments: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * Number of times the video was downloaded. Null when the serving source does not report it.
   */
  downloads?: number | null;
  /**
   * Video duration in seconds.
   */
  durationSeconds?: number;
  /**
   * Hashtags carried in the caption, without the leading #. Empty when the post uses none; @-mentions are excluded. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * URL of the video's cover/thumbnail image. A signed, short-lived TikTok CDN URL (typically expires within about a day; query params are load-bearing and kept intact), often served as HEIC rather than JPEG, so fetch it promptly and transcode if you need broad browser support. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  likes: number;
  /**
   * Address of the place the video is tagged at, as TikTok gives it, such as 300 E Green St, Pasadena, CA 91101, USA. For a city or region tag it can be the region alone. Absent when the video has no location tag. Null when the serving source does not report it.
   */
  locationAddress?: string | null;
  /**
   * Latitude of the tagged place, in decimal degrees. Absent when the video has no location tag. Null when the serving source does not report it.
   */
  locationLat?: number | null;
  /**
   * Longitude of the tagged place, in decimal degrees. Absent when the video has no location tag. Null when the serving source does not report it.
   */
  locationLng?: number | null;
  /**
   * Name of the place the video is tagged at. Absent when the video has no location tag. Null when the serving source does not report it.
   */
  locationName?: string | null;
  /**
   * Whether the video is labeled as a paid partnership. Null when the serving source does not report it.
   */
  paidPartnership?: boolean | null;
  region: string;
  saves?: number;
  shares: number;
  /**
   * Credited author of the sound. Null when the serving source does not report it.
   */
  soundAuthor?: string | null;
  /**
   * Id of the sound the video uses. Pass it to tiktok.song or tiktok.song_videos as clipId. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundClipId?: string;
  /**
   * Name of the sound. "original sound" means the creator's own audio rather than a licensed track. Null when the serving source does not report it.
   */
  soundTitle?: string | null;
  /**
   * Audio file URL of the sound. Signed and short-lived, so keep the query string. Null when the serving source does not report it.
   */
  soundUrl?: string | null;
  /**
   * Canonical TikTok URL of the video. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  /**
   * Playable video URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  videoUrl?: string;
  views: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Keyword Search (tiktok.search_keyword).
 */
export interface TiktokSearchKeywordData {
  /**
   * Opaque cursor for the next page of videos, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  videos: TiktokSearchKeywordVideo[];
}

/**
 * Input for TikTok Photo Search (tiktok.search_photos).
 */
export interface TiktokSearchPhotosInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * How many posts to ask for per page (1-30, default 30). This is a request, not a cap: a page can hold more or fewer posts than this, depending on the source that serves it. Follow nextCursor for more.
   * Range: minimum 1, maximum 30.
   * Default: 30.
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
   * Search keyword.
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokSearchPhotosPost {
  /**
   * Handle of the account that posted the video, without the leading @. Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * The author's follower count at the time of the request. TikTok rounds this for large accounts.
   */
  authorFollowers?: number;
  /**
   * Author's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorImage?: string;
  /**
   * The author's display name, which is not the handle and can contain any characters.
   */
  authorName?: string;
  /**
   * The author's TikTok sec_uid. Pass it straight to tiktok.profile_reposts or tiktok.profile_playlists to pivot to that creator without a tiktok.profile lookup.
   */
  authorSecUid?: string;
  /**
   * Author's numeric TikTok user id. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorUserId?: string;
  authorVerified?: boolean;
  /**
   * Populated whenever the provider has data for the entity.
   */
  caption: string;
  comments: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Hashtags carried in the caption, without the leading #. Empty when the post uses none; @-mentions are excluded.
   */
  hashtags?: string[];
  /**
   * TikTok video id. Pass it to tiktok.video as id for the full record. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * The slideshow's images in order.
   */
  images?: TiktokSearchPhotosImage[];
  likes: number;
  /**
   * Name of the place the post is tagged at, or null when it has no location tag.
   */
  locationName?: string | null;
  saves?: number;
  shares: number;
  /**
   * Credited author of the sound.
   */
  soundAuthor?: string;
  /**
   * Id of the sound the post uses. Pass it to tiktok.song or tiktok.song_videos as clipId.
   */
  soundClipId?: string;
  /**
   * Name of the sound. "original sound" means the creator's own audio rather than a licensed track.
   */
  soundTitle?: string;
  /**
   * The slideshow's own title, which TikTok stores separately from the caption. Absent when the creator set none.
   */
  title?: string;
  /**
   * Canonical TikTok URL of the photo post. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  views: number;
  [extra: string]: unknown;
}

export interface TiktokSearchPhotosImage {
  height?: number;
  /**
   * Image URL. A signed, short-lived TikTok CDN URL - the query params are load-bearing, so keep the URL intact. Populated whenever the provider has data for the entity.
   */
  image: string;
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Photo Search (tiktok.search_photos).
 */
export interface TiktokSearchPhotosData {
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Photo-mode posts matching the keyword.
   */
  posts: TiktokSearchPhotosPost[];
}

/**
 * Input for TikTok Search Suggestions (tiktok.search_suggestions).
 */
export interface TiktokSearchSuggestionsInput {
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
   * Seed keyword to expand.
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokSearchSuggestionsSuggestion {
  /**
   * BCP-47 language code TikTok assigns the suggestion, e.g. en.
   */
  language?: string;
  /**
   * TikTok's relative weight for the suggestion. Comparable within one response only; it is not a search volume.
   */
  score?: number;
  /**
   * The suggested search term. Populated whenever the provider has data for the entity.
   */
  text: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Search Suggestions (tiktok.search_suggestions).
 */
export interface TiktokSearchSuggestionsData {
  /**
   * Suggested searches, most relevant first.
   */
  suggestions: TiktokSearchSuggestionsSuggestion[];
}

/**
 * Input for TikTok Top Search (tiktok.search_top).
 */
export interface TiktokSearchTopInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response.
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
   * Time-frame filter: yesterday, this-week, this-month, last-3-months, last-6-months, all-time.
   * One of: yesterday, this-week, this-month, last-3-months, last-6-months, all-time.
   */
  publishTime?:
    | "yesterday"
    | "this-week"
    | "this-month"
    | "last-3-months"
    | "last-6-months"
    | "all-time";
  /**
   * Keyword to search for (e.g. "funny").
   */
  query: string;
  /**
   * 2-letter country code for the proxy location (e.g. US, GB, FR).
   */
  region?: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `soundClipId` or `nextCursor`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a record that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "authorFollowers"
    | "contentType"
    | "nextCursor"
    | "soundClipId"
    | (string & {})
  )[];
  /**
   * Sort order: relevance, most-liked, date-posted.
   * One of: relevance, most-liked, date-posted.
   */
  sortBy?: "relevance" | "most-liked" | "date-posted";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokSearchTopItem {
  /**
   * Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * The author's follower count at the time of the request. Null when the serving source does not report it.
   */
  authorFollowers?: number | null;
  /**
   * Author's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  authorImage?: string;
  /**
   * Author's display name.
   */
  authorName?: string;
  /**
   * Author's numeric TikTok user id.
   */
  authorUserId?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  caption: string;
  comments: number;
  /**
   * TikTok's own label for the post format, such as video, or null when the serving source does not report it.
   */
  contentType: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Media duration in seconds.
   */
  durationSeconds?: number;
  /**
   * Hashtags carried in the caption, without the leading #. Empty when the post uses none; @-mentions are excluded. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * URL of the item's cover image. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  image?: string;
  likes: number;
  saves?: number;
  shares: number;
  /**
   * Credited author of the sound. Null when the serving source does not report it.
   */
  soundAuthor?: string | null;
  /**
   * Id of the sound the video uses. Pass it to tiktok.song or tiktok.song_videos as clipId. Null when the serving source does not report it.
   */
  soundClipId?: string | null;
  /**
   * Name of the sound. "original sound" means the creator's own audio rather than a licensed track. Null when the serving source does not report it.
   */
  soundTitle?: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Playable video URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  videoUrl?: string;
  views: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Top Search (tiktok.search_top).
 */
export interface TiktokSearchTopData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  items: TiktokSearchTopItem[];
  /**
   * Opaque cursor for the next page of results, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
}

/**
 * Input for TikTok User Search (tiktok.search_users).
 */
export interface TiktokSearchUsersInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor.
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
   * The keyword to search TikTok accounts for.
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `secUid` or `bio`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a record that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "bio"
    | "instagramUrl"
    | "nextCursor"
    | "region"
    | "secUid"
    | "verified"
    | "youtubeUrl"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokSearchUsersUser {
  /**
   * Account avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  avatarUrl?: string;
  /**
   * Profile biography text. Null when the serving source does not report it.
   */
  bio?: string | null;
  followers: number;
  following: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Instagram profile the account links on TikTok. Null when it links none or the serving source does not report it.
   */
  instagramUrl?: string | null;
  /**
   * Total likes the account has received.
   */
  likes?: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  nickname: string;
  /**
   * Two-letter country code TikTok assigns the account. Null when the serving source does not report it.
   */
  region?: string | null;
  /**
   * TikTok's sec_uid for the account. Pass it to tiktok.profile_reposts or tiktok.profile_playlists. Null when the serving source does not report it.
   */
  secUid?: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  userId: string;
  /**
   * Whether the account carries a TikTok verification badge.
   */
  verified?: boolean;
  /**
   * Number of videos the account has posted.
   */
  videos?: number;
  /**
   * YouTube channel the account links on TikTok. Null when it links none or the serving source does not report it.
   */
  youtubeUrl?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok User Search (tiktok.search_users).
 */
export interface TiktokSearchUsersData {
  /**
   * Opaque cursor for the next page of users, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  users: TiktokSearchUsersUser[];
}

/**
 * Input for TikTok Song (tiktok.song).
 */
export interface TiktokSongInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * The clip identifier for the song, found in TikTok music URLs (e.g. 7439295283975702544).
   */
  clipId: string;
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

/**
 * The `data` payload of TikTok Song (tiktok.song).
 */
export interface TiktokSongData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  album: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  coverUrl: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  duration: number;
  isOriginal: boolean;
  /**
   * Populated whenever the provider has data for the entity.
   */
  shareUrl: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  songId: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  title: string;
  videoCount: number;
  [extra: string]: unknown;
}

/**
 * Input for TikTok Song Videos (tiktok.song_videos).
 */
export interface TiktokSongVideosInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * The song ID found in TikTok music URLs (e.g. 7439295283975702544).
   */
  clipId: string;
  /**
   * Pagination cursor for retrieving the next page of results.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `playCount`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a video that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    "commentCount" | "likeCount" | "playCount" | "shareCount" | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokSongVideosVideo {
  /**
   * Populated whenever the provider has data for the entity.
   */
  authorHandle: string;
  /**
   * Author's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  authorImage?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  authorName: string;
  /**
   * Author's numeric TikTok user id.
   */
  authorUserId?: string;
  /**
   * Number of times the video was saved.
   */
  collectCount?: number;
  commentCount: number;
  createTime: number;
  description: string;
  /**
   * Video duration in seconds.
   */
  durationSeconds?: number;
  /**
   * Hashtags carried in the caption, without the leading #. Empty when the post uses none; @-mentions are excluded. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * URL of the video's cover image. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  image?: string;
  likeCount: number;
  playCount: number;
  shareCount: number;
  /**
   * Canonical TikTok URL of the video.
   */
  url?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  videoId: string;
  /**
   * Playable video URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  videoUrl?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Song Videos (tiktok.song_videos).
 */
export interface TiktokSongVideosData {
  hasMore: number;
  /**
   * Opaque cursor for the next page of videos, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  videos: TiktokSongVideosVideo[];
}

/**
 * Input for TikTok Top Ads Search (tiktok.top_ads_search).
 */
export interface TiktokTopAdsSearchInput {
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
   * Maximum number of ads requested for this page, from 1 through 20 (default 20).
   * Range: minimum 1, maximum 20.
   * Default: 20.
   */
  limit?: number;
  /**
   * Campaign objective filter. Omit it to search every objective.
   * One of: traffic, app_installs, conversions, video_views, reach, lead_generation, product_sales.
   */
  objective?:
    | "traffic"
    | "app_installs"
    | "conversions"
    | "video_views"
    | "reach"
    | "lead_generation"
    | "product_sales";
  /**
   * One-based provider page number (default 1).
   * Range: minimum 1.
   * Default: 1.
   */
  page?: number;
  /**
   * Ad performance percentile bucket, where top_1_20 is the highest-performing 20 percent. Omit it to search every bucket.
   * One of: top_1_20, top_21_40, top_41_60, top_61_80.
   */
  performanceRank?: "top_1_20" | "top_21_40" | "top_41_60" | "top_61_80";
  /**
   * Lookback period in days (default 180).
   * Default: 180.
   */
  period?: number;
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
   * Keyword to search in TikTok Creative Center top video ads.
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokTopAdsSearchAd {
  /**
   * TikTok Creative Center ad material identifier. Populated whenever the provider has data for the entity.
   */
  adId: string;
  /**
   * Title or primary copy shown for the ad. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  adTitle?: string;
  /**
   * Advertiser brand name when supplied by TikTok Creative Center. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  brandName?: string;
  /**
   * TikTok Creative Center's relative cost ranking value for the ad. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  cost?: number;
  /**
   * TikTok Creative Center's click-through rate value for the ad. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  ctr?: number;
  /**
   * Video duration in seconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  durationSeconds?: number;
  /**
   * Video height in pixels. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  height?: number;
  /**
   * Signed video cover image URL exactly as returned by TikTok Creative Center. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * TikTok Creative Center industry classification key. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  industry?: string;
  /**
   * Number of likes reported for the ad. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  likes?: number;
  /**
   * TikTok Creative Center campaign objective key. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  objective?: string;
  /**
   * Signed 720p video asset URL exactly as returned by TikTok Creative Center. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  videoUrl?: string;
  /**
   * Video width in pixels. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Top Ads Search (tiktok.top_ads_search).
 */
export interface TiktokTopAdsSearchData {
  /**
   * TikTok Creative Center top-ad records returned for this page. Populated whenever the provider has data for the entity.
   */
  ads: TiktokTopAdsSearchAd[];
  /**
   * Whether TikTok Creative Center reports another page of matching ads. Populated whenever the provider has data for the entity.
   */
  hasMore: boolean;
  /**
   * One-based page number reported by TikTok Creative Center. Populated whenever the provider has data for the entity.
   */
  page: number;
  /**
   * Page size reported by TikTok Creative Center. Populated whenever the provider has data for the entity.
   */
  pageSize: number;
  /**
   * Total number of matching top ads reported by TikTok Creative Center. Populated whenever the provider has data for the entity.
   */
  total: number;
}

/**
 * Input for TikTok Trending Feed (tiktok.trending_feed).
 */
export interface TiktokTrendingFeedInput {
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
   * 2-letter country code for the proxy location (e.g. "US").
   */
  region: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Set to true to return a simplified response.
   */
  trim?: string;
}

export interface TiktokTrendingFeedVideo {
  /**
   * Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * Author's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  authorImage?: string;
  /**
   * Author's display name.
   */
  authorName?: string;
  /**
   * Author's numeric TikTok user id.
   */
  authorUserId?: string;
  caption: string;
  comments: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Video duration in seconds.
   */
  durationSeconds?: number;
  /**
   * Hashtags carried in the caption, without the leading #. Empty when the post uses none; @-mentions are excluded. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * URL of the video's cover image. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  image?: string;
  likes: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  region: string;
  /**
   * Save count.
   */
  saves?: number;
  shares: number;
  /**
   * Credited author of the sound. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundAuthor?: string;
  /**
   * Id of the sound the video uses. Pass it to tiktok.song or tiktok.song_videos as clipId. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundClipId?: string;
  /**
   * Name of the sound. "original sound" means the creator's own audio rather than a licensed track. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundTitle?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Playable video URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  videoUrl?: string;
  views: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Trending Feed (tiktok.trending_feed).
 */
export interface TiktokTrendingFeedData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  videos: TiktokTrendingFeedVideo[];
}

/**
 * Input for TikTok Trending Hashtags (tiktok.trending_hashtags).
 */
export interface TiktokTrendingHashtagsInput {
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
   * Restrict the ranking to one industry. Omit for the all-industries board.
   * One of: apparel_accessories, baby_kids_maternity, beauty_personal_care, education, food_beverage, games, health, home_improvement, household_products, news_entertainment, pets, sports_outdoor, tech_electronics, travel, vehicle_transportation.
   */
  industry?:
    | "apparel_accessories"
    | "baby_kids_maternity"
    | "beauty_personal_care"
    | "education"
    | "food_beverage"
    | "games"
    | "health"
    | "home_improvement"
    | "household_products"
    | "news_entertainment"
    | "pets"
    | "sports_outdoor"
    | "tech_electronics"
    | "travel"
    | "vehicle_transportation";
  /**
   * Maximum number of ranked hashtags to return, from 1 through 100 (default 3), counted from the top of the board.
   * Range: minimum 1, maximum 100.
   * Default: 3.
   */
  limit?: number;
  /**
   * Lookback window in days that the ranking and the popularity curve cover (default 7).
   * Default: 7.
   */
  period?: number;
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
   * Two-letter country code of the market whose hashtag ranking to read (default US). Each market is ranked independently, so US and DE return different boards.
   * One of: US, FR, DE, IT, ES, GB, AR, AU, BR, CA, CO, EG, ID, IL, JP, KR, MY, MX, PH, SA, SG, ZA, TW, TH, TR, AE, VN.
   * Default: US.
   */
  region?:
    | "US"
    | "FR"
    | "DE"
    | "IT"
    | "ES"
    | "GB"
    | "AR"
    | "AU"
    | "BR"
    | "CA"
    | "CO"
    | "EG"
    | "ID"
    | "IL"
    | "JP"
    | "KR"
    | "MY"
    | "MX"
    | "PH"
    | "SA"
    | "SG"
    | "ZA"
    | "TW"
    | "TH"
    | "TR"
    | "AE"
    | "VN";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `industryIds`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a hashtag that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("industryIds" | "topCreators" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokTrendingHashtagsItem {
  /**
   * Hashtag name without the leading #. Populated whenever the provider has data for the entity.
   */
  hashtag: string;
  /**
   * Stable TikTok hashtag identifier. Populated whenever the provider has data for the entity.
   */
  hashtagId: string;
  /**
   * TikTok industry identifiers the hashtag is classified under, matching the ids behind the `industry` input. Empty when TikTok classifies the hashtag under none.
   */
  industryIds?: number[];
  /**
   * Daily popularity curve across the requested period, oldest first. Values are normalized 0-100 within this hashtag's own window, where 100 is its peak day, so they compare days of one hashtag rather than two hashtags. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  popularity?: TiktokTrendingHashtagsPopularity[];
  /**
   * Number of videos published with the hashtag during the period. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  posts?: number;
  /**
   * One-based position in this market's ranking for the requested period. Populated whenever the provider has data for the entity.
   * Range: minimum 1.
   */
  rank: number;
  /**
   * Creators TikTok surfaces as leading the hashtag, in its own order. Empty when TikTok shows none; absent when the source that served this request does not report them.
   */
  topCreators?: TiktokTrendingHashtagsTopCreator[];
  /**
   * Total video views the hashtag drew during the period. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  views?: number;
  [extra: string]: unknown;
}

export interface TiktokTrendingHashtagsPopularity {
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  atUtc: number;
  /**
   * Normalized popularity for that day, 0 through 100.
   * Range: minimum 0, maximum 100.
   */
  value: number;
  [extra: string]: unknown;
}

export interface TiktokTrendingHashtagsTopCreator {
  /**
   * Two-letter country code TikTok reports for the creator.
   */
  countryCode?: string;
  /**
   * Creator's follower count.
   */
  followers?: number;
  /**
   * Creator's TikTok username without the leading @.
   */
  handle?: string;
  /**
   * Creator's avatar image URL.
   * Format: uri.
   */
  image?: string;
  /**
   * Creator's display name.
   */
  nickname?: string;
  /**
   * One-based position among the hashtag's top creators.
   * Range: minimum 1.
   */
  rank?: number;
  /**
   * Creator's stable TikTok user id.
   */
  userId?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Trending Hashtags (tiktok.trending_hashtags).
 */
export interface TiktokTrendingHashtagsData {
  /**
   * Hashtags in the market's own ranking order, best first. Populated whenever the provider has data for the entity.
   */
  items: TiktokTrendingHashtagsItem[];
}

/**
 * Input for TikTok User Stories (tiktok.user_stories).
 */
export interface TiktokUserStoriesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * TikTok username, without the @ (e.g. "jasonderulo").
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `expiresUtc`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a story that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "authorVerified"
    | "expiresUtc"
    | "photos"
    | "reposts"
    | "totalCount"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokUserStoriesStorie {
  /**
   * Author's TikTok handle, without the leading @.
   */
  authorHandle?: string;
  /**
   * Author's avatar image URL. Signed and short-lived, so keep the query string.
   */
  authorImage?: string | null;
  /**
   * Author's display name.
   */
  authorName?: string | null;
  /**
   * Author's numeric TikTok user id.
   */
  authorUserId?: string | null;
  /**
   * Whether the author's account carries a TikTok verification badge. Null when this source does not report it.
   */
  authorVerified?: boolean | null;
  /**
   * Caption text; usually empty on stories.
   */
  caption?: string;
  /**
   * Comment count.
   */
  comments?: number | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number | null;
  /**
   * Video length in seconds; 0 for a photo story.
   */
  durationSeconds?: number | null;
  /**
   * When the story stops being visible. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Null when this source does not report it.
   */
  expiresUtc?: number | null;
  /**
   * Story (video or photo post) id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Cover image URL. Signed and short-lived, so keep the query string. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string | null;
  /**
   * Photo URLs for a photo story; empty for a video story. Signed and short-lived.
   */
  imageUrls?: string[];
  /**
   * Like count.
   */
  likes?: number | null;
  /**
   * The photos of a photo story with their pixel dimensions; empty for a video story. Null when this source does not report dimensions; imageUrls still lists the photos.
   */
  photos?: TiktokUserStoriesPhoto[] | null;
  /**
   * Repost count. Null when this source does not report it.
   */
  reposts?: number | null;
  /**
   * Save (favorite) count.
   */
  saves?: number | null;
  /**
   * Share count.
   */
  shares?: number | null;
  /**
   * Credited author of the sound.
   */
  soundAuthor?: string | null;
  /**
   * Id of the sound the story uses. Pass it to tiktok.song or tiktok.song_videos as clipId.
   */
  soundClipId?: string | null;
  /**
   * Name of the sound the story uses; null when it has none.
   */
  soundTitle?: string | null;
  /**
   * Audio file URL of the sound. Signed and short-lived, so keep the query string.
   */
  soundUrl?: string | null;
  /**
   * The story on tiktok.com. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  /**
   * Playable video URL for a video story; null for a photo story. Signed and short-lived, so keep the query string.
   */
  videoUrl?: string | null;
  /**
   * Play count.
   */
  views?: number | null;
  [extra: string]: unknown;
}

export interface TiktokUserStoriesPhoto {
  /**
   * Photo height in pixels.
   */
  height?: number | null;
  /**
   * Photo URL. Signed and short-lived, so keep the query string.
   */
  url?: string | null;
  /**
   * Photo width in pixels.
   */
  width?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok User Stories (tiktok.user_stories).
 */
export interface TiktokUserStoriesData {
  /**
   * True when TikTok reports more active stories than the ones returned; they cannot be fetched with another call.
   */
  hasMore?: boolean | null;
  /**
   * The account's active public stories, up to 20, oldest first. Populated whenever the provider has data for the entity.
   */
  stories: TiktokUserStoriesStorie[];
  /**
   * How many active stories TikTok reports for the account, which can exceed the stories returned. Null when this source does not report it.
   */
  totalCount?: number | null;
}

/**
 * Input for TikTok Video (tiktok.video).
 */
export interface TiktokVideoInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * TikTok video ID, the numeric run at the end of a video URL. Use it when a listing SKU handed you an id and no URL.
   */
  id?: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `views`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a video that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. A source that returns only a rounded or shortened value for a field does not count as returning it.
   */
  requireFields?: (
    | "authorFollowers"
    | "authorImage"
    | "authorVerified"
    | "comments"
    | "likes"
    | "sdVideoUrl"
    | "shares"
    | "videoUrl"
    | "views"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full TikTok video URL.
   */
  url?: string;
}

/**
 * The `data` payload of TikTok Video (tiktok.video).
 */
export interface TiktokVideoData {
  /**
   * The author's follower count at the time of the request. Some sources round large counts; name `authorFollowers` in requireFields to be served only by a source that returns the exact count. Null when the serving source does not report it.
   */
  authorFollowers?: number | null;
  /**
   * Author's TikTok handle, without the leading @.
   */
  authorHandle?: string;
  /**
   * Author's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  authorImage?: string;
  /**
   * Author's display name.
   */
  authorName?: string;
  /**
   * Author's numeric TikTok user id.
   */
  authorUserId?: string;
  /**
   * Whether the author's account carries a TikTok verification badge. Null when the serving source does not report it.
   */
  authorVerified?: boolean | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  caption: string;
  /**
   * Number of comments. Some sources round large counts (48.5K instead of 48,536); name `comments` in requireFields to be served only by a source that returns the exact count.
   */
  comments: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * Video duration in seconds.
   */
  durationSeconds?: number;
  /**
   * Hashtags carried in the caption, without the leading #. Empty when the post uses none; @-mentions are excluded.
   */
  hashtags?: string[];
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * URL of the video's cover/thumbnail image. A signed, short-lived TikTok CDN URL (typically expires within about a day; query params are load-bearing and kept intact), often served as HEIC rather than JPEG, so fetch it promptly and transcode if you need broad browser support. Absent when the upstream provides no cover.
   */
  image?: string;
  /**
   * Number of likes. Some sources round large counts (2.9M instead of 2,884,604); name `likes` in requireFields to be served only by a source that returns the exact count.
   */
  likes: number;
  region: string;
  saves: number;
  /**
   * Standard-resolution H.264 video URL without the watermark (often 720p), playable in every browser; the same file as videoUrl when the source has no higher-resolution file. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  sdVideoUrl?: string;
  /**
   * Number of shares. Some sources round large counts (35.9K instead of 35,923); name `shares` in requireFields to be served only by a source that returns the exact count.
   */
  shares: number;
  /**
   * Credited author of the sound. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundAuthor?: string;
  /**
   * Id of the sound the video uses. Pass it to tiktok.song or tiktok.song_videos as clipId. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundClipId?: string;
  /**
   * Name of the sound. "original sound" means the creator's own audio rather than a licensed track. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundTitle?: string;
  /**
   * Canonical TikTok URL of the video.
   */
  url?: string;
  /**
   * Playable video URL without the watermark, at the highest resolution the source has: often 1080p and often encoded as H.265 (HEVC), which some browsers such as Firefox cannot play; use sdVideoUrl for those. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  videoUrl?: string;
  /**
   * Number of plays. Some sources round large counts (32.7M instead of 32,736,400); name `views` in requireFields to be served only by a source that returns the exact count.
   */
  views: number;
  [extra: string]: unknown;
}

/**
 * Input for TikTok Video Analytics (tiktok.video_analytics).
 */
export interface TiktokVideoAnalyticsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * TikTok video ID, the long number at the end of a video URL. Use it when you have the video ID but no URL.
   */
  id?: string;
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
   * Full TikTok video URL.
   */
  url?: string;
}

export interface TiktokVideoAnalyticsCommentsTimeline {
  /**
   * Start of the interval. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  atUtc: number;
  /**
   * Comments gained in that interval; negative when more were taken back than added. Null when TikTok reported no figure for that interval.
   */
  value: number | null;
  [extra: string]: unknown;
}

export interface TiktokVideoAnalyticsLikesTimeline {
  /**
   * Start of the interval. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  atUtc: number;
  /**
   * Likes gained in that interval; negative when more were taken back than added. Null when TikTok reported no figure for that interval.
   */
  value: number | null;
  [extra: string]: unknown;
}

export interface TiktokVideoAnalyticsSavesTimeline {
  /**
   * Start of the interval. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  atUtc: number;
  /**
   * Saves gained in that interval; negative when more were taken back than added. Null when TikTok reported no figure for that interval.
   */
  value: number | null;
  [extra: string]: unknown;
}

export interface TiktokVideoAnalyticsViewsTimeline {
  /**
   * Start of the interval. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  atUtc: number;
  /**
   * Views gained in that interval; negative when more were taken back than added. Null when TikTok reported no figure for that interval.
   */
  value: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Video Analytics (tiktok.video_analytics).
 */
export interface TiktokVideoAnalyticsData {
  /**
   * Lifetime number of comments.
   */
  comments?: number;
  /**
   * Comments gained in each interval of the post's first 14 days, oldest first: one point per hour while the post is young, one per day after that (see `interval`). A point's value is the change in that interval, so it can be negative when people take back more than they add. Points are evenly spaced at the interval; a point's value is null when TikTok reported no figure for that interval. Empty when TikTok publishes no timeline, as for posts older than 14 days.
   */
  commentsTimeline: TiktokVideoAnalyticsCommentsTimeline[];
  /**
   * TikTok video ID. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Spacing of the timeline points: `hour` while the post is young, `day` after that. Null when TikTok publishes no timeline.
   * One of: hour, day, null.
   */
  interval: "hour" | "day" | "null" | (string & {}) | null;
  /**
   * Lifetime number of likes.
   */
  likes?: number;
  /**
   * Likes gained in each interval of the post's first 14 days, oldest first: one point per hour while the post is young, one per day after that (see `interval`). A point's value is the change in that interval, so it can be negative when people take back more than they add. Points are evenly spaced at the interval; a point's value is null when TikTok reported no figure for that interval. Empty when TikTok publishes no timeline, as for posts older than 14 days.
   */
  likesTimeline: TiktokVideoAnalyticsLikesTimeline[];
  /**
   * Lifetime number of times the video was saved to favorites.
   */
  saves?: number;
  /**
   * Saves gained in each interval of the post's first 14 days, oldest first: one point per hour while the post is young, one per day after that (see `interval`). A point's value is the change in that interval, so it can be negative when people take back more than they add. Points are evenly spaced at the interval; a point's value is null when TikTok reported no figure for that interval. Empty when TikTok publishes no timeline, as for posts older than 14 days.
   */
  savesTimeline: TiktokVideoAnalyticsSavesTimeline[];
  /**
   * TikTok's one-line overview of how the post performed, for example that it drew more comments per view than most posts. Absent when TikTok gives none.
   */
  summary?: string;
  /**
   * Lifetime number of plays. Populated whenever the provider has data for the entity.
   */
  views: number;
  /**
   * Views gained in each interval of the post's first 14 days, oldest first: one point per hour while the post is young, one per day after that (see `interval`). A point's value is the change in that interval, so it can be negative when people take back more than they add. Points are evenly spaced at the interval; a point's value is null when TikTok reported no figure for that interval. Empty when TikTok publishes no timeline, as for posts older than 14 days.
   */
  viewsTimeline: TiktokVideoAnalyticsViewsTimeline[];
}

/**
 * Input for TikTok Video Comments (tiktok.video_comments).
 */
export interface TiktokVideoCommentsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `authorUserId` or `language`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a comment that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    "authorRegion" | "authorUserId" | "images" | "language" | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * TikTok post URL on tiktok.com: a video or photo post (https://www.tiktok.com/@<user>/video/<id> or /photo/<id>) or a vm.tiktok.com or vt.tiktok.com short link. A profile link (https://www.tiktok.com/@<user>), a video file link (tiktokcdn.com) or a link to any other site is refused as invalid input, with no charge.
   */
  url: string;
}

export interface TiktokVideoCommentsComment {
  /**
   * Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * Comment author's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  authorImage?: string;
  /**
   * Comment author's display name.
   */
  authorName?: string;
  /**
   * Two-letter country code TikTok assigns the commenter's account, such as PH. Null when the serving source does not report it.
   */
  authorRegion?: string | null;
  /**
   * Comment author's numeric TikTok user id. Null when the serving source does not report it.
   */
  authorUserId?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Images attached to the comment, as URLs. Signed and short-lived, so keep the query string. Empty when the comment has none. Null when the serving source does not report it.
   */
  images?: string[] | null;
  /**
   * Language TikTok detected for the comment text, as a code such as en. Null when the serving source does not report it.
   */
  language?: string | null;
  likes: number;
  replies: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Identifier of the video the comment belongs to.
   */
  videoId?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Video Comments (tiktok.video_comments).
 */
export interface TiktokVideoCommentsData {
  comments: TiktokVideoCommentsComment[];
  /**
   * Opaque cursor for the next page of comments, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
}

/**
 * Input for TikTok Video Download (tiktok.video_download).
 */
export interface TiktokVideoDownloadInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `height` or `width`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a video that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "authorFollowers"
    | "authorVerified"
    | "comments"
    | "downloads"
    | "height"
    | "likes"
    | "paidPartnership"
    | "saves"
    | "shares"
    | "soundUrl"
    | "views"
    | "watermarkedUrl"
    | "width"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full TikTok video URL. Share links and tracking query params are fine.
   */
  url: string;
}

/**
 * The `data` payload of TikTok Video Download (tiktok.video_download).
 */
export interface TiktokVideoDownloadData {
  /**
   * The author's follower count at the time of the request. Null when the serving source does not report it.
   */
  authorFollowers?: number | null;
  /**
   * Author's TikTok handle, without the leading @.
   */
  authorHandle?: string;
  /**
   * Author's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorImage?: string;
  /**
   * Author's display name.
   */
  authorName?: string;
  /**
   * Author's numeric TikTok user id.
   */
  authorUserId?: string;
  /**
   * Whether the author's account carries a TikTok verification badge. Null when the serving source does not report it.
   */
  authorVerified?: boolean | null;
  /**
   * Post caption.
   */
  caption?: string;
  /**
   * Number of comments. Some sources round large counts (48.5K instead of 48,536); name `comments` in requireFields to be served only by a source that returns the exact count. Absent when the serving source does not report it.
   */
  comments?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * Number of times the video was downloaded. Null when the serving source does not report it.
   */
  downloads?: number | null;
  /**
   * Length of the video in seconds.
   */
  durationSeconds?: number;
  /**
   * Hashtags carried in the caption, without the leading #. Empty when the post uses none; @-mentions are excluded.
   */
  hashtags?: string[];
  /**
   * Pixel height of the file in videoUrl.
   */
  height?: number;
  /**
   * TikTok video id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Cover image for the video. A signed, short-lived TikTok CDN URL, often served as HEIC rather than JPEG, so fetch it promptly and transcode if you need broad browser support.
   * Format: uri.
   */
  image?: string;
  /**
   * Number of likes. Some sources round large counts (2.9M instead of 2,884,604); name `likes` in requireFields to be served only by a source that returns the exact count. Absent when the serving source does not report it.
   */
  likes?: number;
  /**
   * Whether the video is labeled as a paid partnership. Null when the serving source does not report it.
   */
  paidPartnership?: boolean | null;
  /**
   * Two-letter region code the video was published from.
   */
  region?: string;
  /**
   * Number of times the video was saved to favorites. Absent when the serving source does not report it.
   */
  saves?: number;
  /**
   * Standard-resolution H.264 MP4 without the watermark (often 720p), playable in every browser; the same file as videoUrl when the source has no higher-resolution file. On a photo-mode post, the post's music. Signed and short-lived on the same terms as videoUrl.
   * Format: uri.
   */
  sdVideoUrl?: string;
  /**
   * Number of shares. Some sources round large counts (35.9K instead of 35,923); name `shares` in requireFields to be served only by a source that returns the exact count. Absent when the serving source does not report it.
   */
  shares?: number;
  /**
   * Credited author of the sound. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundAuthor?: string;
  /**
   * Id of the sound the video uses. Pass it to tiktok.song or tiktok.song_videos as clipId. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundClipId?: string;
  /**
   * Name of the sound. "original sound" means the creator's own audio rather than a licensed track. Some sources answer in another language ("原声" for original sound). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundTitle?: string;
  /**
   * Audio file URL of the sound. Signed and short-lived, so keep the query string. Null when the serving source does not report it.
   */
  soundUrl?: string | null;
  /**
   * Canonical TikTok URL of the video.
   */
  url?: string;
  /**
   * Direct MP4 without the TikTok watermark or handle overlay, at the highest resolution the source has: often 1080p and often encoded as H.265 (HEVC), which some browsers such as Firefox cannot play; use sdVideoUrl for those. On a photo-mode post it is the post's music, an audio file (MP4 or MP3), not a video. A signed, short-lived TikTok CDN URL, so fetch it promptly; the query params are the signature and must be kept intact. Send no cookies with the request - a tt_chain_token cookie makes the CDN answer 403. Still returned when the creator has turned off downloads: it is then the clean file TikTok streams for playback. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  videoUrl: string;
  /**
   * Number of plays. Some sources round large counts (32.7M instead of 32,736,400); name `views` in requireFields to be served only by a source that returns the exact count. Absent when the serving source does not report it.
   */
  views?: number;
  /**
   * Direct MP4 carrying TikTok's watermark and the creator's handle, the same file TikTok's own save button produces. Signed and short-lived on the same terms as videoUrl. Absent when the creator has turned off downloads, because TikTok then publishes no watermarked file. Usually absent on a photo-mode post.
   * Format: uri.
   */
  watermarkedUrl?: string;
  /**
   * Pixel width of the file in videoUrl.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * Input for TikTok Video Transcript (native captions) (tiktok.video_transcript).
 */
export interface TiktokVideoTranscriptInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `language`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a video that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("language" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * TikTok video URL on tiktok.com: a video or photo post (https://www.tiktok.com/@<user>/video/<id> or /photo/<id>) or a vm.tiktok.com, vt.tiktok.com or tiktok.com/t/ share link. A profile link (https://www.tiktok.com/@<user>), a /@<user>/<id> link without /video/ (TikTok sends it to the For You feed, not a video), a video file link (tiktokcdn.com) or a link to any other site is refused as invalid input, with no charge.
   */
  url: string;
}

/**
 * The `data` payload of TikTok Video Transcript (native captions) (tiktok.video_transcript).
 */
export interface TiktokVideoTranscriptData {
  /**
   * TikTok video id the transcript belongs to.
   */
  id?: string;
  /**
   * Language of the caption track, or null when the serving source does not report it.
   */
  language?: string | null;
  /**
   * The text of TikTok's own caption file for the video, as WebVTT. TikTok sometimes gives its app and its website different files for the same video; either one may be returned. Populated whenever the provider has data for the entity.
   */
  transcript: string;
  /**
   * Canonical TikTok URL of the video.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * Input for TikTok Video Transcript (AnyAPI speech to text) (tiktok.video_transcript_full).
 */
export interface TiktokVideoTranscriptFullInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Also store the video and return a hosted MP4 link that plays without TikTok's signed CDN URL. Charged as an extra on top of the transcript.
   * Default: false.
   */
  hostVideo?: boolean;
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
   * TikTok video URL (e.g. "https://www.tiktok.com/@user/video/1234567890").
   */
  url: string;
  /**
   * Return per-word timings inside each segment. Words carry timings only; the recognizer scores a phrase rather than a word, so there is no per-word confidence to report.
   * Default: false.
   */
  wordTimestamps?: boolean;
}

export interface TiktokVideoTranscriptFullSegment {
  /**
   * Segment end offset in seconds, taken from the last word it contains.
   * Range: minimum 0.
   */
  endSeconds: number;
  /**
   * Detected language for this segment.
   */
  language?: string;
  /**
   * Speaker label for this segment, stable within one response and meaningless across responses. Telling voices apart is a guess, not an identification, and the label is not a name.
   */
  speaker?: string;
  /**
   * Segment start offset in seconds, taken from the first word it contains.
   * Range: minimum 0.
   */
  startSeconds: number;
  /**
   * Text of this segment.
   */
  text: string;
  /**
   * Per-word timings for this segment, returned only when the request set wordTimestamps. Words carry no confidence score: the recognizer scores a phrase rather than a word.
   */
  words?: TiktokVideoTranscriptFullWord[];
  [extra: string]: unknown;
}

export interface TiktokVideoTranscriptFullWord {
  /**
   * Word end offset in seconds.
   * Range: minimum 0.
   */
  endSeconds?: number;
  /**
   * Word start offset in seconds.
   * Range: minimum 0.
   */
  startSeconds?: number;
  /**
   * The recognized word, in display form with its own punctuation.
   */
  text: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Video Transcript (AnyAPI speech to text) (tiktok.video_transcript_full).
 */
export interface TiktokVideoTranscriptFullData {
  /**
   * Size of the hosted MP4 in bytes.
   * Range: minimum 0.
   */
  bytes?: number;
  /**
   * Video duration in seconds.
   * Range: minimum 0.
   */
  durationSeconds?: number;
  /**
   * When the hosted link stops working. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  expiresUtc?: number;
  /**
   * Hosted MP4 link, returned only when the request set hostVideo. It plays without TikTok's signed CDN URL and without any cookie, and it stops working at expiresUtc.
   * Format: uri.
   */
  hostedUrl?: string;
  /**
   * TikTok video id.
   */
  id?: string;
  /**
   * Detected spoken language of the audio (BCP-47 style code, e.g. "en").
   */
  language?: string;
  /**
   * Creator handle, without the leading @.
   */
  ownerUsername?: string;
  /**
   * Timed transcript segments in playback order, one per sentence, so a segment locates a specific line in the video rather than a whole speaker turn. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  segments?: TiktokVideoTranscriptFullSegment[];
  /**
   * How the text was produced. "audio_asr" means the words come from speech recognition over the video's audio, never from a caption track TikTok published - for TikTok's own captions, use tiktok.video_transcript. "transcript_unavailable" means recognition did not complete for this video, so the transcript is empty for that reason rather than because the video has no speech in it; the rest of the record is still what we resolved, and no audio time is charged. "no_audio" means there was nothing to listen to: the video has no audio track, or the post has no video. The transcript is empty because that is the answer, the rest of the record is still what we resolved, and only the request price is charged, with no audio time. Populated whenever the provider has data for the entity.
   * One of: audio_asr, no_audio, transcript_unavailable.
   */
  source: "audio_asr" | "no_audio" | "transcript_unavailable" | (string & {});
  /**
   * Cover image for the video. A signed, short-lived TikTok CDN URL, often served as HEIC rather than JPEG, so fetch it promptly and transcode if you need broad browser support.
   * Format: uri.
   */
  thumbnailUrl?: string;
  /**
   * Full spoken-word transcript, recognized from the video's audio track. Populated whenever the provider has data for the entity.
   */
  transcript: string;
  /**
   * Canonical URL of the video this transcript came from.
   * Format: uri.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * Typed methods for the tiktok platform. Attached to the AnyAPI client as
 * `client.tiktok`.
 */
export class TiktokNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * TikTok Ad Library Ad
   *
   * Fetch full details for a single TikTok ad (brand, title, spend, CTR, objectives, landing page, and video info).
   *
   * @example
   * const res = await client.tiktok.adLibraryAd({ adId: "7184210176052101121" });
   */
  adLibraryAd(
    input: TiktokAdLibraryAdInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokAdLibraryAdData>> {
    return this._core.run("tiktok.ad_library_ad", input, options);
  }

  /**
   * TikTok Ad Library Search
   *
   * Search TikTok's public Ads Library by keyword or advertiser (advertiser, title, audience band, run dates, library link, and video).
   *
   * @example
   * const res = await client.tiktok.adLibrarySearch({ query: "spotify" });
   */
  adLibrarySearch(
    input: TiktokAdLibrarySearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokAdLibrarySearchData>> {
    return this._core.run("tiktok.ad_library_search", input, options);
  }

  /**
   * Iterate every result of TikTok Ad Library Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterAdLibrarySearch(
    input: TiktokAdLibrarySearchInput,
    options?: RequestOptions,
  ): Paginator<TiktokAdLibrarySearchAd, RunResult<TiktokAdLibrarySearchData>> {
    return paginate<
      TiktokAdLibrarySearchAd,
      RunResult<TiktokAdLibrarySearchData>
    >(
      this._core,
      "tiktok.ad_library_search",
      input as unknown as Record<string, unknown>,
      "ads",
      false,
      options,
    );
  }

  /**
   * TikTok Ad Transparency Search
   *
   * Search TikTok's EU Commercial Content Library by keyword or advertiser ID.
   *
   * @example
   * const res = await client.tiktok.adTransparencySearch({ days: 30, query: "nike", region: "DE" });
   */
  adTransparencySearch(
    input: TiktokAdTransparencySearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokAdTransparencySearchData>> {
    return this._core.run("tiktok.ad_transparency_search", input, options);
  }

  /**
   * Iterate every result of TikTok Ad Transparency Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterAdTransparencySearch(
    input: TiktokAdTransparencySearchInput,
    options?: RequestOptions,
  ): Paginator<
    TiktokAdTransparencySearchAd,
    RunResult<TiktokAdTransparencySearchData>
  > {
    return paginate<
      TiktokAdTransparencySearchAd,
      RunResult<TiktokAdTransparencySearchData>
    >(
      this._core,
      "tiktok.ad_transparency_search",
      input as unknown as Record<string, unknown>,
      "ads",
      false,
      options,
    );
  }

  /**
   * TikTok Audience Demographics
   *
   * Get the audience country breakdown (follower count and share per country) for a TikTok creator by handle.
   *
   * @example
   * const res = await client.tiktok.audienceDemographics({ handle: "shakira" });
   */
  audienceDemographics(
    input: TiktokAudienceDemographicsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokAudienceDemographicsData>> {
    return this._core.run("tiktok.audience_demographics", input, options);
  }

  /**
   * TikTok Comment Replies
   *
   * List the replies to a TikTok comment with cursor pagination (text, author, likes).
   *
   * @example
   * const res = await client.tiktok.commentReplies({ commentId: "7623828115408274207", url: "https://www.tiktok.com/@stoolpresidente/video/7623818255903329566" });
   */
  commentReplies(
    input: TiktokCommentRepliesInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokCommentRepliesData>> {
    return this._core.run("tiktok.comment_replies", input, options);
  }

  /**
   * Iterate every result of TikTok Comment Replies across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterCommentReplies(
    input: TiktokCommentRepliesInput,
    options?: RequestOptions,
  ): Paginator<
    TiktokCommentRepliesComment,
    RunResult<TiktokCommentRepliesData>
  > {
    return paginate<
      TiktokCommentRepliesComment,
      RunResult<TiktokCommentRepliesData>
    >(
      this._core,
      "tiktok.comment_replies",
      input as unknown as Record<string, unknown>,
      "comments",
      false,
      options,
    );
  }

  /**
   * TikTok Followers
   *
   * List the followers of a TikTok account by username, returning each follower's profile basics.
   *
   * @example
   * const res = await client.tiktok.followers({ handle: "stoolpresidente" });
   */
  followers(
    input: TiktokFollowersInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokFollowersData>> {
    return this._core.run("tiktok.followers", input, options);
  }

  /**
   * Iterate every result of TikTok Followers across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterFollowers(
    input: TiktokFollowersInput,
    options?: RequestOptions,
  ): Paginator<TiktokFollowersFollower, RunResult<TiktokFollowersData>> {
    return paginate<TiktokFollowersFollower, RunResult<TiktokFollowersData>>(
      this._core,
      "tiktok.followers",
      input as unknown as Record<string, unknown>,
      "followers",
      false,
      options,
    );
  }

  /**
   * TikTok Following
   *
   * List the accounts a TikTok user follows (handle, display name, follower count, bio) by username.
   *
   * @example
   * const res = await client.tiktok.following({ handle: "stoolpresidente" });
   */
  following(
    input: TiktokFollowingInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokFollowingData>> {
    return this._core.run("tiktok.following", input, options);
  }

  /**
   * Iterate every result of TikTok Following across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterFollowing(
    input: TiktokFollowingInput,
    options?: RequestOptions,
  ): Paginator<TiktokFollowingFollowing, RunResult<TiktokFollowingData>> {
    return paginate<TiktokFollowingFollowing, RunResult<TiktokFollowingData>>(
      this._core,
      "tiktok.following",
      input as unknown as Record<string, unknown>,
      "following",
      false,
      options,
    );
  }

  /**
   * TikTok Hashtag Videos
   *
   * List TikTok videos for a hashtag, new and old ones mixed (creator, caption, views, likes, shares).
   *
   * @example
   * const res = await client.tiktok.hashtagVideos({ hashtag: "cooking", limit: 3 });
   */
  hashtagVideos(
    input: TiktokHashtagVideosInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokHashtagVideosData>> {
    return this._core.run("tiktok.hashtag_videos", input, options);
  }

  /**
   * Iterate every result of TikTok Hashtag Videos across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterHashtagVideos(
    input: TiktokHashtagVideosInput,
    options?: RequestOptions,
  ): Paginator<TiktokHashtagVideosItem, RunResult<TiktokHashtagVideosData>> {
    return paginate<
      TiktokHashtagVideosItem,
      RunResult<TiktokHashtagVideosData>
    >(
      this._core,
      "tiktok.hashtag_videos",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * TikTok Live
   *
   * Check whether a TikTok creator is live and get the current live room (title, viewers, start time) by handle.
   *
   * @example
   * const res = await client.tiktok.live({ handle: "thejustalex" });
   */
  live(
    input: TiktokLiveInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokLiveData>> {
    return this._core.run("tiktok.live", input, options);
  }

  /**
   * TikTok Photos
   *
   * Get every image in a TikTok photo-mode (slideshow) post by URL, in order, with pixel dimensions. Every image comes without TikTok's watermark, and the watermarked version of each is included too when the serving source has it. Videos carry no images - use tiktok.video_download for those.
   *
   * @example
   * const res = await client.tiktok.photos({ url: "https://www.tiktok.com/@foodbyfranchi/video/7479916555602513174" });
   */
  photos(
    input: TiktokPhotosInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokPhotosData>> {
    return this._core.run("tiktok.photos", input, options);
  }

  /**
   * TikTok Playlist Videos
   *
   * List the videos inside one TikTok playlist by playlist URL or id, in playlist order, with view, like and comment counts.
   *
   * @example
   * const res = await client.tiktok.playlistVideos({ url: "https://www.tiktok.com/@mrbeast/playlist/Beast%20Games-7596415294902389534" });
   */
  playlistVideos(
    input: TiktokPlaylistVideosInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokPlaylistVideosData>> {
    return this._core.run("tiktok.playlist_videos", input, options);
  }

  /**
   * Iterate every result of TikTok Playlist Videos across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterPlaylistVideos(
    input: TiktokPlaylistVideosInput,
    options?: RequestOptions,
  ): Paginator<TiktokPlaylistVideosVideo, RunResult<TiktokPlaylistVideosData>> {
    return paginate<
      TiktokPlaylistVideosVideo,
      RunResult<TiktokPlaylistVideosData>
    >(
      this._core,
      "tiktok.playlist_videos",
      input as unknown as Record<string, unknown>,
      "videos",
      false,
      options,
    );
  }

  /**
   * TikTok Profile
   *
   * Get a TikTok profile and user info by username: followers, following, likes, video count, bio, and verified status for any public account.
   *
   * @example
   * const res = await client.tiktok.profile({ handle: "zachking" });
   */
  profile(
    input: TiktokProfileInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokProfileData>> {
    return this._core.run("tiktok.profile", input, options);
  }

  /**
   * TikTok Profile Contact Info
   *
   * Find the public contact email behind a TikTok creator's profile: the address written into the bio plus any published on the site the profile links to, each labelled with where it came from. Returns the creator's profile stats and linked social accounts alongside.
   *
   * @example
   * const res = await client.tiktok.profileContact({ handle: "thekoreanvegan" });
   */
  profileContact(
    input: TiktokProfileContactInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokProfileContactData>> {
    return this._core.run("tiktok.profile_contact", input, options);
  }

  /**
   * TikTok Profile Playlists
   *
   * List the playlists a TikTok creator has published on their profile, with each playlist's name, video count and cover image.
   *
   * @example
   * const res = await client.tiktok.profilePlaylists({ secUid: "MS4wLjABAAAABKjQkOz_IIzXXzEAl_9LGsWhvK-gBnlczwRPXK8EmxAp6K3X0qiaP5_OEqmm0XwG" });
   */
  profilePlaylists(
    input: TiktokProfilePlaylistsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokProfilePlaylistsData>> {
    return this._core.run("tiktok.profile_playlists", input, options);
  }

  /**
   * Iterate every result of TikTok Profile Playlists across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterProfilePlaylists(
    input: TiktokProfilePlaylistsInput,
    options?: RequestOptions,
  ): Paginator<
    TiktokProfilePlaylistsPlaylist,
    RunResult<TiktokProfilePlaylistsData>
  > {
    return paginate<
      TiktokProfilePlaylistsPlaylist,
      RunResult<TiktokProfilePlaylistsData>
    >(
      this._core,
      "tiktok.profile_playlists",
      input as unknown as Record<string, unknown>,
      "playlists",
      false,
      options,
    );
  }

  /**
   * TikTok Profile Region
   *
   * Get the country TikTok lists for a creator's account, by handle.
   *
   * @example
   * const res = await client.tiktok.profileRegion({ handle: "stoolpresidente" });
   */
  profileRegion(
    input: TiktokProfileRegionInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokProfileRegionData>> {
    return this._core.run("tiktok.profile_region", input, options);
  }

  /**
   * TikTok Profile Reposts
   *
   * List the videos a TikTok creator has reposted to their profile, with view, like and comment counts and cursor pagination.
   *
   * @example
   * const res = await client.tiktok.profileReposts({ secUid: "MS4wLjABAAAABKjQkOz_IIzXXzEAl_9LGsWhvK-gBnlczwRPXK8EmxAp6K3X0qiaP5_OEqmm0XwG" });
   */
  profileReposts(
    input: TiktokProfileRepostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokProfileRepostsData>> {
    return this._core.run("tiktok.profile_reposts", input, options);
  }

  /**
   * Iterate every result of TikTok Profile Reposts across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterProfileReposts(
    input: TiktokProfileRepostsInput,
    options?: RequestOptions,
  ): Paginator<TiktokProfileRepostsVideo, RunResult<TiktokProfileRepostsData>> {
    return paginate<
      TiktokProfileRepostsVideo,
      RunResult<TiktokProfileRepostsData>
    >(
      this._core,
      "tiktok.profile_reposts",
      input as unknown as Record<string, unknown>,
      "videos",
      false,
      options,
    );
  }

  /**
   * TikTok Profile Videos
   *
   * Get a TikTok user's videos by username: a creator's recent videos with view, like, and comment counts.
   *
   * @example
   * const res = await client.tiktok.profileVideos({ handle: "zachking" });
   */
  profileVideos(
    input: TiktokProfileVideosInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokProfileVideosData>> {
    return this._core.run("tiktok.profile_videos", input, options);
  }

  /**
   * Iterate every result of TikTok Profile Videos across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterProfileVideos(
    input: TiktokProfileVideosInput,
    options?: RequestOptions,
  ): Paginator<TiktokProfileVideosVideo, RunResult<TiktokProfileVideosData>> {
    return paginate<
      TiktokProfileVideosVideo,
      RunResult<TiktokProfileVideosData>
    >(
      this._core,
      "tiktok.profile_videos",
      input as unknown as Record<string, unknown>,
      "videos",
      false,
      options,
    );
  }

  /**
   * TikTok Hashtag Search
   *
   * Search TikTok by hashtag and get matching videos (caption, views, likes, comments, shares) as normalized JSON.
   *
   * @example
   * const res = await client.tiktok.searchHashtag({ query: "recipe" });
   */
  searchHashtag(
    input: TiktokSearchHashtagInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokSearchHashtagData>> {
    return this._core.run("tiktok.search_hashtag", input, options);
  }

  /**
   * Iterate every result of TikTok Hashtag Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchHashtag(
    input: TiktokSearchHashtagInput,
    options?: RequestOptions,
  ): Paginator<TiktokSearchHashtagVideo, RunResult<TiktokSearchHashtagData>> {
    return paginate<
      TiktokSearchHashtagVideo,
      RunResult<TiktokSearchHashtagData>
    >(
      this._core,
      "tiktok.search_hashtag",
      input as unknown as Record<string, unknown>,
      "videos",
      false,
      options,
    );
  }

  /**
   * TikTok Keyword Search
   *
   * Search TikTok by keyword and get matching videos (caption, views, likes, comments, shares) as normalized JSON.
   *
   * @example
   * const res = await client.tiktok.searchKeyword({ query: "cooking", datePosted: 0, sortBy: "relevance" });
   */
  searchKeyword(
    input: TiktokSearchKeywordInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokSearchKeywordData>> {
    return this._core.run("tiktok.search_keyword", input, options);
  }

  /**
   * Iterate every result of TikTok Keyword Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchKeyword(
    input: TiktokSearchKeywordInput,
    options?: RequestOptions,
  ): Paginator<TiktokSearchKeywordVideo, RunResult<TiktokSearchKeywordData>> {
    return paginate<
      TiktokSearchKeywordVideo,
      RunResult<TiktokSearchKeywordData>
    >(
      this._core,
      "tiktok.search_keyword",
      input as unknown as Record<string, unknown>,
      "videos",
      false,
      options,
    );
  }

  /**
   * TikTok Photo Search
   *
   * Search TikTok for photo-mode (slideshow) posts by keyword, with every image in each post plus view, like and comment counts. tiktok.search_keyword returns videos and drops these.
   *
   * @example
   * const res = await client.tiktok.searchPhotos({ query: "latte art" });
   */
  searchPhotos(
    input: TiktokSearchPhotosInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokSearchPhotosData>> {
    return this._core.run("tiktok.search_photos", input, options);
  }

  /**
   * Iterate every result of TikTok Photo Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchPhotos(
    input: TiktokSearchPhotosInput,
    options?: RequestOptions,
  ): Paginator<TiktokSearchPhotosPost, RunResult<TiktokSearchPhotosData>> {
    return paginate<TiktokSearchPhotosPost, RunResult<TiktokSearchPhotosData>>(
      this._core,
      "tiktok.search_photos",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }

  /**
   * TikTok Search Suggestions
   *
   * Get the search terms TikTok suggests for a keyword, each with its language and relative weight - the queries real TikTok users type around your topic.
   *
   * @example
   * const res = await client.tiktok.searchSuggestions({ query: "protein powder" });
   */
  searchSuggestions(
    input: TiktokSearchSuggestionsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokSearchSuggestionsData>> {
    return this._core.run("tiktok.search_suggestions", input, options);
  }

  /**
   * TikTok Top Search
   *
   * Search TikTok's top results for a keyword (caption, views, likes, comments, shares) with cursor pagination.
   *
   * @example
   * const res = await client.tiktok.searchTop({ query: "funny" });
   */
  searchTop(
    input: TiktokSearchTopInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokSearchTopData>> {
    return this._core.run("tiktok.search_top", input, options);
  }

  /**
   * Iterate every result of TikTok Top Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchTop(
    input: TiktokSearchTopInput,
    options?: RequestOptions,
  ): Paginator<TiktokSearchTopItem, RunResult<TiktokSearchTopData>> {
    return paginate<TiktokSearchTopItem, RunResult<TiktokSearchTopData>>(
      this._core,
      "tiktok.search_top",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * TikTok User Search
   *
   * Search TikTok accounts by keyword (handle, nickname, follower count) with cursor pagination. A first page holds up to 30 accounts, depending on the source.
   *
   * @example
   * const res = await client.tiktok.searchUsers({ query: "chef" });
   */
  searchUsers(
    input: TiktokSearchUsersInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokSearchUsersData>> {
    return this._core.run("tiktok.search_users", input, options);
  }

  /**
   * Iterate every result of TikTok User Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchUsers(
    input: TiktokSearchUsersInput,
    options?: RequestOptions,
  ): Paginator<TiktokSearchUsersUser, RunResult<TiktokSearchUsersData>> {
    return paginate<TiktokSearchUsersUser, RunResult<TiktokSearchUsersData>>(
      this._core,
      "tiktok.search_users",
      input as unknown as Record<string, unknown>,
      "users",
      false,
      options,
    );
  }

  /**
   * TikTok Song
   *
   * Fetch details for a TikTok song or sound (title, author, duration, cover art, and how many videos use it).
   *
   * @example
   * const res = await client.tiktok.song({ clipId: "7439295283975702544" });
   */
  song(
    input: TiktokSongInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokSongData>> {
    return this._core.run("tiktok.song", input, options);
  }

  /**
   * TikTok Song Videos
   *
   * List TikTok videos that use a given song or sound (with descriptions, authors, and engagement stats).
   *
   * @example
   * const res = await client.tiktok.songVideos({ clipId: "7439295283975702544" });
   */
  songVideos(
    input: TiktokSongVideosInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokSongVideosData>> {
    return this._core.run("tiktok.song_videos", input, options);
  }

  /**
   * Iterate every result of TikTok Song Videos across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSongVideos(
    input: TiktokSongVideosInput,
    options?: RequestOptions,
  ): Paginator<TiktokSongVideosVideo, RunResult<TiktokSongVideosData>> {
    return paginate<TiktokSongVideosVideo, RunResult<TiktokSongVideosData>>(
      this._core,
      "tiktok.song_videos",
      input as unknown as Record<string, unknown>,
      "videos",
      false,
      options,
    );
  }

  /**
   * TikTok Top Ads Search
   *
   * Search TikTok Creative Center top video ads by keyword, with campaign objective, performance percentile, and time-window filters.
   *
   * @example
   * const res = await client.tiktok.topAdsSearch({ query: "glasses" });
   */
  topAdsSearch(
    input: TiktokTopAdsSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokTopAdsSearchData>> {
    return this._core.run("tiktok.top_ads_search", input, options);
  }

  /**
   * TikTok Trending Feed
   *
   * Sample TikTok's For You feed as served to a viewer in one country (caption, views, likes, comments, author). Returns a rotating sample, not a ranked chart.
   *
   * @example
   * const res = await client.tiktok.trendingFeed({ region: "US" });
   */
  trendingFeed(
    input: TiktokTrendingFeedInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokTrendingFeedData>> {
    return this._core.run("tiktok.trending_feed", input, options);
  }

  /**
   * TikTok Trending Hashtags
   *
   * Rank TikTok's trending hashtags for one country and industry, with each hashtag's daily popularity curve, post count, video views, and leading creators. Ranks 15 industry categories, or omit industry for the all-industries board. Returns up to the top 100 hashtags of a board in one call. Covers 27 markets: AE, AR, AU, BR, CA, CO, DE, EG, ES, FR, GB, ID, IL, IT, JP, KR, MX, MY, PH, SA, SG, TH, TR, TW, US, VN, ZA.
   *
   * @example
   * const res = await client.tiktok.trendingHashtags({ limit: 3, period: 7, region: "US" });
   */
  trendingHashtags(
    input: TiktokTrendingHashtagsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokTrendingHashtagsData>> {
    return this._core.run("tiktok.trending_hashtags", input, options);
  }

  /**
   * TikTok User Stories
   *
   * Get a TikTok creator's active public stories by username: video or photo links, cover, posting and expiry times, and view, like, share and save counts.
   *
   * @example
   * const res = await client.tiktok.userStories({ handle: "jasonderulo" });
   */
  userStories(
    input: TiktokUserStoriesInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokUserStoriesData>> {
    return this._core.run("tiktok.user_stories", input, options);
  }

  /**
   * TikTok Video
   *
   * Fetch a single TikTok video by URL with its caption and engagement counts (views, likes, comments, shares, saves).
   *
   * @example
   * const res = await client.tiktok.video({ url: "https://www.tiktok.com/@mrbeast/video/7654638524729216287?_r=1&u_code=elgjf3ff8cajhk&preview_pb=0&sharer_language=en&_d=elh6737j6kjl71&share_item_id=7654638524729216287&source=h5_m" });
   */
  video(
    input: TiktokVideoInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokVideoData>> {
    return this._core.run("tiktok.video", input, options);
  }

  /**
   * TikTok Video Analytics
   *
   * TikTok video analytics by URL: how one post performed over time. Returns views, likes, comments and saves per hour while the post is young and per day after that, covering its first 14 days from posting, plus the lifetime totals and TikTok's one-line overview of the post's performance. Posts older than 14 days return the totals with empty timelines. For the totals alone, tiktok.video is the cheaper lookup.
   *
   * @example
   * const res = await client.tiktok.videoAnalytics({ url: "https://www.tiktok.com/@nike/video/7714381579564387598" });
   */
  videoAnalytics(
    input: TiktokVideoAnalyticsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokVideoAnalyticsData>> {
    return this._core.run("tiktok.video_analytics", input, options);
  }

  /**
   * TikTok Video Comments
   *
   * Get TikTok comments: list the comments on a TikTok video by URL, with text, author, likes, and reply count. A page holds up to 50 comments, depending on the source. TikTok can reorder comments between pages or end the list early, so reading every page can repeat some comments and miss others, often ones with few likes.
   *
   * @example
   * const res = await client.tiktok.videoComments({ url: "https://www.tiktok.com/@zachking/video/7650468599424945422?_r=1&u_code=f0hj7d780760m9&preview_pb=0&sharer_language=en&_d=f0hj7blh067h71&share_item_id=7650468599424945422&source=h5_m" });
   */
  videoComments(
    input: TiktokVideoCommentsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokVideoCommentsData>> {
    return this._core.run("tiktok.video_comments", input, options);
  }

  /**
   * Iterate every result of TikTok Video Comments across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterVideoComments(
    input: TiktokVideoCommentsInput,
    options?: RequestOptions,
  ): Paginator<TiktokVideoCommentsComment, RunResult<TiktokVideoCommentsData>> {
    return paginate<
      TiktokVideoCommentsComment,
      RunResult<TiktokVideoCommentsData>
    >(
      this._core,
      "tiktok.video_comments",
      input as unknown as Record<string, unknown>,
      "comments",
      false,
      options,
    );
  }

  /**
   * TikTok Video Download
   *
   * Get the playable media files behind a TikTok video URL: the clean no-watermark MP4 and the cover image, with duration and pixel dimensions, plus the watermarked MP4 TikTok's own save button produces when the serving source has it. A photo-mode post has no video: for one, videoUrl and sdVideoUrl carry the post's music (an audio file) and watermarkedUrl is usually absent, or the call may answer not found; use tiktok.photos for its images.
   *
   * @example
   * const res = await client.tiktok.videoDownload({ url: "https://www.tiktok.com/@mrbeast/video/7654638524729216287" });
   */
  videoDownload(
    input: TiktokVideoDownloadInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokVideoDownloadData>> {
    return this._core.run("tiktok.video_download", input, options);
  }

  /**
   * TikTok Video Transcript (native captions)
   *
   * Fetch the caption track TikTok itself published for a video, as TikTok wrote it. It is the cheapest way to get the words, and it is only as good as TikTok's own transcription: it mishears names and uncommon words, and many videos - especially non-English ones - have no caption track at all, which comes back as not found. When you need the words to be right, or there is no track to read, tiktok.video_transcript_full transcribes the audio with AnyAPI's own speech-to-text instead.
   *
   * @example
   * const res = await client.tiktok.videoTranscript({ url: "https://www.tiktok.com/@washingtonpost/video/7609177768793787679" });
   */
  videoTranscript(
    input: TiktokVideoTranscriptInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokVideoTranscriptData>> {
    return this._core.run("tiktok.video_transcript", input, options);
  }

  /**
   * TikTok Video Transcript (AnyAPI speech to text)
   *
   * Transcribe the spoken audio of a TikTok video with AnyAPI's own speech-to-text: timed sentence-level segments, speaker labels, detected language, and optional per-word timings, for videos TikTok publishes no caption track for and for videos whose caption track gets the words wrong. AnyAPI downloads the video and runs the audio through MAI-Transcribe rather than reading anything TikTok wrote, which is why it handles non-English speech and hears words the native captions mishear. The answer also carries the video's id, URL, creator handle, and cover image. Turn on hostVideo to also get the MP4 on a hosted link that plays without TikTok's signed, short-lived CDN URL expiring on you. If you only want whatever TikTok itself published and you want it for a tenth of the price, tiktok.video_transcript is that.
   *
   * @example
   * const res = await client.tiktok.videoTranscriptFull({ url: "https://www.tiktok.com/@thatdudecancook/video/7649086431641521421" });
   */
  videoTranscriptFull(
    input: TiktokVideoTranscriptFullInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokVideoTranscriptFullData>> {
    return this._core.run("tiktok.video_transcript_full", input, options);
  }
}
