// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for LinkedIn Ad Details (linkedin.ad).
 */
export interface LinkedinAdInput {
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
   * LinkedIn Ad Library ad URL (e.g. "https://www.linkedin.com/ad-library/detail/666281156").
   */
  url: string;
}

/**
 * The `data` payload of LinkedIn Ad Details (linkedin.ad).
 */
export interface LinkedinAdData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  adType: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  advertiser: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  advertiserLinkedinPage: string;
  /**
   * Advertiser logo image URL. The query string is a signed token, so keep the URL intact.
   */
  advertiserLogo?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  cta: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  description: string;
  destinationUrl: string;
  /**
   * ISO 8601 date.
   */
  endDate: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  headline: string;
  id: string;
  image: string;
  /**
   * ISO 8601 date.
   */
  startDate: string;
  totalImpressions: string;
  /**
   * Canonical LinkedIn Ad Library URL for this ad.
   */
  url?: string;
  /**
   * Playable video URL for a video ad, or empty string. The query string is a signed token, so keep the URL intact.
   */
  videoUrl?: string;
  [extra: string]: unknown;
}

/**
 * Input for LinkedIn Ads Library (linkedin.ads).
 */
export interface LinkedinAdsInput {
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
   * Maximum number of results to return (1-20, default 20). You are billed per result returned, so a lower limit costs less.
   * Range: minimum 1, maximum 20.
   */
  limit?: number;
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
   * LinkedIn Ad Library search URL or a LinkedIn company URL (e.g. https://www.linkedin.com/ad-library/search?companyIds=1035).
   */
  url: string;
}

/**
 * A LinkedIn ad: advertiser, creative text, format, and ad library URL.
 */
export interface LinkedinAdsItem {
  /**
   * Advertiser (company) name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  advertiser?: string;
  /**
   * Advertiser logo image URL.
   */
  advertiserLogo?: string;
  /**
   * Ad format (e.g. SINGLE_IMAGE, VIDEO).
   */
  format?: string;
  /**
   * LinkedIn ad id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Ad creative image URL.
   */
  image?: string;
  /**
   * Ad creative body text.
   */
  text?: string;
  /**
   * Canonical LinkedIn Ad Library detail URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Ads Library (linkedin.ads).
 */
export interface LinkedinAdsData {
  /**
   * Ad records from the LinkedIn Ad Library. Populated whenever the provider has data for the entity.
   */
  items: LinkedinAdsItem[];
}

/**
 * Input for LinkedIn Ad Search (linkedin.ads_search).
 */
export interface LinkedinAdsSearchInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Company name to search (e.g. "microsoft").
   */
  company?: string;
  /**
   * LinkedIn company identifier.
   */
  companyId?: string;
  /**
   * Comma-separated two-letter country codes (e.g. "US,CA,MX").
   */
  countries?: string;
  /**
   * Opaque pagination cursor from a previous response's `nextCursor`; omit for the first page.
   */
  cursor?: string;
  /**
   * Search end date in YYYY-MM-DD format. Today or a later date is moved back to yesterday in UTC when your range overlaps LinkedIn's accepted dates. When you send startDate without endDate, the search ends yesterday in UTC, the latest day LinkedIn accepts.
   */
  endDate?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Keyword term for the ad search.
   */
  keyword?: string;
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Legacy pagination alias. Prefer `cursor`; omit both fields for the first page.
   */
  paginationToken?: string;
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
   * Search start date in YYYY-MM-DD format. An earlier date is moved up to one year ago in UTC when your range overlaps LinkedIn's accepted dates.
   */
  startDate?: string;
}

export interface LinkedinAdsSearchAd {
  /**
   * Populated whenever the provider has data for the entity.
   */
  adType: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  advertiser: string;
  advertiserLinkedinPage: string;
  /**
   * Advertiser logo image URL. The query string is a signed token, so keep the URL intact.
   */
  advertiserLogo?: string;
  cta: string;
  /**
   * Ad text. LinkedIn's search results show a preview cut at about 120 characters ending in "..." on some ads; linkedin.ad returns the full text.
   */
  description: string;
  destinationUrl: string;
  endDate: string;
  headline: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  startDate: string;
  totalImpressions: string;
  /**
   * Canonical LinkedIn Ad Library URL for this ad.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Ad Search (linkedin.ads_search).
 */
export interface LinkedinAdsSearchData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  ads: LinkedinAdsSearchAd[];
  nextCursor: string | null;
  /**
   * Total matching ads LinkedIn reports for the search. LinkedIn gives it on the first page only; on later pages it is 0, meaning not given, so keep the first page's total.
   */
  totalAds: number;
}

/**
 * Input for LinkedIn Article (linkedin.article).
 */
export interface LinkedinArticleInput {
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
   * Public LinkedIn article or newsletter issue URL, e.g. https://www.linkedin.com/pulse/your-article-slug. Pair it with the attachmentUrl returned by linkedin.search_posts_full to read the article behind a post.
   * Format: uri.
   */
  url: string;
}

/**
 * The `data` payload of LinkedIn Article (linkedin.article).
 */
export interface LinkedinArticleData {
  /**
   * Display name of the person or organization that published the article. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  author?: string;
  /**
   * Follower count of the author at capture time.
   */
  authorFollowers?: number;
  /**
   * Canonical LinkedIn profile or company URL of the author.
   * Format: uri.
   */
  authorUrl?: string;
  /**
   * Full body text of the article as plain text. Populated whenever the provider has data for the entity.
   */
  body: string;
  /**
   * Total comments on the article.
   */
  comments?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Short summary of the article, as LinkedIn presents it in previews.
   */
  description?: string;
  /**
   * Cover image URL of the article.
   * Format: uri.
   */
  image?: string;
  /**
   * Total reactions on the article.
   */
  reactions?: number;
  /**
   * Title of the article. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Kind of LinkedIn publication, e.g. article or issue (a newsletter edition).
   */
  type?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  updatedUtc?: number;
  /**
   * Canonical URL of the article. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * Input for LinkedIn Comment Reactions (linkedin.comment_reactions).
 */
export interface LinkedinCommentReactionsInput {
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
   * Which page of up to 100 reactions to return, starting at 1 (default 1). Each page is billed as one request; totalPages in the response says how many there are.
   * Range: minimum 1.
   * Default: 1.
   */
  page?: number;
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
   * LinkedIn comment URL, as returned in the url field of linkedin.post_comments or copied with "Copy link to comment" (a /feed/update/... link carrying commentUrn and dashCommentUrn). A post URL without dashCommentUrn, or a reply's URL (carrying replyUrn), is refused as invalid input, with no charge.
   */
  url: string;
}

export interface LinkedinCommentReactionsItem {
  /**
   * The reactor - the person or company that reacted.
   */
  actor: {
    /**
     * LinkedIn member or company id of the reactor. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    id?: string;
    /**
     * Profile picture URL of the reactor.
     */
    image?: string;
    /**
     * Canonical LinkedIn profile or company URL of the reactor. Populated whenever the provider has data for the entity.
     * Format: uri.
     * Present whenever the upstream returns this record.
     */
    linkedinUrl?: string;
    /**
     * Full name of the reactor (or company name). Populated whenever the provider has data for the entity.
     */
    name: string;
    /**
     * Reactor's current job title / headline (or follower count for a company). Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    position?: string;
  };
  /**
   * LinkedIn URN of the comment that was reacted to, naming its post and the comment id (e.g. urn:li:comment:(activity:7510715600319467520,7510768837462745088)).
   */
  commentUrn?: string;
  /**
   * LinkedIn identifier of the reaction.
   */
  id?: string;
  /**
   * Reaction kind (e.g. LIKE, PRAISE, EMPATHY, INTEREST, APPRECIATION, ENTERTAINMENT).
   */
  reactionType: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Comment Reactions (linkedin.comment_reactions).
 */
export interface LinkedinCommentReactionsData {
  /**
   * Reactions on the comment, one record per reactor, newest first.
   */
  items: LinkedinCommentReactionsItem[];
  /**
   * The page this response holds, starting at 1.
   */
  page?: number;
  /**
   * How many pages of up to 100 reactions the comment has.
   */
  totalPages?: number;
  /**
   * How many reactions the comment has in total, across every page.
   */
  totalResults?: number;
}

/**
 * Input for LinkedIn Comment Replies (linkedin.comment_replies).
 */
export interface LinkedinCommentRepliesInput {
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
   * LinkedIn comment URL, as returned in the url field of linkedin.post_comments or copied with "Copy link to comment" (a /feed/update/... link carrying commentUrn and dashCommentUrn). A reply's URL returns the thread it belongs to. A post URL without dashCommentUrn is refused as invalid input, with no charge.
   */
  url: string;
}

export interface LinkedinCommentRepliesItem {
  /**
   * The person or company that replied.
   */
  actor?: {
    /**
     * LinkedIn identifier of the replier.
     */
    id?: string;
    /**
     * Profile picture URL of the replier. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    image?: string;
    /**
     * Canonical LinkedIn URL of the replier. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    linkedinUrl?: string;
    /**
     * Display name of the replier. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    name?: string;
    /**
     * Replier's headline or job title as displayed. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    position?: string;
    /**
     * Replier kind, e.g. 'profile' or 'company'.
     */
    type?: string;
  };
  /**
   * Full text of the reply. Populated whenever the provider has data for the entity.
   */
  commentary: string;
  /**
   * Structured mentions and links embedded in the reply text.
   */
  contentAnnotations?: LinkedinCommentRepliesContentAnnotation[];
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Whether the reply has been edited.
   */
  edited?: boolean;
  /**
   * Engagement metrics for the reply.
   */
  engagement?: {
    /**
     * Number of reactions on the reply.
     */
    likes?: number;
    /**
     * Per-reaction-type breakdown of the reactions on the reply.
     */
    reactions?: LinkedinCommentRepliesReaction[];
  };
  /**
   * Unique identifier of the reply. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Identifier of the post the comment belongs to (e.g. activity:7510715600319467520).
   */
  postId?: string;
  /**
   * Canonical permalink URL of the reply. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  [extra: string]: unknown;
}

export interface LinkedinCommentRepliesContentAnnotation {
  /**
   * Canonical hyperlink attached to the annotation, when present.
   * Format: uri.
   */
  hyperlink?: string;
  /**
   * Length of the annotated text span.
   * Range: minimum 0.
   */
  length?: number;
  /**
   * First name of a mentioned profile, when present.
   */
  profileFirstName?: string;
  /**
   * Public LinkedIn handle of a mentioned profile, when present.
   */
  profileHandle?: string;
  /**
   * LinkedIn identifier of a mentioned profile, when present.
   */
  profileId?: string;
  /**
   * Last name of a mentioned profile, when present.
   */
  profileLastName?: string;
  /**
   * Canonical LinkedIn URL of a mentioned profile, when present.
   * Format: uri.
   */
  profileUrl?: string;
  /**
   * Zero-based start offset of the annotation in the reply text.
   * Range: minimum 0.
   */
  start?: number;
  /**
   * Canonical text link attached to the annotation, when present.
   * Format: uri.
   */
  textLink?: string;
  /**
   * Kind of content annotation.
   */
  type?: string;
  [extra: string]: unknown;
}

export interface LinkedinCommentRepliesReaction {
  /**
   * Number of reactions of this type.
   */
  count?: number;
  /**
   * Reaction type, e.g. LIKE, PRAISE, EMPATHY, INTEREST, APPRECIATION.
   */
  type?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Comment Replies (linkedin.comment_replies).
 */
export interface LinkedinCommentRepliesData {
  /**
   * Up to the 10 newest replies to the comment, newest first. Populated whenever the provider has data for the entity.
   */
  items: LinkedinCommentRepliesItem[];
}

/**
 * Input for LinkedIn Company (linkedin.company).
 */
export interface LinkedinCompanyInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `city` or `postalCode`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "city"
    | "companyType"
    | "foundedOn"
    | "fundingData"
    | "line1"
    | "pageVerified"
    | "postalCode"
    | "similarOrganizations"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full LinkedIn company page URL. A company name with a space in it is no link, so it is rejected instead of charged: look the company up with linkedin.search_companies first.
   */
  url: string;
}

export interface LinkedinCompanyLocation {
  /**
   * City.
   */
  city?: string;
  /**
   * ISO country code.
   */
  country?: string;
  /**
   * True when this location is the headquarters.
   */
  headquarter?: boolean;
  /**
   * Street address line.
   */
  line1?: string;
  /**
   * Postal code.
   */
  postalCode?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Company (linkedin.company).
 */
export interface LinkedinCompanyData {
  /**
   * Company type, e.g. Privately Held, Public Company.
   */
  companyType?: string | null;
  /**
   * Company about/description text. Populated whenever the provider has data for the entity.
   */
  description: string;
  /**
   * Reported total employee count. Populated whenever the provider has data for the entity.
   */
  employeeCount: number;
  /**
   * LinkedIn size bucket the company falls in.
   */
  employeeCountRange?: {
    /**
     * Upper bound of the employee-count bucket; null when the source does not report it.
     */
    end?: number | null;
    /**
     * Lower bound of the employee-count bucket; null when the source does not report it.
     */
    start?: number | null;
  };
  /**
   * LinkedIn page follower count. Populated whenever the provider has data for the entity.
   */
  followerCount: number;
  /**
   * Founding date (year populated when known).
   */
  foundedOn?: {
    /**
     * Year the company was founded.
     */
    year?: number;
  };
  /**
   * Funding summary sourced from Crunchbase, when available.
   */
  fundingData?: {
    /**
     * Crunchbase profile URL for the company.
     */
    companyCrunchbaseUrl?: string;
    /**
     * Type of the most recent funding round.
     */
    lastFundingType?: string;
    /**
     * Total number of funding rounds; null when the source does not report it.
     */
    numFundingRounds?: number | null;
  } | null;
  /**
   * LinkedIn's numeric company id, as a string.
   */
  id?: string;
  /**
   * Primary industry.
   */
  industry: string;
  /**
   * Canonical LinkedIn company page URL.
   */
  linkedinUrl?: string;
  /**
   * Company office locations, including headquarters.
   */
  locations?: LinkedinCompanyLocation[];
  /**
   * Company logo image URL.
   */
  logoUrl: string;
  /**
   * Company name.
   */
  name: string;
  /**
   * Whether LinkedIn has verified the company page.
   */
  pageVerified?: boolean | null;
  /**
   * Similar organizations surfaced by LinkedIn.
   */
  similarOrganizations?: unknown[] | null;
  /**
   * Company-declared specialities.
   */
  specialities?: unknown[];
  /**
   * Company tagline/slogan.
   */
  tagline: string;
  /**
   * LinkedIn universal (vanity) name for the company.
   */
  universalName?: string;
  /**
   * Company website URL.
   */
  website: string;
  [extra: string]: unknown;
}

/**
 * Input for LinkedIn Company Employees (linkedin.company_employees).
 */
export interface LinkedinCompanyEmployeesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Company name or LinkedIn company URL (e.g. google or https://www.linkedin.com/company/google/).
   */
  company: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional job-title filter supporting boolean operators (e.g. CEO OR CTO).
   */
  jobTitle?: string;
  /**
   * Maximum number of results to return (1-10, default 10).
   * Range: minimum 1, maximum 10.
   */
  limit?: number;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `openToWork` or `premium`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on an employee who genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "city"
    | "companyId"
    | "companyUrl"
    | "country"
    | "countryCode"
    | "createdUtc"
    | "creator"
    | "firstName"
    | "image"
    | "influencer"
    | "lastName"
    | "openToWork"
    | "premium"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * An employee: name, headline, location, handle, and LinkedIn profile URL.
 */
export interface LinkedinCompanyEmployeesItem {
  /**
   * City of the member, as LinkedIn words it.
   */
  city?: string;
  /**
   * LinkedIn's numeric id of the member's current company, as a string.
   */
  companyId?: string;
  /**
   * Canonical LinkedIn URL of the member's current company.
   */
  companyUrl?: string;
  /**
   * Country name of the member.
   */
  country?: string;
  /**
   * Two-letter country code of the member.
   */
  countryCode?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) when the profile was created. Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * Whether the member is in LinkedIn creator mode.
   */
  creator?: boolean;
  /**
   * First name.
   */
  firstName?: string;
  /**
   * Public profile identifier (the vanity slug in the URL). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  handle?: string;
  /**
   * Profile picture URL.
   */
  image?: string;
  /**
   * Whether LinkedIn marks the member as an influencer.
   */
  influencer?: boolean;
  /**
   * The employee's current role or headline.
   */
  jobTitle?: string;
  /**
   * Last name.
   */
  lastName?: string;
  /**
   * The employee's location as a single string (city, region, country).
   */
  location?: string;
  /**
   * Full name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  name?: string;
  /**
   * Whether the member shows the Open To Work badge.
   */
  openToWork?: boolean;
  /**
   * Whether the member has LinkedIn Premium.
   */
  premium?: boolean;
  /**
   * Canonical LinkedIn profile URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Company Employees (linkedin.company_employees).
 */
export interface LinkedinCompanyEmployeesData {
  /**
   * Employee records for the company. Populated whenever the provider has data for the entity.
   */
  items: LinkedinCompanyEmployeesItem[];
}

/**
 * Input for LinkedIn Company Posts (linkedin.company_posts).
 */
export interface LinkedinCompanyPostsInput {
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
   * Include quote posts (posts shared with an added comment). Defaults to true; set false to exclude them.
   */
  includeQuotePosts?: boolean;
  /**
   * Include reposts (posts shared without an added comment). Defaults to true; set false to exclude them.
   */
  includeReposts?: boolean;
  /**
   * Maximum number of posts to return.
   * Range: minimum 1, maximum 50.
   * Default: 10.
   */
  limit?: number;
  /**
   * Only return posts published within this window (default any).
   * One of: any, 1h, 24h, week, month, 3months, 6months, year.
   */
  postedLimit?:
    "any" | "1h" | "24h" | "week" | "month" | "3months" | "6months" | "year";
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
   * Full LinkedIn company page URL.
   */
  url: string;
}

export interface LinkedinCompanyPostsItem {
  /**
   * Cover image URL of the attached article. The query string is a signed token, so keep the URL intact.
   */
  articleImage?: string;
  /**
   * Accessible link label LinkedIn renders for the attached article.
   */
  articleLinkLabel?: string;
  /**
   * Subtitle or source domain of the attached article.
   */
  articleSubtitle?: string;
  /**
   * Title of the article attached to the post.
   */
  articleTitle?: string;
  /**
   * Destination URL of the attached article.
   */
  articleUrl?: string;
  /**
   * The post author (a company or a profile).
   */
  author?: {
    /**
     * Author follower count as displayed text (e.g. '1,543,793 followers'). Absent when the author is a person, whose card shows a headline instead.
     */
    followers?: string;
    /**
     * Public identifier (vanity handle) of the author.
     */
    handle?: string;
    /**
     * LinkedIn identifier of the author.
     */
    id?: string;
    /**
     * Author avatar or company logo image URL. The query string is a signed token, so keep the URL intact.
     */
    image?: string;
    /**
     * Canonical LinkedIn URL of the author. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    linkedinUrl?: string;
    /**
     * Display name of the author. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    name?: string;
    /**
     * Author kind, e.g. 'company' or 'profile'.
     */
    type?: string;
    /**
     * URL-safe company/profile handle, when present. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    universalName?: string;
  };
  /**
   * Inline mentions and entity references in the post text.
   */
  contentAttributes?: LinkedinCompanyPostsContentAttribute[];
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Engagement metrics for the post.
   */
  engagement?: {
    /**
     * Number of comments on the post.
     */
    comments?: number;
    /**
     * Total reaction count on the post. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    likes?: number;
    /**
     * Per-reaction-type breakdown of the reaction total.
     */
    reactions?: LinkedinCompanyPostsReaction[];
    /**
     * Number of shares/reposts of the post.
     */
    shares?: number;
  };
  /**
   * Unique identifier of the post. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Images attached to the post.
   */
  postImages?: LinkedinCompanyPostsPostImage[];
  /**
   * Video attached to the post, or null when absent.
   */
  postVideo?: {} | null;
  /**
   * Display name of the account that reposted this post.
   */
  repostAuthorName?: string;
  /**
   * URL-safe handle of the account that reposted this post.
   */
  repostAuthorUniversalName?: string;
  /**
   * Canonical LinkedIn URL of the account that reposted this post.
   */
  repostAuthorUrl?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) of the repost. Multiply by 1000 for a JS Date in milliseconds.
   */
  repostCreatedUtc?: number;
  /**
   * Shareable LinkedIn URL for the post.
   */
  shareUrl?: string;
  /**
   * Full text content of the post. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Canonical URL of the post. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

export interface LinkedinCompanyPostsContentAttribute {
  [extra: string]: unknown;
}

export interface LinkedinCompanyPostsReaction {
  /**
   * Number of reactions of this type.
   */
  count?: number;
  /**
   * Reaction type, e.g. LIKE, PRAISE, EMPATHY, INTEREST, APPRECIATION.
   */
  type?: string;
  [extra: string]: unknown;
}

export interface LinkedinCompanyPostsPostImage {
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Company Posts (linkedin.company_posts).
 */
export interface LinkedinCompanyPostsData {
  /**
   * The company's recent posts. Populated whenever the provider has data for the entity.
   */
  items: LinkedinCompanyPostsItem[];
}

/**
 * Input for LinkedIn Company Posts (basic) (linkedin.company_posts_thin).
 */
export interface LinkedinCompanyPostsThinInput {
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
   * Page number for pagination.
   * Range: minimum 1.
   */
  page?: number;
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
   * Full LinkedIn company page URL.
   */
  url: string;
}

export interface LinkedinCompanyPostsThinItem {
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Unique identifier of the post. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Text content of the post. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Canonical URL of the post. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Company Posts (basic) (linkedin.company_posts_thin).
 */
export interface LinkedinCompanyPostsThinData {
  /**
   * The company's recent posts. Populated whenever the provider has data for the entity.
   */
  items: LinkedinCompanyPostsThinItem[];
}

/**
 * Input for LinkedIn Company (basic) (linkedin.company_thin).
 */
export interface LinkedinCompanyThinInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `companyType` or `coverImage`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a company page that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("companyType" | "coverImage" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full LinkedIn company page URL.
   */
  url: string;
}

/**
 * The `data` payload of LinkedIn Company (basic) (linkedin.company_thin).
 */
export interface LinkedinCompanyThinData {
  /**
   * Company type, e.g. Privately Held, Public Company.
   */
  companyType?: string | null;
  /**
   * Company page cover image URL. The query string is a signed token, so keep the URL intact.
   */
  coverImage?: string | null;
  /**
   * Company about/description text. Populated whenever the provider has data for the entity.
   */
  description: string;
  /**
   * Reported employee count.
   */
  employeeCount: number;
  /**
   * LinkedIn page follower count.
   */
  followerCount?: number;
  /**
   * Year the company was founded, or 0 when unknown.
   */
  foundedYear?: number;
  /**
   * LinkedIn's numeric company id, as a string.
   */
  id?: string;
  /**
   * Primary industry. Populated whenever the provider has data for the entity.
   */
  industry: string;
  /**
   * Canonical LinkedIn company page URL.
   */
  linkedinUrl?: string;
  /**
   * Company logo image URL. Populated whenever the provider has data for the entity.
   */
  logoUrl: string;
  /**
   * Company name.
   */
  name: string;
  /**
   * Company tagline/slogan. Populated whenever the provider has data for the entity.
   */
  tagline: string;
  /**
   * LinkedIn universal (vanity) name for the company.
   */
  universalName?: string;
  /**
   * Company website URL. Populated whenever the provider has data for the entity.
   */
  website: string;
  [extra: string]: unknown;
}

/**
 * Input for LinkedIn Email Finder (linkedin.email).
 */
export interface LinkedinEmailInput {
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
   * LinkedIn profile URL or public identifier (the last part of the URL) to find the deliverability-validated work email for.
   */
  profileUrl: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * A discovered email with its deliverability and validation signals.
 */
export interface LinkedinEmailEmail {
  /**
   * True when the email passed deliverability checks (including SMTP).
   */
  deliverable?: boolean;
  /**
   * Discovered work email address. Populated whenever the provider has data for the entity.
   */
  email: string;
  /**
   * Confidence score for the email, 0-100.
   */
  qualityScore?: number;
  /**
   * Validation status of the email (e.g. valid). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  status?: string;
  /**
   * True when the domain has a valid mail server.
   */
  validEmailServer?: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Email Finder (linkedin.email).
 */
export interface LinkedinEmailData {
  /**
   * About/summary text of the profile.
   */
  about?: string;
  /**
   * URL of the profile avatar image.
   */
  avatarUrl?: string;
  /**
   * City of the profile owner.
   */
  city?: string;
  /**
   * Number of connections on the profile.
   */
  connectionsCount?: number;
  /**
   * Country of the profile owner.
   */
  country?: string;
  /**
   * Two-letter country code of the profile owner.
   */
  countryCode?: string;
  /**
   * Profile cover (banner) image URL. The query string is a signed token, so keep the URL intact.
   */
  coverImage?: string;
  /**
   * Whether the member is in LinkedIn creator mode.
   */
  creator?: boolean;
  /**
   * Deliverability-validated work emails discovered for the profile. Populated whenever the provider has data for the entity.
   */
  emails: LinkedinEmailEmail[];
  /**
   * First name on the LinkedIn profile.
   */
  firstName?: string;
  /**
   * Number of followers of the profile.
   */
  followerCount?: number;
  /**
   * Public identifier (vanity handle) of the profile.
   */
  handle?: string;
  /**
   * Profile headline.
   */
  headline?: string;
  /**
   * Whether the member shows the Hiring badge.
   */
  hiring?: boolean;
  /**
   * LinkedIn member identifier.
   */
  id?: string;
  /**
   * Whether LinkedIn marks the member as an influencer.
   */
  influencer?: boolean;
  /**
   * Last name on the LinkedIn profile.
   */
  lastName?: string;
  /**
   * Canonical LinkedIn profile URL.
   */
  linkedinUrl?: string;
  /**
   * Location as LinkedIn displays it.
   */
  location?: string;
  /**
   * Whether the member shows the Open To Work badge.
   */
  openToWork?: boolean;
  /**
   * Whether the member has LinkedIn Premium.
   */
  premium?: boolean;
  /**
   * State or region of the profile owner.
   */
  state?: string;
  /**
   * Whether LinkedIn has verified the member's identity.
   */
  verified?: boolean;
}

/**
 * Input for LinkedIn Group (linkedin.group).
 */
export interface LinkedinGroupInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Numeric LinkedIn group id (e.g. 1898033), the number in the group URL. Send this or url.
   */
  groupId?: string;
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
   * LinkedIn group URL (e.g. https://www.linkedin.com/groups/1898033). Send this or groupId.
   */
  url?: string;
}

/**
 * One group admin.
 */
export interface LinkedinGroupAdmin {
  /**
   * Admin first name.
   */
  firstName?: string;
  /**
   * Admin profile headline.
   */
  headline?: string;
  /**
   * LinkedIn member id of the admin.
   */
  id?: string;
  /**
   * Admin profile picture URL. The query string is a signed token, so keep the URL intact.
   */
  image?: string;
  /**
   * Admin last name.
   */
  lastName?: string;
  /**
   * Canonical LinkedIn profile URL of the admin.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Group (linkedin.group).
 */
export interface LinkedinGroupData {
  /**
   * Total number of group admins.
   */
  adminCount: number | null;
  /**
   * Group admins LinkedIn shows on the group page.
   */
  admins: LinkedinGroupAdmin[];
  /**
   * Group cover (hero) image URL. The query string is a signed token, so keep the URL intact.
   */
  coverImage: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number | null;
  /**
   * Group about text.
   */
  description: string | null;
  /**
   * Numeric LinkedIn group id, as a string.
   */
  id: string;
  /**
   * Group logo image URL. The query string is a signed token, so keep the URL intact.
   */
  image: string | null;
  /**
   * Who may invite new members, as LinkedIn reports it (e.g. ADMIN, ALL).
   */
  invitationLevel: string | null;
  /**
   * Number of group members.
   */
  memberCount: number | null;
  /**
   * Group name.
   */
  name: string;
  /**
   * True when admins must approve posts before they appear.
   */
  postApprovalEnabled: boolean | null;
  /**
   * True when the group is publicly visible (listed in search), false when unlisted.
   */
  publicVisibility: boolean | null;
  /**
   * Group rules as written by its admins.
   */
  rules: string | null;
  /**
   * Canonical LinkedIn group URL.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * Input for LinkedIn Group Posts (linkedin.group_posts).
 */
export interface LinkedinGroupPostsInput {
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
   * Which page of about 100 posts to return, starting at 1 (default 1). Page 2 continues where page 1 ended, going further back in time. Each page is billed as one request.
   * Range: minimum 1.
   * Default: 1.
   */
  page?: number;
  /**
   * Only return posts published within this window (default any). The window is applied to the page, so a page can come back with fewer posts or none.
   * One of: any, 1h, 24h, week, month, 3months, 6months, year.
   */
  postedLimit?:
    "any" | "1h" | "24h" | "week" | "month" | "3months" | "6months" | "year";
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
   * Full LinkedIn group URL (e.g. https://www.linkedin.com/groups/1898033).
   */
  url: string;
}

export interface LinkedinGroupPostsItem {
  /**
   * Description excerpt of the attached article, when present.
   */
  articleDescription?: string;
  /**
   * Cover image URL of the attached article. The query string is a signed token, so keep the URL intact.
   */
  articleImage?: string;
  /**
   * Accessible link label LinkedIn renders for the attached article.
   */
  articleLinkLabel?: string;
  /**
   * Subtitle or source domain of the attached article.
   */
  articleSubtitle?: string;
  /**
   * Title of the article attached to the post.
   */
  articleTitle?: string;
  /**
   * Destination URL of the attached article.
   */
  articleUrl?: string;
  /**
   * The member who posted in the group.
   */
  author?: {
    /**
     * Whether LinkedIn labels the author as an admin of this group.
     */
    groupAdmin?: boolean;
    /**
     * Public identifier (vanity handle) of the author.
     */
    handle?: string;
    /**
     * Profile headline of the author (the tagline under the name).
     */
    headline?: string;
    /**
     * LinkedIn identifier of the author.
     */
    id?: string;
    /**
     * Author profile picture URL. The query string is a signed token, so keep the URL intact.
     */
    image?: string;
    /**
     * LinkedIn profile URL of the author, with tracking query params stripped. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    linkedinUrl?: string;
    /**
     * Display name of the author. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    name?: string;
    /**
     * Author kind, e.g. profile.
     */
    type?: string;
    /**
     * Website URL the author shows on their profile, when present.
     */
    website?: string;
  };
  /**
   * Inline links, mentions and entity references in the post text, each with its character offset.
   */
  contentAttributes?: LinkedinGroupPostsContentAttribute[];
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Cover image URL of the attached document's first page, when present. The query string is a signed token, so keep the URL intact.
   * Format: uri.
   */
  documentImage?: string;
  /**
   * Number of pages in the attached document, when present.
   * Range: minimum 0.
   */
  documentPageCount?: number;
  /**
   * Title of the document (PDF carousel) attached to the post, when present.
   */
  documentTitle?: string;
  /**
   * Download URL of the attached document as a PDF, when present. The query string is a signed token that expires, so keep the URL intact.
   * Format: uri.
   */
  documentUrl?: string;
  /**
   * Whether the post was edited after it was published.
   */
  edited?: boolean;
  /**
   * Engagement metrics for the post.
   */
  engagement?: {
    /**
     * Number of comments on the post.
     */
    comments?: number;
    /**
     * Total reaction count on the post. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    likes?: number;
    /**
     * Per-reaction-type breakdown of the reaction total.
     */
    reactions?: LinkedinGroupPostsReaction[];
    /**
     * Number of shares/reposts of the post.
     */
    shares?: number;
  };
  /**
   * Unique identifier of the post. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Title of the LinkedIn newsletter associated with the post, when present.
   */
  newsletterTitle?: string;
  /**
   * Canonical URL of the LinkedIn newsletter associated with the post, when present.
   * Format: uri.
   */
  newsletterUrl?: string;
  /**
   * Whether the group admins pinned the post to the top of the group.
   */
  pinned?: boolean;
  /**
   * Whether the attached poll is closed.
   */
  pollClosed?: boolean;
  /**
   * Options and public vote counts for an attached poll.
   */
  pollOptions?: LinkedinGroupPostsPollOption[];
  /**
   * Question asked by an attached LinkedIn poll.
   */
  pollQuestion?: string;
  /**
   * Total votes recorded by the attached poll.
   * Range: minimum 0.
   */
  pollTotalVotes?: number;
  /**
   * Images attached to the post.
   */
  postImages?: LinkedinGroupPostsPostImage[];
  /**
   * Video attached to the post, or null when absent.
   */
  postVideo?: {} | null;
  /**
   * Description excerpt of the reposted post's article, when present.
   */
  repostArticleDescription?: string;
  /**
   * Image URL of the reposted post's article, when present.
   * Format: uri.
   */
  repostArticleImage?: string;
  /**
   * Accessible display label for the reposted post's article link, when present.
   */
  repostArticleLinkLabel?: string;
  /**
   * Subtitle or publisher label of the reposted post's article, when present.
   */
  repostArticleSubtitle?: string;
  /**
   * Title of the article attached to the reposted post, when present.
   */
  repostArticleTitle?: string;
  /**
   * Canonical URL of the reposted post's article, when present.
   * Format: uri.
   */
  repostArticleUrl?: string;
  /**
   * Public LinkedIn profile handle of the reposted post's author, when present.
   */
  repostAuthorHandle?: string;
  /**
   * Headline or follower summary of the reposted post's author, when present.
   */
  repostAuthorHeadline?: string;
  /**
   * Stable LinkedIn identifier of the reposted post's author, when present.
   */
  repostAuthorId?: string;
  /**
   * Image URL of the reposted post's author, when present.
   * Format: uri.
   */
  repostAuthorImage?: string;
  /**
   * Display name of the reposted post's author, when present.
   */
  repostAuthorName?: string;
  /**
   * Author kind for the reposted post, when present.
   */
  repostAuthorType?: string;
  /**
   * Universal LinkedIn name of the reposted post's company author, when present.
   */
  repostAuthorUniversalName?: string;
  /**
   * Canonical LinkedIn URL of the reposted post's author, when present.
   * Format: uri.
   */
  repostAuthorUrl?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) when the reposted post was published. Multiply by 1000 for a JS Date in milliseconds.
   */
  repostCreatedUtc?: number;
  /**
   * Engagement metrics for the reposted post, when present.
   */
  repostEngagement?: {
    /**
     * Number of comments on the reposted post.
     */
    comments?: number;
    /**
     * Total reaction count on the reposted post.
     */
    likes?: number;
    /**
     * Number of shares/reposts of the reposted post.
     */
    shares?: number;
  };
  /**
   * Unique identifier of the reposted post, when present.
   */
  repostId?: string;
  /**
   * Images attached to the reposted post.
   */
  repostImages?: LinkedinGroupPostsRepostImage[];
  /**
   * Text content of the reposted post, when present.
   */
  repostText?: string;
  /**
   * Canonical URL of the reposted post, when present.
   * Format: uri.
   */
  repostUrl?: string;
  /**
   * Video thumbnail image URL of the reposted post, when present.
   * Format: uri.
   */
  repostVideoThumbnail?: string;
  /**
   * Video stream URL of the reposted post, when present. The query string is a signed token, so keep the URL intact.
   * Format: uri.
   */
  repostVideoUrl?: string;
  /**
   * Shareable LinkedIn URL for the post.
   */
  shareUrl?: string;
  /**
   * Full text content of the post. Empty for a repost shared without added text. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Canonical URL of the post. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

export interface LinkedinGroupPostsContentAttribute {
  [extra: string]: unknown;
}

export interface LinkedinGroupPostsReaction {
  /**
   * Number of reactions of this type.
   */
  count?: number;
  /**
   * Reaction type, e.g. LIKE, PRAISE, EMPATHY, INTEREST, APPRECIATION.
   */
  type?: string;
  [extra: string]: unknown;
}

export interface LinkedinGroupPostsPollOption {
  /**
   * Poll option text.
   */
  text: string;
  /**
   * Votes recorded for this option.
   * Range: minimum 0.
   */
  votes: number;
  [extra: string]: unknown;
}

export interface LinkedinGroupPostsPostImage {
  [extra: string]: unknown;
}

export interface LinkedinGroupPostsRepostImage {
  /**
   * Height of the reposted image in pixels.
   * Range: minimum 0.
   */
  height?: number;
  /**
   * URL of an image attached to the reposted post.
   * Format: uri.
   */
  url: string;
  /**
   * Width of the reposted image in pixels.
   * Range: minimum 0.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Group Posts (linkedin.group_posts).
 */
export interface LinkedinGroupPostsData {
  /**
   * Posts in the group, newest first. A post the group admins pinned can come first on page 1. Populated whenever the provider has data for the entity.
   */
  items: LinkedinGroupPostsItem[];
}

/**
 * Input for LinkedIn Job (linkedin.job).
 */
export interface LinkedinJobInput {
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
   * Full LinkedIn job posting URL, e.g. https://www.linkedin.com/jobs/view/4431721875/.
   */
  url: string;
}

/**
 * One named hiring contact.
 */
export interface LinkedinJobHiringTeam {
  /**
   * Canonical LinkedIn profile URL.
   */
  linkedinUrl?: string;
  /**
   * Member name.
   */
  name?: string;
  /**
   * Member headline or job title.
   */
  position?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Job (linkedin.job).
 */
export interface LinkedinJobData {
  /**
   * Applicant tracking system that receives the applications, as LinkedIn names it: `LinkedIn` when they stay on LinkedIn, otherwise the one behind the external apply link (e.g. Workday, Lever, Greenhouse). Left out when LinkedIn names none.
   */
  applicantTrackingSystem?: string;
  /**
   * Number of applicants reported by LinkedIn. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  applicants?: number;
  /**
   * External company apply URL when the job applies off-site.
   */
  applyUrl?: string;
  /**
   * Listed benefits.
   */
  benefits?: string[];
  /**
   * City of the job location.
   */
  city?: string;
  /**
   * Hiring company details.
   */
  company?: {
    /**
     * Company About text.
     */
    description?: string;
    /**
     * Number of employees LinkedIn reports for the company.
     */
    employeeCount?: number;
    /**
     * Number of followers of the company page.
     */
    followerCount?: number;
    /**
     * LinkedIn's numeric company id, as a string.
     */
    id?: string;
    /**
     * Canonical LinkedIn company URL.
     */
    linkedinUrl?: string;
    /**
     * Company logo image URL.
     */
    logo?: string;
    /**
     * Company name. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    name?: string;
    /**
     * Company LinkedIn universal (vanity) name.
     */
    universalName?: string;
    /**
     * Company website.
     */
    website?: string;
  };
  /**
   * Country of the job location.
   */
  country?: string;
  /**
   * Two-letter country code of the job location.
   */
  countryCode?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the job was posted. Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * Full job description as plain text. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  descriptionText?: string;
  /**
   * LinkedIn Easy Apply URL when available.
   */
  easyApplyUrl?: string;
  /**
   * Employment type (e.g. full_time, contract, part_time).
   */
  employmentType?: string;
  /**
   * Seniority / experience level (e.g. Mid-Senior level, Entry level).
   */
  experienceLevel?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the posting expires. Multiply by 1000 for a JS Date in milliseconds.
   */
  expireUtc?: number;
  /**
   * LinkedIn members named on the posting as the hiring contacts.
   */
  hiringTeam?: LinkedinJobHiringTeam[];
  /**
   * LinkedIn job posting id.
   */
  id?: string;
  /**
   * Industries associated with the role.
   */
  industries?: string[];
  /**
   * Posting state reported by LinkedIn (e.g. LISTED, CLOSED).
   */
  jobState?: string;
  /**
   * Job location (city, region, or country).
   */
  location?: string;
  /**
   * Whether LinkedIn flags the role as remote-allowed.
   */
  remote?: boolean;
  /**
   * Salary range when disclosed by the poster.
   */
  salary?: {
    /**
     * Maximum salary.
     */
    max?: number;
    /**
     * Minimum salary.
     */
    min?: number;
    /**
     * Salary as displayed (e.g. '300,000 - 330,000 USD').
     */
    text?: string;
  };
  /**
   * State or region of the job location.
   */
  state?: string;
  /**
   * Job title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Canonical LinkedIn job posting URL.
   */
  url: string;
  /**
   * Number of views LinkedIn reports for the posting. Absent when the source does not report it, which means unknown rather than 0.
   */
  views?: number;
  /**
   * Workplace type (e.g. remote, on_site, hybrid).
   */
  workplaceType?: string;
  [extra: string]: unknown;
}

/**
 * Input for LinkedIn Jobs (linkedin.jobs).
 */
export interface LinkedinJobsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Filter to a specific company by name (e.g. Google).
   */
  company?: string;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; pass it to fetch the next page of job listings.
   */
  cursor?: string;
  /**
   * When true, only return jobs offering LinkedIn Easy Apply.
   */
  easyApply?: boolean;
  /**
   * Filter by employment type. This can raise your price: the cheapest source cannot apply it, so a dearer source serves, and you are quoted and charged its price. LinkedIn matches it by meaning, so a result can carry another employment type.
   * One of: full-time, part-time, contract, internship.
   */
  employmentType?: "full-time" | "part-time" | "contract" | "internship";
  /**
   * Filter by required seniority/experience level. This can raise your price: the cheapest source cannot apply it, so a dearer source serves, and you are quoted and charged its price. If no source that applies the level can answer, another source answers without it, and hint says so. entry, director and executive are matched by meaning, and many results name no level.
   * One of: internship, entry, mid-senior, director, executive.
   */
  experienceLevel?:
    "internship" | "entry" | "mid-senior" | "director" | "executive";
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Accepted for compatibility and ignored: each call returns one full page of up to 25 jobs at one flat price per call; follow nextCursor for more.
   * Range: minimum 1, maximum 25.
   */
  limit?: number;
  /**
   * City, region, or country to search within (e.g. United States, San Francisco).
   */
  location?: string;
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Only jobs posted within this window (past hour, 24 hours, week, or month).
   * One of: 1h, 24h, week, month.
   */
  postedLimit?: "1h" | "24h" | "week" | "month";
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
   * Job title or keywords to search. Supports LinkedIn boolean operators.
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `applyUrl` or `workplaceType`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a listing that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    "applicantTrackingSystem" | "applyUrl" | "workplaceType" | (string & {})
  )[];
  /**
   * Filter by minimum base salary band (US dollars).
   * One of: 40k+, 60k+, 80k+, 100k+, 120k+, 140k+, 160k+, 180k+, 200k+.
   */
  salary?:
    | "40k+"
    | "60k+"
    | "80k+"
    | "100k+"
    | "120k+"
    | "140k+"
    | "160k+"
    | "180k+"
    | "200k+";
  /**
   * Sort order: best match (relevance), the only one a source offers. For recent jobs, set postedLimit.
   * One of: relevance.
   */
  sortBy?: "relevance";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * When true, only return jobs with fewer than 10 applicants (lower competition).
   */
  under10Applicants?: boolean;
  /**
   * Filter by workplace type (remote, hybrid, or onsite). This can raise your price: the cheapest source cannot apply it, so a dearer source serves, and you are quoted and charged its price.
   * One of: remote, hybrid, onsite.
   */
  workplaceType?: "remote" | "hybrid" | "onsite";
}

/**
 * A LinkedIn job listing with full detail: title, description, salary, applicant count, seniority, company, and benefits.
 */
export interface LinkedinJobsItem {
  /**
   * Applicant tracking system that receives the applications, as LinkedIn names it: `LinkedIn` when they stay on LinkedIn, otherwise the one behind the external apply link (e.g. Greenhouse). Some sources report it for few jobs only; name `applicantTrackingSystem` in requireFields to leave them out.
   */
  applicantTrackingSystem?: string;
  /**
   * Number of applicants reported by LinkedIn. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  applicants?: number;
  /**
   * External company apply URL when the job applies off-site. Some sources report it for few jobs only; name `applyUrl` in requireFields to leave them out.
   */
  applyUrl?: string;
  /**
   * Listed benefits.
   */
  benefits?: string[];
  /**
   * City of the job location.
   */
  city?: string;
  /**
   * Hiring company details.
   */
  company?: {
    /**
     * Company About text.
     */
    description?: string;
    /**
     * Number of employees LinkedIn reports for the company.
     */
    employeeCount?: number;
    /**
     * Number of followers of the company page.
     */
    followerCount?: number;
    /**
     * LinkedIn's numeric company id, as a string.
     */
    id?: string;
    /**
     * Canonical LinkedIn company URL.
     */
    linkedinUrl?: string;
    /**
     * Company logo image URL.
     */
    logo?: string;
    /**
     * Company name.
     */
    name?: string;
    /**
     * Company LinkedIn universal (vanity) name.
     */
    universalName?: string;
    /**
     * Company website.
     */
    website?: string;
  };
  /**
   * Country of the job location.
   */
  country?: string;
  /**
   * Two-letter country code of the job location.
   */
  countryCode?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the job was posted. Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * Full job description as plain text. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  descriptionText?: string;
  /**
   * LinkedIn Easy Apply URL when available.
   */
  easyApplyUrl?: string;
  /**
   * Employment type (e.g. full_time, contract, part_time).
   */
  employmentType?: string;
  /**
   * Seniority / experience level (e.g. Mid-Senior level, Entry level).
   */
  experienceLevel?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the posting expires. Multiply by 1000 for a JS Date in milliseconds.
   */
  expireUtc?: number;
  /**
   * LinkedIn job listing id.
   */
  id?: string;
  /**
   * Industries associated with the role.
   */
  industries?: string[];
  /**
   * Posting state reported by LinkedIn (e.g. LISTED, CLOSED).
   */
  jobState?: string;
  /**
   * Job location (city, region, or country).
   */
  location?: string;
  /**
   * Whether LinkedIn flags the role as remote-allowed.
   */
  remote?: boolean;
  /**
   * Salary range when disclosed by the poster.
   */
  salary?: {
    /**
     * Maximum salary; null when the posting shows none.
     */
    max?: number | null;
    /**
     * Minimum salary; null when the posting shows none.
     */
    min?: number | null;
    /**
     * Salary as displayed (e.g. '300,000 - 330,000 USD').
     */
    text?: string;
  };
  /**
   * State or region of the job location.
   */
  state?: string;
  /**
   * Job title.
   */
  title: string;
  /**
   * Canonical LinkedIn job listing URL.
   */
  url: string;
  /**
   * Number of views LinkedIn reports for the posting. Absent when the source does not report it, which means unknown rather than 0.
   */
  views?: number;
  /**
   * Workplace type (e.g. remote, on_site, hybrid). Some sources report it for few jobs only; name `workplaceType` in requireFields to leave them out.
   */
  workplaceType?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Jobs (linkedin.jobs).
 */
export interface LinkedinJobsData {
  /**
   * Full job listing records for the search. Populated whenever the provider has data for the entity.
   */
  items: LinkedinJobsItem[];
  /**
   * Opaque cursor for the next page of job listings, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for LinkedIn Jobs (index) (linkedin.jobs_thin).
 */
export interface LinkedinJobsThinInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Filter to a specific company by its LinkedIn numeric company id.
   */
  companyId?: string;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; pass it to fetch the next page of job listings.
   */
  cursor?: string;
  /**
   * Filter by employment type. Only full-time is offered. Sources that apply it are asked first; if none can answer, another source answers without it, and hint says so. LinkedIn matches it by meaning, so results can include other types. For those, use linkedin.jobs.
   * One of: full-time.
   */
  employmentType?: "full-time";
  /**
   * LinkedIn geo id to target a precise location (e.g. 103644278 for the United States); more exact than the free-text location.
   */
  geoId?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Accepted for compatibility and ignored: each call returns one full source page (10 or 25 jobs depending on source); follow nextCursor for more.
   * Range: minimum 1, maximum 25.
   */
  limit?: number;
  /**
   * City, region, or country to search within.
   */
  location?: string;
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Only jobs posted within this window (past 24 hours, week, or month).
   * One of: 24h, week, month.
   */
  postedLimit?: "24h" | "week" | "month";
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
   * Job title or keywords to search.
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `logoUrl`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a listing that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("companyUrl" | "createdUtc" | "logoUrl" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Only remote jobs. Served only by a source that applies it; while none can, the request is refused without charge. For hybrid or on-site jobs, use linkedin.jobs.
   * One of: remote.
   */
  workplaceType?: "remote";
}

/**
 * A LinkedIn job listing index entry: title, company, location, posting date, and the listing URL.
 */
export interface LinkedinJobsThinItem {
  /**
   * Hiring company name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  company?: string;
  /**
   * Canonical LinkedIn company URL. One source of remote jobs does not have it.
   */
  companyUrl?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. One source of remote jobs knows only the age LinkedIn shows, such as 3 days ago, so its time is worked out from that; name createdUtc in requireFields for a source that states it.
   */
  createdUtc?: number;
  /**
   * LinkedIn job listing id.
   */
  id?: string;
  /**
   * Job location (city, region). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  location?: string;
  /**
   * Hiring company logo image URL.
   */
  logoUrl?: string;
  /**
   * Job title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Canonical LinkedIn job listing URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Jobs (index) (linkedin.jobs_thin).
 */
export interface LinkedinJobsThinData {
  /**
   * Job listing index records for the search. Populated whenever the provider has data for the entity.
   */
  items: LinkedinJobsThinItem[];
  /**
   * Opaque cursor for the next page of job listings, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for LinkedIn Post (linkedin.post).
 */
export interface LinkedinPostInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `image`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("authorImage" | "image" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full LinkedIn post or article URL.
   */
  url: string;
}

/**
 * The `data` payload of LinkedIn Post (linkedin.post).
 */
export interface LinkedinPostData {
  /**
   * Name of the post author. For a link to a repost without added text, this is either the account that reposted it or the author of the original post, depending on the source. Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * Author avatar or company logo image URL, or null when the serving source does not carry one. The query string is a signed token, so keep the URL intact.
   */
  authorImage?: string | null;
  /**
   * LinkedIn URL of the account named in author.
   */
  authorUrl?: string;
  /**
   * Number of comments on the post.
   */
  comments: number;
  /**
   * When the post behind the link you asked for was published, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. For a repost this is when it was reposted, also where author names the author of the original post. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * First image attached to the post, or null when the serving source does not carry one. The query string is a signed token, so keep the URL intact.
   */
  image?: string | null;
  /**
   * Number of likes on the post.
   */
  likes: number;
  /**
   * Text content of the post. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Title of the post.
   */
  title: string;
  /**
   * Canonical URL of the post. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * Input for LinkedIn Post Comments (linkedin.post_comments).
 */
export interface LinkedinPostCommentsInput {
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
   * Maximum number of comments to return.
   * Range: minimum 1, maximum 100.
   * Default: 100.
   */
  limit?: number;
  /**
   * Only return comments posted within this window (default any).
   * One of: any, 24h, week, month, 3months, 6months, year.
   */
  postedLimit?:
    "any" | "24h" | "week" | "month" | "3months" | "6months" | "year";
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
   * Full URL of the LinkedIn post to list comments for.
   */
  url: string;
}

export interface LinkedinPostCommentsItem {
  /**
   * The commenter (a profile or a company).
   */
  actor?: {
    /**
     * LinkedIn identifier of the commenter.
     */
    id?: string;
    /**
     * Profile picture URL of the commenter. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    image?: string;
    /**
     * Canonical LinkedIn URL of the commenter. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    linkedinUrl?: string;
    /**
     * Display name of the commenter. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    name?: string;
    /**
     * Commenter's headline or job title as displayed. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    position?: string;
    /**
     * Commenter kind, e.g. 'profile' or 'company'.
     */
    type?: string;
  };
  /**
   * Full text of the comment. Populated whenever the provider has data for the entity.
   */
  commentary: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Whether the comment has been edited.
   */
  edited?: boolean;
  /**
   * Engagement metrics for the comment.
   */
  engagement?: {
    /**
     * Number of replies to the comment.
     */
    comments?: number;
    /**
     * Number of likes on the comment.
     */
    likes?: number;
  };
  /**
   * Unique identifier of the comment. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Whether the comment is pinned on the post.
   */
  pinned?: boolean;
  /**
   * LinkedIn's permalink of the comment. Its dashCommentUrn parameter holds this comment's own id and the post LinkedIn keeps the comment under, which can be a different id from the one in the post's own link (a ugcPost instead of an activity). Pass the link unchanged as the url of linkedin.comment_replies or linkedin.comment_reactions. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Post Comments (linkedin.post_comments).
 */
export interface LinkedinPostCommentsData {
  /**
   * The post's comments. Populated whenever the provider has data for the entity.
   */
  items: LinkedinPostCommentsItem[];
}

/**
 * Input for LinkedIn Post Reactions (linkedin.post_reactions).
 */
export interface LinkedinPostReactionsInput {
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
   * Maximum number of reactions to return (1-100, default 100).
   * Range: minimum 1, maximum 100.
   * Default: 100.
   */
  limit?: number;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `postId`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("postId" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * URL of the LinkedIn post to list reactions for (a /posts/...-activity-... or /feed/update/urn:li:activity:... link).
   */
  url: string;
}

export interface LinkedinPostReactionsItem {
  /**
   * The reactor - the person or company that reacted.
   */
  actor: {
    /**
     * LinkedIn member or company id of the reactor. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    id?: string;
    /**
     * Canonical LinkedIn profile or company URL of the reactor. Populated whenever the provider has data for the entity.
     * Format: uri.
     * Present whenever the upstream returns this record.
     */
    linkedinUrl?: string;
    /**
     * Full name of the reactor (or company name). Populated whenever the provider has data for the entity.
     */
    name: string;
    /**
     * Profile picture URL of the reactor.
     */
    pictureUrl?: string;
    /**
     * Reactor's current job title / headline (or follower count for a company). Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    position?: string;
  };
  /**
   * LinkedIn identifier of the reaction.
   */
  id?: string;
  /**
   * LinkedIn URN of the post that was reacted to.
   */
  postId?: string | null;
  /**
   * Reaction kind (e.g. LIKE, PRAISE, EMPATHY, INTEREST, APPRECIATION, ENTERTAINMENT).
   */
  reactionType: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Post Reactions (linkedin.post_reactions).
 */
export interface LinkedinPostReactionsData {
  /**
   * Reactions on the post, one record per reactor.
   */
  items: LinkedinPostReactionsItem[];
}

/**
 * Input for LinkedIn Post Transcript (linkedin.post_transcript).
 */
export interface LinkedinPostTranscriptInput {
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
   * The full URL of the LinkedIn post to get the video transcript from.
   */
  url: string;
}

/**
 * The `data` payload of LinkedIn Post Transcript (linkedin.post_transcript).
 */
export interface LinkedinPostTranscriptData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  transcript: string;
  transcriptNotAvailable: boolean;
  url: string;
  [extra: string]: unknown;
}

/**
 * Input for LinkedIn Profile (linkedin.profile).
 */
export interface LinkedinProfileInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `topSkills` or `workplaceType`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "authors"
    | "category"
    | "companyLogo"
    | "contributors"
    | "createdUtc"
    | "creatorHashtags"
    | "endorsements"
    | "industry"
    | "interests"
    | "items"
    | "memberSince"
    | "positions"
    | "primaryLanguage"
    | "recipientHeadline"
    | "recipientName"
    | "recipientUrl"
    | "recommendationsGiven"
    | "schoolId"
    | "schoolLogo"
    | "similarProfiles"
    | "text"
    | "topSkills"
    | "url"
    | "websites"
    | "workplaceType"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full LinkedIn profile URL.
   */
  url: string;
}

export interface LinkedinProfileCertification {
  /**
   * Issue date text.
   */
  issuedAt?: string;
  /**
   * Issuing organization.
   */
  issuedBy?: string;
  /**
   * Certification title.
   */
  title?: string;
  [extra: string]: unknown;
}

export interface LinkedinProfileCurrentPosition {
  /**
   * LinkedIn's numeric company id, as a string.
   */
  companyId?: string;
  /**
   * Company LinkedIn URL.
   */
  companyLinkedinUrl?: string;
  /**
   * Company name.
   */
  companyName?: string;
  /**
   * Human-readable tenure, e.g. '12 yrs 6 mos'.
   */
  duration?: string;
  /**
   * Role location.
   */
  location?: string;
  /**
   * Job title.
   */
  position?: string;
  [extra: string]: unknown;
}

export interface LinkedinProfileEducation {
  /**
   * Degree earned.
   */
  degree?: string;
  /**
   * End date text.
   */
  endDate?: string;
  /**
   * Field of study.
   */
  fieldOfStudy?: string;
  /**
   * School name.
   */
  school: string;
  /**
   * LinkedIn's numeric school id, as a string.
   */
  schoolId?: string | null;
  /**
   * School logo URL. The query string is a signed token, so keep the URL intact. Null when the school has no logo or the serving source does not report it.
   */
  schoolLogo?: string | null;
  /**
   * School LinkedIn URL.
   */
  schoolUrl?: string;
  /**
   * Start date text.
   */
  startDate?: string;
  [extra: string]: unknown;
}

export interface LinkedinProfileExperience {
  /**
   * LinkedIn's numeric company id, as a string.
   */
  companyId?: string;
  /**
   * Company LinkedIn URL.
   */
  companyLinkedinUrl?: string;
  /**
   * Company logo URL. The query string is a signed token, so keep the URL intact. Null when the company has no logo or the serving source does not report it.
   */
  companyLogo?: string | null;
  /**
   * Company name.
   */
  companyName?: string;
  /**
   * Role description.
   */
  description?: string;
  /**
   * Human-readable tenure, e.g. '3 yrs 2 mos'.
   */
  duration?: string;
  /**
   * Employment type, e.g. 'Full-time'.
   */
  employmentType?: string;
  /**
   * End date text, e.g. 'Present'.
   */
  endDate?: string;
  /**
   * Role location.
   */
  location?: string;
  /**
   * Job title. Populated whenever the provider has data for the entity.
   */
  position: string;
  /**
   * Skills associated with this role.
   */
  skills?: unknown[] | null;
  /**
   * Start date text, e.g. 'Feb 2014'.
   */
  startDate?: string;
  /**
   * Workplace type, e.g. 'Remote' or 'On-site'.
   */
  workplaceType?: string | null;
  [extra: string]: unknown;
}

export interface LinkedinProfileHonorsAndAward {
  /**
   * Award description.
   */
  description?: string | null;
  /**
   * Issue date text.
   */
  issuedAt?: string;
  /**
   * Issuing organization.
   */
  issuedBy?: string;
  /**
   * Award title.
   */
  title?: string;
  [extra: string]: unknown;
}

export interface LinkedinProfileInterest {
  /**
   * Kind of interest, for example "Top Voices".
   */
  category?: string;
  /**
   * The people, companies or groups followed in this category.
   */
  items?: LinkedinProfileItem[];
  [extra: string]: unknown;
}

export interface LinkedinProfileItem {
  /**
   * Caption LinkedIn shows, for example "10,364,506 followers".
   */
  caption?: string | null;
  /**
   * Image URL. The query string is a signed token, so keep the URL intact.
   */
  image?: string | null;
  /**
   * Name of the person, company or group.
   */
  name?: string;
  /**
   * Headline or description shown under the name.
   */
  subtitle?: string | null;
  /**
   * LinkedIn URL of the person, company or group.
   */
  url?: string | null;
  [extra: string]: unknown;
}

export interface LinkedinProfileProject {
  /**
   * People listed as working on the project. Null when the serving source does not report them.
   */
  contributors?: LinkedinProfileContributor[] | null;
  /**
   * Project description. Empty, absent or null when the member gives none or the serving source does not report it.
   */
  description?: string | null;
  /**
   * Dates of the project as text, e.g. 'Sep 2006 - Jun 2008'. Empty, absent or null when the member gives none or the serving source does not report them.
   */
  duration?: string | null;
  /**
   * Project title.
   */
  title?: string | null;
  /**
   * Link the member attached to the project. Null when there is none or the serving source does not report it.
   */
  url?: string | null;
  [extra: string]: unknown;
}

export interface LinkedinProfileContributor {
  /**
   * Profile headline, or null when LinkedIn shows none.
   */
  headline?: string | null;
  /**
   * Full name.
   */
  name?: string;
  /**
   * LinkedIn public identifier (the /in/ handle), or null when LinkedIn shows none.
   */
  publicIdentifier?: string | null;
  /**
   * LinkedIn profile URL, or null when LinkedIn links none.
   */
  url?: string | null;
  [extra: string]: unknown;
}

export interface LinkedinProfilePublication {
  /**
   * Co-authors listed on the publication, the member included. Null when the serving source does not report them.
   */
  authors?: LinkedinProfileAuthor[] | null;
  /**
   * Publication description.
   */
  description?: string | null;
  /**
   * Publisher and/or date text as shown on LinkedIn.
   */
  publishedText?: string;
  /**
   * Publication title.
   */
  title?: string;
  /**
   * Link to the publication. Null when there is none or the serving source does not report it.
   */
  url?: string | null;
  [extra: string]: unknown;
}

export interface LinkedinProfileAuthor {
  /**
   * Profile headline, or null when LinkedIn shows none.
   */
  headline?: string | null;
  /**
   * Full name.
   */
  name?: string;
  /**
   * LinkedIn public identifier (the /in/ handle), or null when LinkedIn shows none.
   */
  publicIdentifier?: string | null;
  /**
   * LinkedIn profile URL, or null when LinkedIn links none.
   */
  url?: string | null;
  [extra: string]: unknown;
}

export interface LinkedinProfileRecommendationsGiven {
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Some sources give only the day, so the time of day is then midnight UTC.
   */
  createdUtc?: number | null;
  /**
   * Headline of the person recommended.
   */
  recipientHeadline?: string | null;
  /**
   * Full name of the person recommended.
   */
  recipientName?: string;
  /**
   * LinkedIn profile URL of the person recommended.
   */
  recipientUrl?: string | null;
  /**
   * Text of the recommendation.
   */
  text?: string | null;
  [extra: string]: unknown;
}

export interface LinkedinProfileSimilarProfile {
  /**
   * First name.
   */
  firstName?: string;
  /**
   * Headline or current role, for example "CTO at Anthropic".
   */
  headline?: string | null;
  /**
   * Last name.
   */
  lastName?: string;
  /**
   * LinkedIn public identifier (the /in/ handle).
   */
  publicIdentifier?: string | null;
  /**
   * LinkedIn profile URL.
   */
  url?: string | null;
  [extra: string]: unknown;
}

export interface LinkedinProfileSkill {
  /**
   * Endorsement count as LinkedIn shows it, e.g. '23 endorsements'. Null from a source that does not read endorsements; name it in requireFields to be served by one that does.
   */
  endorsements?: string | null;
  /**
   * Skill name.
   */
  name?: string;
  /**
   * Where the skill was used or who endorsed it, as LinkedIn shows it, e.g. 'Endorsed by 3 colleagues at Rippling'. Null from a source that does not read them; name it in requireFields to be served by one that does.
   */
  positions?: string[] | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Profile (linkedin.profile).
 */
export interface LinkedinProfileData {
  /**
   * About/summary text of the profile.
   */
  about?: string;
  /**
   * Licenses and certifications.
   */
  certifications?: LinkedinProfileCertification[];
  /**
   * City of the profile owner.
   */
  city?: string;
  /**
   * Number of connections.
   */
  connectionsCount?: number;
  /**
   * Country of the profile owner.
   */
  country?: string;
  /**
   * Two-letter country code of the profile owner.
   */
  countryCode?: string;
  /**
   * Profile cover (banner) image URL. The query string is a signed token, so keep the URL intact.
   */
  coverImage?: string;
  /**
   * Whether the member is in LinkedIn creator mode.
   */
  creator?: boolean;
  /**
   * Hashtags the member lists as the topics they post about in creator mode, for example "#ai". Null when the serving source does not report them.
   */
  creatorHashtags?: string[] | null;
  /**
   * The member's current role(s).
   */
  currentPosition?: LinkedinProfileCurrentPosition[];
  /**
   * Education entries.
   */
  education?: LinkedinProfileEducation[];
  /**
   * Full work experience with titles, descriptions, dates, and per-role skills. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  experience?: LinkedinProfileExperience[];
  /**
   * First name of the profile owner.
   */
  firstName: string;
  /**
   * Number of followers.
   */
  followerCount?: number;
  /**
   * Professional headline shown under the name. Populated whenever the provider has data for the entity.
   */
  headline: string;
  /**
   * Whether the member shows the Hiring badge.
   */
  hiring?: boolean;
  /**
   * Honors and awards.
   */
  honorsAndAwards?: LinkedinProfileHonorsAndAward[];
  /**
   * LinkedIn member identifier.
   */
  id?: string;
  /**
   * Industry the member lists on their profile, for example "Research". Sources name some industries differently ("Research" or "Research Services"). Null when the member lists none or the serving source does not report it.
   */
  industry?: string | null;
  /**
   * Whether LinkedIn marks the member as an influencer.
   */
  influencer?: boolean;
  /**
   * What the member follows on LinkedIn, grouped by kind as the profile shows it (for example Top Voices, Companies or Groups). Null when the serving source does not report it.
   */
  interests?: LinkedinProfileInterest[] | null;
  /**
   * Languages, as returned by LinkedIn when present.
   */
  languages?: unknown[];
  /**
   * Last name of the profile owner.
   */
  lastName: string;
  /**
   * Location of the profile owner.
   */
  location?: string;
  /**
   * Year and month the member joined LinkedIn. Null when the serving source does not report it.
   */
  memberSince?: {
    /**
     * Month the member joined LinkedIn, 1 for January.
     * Range: minimum 1, maximum 12.
     */
    month?: number;
    /**
     * Year the member joined LinkedIn.
     */
    year?: number;
  } | null;
  /**
   * Whether the member is open to work.
   */
  openToWork?: boolean;
  /**
   * URL of the profile photo.
   */
  photo?: string;
  /**
   * Whether the member has LinkedIn Premium.
   */
  premium?: boolean;
  /**
   * Language code of the profile's primary language, for example "en". Null when the serving source does not report it.
   */
  primaryLanguage?: string | null;
  /**
   * Projects, as returned by LinkedIn when present.
   */
  projects?: LinkedinProfileProject[];
  /**
   * LinkedIn public identifier (the /in/ handle).
   */
  publicIdentifier?: string;
  /**
   * Publications.
   */
  publications?: LinkedinProfilePublication[];
  /**
   * Recommendations the member has written for other people. Null when the serving source does not report them.
   */
  recommendationsGiven?: LinkedinProfileRecommendationsGiven[] | null;
  /**
   * Profiles LinkedIn shows beside this one as similar (people also viewed). Null when the serving source does not report them.
   */
  similarProfiles?: LinkedinProfileSimilarProfile[] | null;
  /**
   * The member's skills: an object per skill, or a bare skill name when LinkedIn shows no endorsed-skills section.
   */
  skills?: LinkedinProfileSkill[];
  /**
   * State or region of the profile owner.
   */
  state?: string;
  /**
   * The member's top skills, as free-form strings when present.
   */
  topSkills?: unknown[] | null;
  /**
   * Canonical LinkedIn profile URL.
   */
  url: string;
  /**
   * Whether the profile is identity-verified.
   */
  verified?: boolean;
  /**
   * Websites the member lists on their profile. Null when the member lists none or the serving source does not report them.
   */
  websites?: string[] | null;
  [extra: string]: unknown;
}

/**
 * Input for LinkedIn Profile Comments (linkedin.profile_comments).
 */
export interface LinkedinProfileCommentsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor. Send it with the same url and postedLimit to get the next page; omit it for the first page.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Page size to ask for (1-100, default 100). Some sources ignore it: each call then returns one full page of up to 50 comments, never trimmed. A page can hold fewer than asked for even when more follow, so go by nextCursor, not by the count.
   * Range: minimum 1, maximum 100.
   * Default: 100.
   */
  limit?: number;
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Only return comments posted within this window (default any).
   * One of: any, 24h, week, month.
   */
  postedLimit?: "any" | "24h" | "week" | "month";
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `edited` or `isAuthor`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a comment that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("edited" | "isAuthor" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full URL of the LinkedIn member profile whose comments on other people's posts should be listed.
   */
  url: string;
}

export interface LinkedinProfileCommentsItem {
  /**
   * The member who left the comment (a profile or a company).
   */
  actor?: {
    /**
     * LinkedIn identifier of the commenter.
     */
    id?: string;
    /**
     * Profile picture URL of the commenter. Populated whenever the provider has data for the entity.
     * Format: uri.
     * Present whenever the upstream returns this record.
     */
    image?: string;
    /**
     * Canonical LinkedIn URL of the commenter. Populated whenever the provider has data for the entity.
     * Format: uri.
     * Present whenever the upstream returns this record.
     */
    linkedinUrl?: string;
    /**
     * Display name of the commenter. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    name?: string;
    /**
     * Commenter's headline or job title as displayed. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    position?: string;
    /**
     * Commenter kind, e.g. 'profile' or 'company'.
     */
    type?: string;
  };
  /**
   * Full text of the comment the member left. Populated whenever the provider has data for the entity.
   */
  commentary: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Whether the comment has been edited. Null when the serving source does not report it.
   */
  edited?: boolean | null;
  /**
   * Engagement metrics for the comment.
   */
  engagement?: {
    /**
     * Number of replies to the comment.
     * Range: minimum 0.
     */
    comments?: number;
    /**
     * Number of likes on the comment.
     * Range: minimum 0.
     */
    likes?: number;
    /**
     * Number of shares of the comment.
     * Range: minimum 0.
     */
    shares?: number;
  };
  /**
   * Unique identifier of the comment. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Whether the commenter is also the author of the post. Null when the serving source does not report it.
   */
  isAuthor?: boolean | null;
  /**
   * The post the comment was left on, so the comment can be read in context. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  post?: {
    /**
     * Author of the post that was commented on.
     */
    author?: {
      /**
       * Public headline or company follower summary for the post author.
       */
      headline?: string;
      /**
       * Profile or company image URL of the post author. Populated whenever the provider has data for the entity.
       * Format: uri.
       * Present whenever the upstream returns this record.
       */
      image?: string;
      /**
       * Display name of the post author. Populated whenever the provider has data for the entity.
       * Present whenever the upstream returns this record.
       */
      name?: string;
      /**
       * Canonical LinkedIn profile or company URL of the post author. Populated whenever the provider has data for the entity.
       * Format: uri.
       * Present whenever the upstream returns this record.
       */
      profileUrl?: string;
      /**
       * LinkedIn public identifier (vanity slug) of the post author, for example "williamhgates". Stable across lanes, unlike the raw id.
       */
      publicIdentifier?: string;
    };
    /**
     * Public engagement totals on the post that was commented on.
     */
    engagement?: {
      /**
       * Total comment count on the post.
       * Range: minimum 0.
       */
      comments?: number;
      /**
       * Total reaction count on the post.
       * Range: minimum 0.
       */
      reactions?: number;
      /**
       * Total repost or share count on the post.
       * Range: minimum 0.
       */
      reposts?: number;
    };
    /**
     * Unique identifier of the LinkedIn post that was commented on.
     */
    id?: string;
    /**
     * UTC epoch timestamp in seconds (Unix time) when the post was published. Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    postedUtc?: number;
    /**
     * Text content of the post that was commented on. Empty when the post carries no commentary of its own, such as a bare reshare or an image-only post. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    text?: string;
    /**
     * Canonical LinkedIn URL of the post that was commented on. Populated whenever the provider has data for the entity.
     * Format: uri.
     * Present whenever the upstream returns this record.
     */
    url?: string;
  };
  /**
   * Canonical permalink URL of the comment. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Profile Comments (linkedin.profile_comments).
 */
export interface LinkedinProfileCommentsData {
  /**
   * Comments this member left on other people's posts, newest first, each with the post it was left on. Populated whenever the provider has data for the entity.
   */
  items: LinkedinProfileCommentsItem[];
  /**
   * Opaque cursor for the next page of comments. Pass it back as cursor to continue. The list has ended when it is null, or when a page comes back with found false and data null. LinkedIn does not mark the last page, so a walk usually ends with one such empty page, which is charged like any other page.
   */
  nextCursor?: string | null;
}

/**
 * Input for LinkedIn Profile Posts (full) (linkedin.profile_posts_full).
 */
export interface LinkedinProfilePostsFullInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Regional LinkedIn context used when retrieving posts.
   * One of: any, US, GB, DE, FR.
   */
  contextCountry?: "any" | "US" | "GB" | "DE" | "FR";
  /**
   * Pagination cursor from a previous response's nextCursor.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Whether to include quote posts that add commentary to shared content.
   * Default: true.
   */
  includeQuotePosts?: boolean;
  /**
   * Whether to include reposts that share content without added commentary.
   * Default: true.
   */
  includeReposts?: boolean;
  /**
   * Most posts to return (1-100, default 10). Ignored on sources that page: each call returns one full page of 50 posts; follow nextCursor for more. Sources that cannot page return up to `limit` posts in one call with no nextCursor.
   * Range: minimum 1, maximum 100.
   * Default: 10.
   */
  limit?: number;
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Only return posts published within this relative time window.
   * One of: any, 1h, 24h, week, month, 3months, 6months, year.
   */
  postedLimit?:
    "any" | "1h" | "24h" | "week" | "month" | "3months" | "6months" | "year";
  /**
   * Only return posts published on or after this date or timestamp, using a JavaScript-compatible date-time string.
   */
  postedLimitDate?: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `nextCursor`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: ("nextCursor" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full URL of the public LinkedIn profile whose posts should be returned.
   * Format: uri.
   */
  url: string;
}

export interface LinkedinProfilePostsFullItem {
  /**
   * Description excerpt of the attached article, when present.
   */
  articleDescription?: string;
  /**
   * Image URL of the attached article, when present.
   * Format: uri.
   */
  articleImage?: string;
  /**
   * Height of the attached article image in pixels.
   * Range: minimum 0.
   */
  articleImageHeight?: number;
  /**
   * Width of the attached article image in pixels.
   * Range: minimum 0.
   */
  articleImageWidth?: number;
  /**
   * Accessible display label for the attached article link, when present.
   */
  articleLinkLabel?: string;
  /**
   * Subtitle or publisher label of the attached article, when present.
   */
  articleSubtitle?: string;
  /**
   * Title of the attached article, when present.
   */
  articleTitle?: string;
  /**
   * Canonical URL of the attached article, when present.
   * Format: uri.
   */
  articleUrl?: string;
  /**
   * Detailed identity and publication information for the post author. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  author?: {
    /**
     * Public LinkedIn profile handle of the author. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    handle?: string;
    /**
     * Professional headline or follower summary displayed for the author. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    headline?: string;
    /**
     * Stable LinkedIn identifier of the author. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    id?: string;
    /**
     * Profile or company image URL of the author. Populated whenever the provider has data for the entity.
     * Format: uri.
     * Present whenever the upstream returns this record.
     */
    image?: string;
    /**
     * Height of the author image in pixels.
     * Range: minimum 0.
     */
    imageHeight?: number;
    /**
     * Width of the author image in pixels.
     * Range: minimum 0.
     */
    imageWidth?: number;
    /**
     * Display name of the author. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    name?: string;
    /**
     * Canonical LinkedIn profile or company URL of the author. Populated whenever the provider has data for the entity.
     * Format: uri.
     * Present whenever the upstream returns this record.
     */
    profileUrl?: string;
    /**
     * Author kind, such as profile or company. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    type?: string;
    /**
     * Universal LinkedIn name used for company authors, when present.
     */
    universalName?: string;
    /**
     * Publication or website URL displayed by the author.
     * Format: uri.
     */
    website?: string;
    /**
     * Display label for the author's publication or website link.
     */
    websiteLabel?: string;
  };
  /**
   * Structured mentions and links embedded in the post text.
   */
  contentAnnotations?: LinkedinProfilePostsFullContentAnnotation[];
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Engagement totals and reaction breakdown for the post. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  engagement?: {
    /**
     * Counts grouped by LinkedIn reaction type.
     */
    breakdown?: LinkedinProfilePostsFullBreakdown[];
    /**
     * Total number of comments on the post. Populated whenever the provider has data for the entity.
     * Range: minimum 0.
     * Present whenever the upstream returns this record.
     */
    comments?: number;
    /**
     * Total number of reactions on the post. Populated whenever the provider has data for the entity.
     * Range: minimum 0.
     * Present whenever the upstream returns this record.
     */
    reactions?: number;
    /**
     * Total number of reposts or shares of the post. Populated whenever the provider has data for the entity.
     * Range: minimum 0.
     * Present whenever the upstream returns this record.
     */
    reposts?: number;
  };
  /**
   * Unique identifier of the LinkedIn post. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Images attached to the post.
   */
  images?: LinkedinProfilePostsFullImage[];
  /**
   * Title of the LinkedIn newsletter associated with the post, when present.
   */
  newsletterTitle?: string;
  /**
   * Canonical URL of the LinkedIn newsletter associated with the post, when present.
   * Format: uri.
   */
  newsletterUrl?: string;
  /**
   * Canonical LinkedIn feed publication URL for the post. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  publicationUrl?: string;
  /**
   * Description excerpt of the reposted post's article, when present.
   */
  repostArticleDescription?: string;
  /**
   * Image URL of the reposted post's article, when present.
   * Format: uri.
   */
  repostArticleImage?: string;
  /**
   * Height of the reposted post's article image in pixels.
   * Range: minimum 0.
   */
  repostArticleImageHeight?: number;
  /**
   * Width of the reposted post's article image in pixels.
   * Range: minimum 0.
   */
  repostArticleImageWidth?: number;
  /**
   * Accessible display label for the reposted post's article link, when present.
   */
  repostArticleLinkLabel?: string;
  /**
   * Subtitle or publisher label of the reposted post's article, when present.
   */
  repostArticleSubtitle?: string;
  /**
   * Title of the article attached to the reposted post, when present.
   */
  repostArticleTitle?: string;
  /**
   * Canonical URL of the reposted post's article, when present.
   * Format: uri.
   */
  repostArticleUrl?: string;
  /**
   * Public LinkedIn profile handle of the reposted post's author, when present.
   */
  repostAuthorHandle?: string;
  /**
   * Headline or follower summary of the reposted post's author, when present.
   */
  repostAuthorHeadline?: string;
  /**
   * Stable LinkedIn identifier of the reposted post's author, when present.
   */
  repostAuthorId?: string;
  /**
   * Image URL of the reposted post's author, when present.
   * Format: uri.
   */
  repostAuthorImage?: string;
  /**
   * Display name of the reposted post's author, when present.
   */
  repostAuthorName?: string;
  /**
   * Author kind for the reposted post, when present.
   */
  repostAuthorType?: string;
  /**
   * Universal LinkedIn name of the reposted post's company author, when present.
   */
  repostAuthorUniversalName?: string;
  /**
   * Canonical LinkedIn URL of the reposted post's author, when present.
   * Format: uri.
   */
  repostAuthorUrl?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) when the reposted post was published. Multiply by 1000 for a JS Date in milliseconds.
   */
  repostCreatedUtc?: number;
  /**
   * Unique identifier of the reposted post, when present.
   */
  repostId?: string;
  /**
   * Images attached to the reposted post.
   */
  repostImages?: LinkedinProfilePostsFullRepostImage[];
  /**
   * Text content of the reposted post, when present.
   */
  repostText?: string;
  /**
   * Canonical URL of the reposted post, when present.
   * Format: uri.
   */
  repostUrl?: string;
  /**
   * LinkedIn visibility and action flags for the post.
   */
  socialContent?: {
    /**
     * Whether LinkedIn hides the comment action.
     */
    hideCommentAction?: boolean;
    /**
     * Whether LinkedIn hides the comment count.
     */
    hideCommentsCount?: boolean;
    /**
     * Whether LinkedIn hides the react action.
     */
    hideReactAction?: boolean;
    /**
     * Whether LinkedIn hides the reaction count.
     */
    hideReactionsCount?: boolean;
    /**
     * Whether LinkedIn hides the repost count.
     */
    hideRepostsCount?: boolean;
    /**
     * Whether LinkedIn hides the send action.
     */
    hideSendAction?: boolean;
    /**
     * Whether LinkedIn hides the share action.
     */
    hideShareAction?: boolean;
    /**
     * Whether LinkedIn hides social activity counts.
     */
    hideSocialActivityCounts?: boolean;
    /**
     * Whether LinkedIn hides the view count.
     */
    hideViewsCount?: boolean;
    /**
     * Canonical LinkedIn share URL for the post.
     * Format: uri.
     */
    shareUrl?: string;
    /**
     * Whether LinkedIn enables the contribution experience.
     */
    showContributionExperience?: boolean;
    /**
     * Whether LinkedIn shows social detail.
     */
    showSocialDetail?: boolean;
  };
  /**
   * Text content of the post. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * LinkedIn record type reported for the post.
   */
  type?: string;
  /**
   * Canonical LinkedIn URL of the post. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * Thumbnail URL of the attached video, when present.
   * Format: uri.
   */
  videoThumbnail?: string;
  /**
   * URL of the attached video, when present.
   * Format: uri.
   */
  videoUrl?: string;
  [extra: string]: unknown;
}

export interface LinkedinProfilePostsFullContentAnnotation {
  /**
   * LinkedIn identifier of a mentioned company, when present.
   */
  companyId?: string;
  /**
   * Display name of a mentioned company, when present.
   */
  companyName?: string;
  /**
   * Canonical LinkedIn URL of a mentioned company, when present.
   * Format: uri.
   */
  companyUrl?: string;
  /**
   * Canonical hyperlink attached to the annotation, when present.
   * Format: uri.
   */
  hyperlink?: string;
  /**
   * Length of the annotated text span.
   * Range: minimum 0.
   */
  length?: number;
  /**
   * First name of a mentioned profile, when present.
   */
  profileFirstName?: string;
  /**
   * Public LinkedIn handle of a mentioned profile, when present.
   */
  profileHandle?: string;
  /**
   * LinkedIn identifier of a mentioned profile, when present.
   */
  profileId?: string;
  /**
   * Last name of a mentioned profile, when present.
   */
  profileLastName?: string;
  /**
   * Canonical LinkedIn URL of a mentioned profile, when present.
   * Format: uri.
   */
  profileUrl?: string;
  /**
   * Zero-based start offset of the annotation in the post text.
   * Range: minimum 0.
   */
  start?: number;
  /**
   * Canonical text link attached to the annotation, when present.
   * Format: uri.
   */
  textLink?: string;
  /**
   * Kind of content annotation.
   */
  type?: string;
  [extra: string]: unknown;
}

export interface LinkedinProfilePostsFullBreakdown {
  /**
   * Number of reactions of this type.
   * Range: minimum 0.
   */
  count: number;
  /**
   * LinkedIn reaction type.
   */
  type: string;
  [extra: string]: unknown;
}

export interface LinkedinProfilePostsFullImage {
  /**
   * Height of the image in pixels.
   * Range: minimum 0.
   */
  height?: number;
  /**
   * URL of the attached image.
   * Format: uri.
   */
  url: string;
  /**
   * Width of the image in pixels.
   * Range: minimum 0.
   */
  width?: number;
  [extra: string]: unknown;
}

export interface LinkedinProfilePostsFullRepostImage {
  /**
   * Height of the reposted image in pixels.
   * Range: minimum 0.
   */
  height?: number;
  /**
   * URL of an image attached to the reposted post.
   * Format: uri.
   */
  url: string;
  /**
   * Width of the reposted image in pixels.
   * Range: minimum 0.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Profile Posts (full) (linkedin.profile_posts_full).
 */
export interface LinkedinProfilePostsFullData {
  /**
   * Recent enriched posts published by the profile. Populated whenever the provider has data for the entity.
   */
  items: LinkedinProfilePostsFullItem[];
  /**
   * Opaque cursor for the next page of posts, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for LinkedIn Profile Posts (basic) (linkedin.profile_posts_thin).
 */
export interface LinkedinProfilePostsThinInput {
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
   * Most posts to return (10-100, default 10). Ignored on sources that page: each call returns one full page of 50 posts; follow nextCursor for more. Sources that cannot page return up to `limit` posts in one call with no nextCursor.
   * Range: minimum 10, maximum 100.
   * Default: 10.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `nextCursor`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: ("nextCursor" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full URL of the public LinkedIn profile whose posts should be returned.
   * Format: uri.
   */
  url: string;
}

export interface LinkedinProfilePostsThinItem {
  /**
   * Image URL of the attached article, when present.
   * Format: uri.
   */
  articleImage?: string;
  /**
   * Subtitle or publisher label of the attached article, when present.
   */
  articleSubtitle?: string;
  /**
   * Title of the attached article, when present.
   */
  articleTitle?: string;
  /**
   * Canonical URL of the attached article, when present.
   * Format: uri.
   */
  articleUrl?: string;
  /**
   * Portable details about the post author. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  author?: {
    /**
     * Public LinkedIn handle of the author. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    handle?: string;
    /**
     * Professional headline displayed for the author. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    headline?: string;
    /**
     * Profile image URL of the author. Populated whenever the provider has data for the entity.
     * Format: uri.
     * Present whenever the upstream returns this record.
     */
    image?: string;
    /**
     * Canonical LinkedIn profile URL of the author. Populated whenever the provider has data for the entity.
     * Format: uri.
     * Present whenever the upstream returns this record.
     */
    profileUrl?: string;
  };
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Portable engagement totals for the post. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  engagement?: {
    /**
     * Total number of comments on the post. Populated whenever the provider has data for the entity.
     * Range: minimum 0.
     * Present whenever the upstream returns this record.
     */
    comments?: number;
    /**
     * Total number of reactions on the post. Populated whenever the provider has data for the entity.
     * Range: minimum 0.
     * Present whenever the upstream returns this record.
     */
    reactions?: number;
    /**
     * Total number of reposts or shares of the post. Populated whenever the provider has data for the entity.
     * Range: minimum 0.
     * Present whenever the upstream returns this record.
     */
    reposts?: number;
  };
  /**
   * Unique identifier of the LinkedIn post. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Images attached to the post.
   */
  images?: LinkedinProfilePostsThinImage[];
  /**
   * Cover image URL of the article attached to the reposted post. The query string is a signed token, so keep the URL intact.
   */
  repostArticleImage?: string;
  /**
   * Subtitle or source domain of the article attached to the reposted post.
   */
  repostArticleSubtitle?: string;
  /**
   * Title of the article attached to the reposted post, when present.
   */
  repostArticleTitle?: string;
  /**
   * Canonical URL of the article attached to the reposted post, when present.
   * Format: uri.
   */
  repostArticleUrl?: string;
  /**
   * Headline or follower line of the author of the reposted post.
   */
  repostAuthorHeadline?: string;
  /**
   * Avatar or logo image URL of the author of the reposted post. The query string is a signed token, so keep the URL intact.
   */
  repostAuthorImage?: string;
  /**
   * Canonical LinkedIn URL of the author of the reposted post.
   * Format: uri.
   */
  repostAuthorUrl?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) when the reposted post was published. Multiply by 1000 for a JS Date in milliseconds.
   */
  repostCreatedUtc?: number;
  /**
   * Unique identifier of the reposted post, when present.
   */
  repostId?: string;
  /**
   * Text content of the reposted post, when present.
   */
  repostText?: string;
  /**
   * Canonical URL of the reposted post, when present.
   * Format: uri.
   */
  repostUrl?: string;
  /**
   * Text content of the post. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Canonical LinkedIn URL of the post. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * Thumbnail URL of the attached video, when present.
   * Format: uri.
   */
  videoThumbnail?: string;
  /**
   * URL of the attached video, when present.
   * Format: uri.
   */
  videoUrl?: string;
  [extra: string]: unknown;
}

export interface LinkedinProfilePostsThinImage {
  /**
   * URL of an attached image.
   * Format: uri.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Profile Posts (basic) (linkedin.profile_posts_thin).
 */
export interface LinkedinProfilePostsThinData {
  /**
   * Recent posts published by the profile. Populated whenever the provider has data for the entity.
   */
  items: LinkedinProfilePostsThinItem[];
  /**
   * Opaque cursor for the next page of posts, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for LinkedIn Profile Reactions (linkedin.profile_reactions).
 */
export interface LinkedinProfileReactionsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor. Send it with the same url to get the next page; omit it for the first page.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Page size to ask for (1-100, default 100). Some sources ignore it: each call then returns one full page of up to 50 reactions, never trimmed. A page can hold fewer than asked for even when more follow, so go by nextCursor, not by the count.
   * Range: minimum 1, maximum 100.
   * Default: 100.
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
   * Full URL of the LinkedIn member profile whose reactions to list, for example https://www.linkedin.com/in/williamhgates.
   */
  url: string;
}

export interface LinkedinProfileReactionsItem {
  /**
   * LinkedIn's own display sentence for the reaction, for example "Bill Gates likes this" or "Ali Abdaal liked Tobi Odutola's comment on this". It is the only place the reaction kind appears on this endpoint, it names the member and sometimes a third party, and it distinguishes a reaction on the post from a reaction on a comment. It is free English text, not an enum: parse it only if you accept that LinkedIn may reword it. Populated whenever the provider has data for the entity.
   */
  action: string;
  /**
   * The member who reacted - the profile that was asked about. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  actor?: {
    /**
     * LinkedIn member identifier of the reactor.
     */
    id?: string;
    /**
     * Profile picture URL of the reactor.
     * Format: uri.
     */
    image?: string;
    /**
     * Canonical LinkedIn profile URL of the reactor. Populated whenever the provider has data for the entity.
     * Format: uri.
     * Present whenever the upstream returns this record.
     */
    linkedinUrl?: string;
  };
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * LinkedIn activity identifier of the reaction event itself. This is not the identifier of the post that was reacted to - that is post.id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * The post the member reacted to. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  post?: {
    /**
     * Public author identity attached to the post. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    author?: {
      /**
       * Public headline for a person, or the follower summary for a company. Populated whenever the provider has data for the entity.
       * Present whenever the upstream returns this record.
       */
      headline?: string;
      /**
       * LinkedIn identifier for the author.
       */
      id?: string;
      /**
       * Public profile or company image URL for the author.
       * Format: uri.
       */
      image?: string;
      /**
       * Display name of the author. Populated whenever the provider has data for the entity.
       * Present whenever the upstream returns this record.
       */
      name?: string;
      /**
       * Canonical LinkedIn profile or company URL for the author. Populated whenever the provider has data for the entity.
       * Format: uri.
       * Present whenever the upstream returns this record.
       */
      profileUrl?: string;
      /**
       * LinkedIn public identifier (vanity slug) for the author, for example "williamhgates". Absent for company authors, which carry universalName instead.
       */
      publicIdentifier?: string;
      /**
       * Author kind, such as profile or company.
       */
      type?: string;
      /**
       * Universal LinkedIn name used for company authors, when present.
       */
      universalName?: string;
    };
    /**
     * Public engagement totals attached to the post. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    engagement?: {
      /**
       * Reaction counts on the post grouped by LinkedIn reaction type.
       */
      breakdown?: LinkedinProfileReactionsBreakdown[];
      /**
       * Total comment count.
       * Range: minimum 0.
       */
      comments?: number;
      /**
       * Total reaction count.
       * Range: minimum 0.
       */
      reactions?: number;
      /**
       * Total repost or share count.
       * Range: minimum 0.
       */
      reposts?: number;
    };
    /**
     * LinkedIn activity identifier of the post that was reacted to. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    id?: string;
    /**
     * UTC epoch timestamp in seconds (Unix time) the post was published. Multiply by 1000 for a JS Date in milliseconds.
     */
    postedUtc?: number;
    /**
     * Unique identifier of the post this one reshares, when it is a reshare.
     */
    repostId?: string;
    /**
     * Text content of the post. Empty string when the post carries no commentary of its own, such as a bare reshare or an image-only post. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    text?: string;
    /**
     * Canonical LinkedIn URL of the post. Populated whenever the provider has data for the entity.
     * Format: uri.
     * Present whenever the upstream returns this record.
     */
    url?: string;
  };
  /**
   * Canonical LinkedIn feed URL of the reaction event. Use post.url for the post itself. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  [extra: string]: unknown;
}

export interface LinkedinProfileReactionsBreakdown {
  /**
   * Number of reactions of this type.
   * Range: minimum 0.
   */
  count: number;
  /**
   * LinkedIn reaction type.
   */
  type: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Profile Reactions (linkedin.profile_reactions).
 */
export interface LinkedinProfileReactionsData {
  /**
   * Posts the member has reacted to, newest first. One record per reaction, carrying both the reaction itself and the post it was made on. Populated whenever the provider has data for the entity.
   */
  items: LinkedinProfileReactionsItem[];
  /**
   * Opaque cursor for the next page of reactions. Pass it back as cursor to continue. The list has ended when it is null, or when a page comes back with found false and data null. LinkedIn does not mark the last page, so a walk usually ends with one such empty page, which is charged like any other page.
   */
  nextCursor?: string | null;
}

/**
 * Input for LinkedIn Profile (basic) (linkedin.profile_thin).
 */
export interface LinkedinProfileThinInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `headline` or `recentPosts`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "activityType"
    | "articles"
    | "companyLinkedinUrl"
    | "companyName"
    | "connections"
    | "countryCode"
    | "createdUtc"
    | "current"
    | "currentPosition"
    | "headline"
    | "id"
    | "position"
    | "publicIdentifier"
    | "recentPosts"
    | "text"
    | "url"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full LinkedIn person profile URL, carrying the profile id after /in/, for example https://www.linkedin.com/in/williamhgates. Any other LinkedIn URL names no person, so it is rejected instead of charged: send a company page to linkedin.company_thin or linkedin.company, and a post to linkedin.post.
   */
  url: string;
}

export interface LinkedinProfileThinArticle {
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * Headline of the article.
   */
  headline: string;
  /**
   * Canonical URL of the article.
   */
  url?: string;
  [extra: string]: unknown;
}

export interface LinkedinProfileThinCurrentPosition {
  /**
   * Company LinkedIn URL, or null when the serving source does not publish it.
   */
  companyLinkedinUrl?: string | null;
  /**
   * Company name.
   */
  companyName: string;
  /**
   * Job title, or null when the serving source does not publish it or the profile hides it.
   */
  position?: string | null;
  [extra: string]: unknown;
}

export interface LinkedinProfileThinEducation {
  /**
   * End date of study.
   */
  endDate?: string;
  /**
   * Name of the school.
   */
  school: string;
  /**
   * URL of the school page.
   */
  schoolUrl?: string;
  /**
   * Start date of study.
   */
  startDate?: string;
  [extra: string]: unknown;
}

export interface LinkedinProfileThinExperience {
  /**
   * Name of the company.
   */
  company: string;
  /**
   * URL of the company page.
   */
  companyUrl?: string;
  /**
   * Whether this is a current role, or null when the serving source does not say.
   */
  current?: boolean | null;
  /**
   * End date of the role.
   */
  endDate?: string;
  /**
   * Job title, or null when the serving source does not publish it or the profile hides it.
   */
  position?: string | null;
  /**
   * Start date of the role.
   */
  startDate?: string;
  [extra: string]: unknown;
}

export interface LinkedinProfileThinRecentPost {
  /**
   * Type of activity for the post.
   */
  activityType?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * Unique identifier of the post.
   */
  id: string;
  /**
   * Text content of the post.
   */
  text?: string;
  /**
   * Canonical URL of the post.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Profile (basic) (linkedin.profile_thin).
 */
export interface LinkedinProfileThinData {
  /**
   * About/summary text of the profile. For most members it is only the first 80 to 90 characters, ending in an ellipsis; linkedin.profile returns the whole text.
   */
  about?: string;
  /**
   * The profile's published articles, or null when the serving source does not publish them.
   */
  articles?: LinkedinProfileThinArticle[] | null;
  /**
   * URL of the profile avatar image.
   */
  avatarUrl?: string;
  /**
   * Connections count as LinkedIn's public label shows it, capped at "500+" (for example "8" or "500+"). Null when the serving source does not publish it.
   */
  connections?: string | null;
  /**
   * Two-letter country code of the profile owner's location, for example "US". Null when the serving source does not report it.
   */
  countryCode?: string | null;
  /**
   * The member's current role as the serving source reports it: one entry, or an empty list when the source returned no current role, which does not always mean the member has none. Null when the serving source does not publish it.
   */
  currentPosition?: LinkedinProfileThinCurrentPosition[] | null;
  /**
   * Education entries.
   */
  education?: LinkedinProfileThinEducation[];
  /**
   * Work experience entries: company and dates, plus the job title and whether the role is current when the serving source publishes them. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  experience?: LinkedinProfileThinExperience[];
  /**
   * Number of followers.
   */
  followers?: number;
  /**
   * Profile headline, or null when the serving source does not publish it.
   */
  headline?: string | null;
  /**
   * Location of the profile owner.
   */
  location?: string;
  /**
   * Full name of the profile owner.
   */
  name: string;
  /**
   * LinkedIn public identifier (the /in/ handle), or null when the serving source does not publish it.
   */
  publicIdentifier?: string | null;
  /**
   * The profile's recent posts, or null when the serving source does not publish them.
   */
  recentPosts?: LinkedinProfileThinRecentPost[] | null;
  [extra: string]: unknown;
}

/**
 * Input for LinkedIn Sales Navigator Account Search (linkedin.search_accounts).
 */
export interface LinkedinSearchAccountsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Filter by LinkedIn's headcount band for the company. Codes: B=1-10, C=11-50, D=51-200, E=201-500, F=501-1,000, G=1,001-5,000, H=5,001-10,000, I=10,001+ (the same codes as linkedin.search_leads; there is no Self-Employed code for companies). The band is LinkedIn's own, so a result's employeeCountRange or employeesOnLinkedInText can fall outside it.
   */
  companyHeadcount?: ("B" | "C" | "D" | "E" | "F" | "G" | "H" | "I")[];
  /**
   * Exclude companies in any of these LinkedIn industries, by name (same names as industry). Up to 70 values.
   */
  excludeIndustries?: (
    | "Abrasives and Nonmetallic Minerals Manufacturing"
    | "Accessible Architecture and Design"
    | "Accessible Hardware Manufacturing"
    | "Accommodation Services"
    | "Accounting"
    | "Administration of Justice"
    | "Administrative and Support Services"
    | "Advertising Services"
    | "Agricultural Chemical Manufacturing"
    | "Agriculture, Construction, Mining Machinery Manufacturing"
    | "Air, Water, and Waste Program Management"
    | "Airlines and Aviation"
    | "Alternative Dispute Resolution"
    | "Alternative Fuel Vehicle Manufacturing"
    | "Alternative Medicine"
    | "Ambulance Services"
    | "Amusement Parks and Arcades"
    | "Animal Feed Manufacturing"
    | "Animation and Post-production"
    | "Apparel Manufacturing"
    | "Appliances, Electrical, and Electronics Manufacturing"
    | "Architectural and Structural Metal Manufacturing"
    | "Architecture and Planning"
    | "Armed Forces"
    | "Artificial Rubber and Synthetic Fiber Manufacturing"
    | "Artists and Writers"
    | "Audio and Video Equipment Manufacturing"
    | "Automation Machinery Manufacturing"
    | "Aviation and Aerospace Component Manufacturing"
    | "Baked Goods Manufacturing"
    | "Banking"
    | "Bars, Taverns, and Nightclubs"
    | "Bed-and-Breakfasts, Hostels, Homestays"
    | "Beverage Manufacturing"
    | "Biomass Electric Power Generation"
    | "Biotechnology Research"
    | "Blockchain Services"
    | "Blogs"
    | "Boilers, Tanks, and Shipping Container Manufacturing"
    | "Book and Periodical Publishing"
    | "Book Publishing"
    | "Breweries"
    | "Broadcast Media Production and Distribution"
    | "Building Construction"
    | "Building Equipment Contractors"
    | "Building Finishing Contractors"
    | "Building Structure and Exterior Contractors"
    | "Business Consulting and Services"
    | "Business Content"
    | "Business Intelligence Platforms"
    | "Cable and Satellite Programming"
    | "Capital Markets"
    | "Caterers"
    | "Chemical Manufacturing"
    | "Chemical Raw Materials Manufacturing"
    | "Child Day Care Services"
    | "Chiropractors"
    | "Circuses and Magic Shows"
    | "Civic and Social Organizations"
    | "Civil Engineering"
    | "Claims Adjusting, Actuarial Services"
    | "Clay and Refractory Products Manufacturing"
    | "Climate Data and Analytics"
    | "Climate Technology Product Manufacturing"
    | "Coal Mining"
    | "Collection Agencies"
    | "Commercial and Industrial Equipment Rental"
    | "Commercial and Industrial Machinery Maintenance"
    | "Commercial and Service Industry Machinery Manufacturing"
    | "Communications Equipment Manufacturing"
    | "Community Development and Urban Planning"
    | "Community Services"
    | "Computer and Network Security"
    | "Computer Games"
    | "Computer Hardware Manufacturing"
    | "Computer Networking Products"
    | "Computers and Electronics Manufacturing"
    | "Conservation Programs"
    | "Construction"
    | "Construction Hardware Manufacturing"
    | "Consumer Goods Rental"
    | "Consumer Services"
    | "Correctional Institutions"
    | "Cosmetology and Barber Schools"
    | "Courts of Law"
    | "Credit Intermediation"
    | "Cutlery and Handtool Manufacturing"
    | "Dairy Product Manufacturing"
    | "Dance Companies"
    | "Data Infrastructure and Analytics"
    | "Data Security Software Products"
    | "Defense and Space Manufacturing"
    | "Dentists"
    | "Design Services"
    | "Desktop Computing Software Products"
    | "Digital Accessibility Services"
    | "Distilleries"
    | "E-Learning Providers"
    | "Economic Programs"
    | "Education"
    | "Education Administration Programs"
    | "Electric Lighting Equipment Manufacturing"
    | "Electric Power Generation"
    | "Electric Power Transmission, Control, and Distribution"
    | "Electrical Equipment Manufacturing"
    | "Electronic and Precision Equipment Maintenance"
    | "Embedded Software Products"
    | "Emergency and Relief Services"
    | "Engineering Services"
    | "Engines and Power Transmission Equipment Manufacturing"
    | "Entertainment Providers"
    | "Environmental Quality Programs"
    | "Environmental Services"
    | "Equipment Rental Services"
    | "Events Services"
    | "Executive Offices"
    | "Executive Search Services"
    | "Fabricated Metal Products"
    | "Facilities Services"
    | "Family Planning Centers"
    | "Farming"
    | "Farming, Ranching, Forestry"
    | "Fashion Accessories Manufacturing"
    | "Financial Services"
    | "Fine Arts Schools"
    | "Fire Protection"
    | "Fisheries"
    | "Flight Training"
    | "Food and Beverage Manufacturing"
    | "Food and Beverage Retail"
    | "Food and Beverage Services"
    | "Footwear and Leather Goods Repair"
    | "Footwear Manufacturing"
    | "Forestry and Logging"
    | "Fossil Fuel Electric Power Generation"
    | "Freight and Package Transportation"
    | "Fruit and Vegetable Preserves Manufacturing"
    | "Fuel Cell Manufacturing"
    | "Fundraising"
    | "Funds and Trusts"
    | "Furniture and Home Furnishings Manufacturing"
    | "Gambling Facilities and Casinos"
    | "Geothermal Electric Power Generation"
    | "Glass Product Manufacturing"
    | "Glass, Ceramics and Concrete Manufacturing"
    | "Golf Courses and Country Clubs"
    | "Government Administration"
    | "Government Relations Services"
    | "Graphic Design"
    | "Ground Passenger Transportation"
    | "Health and Human Services"
    | "Higher Education"
    | "Highway, Street, and Bridge Construction"
    | "Historical Sites"
    | "Holding Companies"
    | "Home Health Care Services"
    | "Horticulture"
    | "Hospitality"
    | "Hospitals"
    | "Hospitals and Health Care"
    | "Hotels and Motels"
    | "Household and Institutional Furniture Manufacturing"
    | "Household Appliance Manufacturing"
    | "Household Services"
    | "Housing and Community Development"
    | "Housing Programs"
    | "Human Resources Services"
    | "HVAC and Refrigeration Equipment Manufacturing"
    | "Hydroelectric Power Generation"
    | "Individual and Family Services"
    | "Industrial Machinery Manufacturing"
    | "Industry Associations"
    | "Information Services"
    | "Insurance"
    | "Insurance Agencies and Brokerages"
    | "Insurance and Employee Benefit Funds"
    | "Insurance Carriers"
    | "Interior Design"
    | "International Affairs"
    | "International Trade and Development"
    | "Internet Marketplace Platforms"
    | "Internet News"
    | "Internet Publishing"
    | "Interurban and Rural Bus Services"
    | "Investment Advice"
    | "Investment Banking"
    | "Investment Management"
    | "IT Services and IT Consulting"
    | "IT System Custom Software Development"
    | "IT System Data Services"
    | "IT System Design Services"
    | "IT System Installation and Disposal"
    | "IT System Operations and Maintenance"
    | "IT System Testing and Evaluation"
    | "IT System Training and Support"
    | "Janitorial Services"
    | "Landscaping Services"
    | "Language Schools"
    | "Laundry and Drycleaning Services"
    | "Law Enforcement"
    | "Law Practice"
    | "Leasing Non-residential Real Estate"
    | "Leasing Residential Real Estate"
    | "Leather Product Manufacturing"
    | "Legal Services"
    | "Legislative Offices"
    | "Libraries"
    | "Lime and Gypsum Products Manufacturing"
    | "Loan Brokers"
    | "Machinery Manufacturing"
    | "Magnetic and Optical Media Manufacturing"
    | "Manufacturing"
    | "Maritime Transportation"
    | "Market Research"
    | "Marketing Services"
    | "Mattress and Blinds Manufacturing"
    | "Measuring and Control Instrument Manufacturing"
    | "Meat Products Manufacturing"
    | "Media & Telecommunications"
    | "Media Production"
    | "Medical and Diagnostic Laboratories"
    | "Medical Equipment Manufacturing"
    | "Medical Practices"
    | "Mental Health Care"
    | "Metal Ore Mining"
    | "Metal Treatments"
    | "Metal Valve, Ball, and Roller Manufacturing"
    | "Metalworking Machinery Manufacturing"
    | "Military and International Affairs"
    | "Mining"
    | "Mobile Computing Software Products"
    | "Mobile Food Services"
    | "Mobile Gaming Apps"
    | "Motor Vehicle Manufacturing"
    | "Motor Vehicle Parts Manufacturing"
    | "Movies and Sound Recording"
    | "Movies, Videos and Sound"
    | "Museums"
    | "Museums, Historical Sites, and Zoos"
    | "Musicians"
    | "Nanotechnology Research"
    | "Natural Gas Distribution"
    | "Natural Gas Extraction"
    | "Newspaper Publishing"
    | "Non-profit Organizations"
    | "Nonmetallic Mineral Mining"
    | "Nonresidential Building Construction"
    | "Nuclear Electric Power Generation"
    | "Nursing Homes and Residential Care Facilities"
    | "Office Administration"
    | "Office Furniture and Fixtures Manufacturing"
    | "Oil and Coal Product Manufacturing"
    | "Oil and Gas"
    | "Oil Extraction"
    | "Oil, Gas, and Mining"
    | "Online and Mail Order Retail"
    | "Online Audio and Video Media"
    | "Operations Consulting"
    | "Optometrists"
    | "Outpatient Care Centers"
    | "Outsourcing and Offshoring Consulting"
    | "Packaging and Containers Manufacturing"
    | "Paint, Coating, and Adhesive Manufacturing"
    | "Paper and Forest Product Manufacturing"
    | "Pension Funds"
    | "Performing Arts"
    | "Performing Arts and Spectator Sports"
    | "Periodical Publishing"
    | "Personal and Laundry Services"
    | "Personal Care Product Manufacturing"
    | "Personal Care Services"
    | "Pet Services"
    | "Pharmaceutical Manufacturing"
    | "Philanthropic Fundraising Services"
    | "Photography"
    | "Physical, Occupational and Speech Therapists"
    | "Physicians"
    | "Pipeline Transportation"
    | "Plastics and Rubber Product Manufacturing"
    | "Plastics Manufacturing"
    | "Political Organizations"
    | "Postal Services"
    | "Primary and Secondary Education"
    | "Primary Metal Manufacturing"
    | "Printing Services"
    | "Professional Organizations"
    | "Professional Services"
    | "Professional Training and Coaching"
    | "Public Assistance Programs"
    | "Public Health"
    | "Public Policy Offices"
    | "Public Relations and Communications Services"
    | "Public Safety"
    | "Racetracks"
    | "Radio and Television Broadcasting"
    | "Rail Transportation"
    | "Railroad Equipment Manufacturing"
    | "Ranching"
    | "Ranching and Fisheries"
    | "Real Estate"
    | "Real Estate Agents and Brokers"
    | "Real Estate and Equipment Rental Services"
    | "Recreational Facilities"
    | "Regenerative Design"
    | "Religious Institutions"
    | "Renewable Energy Equipment Manufacturing"
    | "Renewable Energy Power Generation"
    | "Renewable Energy Semiconductor Manufacturing"
    | "Repair and Maintenance"
    | "Research Services"
    | "Residential Building Construction"
    | "Restaurants"
    | "Retail"
    | "Retail Apparel and Fashion"
    | "Retail Appliances, Electrical, and Electronic Equipment"
    | "Retail Art Dealers"
    | "Retail Art Supplies"
    | "Retail Books and Printed News"
    | "Retail Building Materials and Garden Equipment"
    | "Retail Florists"
    | "Retail Furniture and Home Furnishings"
    | "Retail Gasoline"
    | "Retail Groceries"
    | "Retail Health and Personal Care Products"
    | "Retail Luxury Goods and Jewelry"
    | "Retail Motor Vehicles"
    | "Retail Musical Instruments"
    | "Retail Office Equipment"
    | "Retail Office Supplies and Gifts"
    | "Retail Pharmacies"
    | "Retail Recyclable Materials & Used Merchandise"
    | "Reupholstery and Furniture Repair"
    | "Robot Manufacturing"
    | "Robotics Engineering"
    | "Rubber Products Manufacturing"
    | "Satellite Telecommunications"
    | "Savings Institutions"
    | "School and Employee Bus Services"
    | "Seafood Product Manufacturing"
    | "Secretarial Schools"
    | "Securities and Commodity Exchanges"
    | "Security and Investigations"
    | "Security Guards and Patrol Services"
    | "Security Systems Services"
    | "Semiconductor Manufacturing"
    | "Services for Renewable Energy"
    | "Services for the Elderly and Disabled"
    | "Sheet Music Publishing"
    | "Shipbuilding"
    | "Shuttles and Special Needs Transportation Services"
    | "Sightseeing Transportation"
    | "Skiing Facilities"
    | "Smart Meter Manufacturing"
    | "Soap and Cleaning Product Manufacturing"
    | "Social Networking Platforms"
    | "Software Development"
    | "Solar Electric Power Generation"
    | "Sound Recording"
    | "Space Research and Technology"
    | "Specialty Trade Contractors"
    | "Spectator Sports"
    | "Sporting Goods Manufacturing"
    | "Sports and Recreation Instruction"
    | "Sports Teams and Clubs"
    | "Spring and Wire Product Manufacturing"
    | "Staffing and Recruiting"
    | "Steam and Air-Conditioning Supply"
    | "Strategic Management Services"
    | "Subdivision of Land"
    | "Sugar and Confectionery Product Manufacturing"
    | "Surveying and Mapping Services"
    | "Taxi and Limousine Services"
    | "Technical and Vocational Training"
    | "Technology, Information and Internet"
    | "Technology, Information and Media"
    | "Telecommunications"
    | "Telecommunications Carriers"
    | "Telephone Call Centers"
    | "Temporary Help Services"
    | "Textile Manufacturing"
    | "Theater Companies"
    | "Think Tanks"
    | "Tobacco Manufacturing"
    | "Translation and Localization"
    | "Transportation Equipment Manufacturing"
    | "Transportation Programs"
    | "Transportation, Logistics, Supply Chain and Storage"
    | "Travel Arrangements"
    | "Truck Transportation"
    | "Trusts and Estates"
    | "Turned Products and Fastener Manufacturing"
    | "Urban Transit Services"
    | "Utilities"
    | "Utilities Administration"
    | "Utility System Construction"
    | "Vehicle Repair and Maintenance"
    | "Venture Capital and Private Equity Principals"
    | "Veterinary Services"
    | "Vocational Rehabilitation Services"
    | "Warehousing and Storage"
    | "Waste Collection"
    | "Waste Treatment and Disposal"
    | "Water Supply and Irrigation Systems"
    | "Water, Waste, Steam, and Air Conditioning Services"
    | "Wellness and Fitness Services"
    | "Wholesale"
    | "Wholesale Alcoholic Beverages"
    | "Wholesale Apparel and Sewing Supplies"
    | "Wholesale Appliances, Electrical, and Electronics"
    | "Wholesale Building Materials"
    | "Wholesale Chemical and Allied Products"
    | "Wholesale Computer Equipment"
    | "Wholesale Drugs and Sundries"
    | "Wholesale Food and Beverage"
    | "Wholesale Footwear"
    | "Wholesale Furniture and Home Furnishings"
    | "Wholesale Hardware, Plumbing, Heating Equipment"
    | "Wholesale Import and Export"
    | "Wholesale Luxury Goods and Jewelry"
    | "Wholesale Machinery"
    | "Wholesale Metals and Minerals"
    | "Wholesale Motor Vehicles and Parts"
    | "Wholesale Paper Products"
    | "Wholesale Petroleum and Petroleum Products"
    | "Wholesale Photography Equipment and Supplies"
    | "Wholesale Raw Farm Products"
    | "Wholesale Recyclable Materials"
    | "Wind Electric Power Generation"
    | "Wineries"
    | "Wireless Services"
    | "Women's Handbag Manufacturing"
    | "Wood Product Manufacturing"
    | "Writing and Editing"
    | "Zoos and Botanical Gardens"
  )[];
  /**
   * Exclude companies headquartered in any of these locations, by place name. Best effort: companies headquartered in an excluded location can still appear. Commas are not allowed in a value. Up to 70 values.
   */
  excludeLocations?: string[];
  /**
   * Filter by how many LinkedIn followers the company page has, as one or more ranges: 1-50, 51-100, 101-1000, 1001-5000, 5001+.
   */
  followers?: ("1-50" | "51-100" | "101-1000" | "1001-5000" | "5001+")[];
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Filter to companies in any of these LinkedIn industries, by name (e.g. ['Software Development']). A broad industry also matches its sub-industries (Software Development includes Computer Games). Up to 70 values.
   */
  industry?: (
    | "Abrasives and Nonmetallic Minerals Manufacturing"
    | "Accessible Architecture and Design"
    | "Accessible Hardware Manufacturing"
    | "Accommodation Services"
    | "Accounting"
    | "Administration of Justice"
    | "Administrative and Support Services"
    | "Advertising Services"
    | "Agricultural Chemical Manufacturing"
    | "Agriculture, Construction, Mining Machinery Manufacturing"
    | "Air, Water, and Waste Program Management"
    | "Airlines and Aviation"
    | "Alternative Dispute Resolution"
    | "Alternative Fuel Vehicle Manufacturing"
    | "Alternative Medicine"
    | "Ambulance Services"
    | "Amusement Parks and Arcades"
    | "Animal Feed Manufacturing"
    | "Animation and Post-production"
    | "Apparel Manufacturing"
    | "Appliances, Electrical, and Electronics Manufacturing"
    | "Architectural and Structural Metal Manufacturing"
    | "Architecture and Planning"
    | "Armed Forces"
    | "Artificial Rubber and Synthetic Fiber Manufacturing"
    | "Artists and Writers"
    | "Audio and Video Equipment Manufacturing"
    | "Automation Machinery Manufacturing"
    | "Aviation and Aerospace Component Manufacturing"
    | "Baked Goods Manufacturing"
    | "Banking"
    | "Bars, Taverns, and Nightclubs"
    | "Bed-and-Breakfasts, Hostels, Homestays"
    | "Beverage Manufacturing"
    | "Biomass Electric Power Generation"
    | "Biotechnology Research"
    | "Blockchain Services"
    | "Blogs"
    | "Boilers, Tanks, and Shipping Container Manufacturing"
    | "Book and Periodical Publishing"
    | "Book Publishing"
    | "Breweries"
    | "Broadcast Media Production and Distribution"
    | "Building Construction"
    | "Building Equipment Contractors"
    | "Building Finishing Contractors"
    | "Building Structure and Exterior Contractors"
    | "Business Consulting and Services"
    | "Business Content"
    | "Business Intelligence Platforms"
    | "Cable and Satellite Programming"
    | "Capital Markets"
    | "Caterers"
    | "Chemical Manufacturing"
    | "Chemical Raw Materials Manufacturing"
    | "Child Day Care Services"
    | "Chiropractors"
    | "Circuses and Magic Shows"
    | "Civic and Social Organizations"
    | "Civil Engineering"
    | "Claims Adjusting, Actuarial Services"
    | "Clay and Refractory Products Manufacturing"
    | "Climate Data and Analytics"
    | "Climate Technology Product Manufacturing"
    | "Coal Mining"
    | "Collection Agencies"
    | "Commercial and Industrial Equipment Rental"
    | "Commercial and Industrial Machinery Maintenance"
    | "Commercial and Service Industry Machinery Manufacturing"
    | "Communications Equipment Manufacturing"
    | "Community Development and Urban Planning"
    | "Community Services"
    | "Computer and Network Security"
    | "Computer Games"
    | "Computer Hardware Manufacturing"
    | "Computer Networking Products"
    | "Computers and Electronics Manufacturing"
    | "Conservation Programs"
    | "Construction"
    | "Construction Hardware Manufacturing"
    | "Consumer Goods Rental"
    | "Consumer Services"
    | "Correctional Institutions"
    | "Cosmetology and Barber Schools"
    | "Courts of Law"
    | "Credit Intermediation"
    | "Cutlery and Handtool Manufacturing"
    | "Dairy Product Manufacturing"
    | "Dance Companies"
    | "Data Infrastructure and Analytics"
    | "Data Security Software Products"
    | "Defense and Space Manufacturing"
    | "Dentists"
    | "Design Services"
    | "Desktop Computing Software Products"
    | "Digital Accessibility Services"
    | "Distilleries"
    | "E-Learning Providers"
    | "Economic Programs"
    | "Education"
    | "Education Administration Programs"
    | "Electric Lighting Equipment Manufacturing"
    | "Electric Power Generation"
    | "Electric Power Transmission, Control, and Distribution"
    | "Electrical Equipment Manufacturing"
    | "Electronic and Precision Equipment Maintenance"
    | "Embedded Software Products"
    | "Emergency and Relief Services"
    | "Engineering Services"
    | "Engines and Power Transmission Equipment Manufacturing"
    | "Entertainment Providers"
    | "Environmental Quality Programs"
    | "Environmental Services"
    | "Equipment Rental Services"
    | "Events Services"
    | "Executive Offices"
    | "Executive Search Services"
    | "Fabricated Metal Products"
    | "Facilities Services"
    | "Family Planning Centers"
    | "Farming"
    | "Farming, Ranching, Forestry"
    | "Fashion Accessories Manufacturing"
    | "Financial Services"
    | "Fine Arts Schools"
    | "Fire Protection"
    | "Fisheries"
    | "Flight Training"
    | "Food and Beverage Manufacturing"
    | "Food and Beverage Retail"
    | "Food and Beverage Services"
    | "Footwear and Leather Goods Repair"
    | "Footwear Manufacturing"
    | "Forestry and Logging"
    | "Fossil Fuel Electric Power Generation"
    | "Freight and Package Transportation"
    | "Fruit and Vegetable Preserves Manufacturing"
    | "Fuel Cell Manufacturing"
    | "Fundraising"
    | "Funds and Trusts"
    | "Furniture and Home Furnishings Manufacturing"
    | "Gambling Facilities and Casinos"
    | "Geothermal Electric Power Generation"
    | "Glass Product Manufacturing"
    | "Glass, Ceramics and Concrete Manufacturing"
    | "Golf Courses and Country Clubs"
    | "Government Administration"
    | "Government Relations Services"
    | "Graphic Design"
    | "Ground Passenger Transportation"
    | "Health and Human Services"
    | "Higher Education"
    | "Highway, Street, and Bridge Construction"
    | "Historical Sites"
    | "Holding Companies"
    | "Home Health Care Services"
    | "Horticulture"
    | "Hospitality"
    | "Hospitals"
    | "Hospitals and Health Care"
    | "Hotels and Motels"
    | "Household and Institutional Furniture Manufacturing"
    | "Household Appliance Manufacturing"
    | "Household Services"
    | "Housing and Community Development"
    | "Housing Programs"
    | "Human Resources Services"
    | "HVAC and Refrigeration Equipment Manufacturing"
    | "Hydroelectric Power Generation"
    | "Individual and Family Services"
    | "Industrial Machinery Manufacturing"
    | "Industry Associations"
    | "Information Services"
    | "Insurance"
    | "Insurance Agencies and Brokerages"
    | "Insurance and Employee Benefit Funds"
    | "Insurance Carriers"
    | "Interior Design"
    | "International Affairs"
    | "International Trade and Development"
    | "Internet Marketplace Platforms"
    | "Internet News"
    | "Internet Publishing"
    | "Interurban and Rural Bus Services"
    | "Investment Advice"
    | "Investment Banking"
    | "Investment Management"
    | "IT Services and IT Consulting"
    | "IT System Custom Software Development"
    | "IT System Data Services"
    | "IT System Design Services"
    | "IT System Installation and Disposal"
    | "IT System Operations and Maintenance"
    | "IT System Testing and Evaluation"
    | "IT System Training and Support"
    | "Janitorial Services"
    | "Landscaping Services"
    | "Language Schools"
    | "Laundry and Drycleaning Services"
    | "Law Enforcement"
    | "Law Practice"
    | "Leasing Non-residential Real Estate"
    | "Leasing Residential Real Estate"
    | "Leather Product Manufacturing"
    | "Legal Services"
    | "Legislative Offices"
    | "Libraries"
    | "Lime and Gypsum Products Manufacturing"
    | "Loan Brokers"
    | "Machinery Manufacturing"
    | "Magnetic and Optical Media Manufacturing"
    | "Manufacturing"
    | "Maritime Transportation"
    | "Market Research"
    | "Marketing Services"
    | "Mattress and Blinds Manufacturing"
    | "Measuring and Control Instrument Manufacturing"
    | "Meat Products Manufacturing"
    | "Media & Telecommunications"
    | "Media Production"
    | "Medical and Diagnostic Laboratories"
    | "Medical Equipment Manufacturing"
    | "Medical Practices"
    | "Mental Health Care"
    | "Metal Ore Mining"
    | "Metal Treatments"
    | "Metal Valve, Ball, and Roller Manufacturing"
    | "Metalworking Machinery Manufacturing"
    | "Military and International Affairs"
    | "Mining"
    | "Mobile Computing Software Products"
    | "Mobile Food Services"
    | "Mobile Gaming Apps"
    | "Motor Vehicle Manufacturing"
    | "Motor Vehicle Parts Manufacturing"
    | "Movies and Sound Recording"
    | "Movies, Videos and Sound"
    | "Museums"
    | "Museums, Historical Sites, and Zoos"
    | "Musicians"
    | "Nanotechnology Research"
    | "Natural Gas Distribution"
    | "Natural Gas Extraction"
    | "Newspaper Publishing"
    | "Non-profit Organizations"
    | "Nonmetallic Mineral Mining"
    | "Nonresidential Building Construction"
    | "Nuclear Electric Power Generation"
    | "Nursing Homes and Residential Care Facilities"
    | "Office Administration"
    | "Office Furniture and Fixtures Manufacturing"
    | "Oil and Coal Product Manufacturing"
    | "Oil and Gas"
    | "Oil Extraction"
    | "Oil, Gas, and Mining"
    | "Online and Mail Order Retail"
    | "Online Audio and Video Media"
    | "Operations Consulting"
    | "Optometrists"
    | "Outpatient Care Centers"
    | "Outsourcing and Offshoring Consulting"
    | "Packaging and Containers Manufacturing"
    | "Paint, Coating, and Adhesive Manufacturing"
    | "Paper and Forest Product Manufacturing"
    | "Pension Funds"
    | "Performing Arts"
    | "Performing Arts and Spectator Sports"
    | "Periodical Publishing"
    | "Personal and Laundry Services"
    | "Personal Care Product Manufacturing"
    | "Personal Care Services"
    | "Pet Services"
    | "Pharmaceutical Manufacturing"
    | "Philanthropic Fundraising Services"
    | "Photography"
    | "Physical, Occupational and Speech Therapists"
    | "Physicians"
    | "Pipeline Transportation"
    | "Plastics and Rubber Product Manufacturing"
    | "Plastics Manufacturing"
    | "Political Organizations"
    | "Postal Services"
    | "Primary and Secondary Education"
    | "Primary Metal Manufacturing"
    | "Printing Services"
    | "Professional Organizations"
    | "Professional Services"
    | "Professional Training and Coaching"
    | "Public Assistance Programs"
    | "Public Health"
    | "Public Policy Offices"
    | "Public Relations and Communications Services"
    | "Public Safety"
    | "Racetracks"
    | "Radio and Television Broadcasting"
    | "Rail Transportation"
    | "Railroad Equipment Manufacturing"
    | "Ranching"
    | "Ranching and Fisheries"
    | "Real Estate"
    | "Real Estate Agents and Brokers"
    | "Real Estate and Equipment Rental Services"
    | "Recreational Facilities"
    | "Regenerative Design"
    | "Religious Institutions"
    | "Renewable Energy Equipment Manufacturing"
    | "Renewable Energy Power Generation"
    | "Renewable Energy Semiconductor Manufacturing"
    | "Repair and Maintenance"
    | "Research Services"
    | "Residential Building Construction"
    | "Restaurants"
    | "Retail"
    | "Retail Apparel and Fashion"
    | "Retail Appliances, Electrical, and Electronic Equipment"
    | "Retail Art Dealers"
    | "Retail Art Supplies"
    | "Retail Books and Printed News"
    | "Retail Building Materials and Garden Equipment"
    | "Retail Florists"
    | "Retail Furniture and Home Furnishings"
    | "Retail Gasoline"
    | "Retail Groceries"
    | "Retail Health and Personal Care Products"
    | "Retail Luxury Goods and Jewelry"
    | "Retail Motor Vehicles"
    | "Retail Musical Instruments"
    | "Retail Office Equipment"
    | "Retail Office Supplies and Gifts"
    | "Retail Pharmacies"
    | "Retail Recyclable Materials & Used Merchandise"
    | "Reupholstery and Furniture Repair"
    | "Robot Manufacturing"
    | "Robotics Engineering"
    | "Rubber Products Manufacturing"
    | "Satellite Telecommunications"
    | "Savings Institutions"
    | "School and Employee Bus Services"
    | "Seafood Product Manufacturing"
    | "Secretarial Schools"
    | "Securities and Commodity Exchanges"
    | "Security and Investigations"
    | "Security Guards and Patrol Services"
    | "Security Systems Services"
    | "Semiconductor Manufacturing"
    | "Services for Renewable Energy"
    | "Services for the Elderly and Disabled"
    | "Sheet Music Publishing"
    | "Shipbuilding"
    | "Shuttles and Special Needs Transportation Services"
    | "Sightseeing Transportation"
    | "Skiing Facilities"
    | "Smart Meter Manufacturing"
    | "Soap and Cleaning Product Manufacturing"
    | "Social Networking Platforms"
    | "Software Development"
    | "Solar Electric Power Generation"
    | "Sound Recording"
    | "Space Research and Technology"
    | "Specialty Trade Contractors"
    | "Spectator Sports"
    | "Sporting Goods Manufacturing"
    | "Sports and Recreation Instruction"
    | "Sports Teams and Clubs"
    | "Spring and Wire Product Manufacturing"
    | "Staffing and Recruiting"
    | "Steam and Air-Conditioning Supply"
    | "Strategic Management Services"
    | "Subdivision of Land"
    | "Sugar and Confectionery Product Manufacturing"
    | "Surveying and Mapping Services"
    | "Taxi and Limousine Services"
    | "Technical and Vocational Training"
    | "Technology, Information and Internet"
    | "Technology, Information and Media"
    | "Telecommunications"
    | "Telecommunications Carriers"
    | "Telephone Call Centers"
    | "Temporary Help Services"
    | "Textile Manufacturing"
    | "Theater Companies"
    | "Think Tanks"
    | "Tobacco Manufacturing"
    | "Translation and Localization"
    | "Transportation Equipment Manufacturing"
    | "Transportation Programs"
    | "Transportation, Logistics, Supply Chain and Storage"
    | "Travel Arrangements"
    | "Truck Transportation"
    | "Trusts and Estates"
    | "Turned Products and Fastener Manufacturing"
    | "Urban Transit Services"
    | "Utilities"
    | "Utilities Administration"
    | "Utility System Construction"
    | "Vehicle Repair and Maintenance"
    | "Venture Capital and Private Equity Principals"
    | "Veterinary Services"
    | "Vocational Rehabilitation Services"
    | "Warehousing and Storage"
    | "Waste Collection"
    | "Waste Treatment and Disposal"
    | "Water Supply and Irrigation Systems"
    | "Water, Waste, Steam, and Air Conditioning Services"
    | "Wellness and Fitness Services"
    | "Wholesale"
    | "Wholesale Alcoholic Beverages"
    | "Wholesale Apparel and Sewing Supplies"
    | "Wholesale Appliances, Electrical, and Electronics"
    | "Wholesale Building Materials"
    | "Wholesale Chemical and Allied Products"
    | "Wholesale Computer Equipment"
    | "Wholesale Drugs and Sundries"
    | "Wholesale Food and Beverage"
    | "Wholesale Footwear"
    | "Wholesale Furniture and Home Furnishings"
    | "Wholesale Hardware, Plumbing, Heating Equipment"
    | "Wholesale Import and Export"
    | "Wholesale Luxury Goods and Jewelry"
    | "Wholesale Machinery"
    | "Wholesale Metals and Minerals"
    | "Wholesale Motor Vehicles and Parts"
    | "Wholesale Paper Products"
    | "Wholesale Petroleum and Petroleum Products"
    | "Wholesale Photography Equipment and Supplies"
    | "Wholesale Raw Farm Products"
    | "Wholesale Recyclable Materials"
    | "Wind Electric Power Generation"
    | "Wineries"
    | "Wireless Services"
    | "Women's Handbag Manufacturing"
    | "Wood Product Manufacturing"
    | "Writing and Editing"
    | "Zoos and Botanical Gardens"
  )[];
  /**
   * Filter by where the company is headquartered, by place name (e.g. 'United States', 'Berlin'). Commas are not allowed in a value.
   */
  location?: string;
  /**
   * Which page of up to 25 companies to return, starting at 1 (1-100, default 1). Each page is billed as one request.
   * Range: minimum 1, maximum 100.
   * Default: 1.
   */
  page?: number;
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
 * A LinkedIn company: name, industry, size, description, and logo, plus a company page URL you can pass to linkedin.company for the full record.
 */
export interface LinkedinSearchAccountsItem {
  /**
   * Company description from its LinkedIn page, when it has one. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  description?: string;
  /**
   * Company size as stated on its LinkedIn page, one of 1-10, 11-50, 51-200, 201-500, 501-1000, 1001-5000, 5001-10000, 10001+. It can differ from employeesOnLinkedInText, which counts members. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  employeeCountRange?: string;
  /**
   * How many LinkedIn members list the company as their employer, as LinkedIn displays the number (e.g. '144' or '220K+'). Text, not an integer, because large counts are rounded. It can fall outside the companyHeadcount band searched for.
   */
  employeesOnLinkedInText?: string;
  /**
   * LinkedIn company id, the last segment of `url`. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Company logo image URL. The query string is a signed token, so keep the URL intact. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * Company industry, as a LinkedIn industry name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  industry?: string;
  /**
   * Company name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  name?: string;
  /**
   * LinkedIn company page URL in its numeric-id form (https://www.linkedin.com/company/1035). It opens the company page on LinkedIn, and passing it as `url` to linkedin.company returns the full record. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Sales Navigator Account Search (linkedin.search_accounts).
 */
export interface LinkedinSearchAccountsData {
  /**
   * Matching companies, up to 25 per page. Populated whenever the provider has data for the entity.
   */
  items: LinkedinSearchAccountsItem[];
  /**
   * The page this response holds, starting at 1.
   */
  page?: number;
  /**
   * How many pages of up to 25 companies the search has, at most 100.
   */
  totalPages?: number;
  /**
   * How many companies match the search in total, across every page.
   */
  totalResults?: number;
}

/**
 * Input for LinkedIn Company Search (linkedin.search_companies).
 */
export interface LinkedinSearchCompaniesInput {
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
   * Maximum number of results to return (1-20, default 20).
   * Range: minimum 1, maximum 20.
   * Default: 20.
   */
  limit?: number;
  /**
   * Optional location filter, written out in full (e.g. United Kingdom or San Francisco).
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
   * Keyword to search LinkedIn company names for (e.g. architecture).
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * A LinkedIn company: name, URL, industry, location, follower count, and description.
 */
export interface LinkedinSearchCompaniesItem {
  /**
   * Company summary / about text. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  description?: string;
  /**
   * Follower count as a display string (e.g. 105K followers). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  followersText?: string;
  /**
   * Company universal name (the vanity slug in the URL). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  handle?: string;
  /**
   * LinkedIn company id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Company logo image URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * Company industry. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  industry?: string;
  /**
   * Company location as a single string (city, region). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  location?: string;
  /**
   * Company name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Canonical LinkedIn company URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Company Search (linkedin.search_companies).
 */
export interface LinkedinSearchCompaniesData {
  /**
   * Matching company records. Populated whenever the provider has data for the entity.
   */
  items: LinkedinSearchCompaniesItem[];
}

/**
 * Input for LinkedIn Group Search (linkedin.search_groups).
 */
export interface LinkedinSearchGroupsInput {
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
   * Which page of up to 10 groups to return, starting at 1 (1-100, default 1). Each page is billed as one request.
   * Range: minimum 1, maximum 100.
   * Default: 1.
   */
  page?: number;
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
   * Keyword to search LinkedIn groups for (e.g. python or sales).
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * A LinkedIn group: name, URL, member count, summary, and logo.
 */
export interface LinkedinSearchGroupsItem {
  /**
   * Group summary text.
   */
  description?: string;
  /**
   * Numeric LinkedIn group id, as a string. Pass it to the LinkedIn Group API as groupId for the full record. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Group logo image URL. The query string is a signed token, so keep the URL intact.
   */
  image?: string;
  /**
   * Member count as a display string (e.g. 648K members).
   */
  membersText?: string;
  /**
   * Group name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Canonical LinkedIn group URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Group Search (linkedin.search_groups).
 */
export interface LinkedinSearchGroupsData {
  /**
   * Matching group records. Populated whenever the provider has data for the entity.
   */
  items: LinkedinSearchGroupsItem[];
  /**
   * The page this response holds, starting at 1.
   */
  page: number | null;
  /**
   * How many pages of up to 10 groups the search can reach.
   */
  totalPages: number | null;
  /**
   * How many groups match the search in total, including those past the last reachable page.
   */
  totalResults: number | null;
}

/**
 * Input for LinkedIn Sales Navigator Lead Search (linkedin.search_leads).
 */
export interface LinkedinSearchLeadsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Filter by current company size (employee count). Codes: A=Self-Employed, B=1-10, C=11-50, D=51-200, E=201-500, F=501-1,000, G=1,001-5,000, H=5,001-10,000, I=10,001+.
   */
  companyHeadcount?: ("A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I")[];
  /**
   * Filter by the location of the person's current company headquarters, by place name (e.g. ['United States']). Commas are not allowed in a value. Up to 70 values.
   */
  companyHeadquarterLocations?: string[];
  /**
   * Filter to people who currently work at any of these companies, by name (e.g. ['Google','Meta']). Multiple names widen the match (OR). Commas are not allowed in a value. Up to 50 values.
   */
  currentCompanies?: string[];
  /**
   * Exclude people whose current company is headquartered in any of these locations. Commas are not allowed in a value. Up to 70 values.
   */
  excludeCompanyHeadquarterLocations?: string[];
  /**
   * Exclude people who currently work at any of these companies, by name. Commas are not allowed in a value. Up to 50 values.
   */
  excludeCurrentCompanies?: string[];
  /**
   * Exclude people whose current job title matches any of these. Commas are not allowed in a value. Up to 70 values.
   */
  excludeCurrentJobTitles?: string[];
  /**
   * Exclude these job functions (same codes as functionIds). Up to 30 values.
   */
  excludeFunctionIds?: (
    | "1"
    | "2"
    | "3"
    | "4"
    | "5"
    | "6"
    | "7"
    | "8"
    | "9"
    | "10"
    | "11"
    | "12"
    | "13"
    | "14"
    | "15"
    | "16"
    | "17"
    | "18"
    | "19"
    | "20"
    | "21"
    | "22"
    | "23"
    | "24"
    | "25"
    | "26"
  )[];
  /**
   * Exclude people in any of these locations, by place name. Commas are not allowed in a value. Up to 70 values.
   */
  excludeLocations?: string[];
  /**
   * Exclude people who previously worked at any of these companies, by name. Commas are not allowed in a value. Up to 50 values.
   */
  excludePastCompanies?: string[];
  /**
   * Exclude people who held any of these past job titles. Commas are not allowed in a value. Up to 70 values.
   */
  excludePastJobTitles?: string[];
  /**
   * Exclude people who attended any of these schools, by name. Commas are not allowed in a value. Up to 50 values.
   */
  excludeSchools?: string[];
  /**
   * Exclude these seniority levels (same codes as seniorityLevelIds). Up to 20 values.
   */
  excludeSeniorityLevelIds?: (
    | "100"
    | "110"
    | "120"
    | "130"
    | "200"
    | "210"
    | "220"
    | "300"
    | "310"
    | "320"
  )[];
  /**
   * Filter to people whose first name matches any of these. Commas are not allowed in a value. Up to 70 values.
   */
  firstNames?: string[];
  /**
   * Filter by job function. Codes: 1=Accounting, 2=Administrative, 3=Arts and Design, 4=Business Development, 5=Community and Social Services, 6=Consulting, 7=Education, 8=Engineering, 9=Entrepreneurship, 10=Finance, 11=Healthcare Services, 12=Human Resources, 13=Information Technology, 14=Legal, 15=Marketing, 16=Media and Communication, 17=Military and Protective Services, 18=Operations, 19=Product Management, 20=Program and Project Management, 21=Purchasing, 22=Quality Assurance, 23=Real Estate, 24=Research, 25=Sales, 26=Customer Success and Support.
   */
  functionIds?: (
    | "1"
    | "2"
    | "3"
    | "4"
    | "5"
    | "6"
    | "7"
    | "8"
    | "9"
    | "10"
    | "11"
    | "12"
    | "13"
    | "14"
    | "15"
    | "16"
    | "17"
    | "18"
    | "19"
    | "20"
    | "21"
    | "22"
    | "23"
    | "24"
    | "25"
    | "26"
  )[];
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional current job title filter (e.g. 'Software Engineer'). Commas are not allowed in a value.
   */
  jobTitle?: string;
  /**
   * Filter to people whose last name matches any of these. Commas are not allowed in a value. Up to 70 values.
   */
  lastNames?: string[];
  /**
   * Optional location filter (e.g. 'San Francisco'). Commas are not allowed in a value.
   */
  location?: string;
  /**
   * Which page of up to 25 leads to return, starting at 1 (1-100, default 1). Also pages through a salesNavUrl search. Each page is billed as one request.
   * Range: minimum 1, maximum 100.
   * Default: 1.
   */
  page?: number;
  /**
   * Filter to people who previously worked at any of these companies, by name. Commas are not allowed in a value. Up to 50 values.
   */
  pastCompanies?: string[];
  /**
   * Filter by a past job title the person held (e.g. ['Product Manager']). Commas are not allowed in a value. Up to 70 values.
   */
  pastJobTitles?: string[];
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
   * Filter by the profile's primary language.
   */
  profileLanguages?: (
    | "Arabic"
    | "English"
    | "Spanish"
    | "Portuguese"
    | "Chinese"
    | "French"
    | "Italian"
    | "Russian"
    | "German"
    | "Dutch"
    | "Turkish"
    | "Tagalog"
    | "Polish"
    | "Korean"
    | "Japanese"
    | "Malay"
    | "Norwegian"
    | "Danish"
    | "Romanian"
    | "Swedish"
    | "Bahasa Indonesia"
    | "Czech"
  )[];
  /**
   * Search keywords for LinkedIn leads: a role, name, or keywords (e.g. 'Marketing Manager'). Provide this or salesNavUrl.
   */
  query?: string;
  /**
   * When true, only return people who recently changed jobs (a strong sales/recruiting signal).
   */
  recentlyChangedJobs?: boolean;
  /**
   * When true, only return people who recently posted on LinkedIn (an activity signal).
   */
  recentlyPostedOnLinkedIn?: boolean;
  /**
   * Optional; omit it and routing is unchanged. Name the output fields this request must be able to return, for example `premium`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a lead who genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("premium" | (string & {}))[];
  /**
   * Alternatively, a LinkedIn Sales Navigator lead-search URL you built in Sales Navigator (e.g. https://www.linkedin.com/sales/search/people?query=(keywords%3Aengineer)). When set it overrides query and every other filter on this request; only page still applies.
   */
  salesNavUrl?: string;
  /**
   * Filter to people who attended any of these schools, by name. Commas are not allowed in a value. Up to 50 values.
   */
  schools?: string[];
  /**
   * Filter by seniority level. Codes: 100=In Training, 110=Entry Level, 120=Senior, 130=Strategic, 200=Entry Level Manager, 210=Experienced Manager, 220=Director, 300=Vice President, 310=CXO, 320=Owner/Partner.
   */
  seniorityLevelIds?: (
    | "100"
    | "110"
    | "120"
    | "130"
    | "200"
    | "210"
    | "220"
    | "300"
    | "310"
    | "320"
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Filter by tenure at the current company. Codes: 1=Less than 1 year, 2=1 to 2 years, 3=3 to 5 years, 4=6 to 10 years, 5=More than 10 years.
   */
  yearsAtCurrentCompanyIds?: ("1" | "2" | "3" | "4" | "5")[];
  /**
   * Filter by total years of experience. Codes: 1=Less than 1 year, 2=1 to 2 years, 3=3 to 5 years, 4=6 to 10 years, 5=More than 10 years.
   */
  yearsOfExperienceIds?: ("1" | "2" | "3" | "4" | "5")[];
}

/**
 * A LinkedIn lead: name, current positions, location, and photo, plus a profile URL you can pass to linkedin.profile for the full record.
 */
export interface LinkedinSearchLeadsItem {
  /**
   * Profile summary text, when the source serving the request provides it.
   */
  about?: string;
  /**
   * Current roles. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  currentPositions?: LinkedinSearchLeadsCurrentPosition[];
  /**
   * Member's first name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  firstName?: string;
  /**
   * LinkedIn member id, the last segment of `url`.
   */
  id?: string;
  /**
   * Profile picture URL. The query string is a signed token, so keep the URL intact. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * Member's last name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  lastName?: string;
  /**
   * Member's location as a single string (city, region, country). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  location?: string;
  /**
   * Whether the member accepts messages from people outside their network.
   */
  openProfile?: boolean;
  /**
   * Whether the member has a LinkedIn Premium subscription. Absent when the serving source does not report it.
   */
  premium?: boolean;
  /**
   * LinkedIn profile URL in its member-id form (https://www.linkedin.com/in/ACwAAA...). It opens the profile on LinkedIn, and passing it as `url` to linkedin.profile returns the full record. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * One current role.
 */
export interface LinkedinSearchLeadsCurrentPosition {
  /**
   * LinkedIn company id.
   */
  companyId?: string;
  /**
   * LinkedIn company page URL.
   */
  companyLinkedinUrl?: string;
  /**
   * Company name.
   */
  companyName?: string;
  /**
   * When the role started, as `month` (1-12, when shown) and `year`.
   */
  startedOn?: {};
  /**
   * Time at this company, as `numYears` and `numMonths`.
   */
  tenureAtCompany?: {};
  /**
   * Time in this role, as `numYears` and `numMonths`.
   */
  tenureAtPosition?: {};
  /**
   * Job title.
   */
  title?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Sales Navigator Lead Search (linkedin.search_leads).
 */
export interface LinkedinSearchLeadsData {
  /**
   * Matching leads, up to 25 per page. Populated whenever the provider has data for the entity.
   */
  items: LinkedinSearchLeadsItem[];
  /**
   * The page this response holds, starting at 1.
   */
  page?: number;
  /**
   * How many pages of up to 25 leads the search has.
   */
  totalPages?: number;
  /**
   * How many leads match the search in total, across every page.
   */
  totalResults?: number;
}

/**
 * Input for LinkedIn Post Search (linkedin.search_posts).
 */
export interface LinkedinSearchPostsInput {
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
   * Filter by recency. One of last-hour, last-day, last-week, last-month, last-year.
   * One of: last-hour, last-day, last-week, last-month, last-year.
   */
  datePosted?:
    "last-hour" | "last-day" | "last-week" | "last-month" | "last-year";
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
   * The post search query.
   */
  query: string;
  /**
   * Deprecated. Every source for this search returns a nextCursor, so this changes nothing about the price or which source serves you; it stays accepted so callers that already send it keep working. Name output fields in requireFields instead.
   */
  requireCursor?: boolean;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `images` or `authorFollowers`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "authorFollowers"
    | "images"
    | "pollOptions"
    | "pollQuestion"
    | "pollTotalVotes"
    | "videoUrl"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface LinkedinSearchPostsPost {
  /**
   * Follower count of the post's author at capture time. Null when the serving source does not report it.
   */
  authorFollowers?: number | null;
  /**
   * Display name of the post's author. Empty when the upstream omits it.
   */
  authorName?: string;
  /**
   * Canonical profile URL of the post's author, with tracking query params stripped. Empty when the upstream omits it.
   */
  authorUrl?: string;
  /**
   * URL of the post author's profile avatar image.
   */
  avatarUrl?: string;
  /**
   * Total number of comments on the post.
   */
  commentCount?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * The post's LinkedIn activity ID, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Images attached to the post, a document post's page images included. Null when the serving source does not report them.
   */
  images?: LinkedinSearchPostsImage[] | null;
  /**
   * Options and public vote counts for an attached poll, empty when the post has no poll. Null when the serving source does not report polls.
   */
  pollOptions?: LinkedinSearchPostsPollOption[] | null;
  /**
   * Question asked by an attached LinkedIn poll. Null when the post has no poll or the serving source does not report it.
   */
  pollQuestion?: string | null;
  /**
   * Total votes recorded by the attached poll. Null when the post has no poll or the serving source does not report it.
   * Range: minimum 0.
   */
  pollTotalVotes?: number | null;
  /**
   * Total number of reactions on the post.
   */
  reactionCount?: number;
  /**
   * Text content of the post. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Canonical URL of the post. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * URL of the attached video file, when the post has one. The query string is a signed token, so keep the URL intact. Null when the post has no video or the serving source does not report it.
   */
  videoUrl?: string | null;
  [extra: string]: unknown;
}

export interface LinkedinSearchPostsImage {
  /**
   * URL of an attached image. The query string is a signed token, so keep the URL intact.
   * Format: uri.
   */
  url: string;
  [extra: string]: unknown;
}

export interface LinkedinSearchPostsPollOption {
  /**
   * Poll option text.
   */
  text: string;
  /**
   * Votes recorded for this option.
   * Range: minimum 0.
   */
  votes: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Post Search (linkedin.search_posts).
 */
export interface LinkedinSearchPostsData {
  /**
   * Opaque cursor for the next page of posts, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
  /**
   * Posts matching the search query. Populated whenever the provider has data for the entity.
   */
  posts: LinkedinSearchPostsPost[];
}

/**
 * Input for LinkedIn Post Search (full) (linkedin.search_posts_full).
 */
export interface LinkedinSearchPostsFullInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Only return posts by people associated with these company names.
   */
  authorCompanyNames?: string[];
  /**
   * Only return posts by authors associated with these LinkedIn industry IDs.
   */
  authorIndustryIds?: string[];
  /**
   * Only return posts whose author headline or job title contains these keywords. To match any of several words, join them with OR (psicologa OR psicologo); spaces or commas between words do not do that. If an accented word returns no results, try it without accents.
   */
  authorKeywords?: string;
  /**
   * Only return posts authored by these LinkedIn profile or company URLs.
   */
  authorUrls?: string[];
  /**
   * Only return posts carrying this content type.
   * One of: all, videos, images, jobs, live-videos, documents.
   */
  contentType?:
    "all" | "videos" | "images" | "jobs" | "live-videos" | "documents";
  /**
   * Only return posts published within this relative time window. Last-hour and windows beyond one month route to the provider that supports them.
   * One of: last-hour, last-day, last-week, last-month, last-three-months, last-six-months, last-year.
   * Default: last-day.
   */
  datePosted?:
    | "last-hour"
    | "last-day"
    | "last-week"
    | "last-month"
    | "last-three-months"
    | "last-six-months"
    | "last-year";
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Maximum number of posts to return (1-100, default 10). The upper bound is one LinkedIn search page.
   * Range: minimum 1, maximum 100.
   * Default: 10.
   */
  limit?: number;
  /**
   * Only return posts mentioning these LinkedIn member profile URLs.
   */
  mentioningMemberUrls?: string[];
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
   * LinkedIn post search query, including quoted terms or Boolean operators accepted by LinkedIn search.
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `attachmentType` or `pollOptions`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "attachmentDescription"
    | "attachmentImage"
    | "attachmentSubtitle"
    | "attachmentTitle"
    | "attachmentType"
    | "attachmentUrl"
    | "pollClosed"
    | "pollOptions"
    | "pollQuestion"
    | "pollTotalVotes"
    | (string & {})
  )[];
  /**
   * Order results by search relevance or publication date.
   * One of: relevance, date.
   * Default: relevance.
   */
  sort?: "relevance" | "date";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface LinkedinSearchPostsFullPost {
  /**
   * Short description of the attached content, as LinkedIn shows it on the preview card. Best effort on article attachments: depending on the search it may be absent, so treat it as optional. To read an article's content reliably, pass attachmentUrl to the linkedin.article endpoint.
   */
  attachmentDescription?: string;
  /**
   * Image URL associated with the attachment.
   * Format: uri.
   */
  attachmentImage?: string;
  /**
   * Subtitle of the attached structured content.
   */
  attachmentSubtitle?: string;
  /**
   * Title of the attached article, job, or other structured content.
   */
  attachmentTitle?: string;
  /**
   * Kind of structured content attached to the post, such as article, job, poll, video, or document.
   */
  attachmentType?: string;
  /**
   * Destination URL of the attachment with tracking parameters removed; a video keeps the signed query it needs to play, and a YouTube link keeps its video id. When attachmentType is article, pass this URL to the linkedin.article endpoint to read the article's full body text.
   * Format: uri.
   */
  attachmentUrl?: string;
  /**
   * Public author identity attached to the post. Populated whenever the provider has data for the entity.
   */
  author: {
    /**
     * Public headline or company follower summary for the author.
     */
    headline?: string;
    /**
     * LinkedIn identifier for the author.
     */
    id?: string;
    /**
     * Public profile or company image URL for the author.
     * Format: uri.
     */
    image?: string;
    /**
     * Display name of the author.
     */
    name?: string;
    /**
     * Canonical LinkedIn profile or company URL for the author.
     * Format: uri.
     */
    profileUrl?: string;
    /**
     * LinkedIn public identifier (vanity slug) for the author, for example "williamhgates". Stable across lanes, unlike the raw id.
     */
    publicIdentifier?: string;
    /**
     * Kind of LinkedIn entity that authored the post, derived from the author URL.
     * One of: person, company, showcase.
     */
    type?: "person" | "company" | "showcase" | (string & {});
  };
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Public engagement totals attached to the post. Populated whenever the provider has data for the entity.
   */
  engagement: {
    /**
     * Reaction counts grouped by LinkedIn reaction type.
     */
    breakdown?: LinkedinSearchPostsFullBreakdown[];
    /**
     * Total comment count.
     * Range: minimum 0.
     */
    comments?: number;
    /**
     * Total reaction count.
     * Range: minimum 0.
     */
    reactions?: number;
    /**
     * Total repost or share count.
     * Range: minimum 0.
     */
    reposts?: number;
  };
  /**
   * Stable LinkedIn activity identifier for the post. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Whether the attached poll is closed.
   */
  pollClosed?: boolean;
  /**
   * Options and public vote counts for an attached poll.
   */
  pollOptions?: LinkedinSearchPostsFullPollOption[];
  /**
   * Question asked by an attached LinkedIn poll.
   */
  pollQuestion?: string;
  /**
   * Total votes recorded by the attached poll.
   * Range: minimum 0.
   */
  pollTotalVotes?: number;
  /**
   * Text content of the post. Empty string when the post carries no commentary of its own, such as a bare article share or an image-only post. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Canonical URL of the LinkedIn post. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  [extra: string]: unknown;
}

export interface LinkedinSearchPostsFullBreakdown {
  /**
   * Number of reactions of this type.
   * Range: minimum 0.
   */
  count: number;
  /**
   * LinkedIn reaction type.
   */
  type: string;
  [extra: string]: unknown;
}

export interface LinkedinSearchPostsFullPollOption {
  /**
   * Poll option text.
   */
  text: string;
  /**
   * Votes recorded for this option.
   * Range: minimum 0.
   */
  votes: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Post Search (full) (linkedin.search_posts_full).
 */
export interface LinkedinSearchPostsFullData {
  /**
   * LinkedIn posts matching the search query. Populated whenever the provider has data for the entity.
   */
  posts: LinkedinSearchPostsFullPost[];
}

/**
 * Input for LinkedIn Profile Search (linkedin.search_profiles).
 */
export interface LinkedinSearchProfilesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Filter by current company size (employee count). Codes: A=Self-Employed, B=1-10, C=11-50, D=51-200, E=201-500, F=501-1,000, G=1,001-5,000, H=5,001-10,000, I=10,001+.
   */
  companyHeadcount?: ("A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I")[];
  /**
   * Filter by the location of the person's current company headquarters, by place name (e.g. ['United States']).
   */
  companyHeadquarterLocations?: string[];
  /**
   * Filter to people who currently work at any of these companies, by name (e.g. ['Google','Meta']). Multiple names widen the match (OR).
   */
  currentCompanies?: string[];
  /**
   * Exclude people whose current company is headquartered in any of these locations.
   */
  excludeCompanyHeadquarterLocations?: string[];
  /**
   * Exclude people who currently work at any of these companies, by name.
   */
  excludeCurrentCompanies?: string[];
  /**
   * Exclude people whose current job title matches any of these.
   */
  excludeCurrentJobTitles?: string[];
  /**
   * Exclude these job functions (same codes as functionIds).
   */
  excludeFunctionIds?: (
    | "1"
    | "2"
    | "3"
    | "4"
    | "5"
    | "6"
    | "7"
    | "8"
    | "9"
    | "10"
    | "11"
    | "12"
    | "13"
    | "14"
    | "15"
    | "16"
    | "17"
    | "18"
    | "19"
    | "20"
    | "21"
    | "22"
    | "23"
    | "24"
    | "25"
    | "26"
  )[];
  /**
   * Exclude people in any of these locations, by place name.
   */
  excludeLocations?: string[];
  /**
   * Exclude people who previously worked at any of these companies, by name.
   */
  excludePastCompanies?: string[];
  /**
   * Exclude people who held any of these past job titles.
   */
  excludePastJobTitles?: string[];
  /**
   * Exclude people who attended any of these schools, by name.
   */
  excludeSchools?: string[];
  /**
   * Exclude these seniority levels (same codes as seniorityLevelIds).
   */
  excludeSeniorityLevelIds?: (
    | "100"
    | "110"
    | "120"
    | "130"
    | "200"
    | "210"
    | "220"
    | "300"
    | "310"
    | "320"
  )[];
  /**
   * Filter to people whose first name matches any of these.
   */
  firstNames?: string[];
  /**
   * Filter by job function. Codes: 1=Accounting, 2=Administrative, 3=Arts and Design, 4=Business Development, 5=Community and Social Services, 6=Consulting, 7=Education, 8=Engineering, 9=Entrepreneurship, 10=Finance, 11=Healthcare Services, 12=Human Resources, 13=Information Technology, 14=Legal, 15=Marketing, 16=Media and Communication, 17=Military and Protective Services, 18=Operations, 19=Product Management, 20=Program and Project Management, 21=Purchasing, 22=Quality Assurance, 23=Real Estate, 24=Research, 25=Sales, 26=Customer Success and Support.
   */
  functionIds?: (
    | "1"
    | "2"
    | "3"
    | "4"
    | "5"
    | "6"
    | "7"
    | "8"
    | "9"
    | "10"
    | "11"
    | "12"
    | "13"
    | "14"
    | "15"
    | "16"
    | "17"
    | "18"
    | "19"
    | "20"
    | "21"
    | "22"
    | "23"
    | "24"
    | "25"
    | "26"
  )[];
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional current job title filter (e.g. 'Software Engineer').
   */
  jobTitle?: string;
  /**
   * Filter to people whose last name matches any of these.
   */
  lastNames?: string[];
  /**
   * Maximum number of full profiles to return (1-25, default 10). You are billed per profile returned, so a lower limit costs less.
   * Range: minimum 1, maximum 25.
   */
  limit?: number;
  /**
   * Optional location filter (e.g. 'San Francisco').
   */
  location?: string;
  /**
   * Filter to people who previously worked at any of these companies, by name.
   */
  pastCompanies?: string[];
  /**
   * Filter by a past job title the person held (e.g. ['Product Manager']).
   */
  pastJobTitles?: string[];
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
   * Filter by the profile's primary language.
   */
  profileLanguages?: (
    | "Arabic"
    | "English"
    | "Spanish"
    | "Portuguese"
    | "Chinese"
    | "French"
    | "Italian"
    | "Russian"
    | "German"
    | "Dutch"
    | "Turkish"
    | "Tagalog"
    | "Polish"
    | "Korean"
    | "Japanese"
    | "Malay"
    | "Norwegian"
    | "Danish"
    | "Romanian"
    | "Swedish"
    | "Bahasa Indonesia"
    | "Czech"
  )[];
  /**
   * Search query for LinkedIn profiles: a role, name, or keywords (e.g. 'Marketing Manager').
   */
  query: string;
  /**
   * When true, only return people who recently changed jobs (a strong sales/recruiting signal).
   */
  recentlyChangedJobs?: boolean;
  /**
   * When true, only return people who recently posted on LinkedIn (an activity signal).
   */
  recentlyPostedOnLinkedIn?: boolean;
  /**
   * Filter to people who attended any of these schools, by name.
   */
  schools?: string[];
  /**
   * Filter by seniority level. Codes: 100=In Training, 110=Entry Level, 120=Senior, 130=Strategic, 200=Entry Level Manager, 210=Experienced Manager, 220=Director, 300=Vice President, 310=CXO, 320=Owner/Partner.
   */
  seniorityLevelIds?: (
    | "100"
    | "110"
    | "120"
    | "130"
    | "200"
    | "210"
    | "220"
    | "300"
    | "310"
    | "320"
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Filter by tenure at the current company. Codes: 1=Less than 1 year, 2=1 to 2 years, 3=3 to 5 years, 4=6 to 10 years, 5=More than 10 years.
   */
  yearsAtCurrentCompanyIds?: ("1" | "2" | "3" | "4" | "5")[];
  /**
   * Filter by total years of experience. Codes: 1=Less than 1 year, 2=1 to 2 years, 3=3 to 5 years, 4=6 to 10 years, 5=More than 10 years.
   */
  yearsOfExperienceIds?: ("1" | "2" | "3" | "4" | "5")[];
}

/**
 * A full LinkedIn profile: name, headline, location, about, current position, work experience, education, and skills, plus the profile URL, handle, and id.
 */
export interface LinkedinSearchProfilesItem {
  /**
   * Profile about / summary text. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  about?: string;
  /**
   * City of the member.
   */
  city?: string;
  /**
   * Number of connections on the profile.
   */
  connectionsCount?: number;
  /**
   * Country of the member.
   */
  country?: string;
  /**
   * Two-letter country code of the member.
   */
  countryCode?: string;
  /**
   * Profile cover (banner) image URL. The query string is a signed token, so keep the URL intact.
   */
  coverImage?: string;
  /**
   * Whether the member is in LinkedIn creator mode.
   */
  creator?: boolean;
  /**
   * Current role(s). Each entry is an open object with the position title, company, dates, and location; shape can vary by profile.
   */
  currentPosition?: LinkedinSearchProfilesCurrentPosition[];
  /**
   * Education history. Each entry is an open object with school, degree, and field of study; shape can vary by profile.
   */
  education?: LinkedinSearchProfilesEducation[];
  /**
   * Full work history. Each entry is an open object with the position title, company, dates, and location; shape can vary by profile. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  experience?: LinkedinSearchProfilesExperience[];
  /**
   * Member's first name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  firstName?: string;
  /**
   * Number of followers of the profile.
   */
  followerCount?: number;
  /**
   * Public profile identifier (the vanity slug in the URL). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  handle?: string;
  /**
   * Profile headline (the tagline under the name). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  headline?: string;
  /**
   * Whether the member shows the Hiring badge.
   */
  hiring?: boolean;
  /**
   * LinkedIn member URN id for the profile.
   */
  id: string;
  /**
   * Profile picture URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * Whether LinkedIn marks the member as an influencer.
   */
  influencer?: boolean;
  /**
   * Member's last name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  lastName?: string;
  /**
   * Member's location as a single string (city, region, country). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  location?: string;
  /**
   * Whether the member has the Open to Work flag set.
   */
  openToWork?: boolean;
  /**
   * Whether the member has a LinkedIn Premium subscription.
   */
  premium?: boolean;
  /**
   * Listed skills, one object per skill with its name and, when the source has them, the endorsements label and related positions.
   */
  skills?: unknown[];
  /**
   * State or region of the member.
   */
  state?: string;
  /**
   * Canonical LinkedIn profile URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Whether LinkedIn has verified the member's identity.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

export interface LinkedinSearchProfilesCurrentPosition {
  [extra: string]: unknown;
}

export interface LinkedinSearchProfilesEducation {
  [extra: string]: unknown;
}

export interface LinkedinSearchProfilesExperience {
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Profile Search (linkedin.search_profiles).
 */
export interface LinkedinSearchProfilesData {
  /**
   * Matched profile records. Populated whenever the provider has data for the entity.
   */
  items: LinkedinSearchProfilesItem[];
}

/**
 * Input for LinkedIn Profile Search + Email (linkedin.search_profiles_email).
 */
export interface LinkedinSearchProfilesEmailInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Filter by current company size (employee count). Codes: A=Self-Employed, B=1-10, C=11-50, D=51-200, E=201-500, F=501-1,000, G=1,001-5,000, H=5,001-10,000, I=10,001+.
   */
  companyHeadcount?: ("A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I")[];
  /**
   * Filter by the location of the person's current company headquarters, by place name (e.g. ['United States']).
   */
  companyHeadquarterLocations?: string[];
  /**
   * Filter to people who currently work at any of these companies, by name (e.g. ['Google','Meta']). Multiple names widen the match (OR).
   */
  currentCompanies?: string[];
  /**
   * Exclude people whose current company is headquartered in any of these locations.
   */
  excludeCompanyHeadquarterLocations?: string[];
  /**
   * Exclude people who currently work at any of these companies, by name.
   */
  excludeCurrentCompanies?: string[];
  /**
   * Exclude people whose current job title matches any of these.
   */
  excludeCurrentJobTitles?: string[];
  /**
   * Exclude these job functions (same codes as functionIds).
   */
  excludeFunctionIds?: (
    | "1"
    | "2"
    | "3"
    | "4"
    | "5"
    | "6"
    | "7"
    | "8"
    | "9"
    | "10"
    | "11"
    | "12"
    | "13"
    | "14"
    | "15"
    | "16"
    | "17"
    | "18"
    | "19"
    | "20"
    | "21"
    | "22"
    | "23"
    | "24"
    | "25"
    | "26"
  )[];
  /**
   * Exclude people in any of these locations, by place name.
   */
  excludeLocations?: string[];
  /**
   * Exclude people who previously worked at any of these companies, by name.
   */
  excludePastCompanies?: string[];
  /**
   * Exclude people who held any of these past job titles.
   */
  excludePastJobTitles?: string[];
  /**
   * Exclude people who attended any of these schools, by name.
   */
  excludeSchools?: string[];
  /**
   * Exclude these seniority levels (same codes as seniorityLevelIds).
   */
  excludeSeniorityLevelIds?: (
    | "100"
    | "110"
    | "120"
    | "130"
    | "200"
    | "210"
    | "220"
    | "300"
    | "310"
    | "320"
  )[];
  /**
   * Filter to people whose first name matches any of these.
   */
  firstNames?: string[];
  /**
   * Filter by job function. Codes: 1=Accounting, 2=Administrative, 3=Arts and Design, 4=Business Development, 5=Community and Social Services, 6=Consulting, 7=Education, 8=Engineering, 9=Entrepreneurship, 10=Finance, 11=Healthcare Services, 12=Human Resources, 13=Information Technology, 14=Legal, 15=Marketing, 16=Media and Communication, 17=Military and Protective Services, 18=Operations, 19=Product Management, 20=Program and Project Management, 21=Purchasing, 22=Quality Assurance, 23=Real Estate, 24=Research, 25=Sales, 26=Customer Success and Support.
   */
  functionIds?: (
    | "1"
    | "2"
    | "3"
    | "4"
    | "5"
    | "6"
    | "7"
    | "8"
    | "9"
    | "10"
    | "11"
    | "12"
    | "13"
    | "14"
    | "15"
    | "16"
    | "17"
    | "18"
    | "19"
    | "20"
    | "21"
    | "22"
    | "23"
    | "24"
    | "25"
    | "26"
  )[];
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional current job title filter (e.g. 'Software Engineer').
   */
  jobTitle?: string;
  /**
   * Filter to people whose last name matches any of these.
   */
  lastNames?: string[];
  /**
   * Maximum number of full profiles (with email) to return (1-25, default 10). You are billed per profile returned, so a lower limit costs less.
   * Range: minimum 1, maximum 25.
   */
  limit?: number;
  /**
   * Optional location filter (e.g. 'San Francisco').
   */
  location?: string;
  /**
   * Filter to people who previously worked at any of these companies, by name.
   */
  pastCompanies?: string[];
  /**
   * Filter by a past job title the person held (e.g. ['Product Manager']).
   */
  pastJobTitles?: string[];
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
   * Filter by the profile's primary language.
   */
  profileLanguages?: (
    | "Arabic"
    | "English"
    | "Spanish"
    | "Portuguese"
    | "Chinese"
    | "French"
    | "Italian"
    | "Russian"
    | "German"
    | "Dutch"
    | "Turkish"
    | "Tagalog"
    | "Polish"
    | "Korean"
    | "Japanese"
    | "Malay"
    | "Norwegian"
    | "Danish"
    | "Romanian"
    | "Swedish"
    | "Bahasa Indonesia"
    | "Czech"
  )[];
  /**
   * Search query for LinkedIn profiles: a role, name, or keywords (e.g. 'Marketing Manager').
   */
  query: string;
  /**
   * When true, only return people who recently changed jobs (a strong sales/recruiting signal).
   */
  recentlyChangedJobs?: boolean;
  /**
   * When true, only return people who recently posted on LinkedIn (an activity signal).
   */
  recentlyPostedOnLinkedIn?: boolean;
  /**
   * Filter to people who attended any of these schools, by name.
   */
  schools?: string[];
  /**
   * Filter by seniority level. Codes: 100=In Training, 110=Entry Level, 120=Senior, 130=Strategic, 200=Entry Level Manager, 210=Experienced Manager, 220=Director, 300=Vice President, 310=CXO, 320=Owner/Partner.
   */
  seniorityLevelIds?: (
    | "100"
    | "110"
    | "120"
    | "130"
    | "200"
    | "210"
    | "220"
    | "300"
    | "310"
    | "320"
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Filter by tenure at the current company. Codes: 1=Less than 1 year, 2=1 to 2 years, 3=3 to 5 years, 4=6 to 10 years, 5=More than 10 years.
   */
  yearsAtCurrentCompanyIds?: ("1" | "2" | "3" | "4" | "5")[];
  /**
   * Filter by total years of experience. Codes: 1=Less than 1 year, 2=1 to 2 years, 3=3 to 5 years, 4=6 to 10 years, 5=More than 10 years.
   */
  yearsOfExperienceIds?: ("1" | "2" | "3" | "4" | "5")[];
}

/**
 * A full LinkedIn profile: name, headline, location, about, current position, work experience, education, and skills, plus the profile URL, handle, id, and a discovered work email with deliverability.
 */
export interface LinkedinSearchProfilesEmailItem {
  /**
   * Profile about / summary text. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  about?: string;
  /**
   * City of the member.
   */
  city?: string;
  /**
   * Number of connections on the profile.
   */
  connectionsCount?: number;
  /**
   * Country of the member.
   */
  country?: string;
  /**
   * Two-letter country code of the member.
   */
  countryCode?: string;
  /**
   * Profile cover (banner) image URL. The query string is a signed token, so keep the URL intact.
   */
  coverImage?: string;
  /**
   * Whether the member is in LinkedIn creator mode.
   */
  creator?: boolean;
  /**
   * Current role(s). Each entry is an open object with the position title, company, dates, and location; shape can vary by profile.
   */
  currentPosition?: LinkedinSearchProfilesEmailCurrentPosition[];
  /**
   * Education history. Each entry is an open object with school, degree, and field of study; shape can vary by profile.
   */
  education?: LinkedinSearchProfilesEmailEducation[];
  /**
   * Discovered work email(s) for the member. Each entry is an open object with the email address plus deliverability signals (deliverable, disposable, catchAllDomain, validEmailServer, qualityScore, status); may be empty when no email could be verified. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  emails?: LinkedinSearchProfilesEmailEmail[];
  /**
   * Full work history. Each entry is an open object with the position title, company, dates, and location; shape can vary by profile. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  experience?: LinkedinSearchProfilesEmailExperience[];
  /**
   * Member's first name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  firstName?: string;
  /**
   * Number of followers of the profile; null when the source does not report it.
   */
  followerCount?: number | null;
  /**
   * Public profile identifier (the vanity slug in the URL). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  handle?: string;
  /**
   * Profile headline (the tagline under the name). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  headline?: string;
  /**
   * Whether the member shows the Hiring badge.
   */
  hiring?: boolean;
  /**
   * LinkedIn member URN id for the profile.
   */
  id: string;
  /**
   * Profile picture URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * Whether LinkedIn marks the member as an influencer.
   */
  influencer?: boolean;
  /**
   * Member's last name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  lastName?: string;
  /**
   * Member's location as a single string (city, region, country). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  location?: string;
  /**
   * Whether the member has the Open to Work flag set.
   */
  openToWork?: boolean;
  /**
   * Whether the member has a LinkedIn Premium subscription.
   */
  premium?: boolean;
  /**
   * Listed skills, as free-form strings when present.
   */
  skills?: unknown[];
  /**
   * State or region of the member.
   */
  state?: string;
  /**
   * Canonical LinkedIn profile URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Whether LinkedIn has verified the member's identity.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

export interface LinkedinSearchProfilesEmailCurrentPosition {
  [extra: string]: unknown;
}

export interface LinkedinSearchProfilesEmailEducation {
  [extra: string]: unknown;
}

export interface LinkedinSearchProfilesEmailEmail {
  [extra: string]: unknown;
}

export interface LinkedinSearchProfilesEmailExperience {
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Profile Search + Email (linkedin.search_profiles_email).
 */
export interface LinkedinSearchProfilesEmailData {
  /**
   * Matched profile records, each with a discovered work email. Populated whenever the provider has data for the entity.
   */
  items: LinkedinSearchProfilesEmailItem[];
}

/**
 * Input for LinkedIn Profile Search (basic) (linkedin.search_profiles_thin).
 */
export interface LinkedinSearchProfilesThinInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Filter by current employer, using a numeric LinkedIn company id. Comma-separate for several.
   */
  currentCompanyId?: string;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; a page holds 10 profiles.
   */
  cursor?: string;
  /**
   * Filter by first name (e.g. Jane).
   */
  firstName?: string;
  /**
   * Return only people who follow this member, given the member's LinkedIn URN.
   */
  followerOfUrn?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Filter by industry, using a LinkedIn industry id.
   */
  industryId?: string;
  /**
   * Filter by last name (e.g. Okafor).
   */
  lastName?: string;
  /**
   * Filter by location, using a LinkedIn geocode id.
   */
  locationId?: string;
  /**
   * Omit for one page at the standard per-page price with nextCursor when available. Send pages: 1 for one final page without nextCursor. This unlocks first-page-only sources, full failover, more capacity and any lower single-page price. Send pages: 2 through 10 with a wallet balance to fetch up to that many pages in one final call without nextCursor. The call stops when results end. You pay only for billable pages returned, at the applicable per-page price including any multi-page discount. Note: pages cannot be combined with cursor, paginationToken, page > 1, requireCursor: true or requireFields containing nextCursor. To continue from a nextCursor, omit pages.
   * Range: minimum 1, maximum 10.
   */
  pages?: number;
  /**
   * Filter by a previous employer, using a numeric LinkedIn company id.
   */
  pastCompanyId?: string;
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
   * Filter by the language the profile is written in (ISO 2-letter code, e.g. en).
   */
  profileLanguage?: string;
  /**
   * Search query for LinkedIn profiles - a role, name, or keywords (e.g. 'Marketing Manager').
   */
  query: string;
  /**
   * Filter by school, using a LinkedIn school id.
   */
  schoolId?: string;
  /**
   * Filter by service category, using a numeric service-category id.
   */
  serviceCategoryId?: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Filter by job title or headline (e.g. Head of Talent).
   */
  title?: string;
}

/**
 * A basic LinkedIn profile record: name, handle, headline, vanity profile URL, and location.
 */
export interface LinkedinSearchProfilesThinItem {
  /**
   * Public profile identifier (the vanity slug in the URL). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  handle?: string;
  /**
   * Profile headline (the tagline under the name). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  headline?: string;
  /**
   * LinkedIn member URN id for the profile.
   */
  id?: string;
  /**
   * Profile picture URL.
   */
  image?: string;
  /**
   * Member's location as a single string (city, region, country).
   */
  location?: string;
  /**
   * Member's display name.
   */
  name?: string;
  /**
   * Whether the member has LinkedIn Premium.
   */
  premium?: boolean;
  /**
   * Canonical LinkedIn vanity profile URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Whether LinkedIn has verified the member's identity.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Profile Search (basic) (linkedin.search_profiles_thin).
 */
export interface LinkedinSearchProfilesThinData {
  /**
   * Matched profile records (basic fields only). Populated whenever the provider has data for the entity.
   */
  items: LinkedinSearchProfilesThinItem[];
  /**
   * Opaque cursor for the next page of profiles, or null/empty when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for LinkedIn Service Provider Search (linkedin.search_services).
 */
export interface LinkedinSearchServicesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * LinkedIn geo id to target a precise location (e.g. 103644278 for the United States); more exact than the free-text location, and overrides it when both are sent.
   */
  geoId?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional location filter as a place name (e.g. 'Australia', 'New York'). LinkedIn picks its closest location match, so a short or ambiguous name can land elsewhere; use geoId for an exact place.
   */
  location?: string;
  /**
   * Which page of up to 10 people to return, starting at 1 (1-100, default 1). Each page is billed as one request.
   * Range: minimum 1, maximum 100.
   * Default: 1.
   */
  page?: number;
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
   * The service to search for, as keywords (e.g. 'Web Development', 'Accounting', 'Photography').
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface LinkedinSearchServicesItem {
  /**
   * Profile about / summary text, when the member has one.
   */
  about?: string;
  /**
   * Profile headline (the tagline under the name). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  headline?: string;
  /**
   * LinkedIn member URN id for the profile. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Profile picture URL. The query string is a signed token, so keep the URL intact.
   */
  image?: string;
  /**
   * Member's location as a single string (city, region, country). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  location?: string;
  /**
   * Member's display name. Some members show only a last-name initial (e.g. 'Chris S.'). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  name?: string;
  /**
   * URL of the member's LinkedIn service page. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  serviceUrl?: string;
  /**
   * Names of the services the member offers (e.g. 'Web Development', 'Web Design'). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  services?: string[];
  /**
   * LinkedIn profile URL built from the member id (https://www.linkedin.com/in/<id>). It opens the profile and can be passed to linkedin.profile. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Service Provider Search (linkedin.search_services).
 */
export interface LinkedinSearchServicesData {
  /**
   * People offering a matching service, in LinkedIn's order. Populated whenever the provider has data for the entity.
   */
  items: LinkedinSearchServicesItem[];
  /**
   * The page this response holds, starting at 1, or null when not reported.
   */
  page: number | null;
  /**
   * Number of result pages LinkedIn will serve for this search (at most 100), or null when not reported. Stop paging after this page.
   */
  totalPages: number | null;
  /**
   * How many people match the search in total, including those past the last reachable page, or null when not reported.
   */
  totalResults: number | null;
}

/**
 * Input for LinkedIn Post Web Search (linkedin.web_search_posts).
 */
export interface LinkedinWebSearchPostsInput {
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
   * Filter by recency. One of last-hour, last-day, last-week, last-month, last-year.
   * One of: last-hour, last-day, last-week, last-month, last-year.
   */
  datePosted?:
    "last-hour" | "last-day" | "last-week" | "last-month" | "last-year";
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
   * The post search query.
   */
  query: string;
  /**
   * Deprecated. Every source for this search returns a nextCursor, so this changes nothing about the price or which source serves you; it stays accepted so callers that already send it keep working. Name output fields in requireFields instead.
   */
  requireCursor?: boolean;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `transcript` or `authorFollowers`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "authorFollowers"
    | "images"
    | "topComments"
    | "transcript"
    | "videoUrl"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface LinkedinWebSearchPostsPost {
  /**
   * Follower count of the post's author at capture time. Null when the serving source does not report it.
   */
  authorFollowers?: number | null;
  /**
   * Display name of the post's author. Empty when the upstream omits it.
   */
  authorName?: string;
  /**
   * Canonical profile URL of the post's author, with tracking query params stripped. Empty when the upstream omits it.
   */
  authorUrl?: string;
  /**
   * URL of the post author's profile avatar image.
   */
  avatarUrl?: string;
  /**
   * Total number of comments on the post.
   */
  commentCount?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * The post's LinkedIn activity ID, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Images attached to the post, a document post's page images included. Null when the serving source does not report them.
   */
  images?: LinkedinWebSearchPostsImage[] | null;
  /**
   * Options and public vote counts for an attached poll, empty when the post has no poll. Null when the serving source does not report polls.
   */
  pollOptions?: LinkedinWebSearchPostsPollOption[] | null;
  /**
   * Question asked by an attached LinkedIn poll. Null when the post has no poll or the serving source does not report it.
   */
  pollQuestion?: string | null;
  /**
   * Total votes recorded by the attached poll. Null when the post has no poll or the serving source does not report it.
   * Range: minimum 0.
   */
  pollTotalVotes?: number | null;
  /**
   * Total number of reactions on the post.
   */
  reactionCount?: number;
  /**
   * Text content of the post. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * A few of the post's top comments as the serving source returns them, not every comment. Null when the serving source does not report them.
   */
  topComments?: LinkedinWebSearchPostsTopComment[] | null;
  /**
   * Transcript of the post's video. Null when the post has no video, no transcript is available, or the serving source does not report it.
   */
  transcript?: string | null;
  /**
   * Canonical URL of the post. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * URL of the attached video file, when the post has one. The query string is a signed token, so keep the URL intact. Null when the post has no video or the serving source does not report it.
   */
  videoUrl?: string | null;
  [extra: string]: unknown;
}

export interface LinkedinWebSearchPostsImage {
  /**
   * URL of an attached image. The query string is a signed token, so keep the URL intact.
   * Format: uri.
   */
  url: string;
  [extra: string]: unknown;
}

export interface LinkedinWebSearchPostsPollOption {
  /**
   * Poll option text.
   */
  text: string;
  /**
   * Votes recorded for this option.
   * Range: minimum 0.
   */
  votes: number;
  [extra: string]: unknown;
}

export interface LinkedinWebSearchPostsTopComment {
  /**
   * Display name of the commenter.
   */
  authorName?: string;
  /**
   * LinkedIn profile URL of the commenter.
   */
  authorUrl?: string | null;
  /**
   * Text of the comment.
   */
  text?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Post Web Search (linkedin.web_search_posts).
 */
export interface LinkedinWebSearchPostsData {
  /**
   * Opaque cursor for the next page of posts, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
  /**
   * Posts matching the search query. Populated whenever the provider has data for the entity.
   */
  posts: LinkedinWebSearchPostsPost[];
}

/**
 * Input for LinkedIn Profile Web Search (linkedin.web_search_profiles).
 */
export interface LinkedinWebSearchProfilesInput {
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
   * Maximum number of results to return (1-10, default 10). You are billed per result returned, so a lower limit costs less.
   * Range: minimum 1, maximum 10.
   */
  limit?: number;
  /**
   * Optional place to narrow the search: a city, region or country (e.g. 'London'). It is matched as words on the profile, not as a strict filter.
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
   * Words to look for on the profile: a role, a name, a skill or an industry (e.g. 'head of growth fintech').
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * One LinkedIn profile.
 */
export interface LinkedinWebSearchProfilesItem {
  /**
   * About/summary text of the profile. For most members it is only the first 80 to 90 characters, ending in an ellipsis; linkedin.profile returns the whole text.
   */
  about?: string;
  /**
   * URL of the profile avatar image.
   */
  avatarUrl?: string;
  /**
   * Connections count as LinkedIn's public label shows it, capped at "500+" (for example "8" or "500+"). Null when the serving source does not publish it.
   */
  connections?: string | null;
  /**
   * Education entries.
   */
  education?: LinkedinWebSearchProfilesEducation[];
  /**
   * Work experience entries: company and dates, plus the job title and whether the role is current when the serving source publishes them. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  experience?: LinkedinWebSearchProfilesExperience[];
  /**
   * Number of followers.
   */
  followers?: number;
  /**
   * Location of the profile owner.
   */
  location?: string;
  /**
   * Full name of the profile owner. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * The short text the search engine shows under the result.
   */
  snippet?: string;
  /**
   * The result's title as the search engine shows it, usually the name and the headline, for example "Janet Coyle CBE - Chief Growth Officer, London & Partners". A long one ends in "...".
   */
  title?: string;
  /**
   * Link to the LinkedIn profile. Pass it to linkedin.profile for the full record. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

export interface LinkedinWebSearchProfilesEducation {
  /**
   * End date of study.
   */
  endDate?: string;
  /**
   * Name of the school.
   */
  school: string;
  /**
   * URL of the school page.
   */
  schoolUrl?: string;
  /**
   * Start date of study.
   */
  startDate?: string;
  [extra: string]: unknown;
}

export interface LinkedinWebSearchProfilesExperience {
  /**
   * Name of the company.
   */
  company: string;
  /**
   * URL of the company page.
   */
  companyUrl?: string;
  /**
   * Whether this is a current role, or null when the serving source does not say.
   */
  current?: boolean | null;
  /**
   * End date of the role.
   */
  endDate?: string;
  /**
   * Job title, or null when the serving source does not publish it or the profile hides it.
   */
  position?: string | null;
  /**
   * Start date of the role.
   */
  startDate?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of LinkedIn Profile Web Search (linkedin.web_search_profiles).
 */
export interface LinkedinWebSearchProfilesData {
  /**
   * Matched profile records, in the order the search engine ranks them. Populated whenever the provider has data for the entity.
   */
  items: LinkedinWebSearchProfilesItem[];
}

/**
 * Typed methods for the linkedin platform. Attached to the AnyAPI client as
 * `client.linkedin`.
 */
export class LinkedinNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * LinkedIn Ad Details
   *
   * Look up a single LinkedIn Ad Library ad by URL and get the advertiser, headline, creative text, format, CTA, run dates, and impressions as clean JSON.
   *
   * @example
   * const res = await client.linkedin.ad({ url: "https://www.linkedin.com/ad-library/detail/1487405616" });
   */
  ad(
    input: LinkedinAdInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinAdData>> {
    return this._core.run("linkedin.ad", input, options);
  }

  /**
   * LinkedIn Ads Library
   *
   * Search the LinkedIn Ad Library by search URL and list the matching ads (advertiser, creative text, format).
   *
   * @example
   * const res = await client.linkedin.ads({ url: "https://www.linkedin.com/company/stripe", limit: 3 });
   */
  ads(
    input: LinkedinAdsInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinAdsData>> {
    return this._core.run("linkedin.ads", input, options);
  }

  /**
   * LinkedIn Ad Search
   *
   * Search the LinkedIn Ad Library by company or keyword and list matching ads (advertiser, headline, creative text, format, CTA, and run dates) with pagination.
   *
   * @example
   * const res = await client.linkedin.adsSearch({ company: "microsoft" });
   */
  adsSearch(
    input: LinkedinAdsSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinAdsSearchData>> {
    return this._core.run("linkedin.ads_search", input, options);
  }

  /**
   * Iterate every result of LinkedIn Ad Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterAdsSearch(
    input: LinkedinAdsSearchInput,
    options?: RequestOptions,
  ): Paginator<LinkedinAdsSearchAd, RunResult<LinkedinAdsSearchData>> {
    return paginate<LinkedinAdsSearchAd, RunResult<LinkedinAdsSearchData>>(
      this._core,
      "linkedin.ads_search",
      input as unknown as Record<string, unknown>,
      "ads",
      false,
      options,
    );
  }

  /**
   * LinkedIn Article
   *
   * Read a public LinkedIn article or newsletter issue by URL, including its full body text, author, publication time, and engagement counts.
   *
   * @example
   * const res = await client.linkedin.article({ url: "https://www.linkedin.com/pulse/artificial-intelligence-primer-stephen-dover" });
   */
  article(
    input: LinkedinArticleInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinArticleData>> {
    return this._core.run("linkedin.article", input, options);
  }

  /**
   * LinkedIn Comment Reactions
   *
   * List who reacted to a comment on a LinkedIn post - reactor name, profile URL, job title, and reaction type, 100 per page.
   *
   * @example
   * const res = await client.linkedin.commentReactions({ url: "https://www.linkedin.com/feed/update/urn:li:activity:7510715600319467520?commentUrn=urn%3Ali%3Acomment%3A%28activity%3A7510715600319467520%2C7510768837462745088%29&dashCommentUrn=urn%3Ali%3Afsd_comment%3A%287510768837462745088%2Curn%3Ali%3Aactivity%3A7510715600319467520%29" });
   */
  commentReactions(
    input: LinkedinCommentReactionsInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinCommentReactionsData>> {
    return this._core.run("linkedin.comment_reactions", input, options);
  }

  /**
   * LinkedIn Comment Replies
   *
   * List up to the 10 newest replies to a comment on a LinkedIn post - reply text, replier name/URL/job title, timestamps, and likes.
   *
   * @example
   * const res = await client.linkedin.commentReplies({ url: "https://www.linkedin.com/feed/update/urn:li:activity:7510715600319467520?commentUrn=urn%3Ali%3Acomment%3A%28activity%3A7510715600319467520%2C7510749329649725442%29&dashCommentUrn=urn%3Ali%3Afsd_comment%3A%287510749329649725442%2Curn%3Ali%3Aactivity%3A7510715600319467520%29" });
   */
  commentReplies(
    input: LinkedinCommentRepliesInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinCommentRepliesData>> {
    return this._core.run("linkedin.comment_replies", input, options);
  }

  /**
   * LinkedIn Company
   *
   * Look up a company on LinkedIn by company page URL: industry, employee count, headquarters, founded year, website, and description.
   *
   * @example
   * const res = await client.linkedin.company({ url: "https://www.linkedin.com/company/stripe" });
   */
  company(
    input: LinkedinCompanyInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinCompanyData>> {
    return this._core.run("linkedin.company", input, options);
  }

  /**
   * LinkedIn Company Employees
   *
   * List the employees of a LinkedIn company by name or company URL, with optional job-title filtering.
   *
   * @example
   * const res = await client.linkedin.companyEmployees({ company: "stripe", limit: 3 });
   */
  companyEmployees(
    input: LinkedinCompanyEmployeesInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinCompanyEmployeesData>> {
    return this._core.run("linkedin.company_employees", input, options);
  }

  /**
   * LinkedIn Company Posts
   *
   * List a LinkedIn company page's recent posts by URL: full text, canonical link, publish date, author, engagement counts with a per-reaction breakdown, and attached media.
   *
   * @example
   * const res = await client.linkedin.companyPosts({ url: "https://www.linkedin.com/company/stripe", limit: 10 });
   */
  companyPosts(
    input: LinkedinCompanyPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinCompanyPostsData>> {
    return this._core.run("linkedin.company_posts", input, options);
  }

  /**
   * LinkedIn Company Posts (basic)
   *
   * Post text and link only. No engagement counts, author details, media, or reaction breakdown - for those use linkedin.company_posts.
   *
   * @example
   * const res = await client.linkedin.companyPostsThin({ url: "https://www.linkedin.com/company/stripe" });
   */
  companyPostsThin(
    input: LinkedinCompanyPostsThinInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinCompanyPostsThinData>> {
    return this._core.run("linkedin.company_posts_thin", input, options);
  }

  /**
   * LinkedIn Company (basic)
   *
   * Basic company: name, description, employee count, industry, logo, website, tagline, plus follower count and founded year when available. No office locations or funding data - for those use linkedin.company.
   *
   * @example
   * const res = await client.linkedin.companyThin({ url: "https://www.linkedin.com/company/stripe" });
   */
  companyThin(
    input: LinkedinCompanyThinInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinCompanyThinData>> {
    return this._core.run("linkedin.company_thin", input, options);
  }

  /**
   * LinkedIn Email Finder
   *
   * Find the deliverability-validated work email behind a LinkedIn profile URL or public ID. Returns each discovered email with its deliverability, validation status, and quality score, plus the person's name and headline.
   *
   * @example
   * const res = await client.linkedin.email({ profileUrl: "https://www.linkedin.com/in/satyanadella" });
   */
  email(
    input: LinkedinEmailInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinEmailData>> {
    return this._core.run("linkedin.email", input, options);
  }

  /**
   * LinkedIn Group
   *
   * Fetch one LinkedIn group by URL or id: name, description, rules, member count, logo and cover image, creation date, visibility and join settings, and its admins.
   *
   * @example
   * const res = await client.linkedin.group({ url: "https://www.linkedin.com/groups/1898033" });
   */
  group(
    input: LinkedinGroupInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinGroupData>> {
    return this._core.run("linkedin.group", input, options);
  }

  /**
   * LinkedIn Group Posts
   *
   * List the posts in a LinkedIn group by group URL, newest first: full text, canonical link, publish date, author, engagement counts with a per-reaction breakdown, and attached media. One call returns a page of about 100 posts; pass page to go further back.
   *
   * @example
   * const res = await client.linkedin.groupPosts({ url: "https://www.linkedin.com/groups/1898033" });
   */
  groupPosts(
    input: LinkedinGroupPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinGroupPostsData>> {
    return this._core.run("linkedin.group_posts", input, options);
  }

  /**
   * LinkedIn Job
   *
   * Fetch one LinkedIn job posting by URL: title, full description, location, salary when disclosed, applicant count, employment and workplace type, seniority, benefits, industries, apply links, posting and expiry dates, the hiring team, the applicant tracking system behind it, and the hiring company with its size, follower count, website and description.
   *
   * @example
   * const res = await client.linkedin.job({ url: "https://www.linkedin.com/jobs/view/4431721875/" });
   */
  job(
    input: LinkedinJobInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinJobData>> {
    return this._core.run("linkedin.job", input, options);
  }

  /**
   * LinkedIn Jobs
   *
   * Search LinkedIn jobs by title and location: full job listings with description, salary, seniority, applicant count, and company, up to 25 per call.
   *
   * @example
   * const res = await client.linkedin.jobs({ query: "software engineer", limit: 3, location: "United States" });
   */
  jobs(
    input: LinkedinJobsInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinJobsData>> {
    return this._core.run("linkedin.jobs", input, options);
  }

  /**
   * Iterate every result of LinkedIn Jobs across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterJobs(
    input: LinkedinJobsInput,
    options?: RequestOptions,
  ): Paginator<LinkedinJobsItem, RunResult<LinkedinJobsData>> {
    return paginate<LinkedinJobsItem, RunResult<LinkedinJobsData>>(
      this._core,
      "linkedin.jobs",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * LinkedIn Jobs (index)
   *
   * Cheap job index: title, company, location, posted date, URL. No description, salary, applicant counts, or seniority - for those use linkedin.jobs.
   *
   * @example
   * const res = await client.linkedin.jobsThin({ query: "software engineer", limit: 3, location: "United States" });
   */
  jobsThin(
    input: LinkedinJobsThinInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinJobsThinData>> {
    return this._core.run("linkedin.jobs_thin", input, options);
  }

  /**
   * Iterate every result of LinkedIn Jobs (index) across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterJobsThin(
    input: LinkedinJobsThinInput,
    options?: RequestOptions,
  ): Paginator<LinkedinJobsThinItem, RunResult<LinkedinJobsThinData>> {
    return paginate<LinkedinJobsThinItem, RunResult<LinkedinJobsThinData>>(
      this._core,
      "linkedin.jobs_thin",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * LinkedIn Post
   *
   * Fetch a single LinkedIn post or article by URL (title, text, author, like and comment counts, publish date).
   *
   * @example
   * const res = await client.linkedin.post({ url: "https://www.linkedin.com/posts/stripe_last-week-agent-traffic-surpassed-human-activity-7470882737390940160-2Nxs" });
   */
  post(
    input: LinkedinPostInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinPostData>> {
    return this._core.run("linkedin.post", input, options);
  }

  /**
   * LinkedIn Post Comments
   *
   * List comments on a LinkedIn post - full text, commenter name/URL/job title, timestamps, and engagement.
   *
   * @example
   * const res = await client.linkedin.postComments({ url: "https://www.linkedin.com/posts/stripe_philip-kl%C3%B6ckner-in-conversation-with-conor-activity-7477791740645564416-tIbZ", limit: 10 });
   */
  postComments(
    input: LinkedinPostCommentsInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinPostCommentsData>> {
    return this._core.run("linkedin.post_comments", input, options);
  }

  /**
   * LinkedIn Post Reactions
   *
   * List who reacted to a LinkedIn post - reactor name, profile URL, job title, and reaction type. Lead-gen grade.
   *
   * @example
   * const res = await client.linkedin.postReactions({ url: "https://www.linkedin.com/posts/satyanadella_today-were-bringing-skills-to-copilot-for-activity-7475945433668694017--kvG", limit: 5 });
   */
  postReactions(
    input: LinkedinPostReactionsInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinPostReactionsData>> {
    return this._core.run("linkedin.post_reactions", input, options);
  }

  /**
   * LinkedIn Post Transcript
   *
   * Get the spoken transcript of a LinkedIn video post by URL.
   *
   * @example
   * const res = await client.linkedin.postTranscript({ url: "https://www.linkedin.com/posts/artificial-analysis_gemini-35-flash-is-a-step-forward-for-google-activity-7465082408409870337-4Pm-" });
   */
  postTranscript(
    input: LinkedinPostTranscriptInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinPostTranscriptData>> {
    return this._core.run("linkedin.post_transcript", input, options);
  }

  /**
   * LinkedIn Profile
   *
   * Get a LinkedIn profile by URL: name, headline, location, current job, full work experience, education, and skills for any LinkedIn member.
   *
   * @example
   * const res = await client.linkedin.profile({ url: "https://www.linkedin.com/in/patrickcollison" });
   */
  profile(
    input: LinkedinProfileInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinProfileData>> {
    return this._core.run("linkedin.profile", input, options);
  }

  /**
   * LinkedIn Profile Comments
   *
   * List the comments a LinkedIn member has left on other people's posts - the comment text, its permalink and timestamp, plus the post it was left on and that post's author and engagement.
   *
   * @example
   * const res = await client.linkedin.profileComments({ url: "https://www.linkedin.com/in/jeffweiner08", limit: 10 });
   */
  profileComments(
    input: LinkedinProfileCommentsInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinProfileCommentsData>> {
    return this._core.run("linkedin.profile_comments", input, options);
  }

  /**
   * Iterate every result of LinkedIn Profile Comments across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterProfileComments(
    input: LinkedinProfileCommentsInput,
    options?: RequestOptions,
  ): Paginator<
    LinkedinProfileCommentsItem,
    RunResult<LinkedinProfileCommentsData>
  > {
    return paginate<
      LinkedinProfileCommentsItem,
      RunResult<LinkedinProfileCommentsData>
    >(
      this._core,
      "linkedin.profile_comments",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * LinkedIn Profile Posts (full)
   *
   * Fetch recent public LinkedIn profile posts with enriched author, engagement, article, newsletter, media, annotation, repost, and social activity details.
   *
   * @example
   * const res = await client.linkedin.profilePostsFull({ url: "https://www.linkedin.com/in/williamhgates/", limit: 10 });
   */
  profilePostsFull(
    input: LinkedinProfilePostsFullInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinProfilePostsFullData>> {
    return this._core.run("linkedin.profile_posts_full", input, options);
  }

  /**
   * Iterate every result of LinkedIn Profile Posts (full) across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterProfilePostsFull(
    input: LinkedinProfilePostsFullInput,
    options?: RequestOptions,
  ): Paginator<
    LinkedinProfilePostsFullItem,
    RunResult<LinkedinProfilePostsFullData>
  > {
    return paginate<
      LinkedinProfilePostsFullItem,
      RunResult<LinkedinProfilePostsFullData>
    >(
      this._core,
      "linkedin.profile_posts_full",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * LinkedIn Profile Posts (basic)
   *
   * Fetch recent public LinkedIn profile posts with portable identity, author, engagement, article, image, video, and repost fields.
   *
   * @example
   * const res = await client.linkedin.profilePostsThin({ url: "https://www.linkedin.com/in/williamhgates/", limit: 10 });
   */
  profilePostsThin(
    input: LinkedinProfilePostsThinInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinProfilePostsThinData>> {
    return this._core.run("linkedin.profile_posts_thin", input, options);
  }

  /**
   * Iterate every result of LinkedIn Profile Posts (basic) across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterProfilePostsThin(
    input: LinkedinProfilePostsThinInput,
    options?: RequestOptions,
  ): Paginator<
    LinkedinProfilePostsThinItem,
    RunResult<LinkedinProfilePostsThinData>
  > {
    return paginate<
      LinkedinProfilePostsThinItem,
      RunResult<LinkedinProfilePostsThinData>
    >(
      this._core,
      "linkedin.profile_posts_thin",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * LinkedIn Profile Reactions
   *
   * List the posts a LinkedIn member has reacted to - the reaction, its timestamp, and the full post it was made on with author and engagement.
   *
   * @example
   * const res = await client.linkedin.profileReactions({ url: "https://www.linkedin.com/in/williamhgates", limit: 10 });
   */
  profileReactions(
    input: LinkedinProfileReactionsInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinProfileReactionsData>> {
    return this._core.run("linkedin.profile_reactions", input, options);
  }

  /**
   * Iterate every result of LinkedIn Profile Reactions across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterProfileReactions(
    input: LinkedinProfileReactionsInput,
    options?: RequestOptions,
  ): Paginator<
    LinkedinProfileReactionsItem,
    RunResult<LinkedinProfileReactionsData>
  > {
    return paginate<
      LinkedinProfileReactionsItem,
      RunResult<LinkedinProfileReactionsData>
    >(
      this._core,
      "linkedin.profile_reactions",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * LinkedIn Profile (basic)
   *
   * Lightweight profile: name, avatar, location, about text, followers, public id, current company, and a basic experience/education list (company + dates; headline, job titles, the current-role flag and the connections label only where the source and the profile show them, so name headline or currentPosition in requireFields when you need them; no per-role descriptions or skills; past companies may be redacted). How much work history comes back varies by source and may be only the latest role. This reads LinkedIn signed out: for most members the about text is only its first 80 to 90 characters, and a profile LinkedIn shows only to signed-in members comes back found: false with reason unavailable. For those profiles, the full about text, the full work history, skills, certifications, and verified flags use linkedin.profile.
   *
   * @example
   * const res = await client.linkedin.profileThin({ url: "https://www.linkedin.com/in/williamhgates" });
   */
  profileThin(
    input: LinkedinProfileThinInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinProfileThinData>> {
    return this._core.run("linkedin.profile_thin", input, options);
  }

  /**
   * LinkedIn Sales Navigator Account Search
   *
   * LinkedIn company search with Sales Navigator's account filters: one call returns a page of up to 25 companies matching filters on industry, headquarters location, headcount, and follower count, with industries and headquarters locations to exclude. Each company comes with name, industry, size, description, and logo, and its url opens the company page and can be passed to linkedin.company for the full record. To search companies by keyword use linkedin.search_companies; to find people at matching companies use linkedin.search_leads.
   *
   * @example
   * const res = await client.linkedin.searchAccounts({ companyHeadcount: ["D"], industry: ["Software Development"], location: "United States" });
   */
  searchAccounts(
    input: LinkedinSearchAccountsInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinSearchAccountsData>> {
    return this._core.run("linkedin.search_accounts", input, options);
  }

  /**
   * LinkedIn Company Search
   *
   * Search LinkedIn companies by keyword with optional location filtering, returning normalized company records. Search matches keywords against company names, so for broader results try "architecture" instead of "architecture firm".
   *
   * @example
   * const res = await client.linkedin.searchCompanies({ query: "fintech", limit: 3 });
   */
  searchCompanies(
    input: LinkedinSearchCompaniesInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinSearchCompaniesData>> {
    return this._core.run("linkedin.search_companies", input, options);
  }

  /**
   * LinkedIn Group Search
   *
   * Search LinkedIn groups by keyword, 10 per page: group name, URL, member count, summary, and logo.
   *
   * @example
   * const res = await client.linkedin.searchGroups({ query: "python" });
   */
  searchGroups(
    input: LinkedinSearchGroupsInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinSearchGroupsData>> {
    return this._core.run("linkedin.search_groups", input, options);
  }

  /**
   * LinkedIn Sales Navigator Lead Search
   *
   * LinkedIn lead search with Sales Navigator's search and filters: one call returns a page of up to 25 people matching a keyword and Sales Navigator lead filters (location, job title, current and past company, school, seniority, function, company size, and more), or the results of a Sales Navigator lead-search URL you built yourself. Each lead comes with name, current positions, location, and photo, and its url opens the profile and can be passed to linkedin.profile for the full record. For full profiles in one call use linkedin.search_profiles.
   *
   * @example
   * const res = await client.linkedin.searchLeads({ currentCompanies: ["Google"], query: "engineer" });
   */
  searchLeads(
    input: LinkedinSearchLeadsInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinSearchLeadsData>> {
    return this._core.run("linkedin.search_leads", input, options);
  }

  /**
   * LinkedIn Post Search
   *
   * Search public LinkedIn posts by keyword with LinkedIn's own post search, one page per call: text, link, author, engagement, images, video link, poll and publish date. Use this when you want LinkedIn's own keyword results at a flat price per page. For filters by author, company, industry or content type, sorting, and full author and attachment details, priced per post, use linkedin.search_posts_full. For top comments and video transcripts, use linkedin.web_search_posts.
   *
   * @example
   * const res = await client.linkedin.searchPosts({ query: "hiring", datePosted: "last-week" });
   */
  searchPosts(
    input: LinkedinSearchPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinSearchPostsData>> {
    return this._core.run("linkedin.search_posts", input, options);
  }

  /**
   * Iterate every result of LinkedIn Post Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchPosts(
    input: LinkedinSearchPostsInput,
    options?: RequestOptions,
  ): Paginator<LinkedinSearchPostsPost, RunResult<LinkedinSearchPostsData>> {
    return paginate<
      LinkedinSearchPostsPost,
      RunResult<LinkedinSearchPostsData>
    >(
      this._core,
      "linkedin.search_posts",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }

  /**
   * LinkedIn Post Search (full)
   *
   * Search public LinkedIn posts with rich author, engagement, attachment, and poll details. Use this when you need to filter by author, company, industry, mention or content type, sort the results, or need full author and attachment details; it is priced per post returned. For a plain keyword search at a flat price per page, use linkedin.search_posts.
   *
   * @example
   * const res = await client.linkedin.searchPostsFull({ query: "artificial intelligence", datePosted: "last-week", limit: 10, sort: "relevance" });
   */
  searchPostsFull(
    input: LinkedinSearchPostsFullInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinSearchPostsFullData>> {
    return this._core.run("linkedin.search_posts_full", input, options);
  }

  /**
   * LinkedIn Profile Search
   *
   * Search LinkedIn profiles by keyword with optional location and job-title filters. Each match returns a full profile record: name, headline, location, current position, work experience, education, and skills, plus the profile URL, handle, and id. For a cheaper name/headline/URL-only search use linkedin.search_profiles_thin; add emails with linkedin.search_profiles_email.
   *
   * @example
   * const res = await client.linkedin.searchProfiles({ query: "engineer", currentCompanies: ["Google"], limit: 3 });
   */
  searchProfiles(
    input: LinkedinSearchProfilesInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinSearchProfilesData>> {
    return this._core.run("linkedin.search_profiles", input, options);
  }

  /**
   * LinkedIn Profile Search + Email
   *
   * People search returning a full profile AND a verified work email for each hit. Search LinkedIn profiles by keyword with optional location and job-title filters; each match returns the full profile record (name, headline, location, current position, work experience, education, and skills, plus the profile URL, handle, and id) together with an emails array carrying the discovered work email and its deliverability. Email discovery is best effort and needs the profile to expose a resolvable company domain, so on a broad search many matches return an empty emails array while still billing the email rate. If you already have names and company domains, email.find, email_finding.icypeas, and email_finding.dropleads resolve addresses directly for less, and linkedin.email enriches a single known profile URL. For a full profile without email use linkedin.search_profiles; for a cheaper name/headline/URL-only search use linkedin.search_profiles_thin.
   *
   * @example
   * const res = await client.linkedin.searchProfilesEmail({ query: "founder", companyHeadcount: ["B"], limit: 5 });
   */
  searchProfilesEmail(
    input: LinkedinSearchProfilesEmailInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinSearchProfilesEmailData>> {
    return this._core.run("linkedin.search_profiles_email", input, options);
  }

  /**
   * LinkedIn Profile Search (basic)
   *
   * Cheap people search: name/handle, headline, VANITY profile URL, location. No full profile or email - for full profiles per hit use linkedin.search_profiles, add emails with linkedin.search_profiles_email.
   *
   * @example
   * const res = await client.linkedin.searchProfilesThin({ query: "recruiter" });
   */
  searchProfilesThin(
    input: LinkedinSearchProfilesThinInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinSearchProfilesThinData>> {
    return this._core.run("linkedin.search_profiles_thin", input, options);
  }

  /**
   * Iterate every result of LinkedIn Profile Search (basic) across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchProfilesThin(
    input: LinkedinSearchProfilesThinInput,
    options?: RequestOptions,
  ): Paginator<
    LinkedinSearchProfilesThinItem,
    RunResult<LinkedinSearchProfilesThinData>
  > {
    return paginate<
      LinkedinSearchProfilesThinItem,
      RunResult<LinkedinSearchProfilesThinData>
    >(
      this._core,
      "linkedin.search_profiles_thin",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * LinkedIn Service Provider Search
   *
   * Find freelancers and service providers on LinkedIn by the service they offer (e.g. 'Web Development'), optionally in a location. One call returns a page of up to 10 people, each with name, headline, location, about text, photo, profile URL, service page URL, and the list of services they offer. The profile URL can be passed to linkedin.profile for the full record.
   *
   * @example
   * const res = await client.linkedin.searchServices({ query: "Web Development", location: "Australia" });
   */
  searchServices(
    input: LinkedinSearchServicesInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinSearchServicesData>> {
    return this._core.run("linkedin.search_services", input, options);
  }

  /**
   * LinkedIn Post Web Search
   *
   * Search public LinkedIn posts by keyword through web search results: text, link, author, engagement, publish date, top comments, video and transcript. Results are the posts a search engine has indexed, not LinkedIn's own post search, and work best with English keywords. Use this when you need top comments or a video transcript with each post, when available. For LinkedIn's own post search, use linkedin.search_posts.
   *
   * @example
   * const res = await client.linkedin.webSearchPosts({ query: "hiring", datePosted: "last-week" });
   */
  webSearchPosts(
    input: LinkedinWebSearchPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinWebSearchPostsData>> {
    return this._core.run("linkedin.web_search_posts", input, options);
  }

  /**
   * Iterate every result of LinkedIn Post Web Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterWebSearchPosts(
    input: LinkedinWebSearchPostsInput,
    options?: RequestOptions,
  ): Paginator<
    LinkedinWebSearchPostsPost,
    RunResult<LinkedinWebSearchPostsData>
  > {
    return paginate<
      LinkedinWebSearchPostsPost,
      RunResult<LinkedinWebSearchPostsData>
    >(
      this._core,
      "linkedin.web_search_posts",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }

  /**
   * LinkedIn Profile Web Search
   *
   * Find people on LinkedIn by keyword and optional place through web search results, with name, headline as the search result shows it, location, followers, about text, employers and schools.
   *
   * @example
   * const res = await client.linkedin.webSearchProfiles({ query: "head of growth", limit: 3, location: "London" });
   */
  webSearchProfiles(
    input: LinkedinWebSearchProfilesInput,
    options?: RequestOptions,
  ): Promise<RunResult<LinkedinWebSearchProfilesData>> {
    return this._core.run("linkedin.web_search_profiles", input, options);
  }
}
