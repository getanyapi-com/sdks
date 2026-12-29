// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for Google Ads Ad Details (google_ads.ad_details).
 */
export interface GoogleAdsAdDetailsInput {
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
   * Google Ads Transparency Center creative URL (e.g. "https://adstransparency.google.com/advertiser/AR.../creative/CR...").
   */
  url: string;
}

export interface GoogleAdsAdDetailsRegion {
  /**
   * Two-letter region code, e.g. US.
   */
  code: string;
  /**
   * Region name, e.g. United States.
   */
  name: string;
  [extra: string]: unknown;
}

export interface GoogleAdsAdDetailsVariation {
  allText: string;
  description: string;
  destinationUrl: string;
  headline: string;
  imageUrl: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Google Ads Ad Details (google_ads.ad_details).
 */
export interface GoogleAdsAdDetailsData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  advertiserId: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  creativeId: string;
  /**
   * ISO 8601 date.
   */
  firstShown: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  format: string;
  /**
   * Upper bound of the impressions range. Null when Google does not publish one for this creative.
   */
  impressionsMax: number | null;
  /**
   * Lower bound of the impressions range. Null when Google does not publish one for this creative.
   */
  impressionsMin: number | null;
  /**
   * ISO 8601 date.
   */
  lastShown: string;
  /**
   * Regions where Google shows this creative. Empty when Google lists none.
   */
  regions: GoogleAdsAdDetailsRegion[];
  /**
   * Google Ads Transparency Center URL for the creative.
   */
  url?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  variations: GoogleAdsAdDetailsVariation[];
}

/**
 * Input for Google Ads Advertiser Search (google_ads.advertiser_search).
 */
export interface GoogleAdsAdvertiserSearchInput {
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
   * Advertiser name or keyword to search for (e.g. "lululemon").
   */
  query: string;
  /**
   * Two-letter country code to scope results (e.g. "AU", "CA"). Defaults to US.
   */
  region?: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface GoogleAdsAdvertiserSearchAdvertiser {
  /**
   * Estimated number of ads for this advertiser/region.
   */
  adsEstimate: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  advertiserId: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  region: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Google Ads Advertiser Search (google_ads.advertiser_search).
 */
export interface GoogleAdsAdvertiserSearchData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  advertisers: GoogleAdsAdvertiserSearchAdvertiser[];
}

/**
 * Input for Google Ads Company Ads (google_ads.company_ads).
 */
export interface GoogleAdsCompanyAdsInput {
  /**
   * Advertiser ID. Provide either domain or advertiserId.
   */
  advertiserId?: string;
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor.
   */
  cursor?: string;
  /**
   * Company domain (e.g. "lululemon.com"). Provide either domain or advertiserId.
   */
  domain?: string;
  /**
   * Only return ads first shown on or before this date, format YYYY-MM-DD (e.g. 2026-10-31).
   */
  endDate?: string;
  /**
   * Ad format filter.
   * One of: text, image, video.
   */
  format?: "text" | "image" | "video";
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
   * Platform filter.
   * One of: google_maps, google_play, google_search, google_shopping, youtube.
   */
  platform?:
    | "google_maps"
    | "google_play"
    | "google_search"
    | "google_shopping"
    | "youtube";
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
   * Two-letter country code to scope results (e.g. "US", "AU").
   */
  region?: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Only return ads first shown on or after this date, format YYYY-MM-DD (e.g. 2024-01-01).
   */
  startDate?: string;
  /**
   * Search topic. "political" requires a region.
   * One of: all, political.
   */
  topic?: "all" | "political";
}

export interface GoogleAdsCompanyAdsAd {
  /**
   * Populated whenever the provider has data for the entity.
   */
  adUrl: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  advertiserId: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  advertiserName: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  creativeId: string;
  /**
   * Registrable domain the ad links to.
   */
  domain?: string;
  /**
   * ISO 8601 date.
   */
  firstShown: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  format: string;
  imageUrl: string;
  /**
   * ISO 8601 date.
   */
  lastShown: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Google Ads Company Ads (google_ads.company_ads).
 */
export interface GoogleAdsCompanyAdsData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  ads: GoogleAdsCompanyAdsAd[];
  /**
   * Estimated total number of ads.
   */
  adsEstimate: number;
  /**
   * Opaque cursor for the next page of ads, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
}

/**
 * Input for Google Ads Transparency (google_ads.search).
 */
export interface GoogleAdsSearchInput {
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
   * A Google Ads Transparency Center URL for a selected advertiser or domain (e.g. https://adstransparency.google.com/advertiser/AR01614014350098432001?region=US).
   */
  url: string;
}

export interface GoogleAdsSearchItem {
  /**
   * Advertiser display name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  advertiser?: string;
  /**
   * Google Ads advertiser identifier.
   */
  advertiserId?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the ad was first shown.
   */
  firstShownUtc?: number;
  /**
   * Ad format, e.g. TEXT, IMAGE, VIDEO.
   */
  format?: string;
  /**
   * Google Ads creative identifier. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the ad was last shown.
   */
  lastShownUtc?: number;
  /**
   * Number of days the ad has been served.
   */
  numServedDays?: number;
  /**
   * URL to a rendered preview of the creative.
   */
  previewUrl?: string;
  /**
   * Ads Transparency Center URL for the creative. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Creative variations for the ad, each with image, headline, and body text where present.
   */
  variations?: GoogleAdsSearchVariation[];
  [extra: string]: unknown;
}

export interface GoogleAdsSearchVariation {
  /**
   * Creative headline text.
   */
  headline?: string;
  /**
   * Creative image URL.
   */
  imageUrl?: string;
  /**
   * Creative body/description text.
   */
  text?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Google Ads Transparency (google_ads.search).
 */
export interface GoogleAdsSearchData {
  /**
   * Ad records from the Transparency Center: advertiser, ad format, creative details, preview URL, and first/last shown dates. Populated whenever the provider has data for the entity.
   */
  items: GoogleAdsSearchItem[];
}

/**
 * Typed methods for the google_ads platform. Attached to the AnyAPI client as
 * `client.googleAds`.
 */
export class GoogleAdsNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Google Ads Ad Details
   *
   * Look up a single Google Ads Transparency Center creative by URL and get its format, run dates, impression range, regions, and creative variations as clean JSON.
   *
   * @example
   * const res = await client.googleAds.adDetails({ url: "https://adstransparency.google.com/advertiser/AR13309761427309854721/creative/CR00826878176251609089" });
   */
  adDetails(
    input: GoogleAdsAdDetailsInput,
    options?: RequestOptions,
  ): Promise<RunResult<GoogleAdsAdDetailsData>> {
    return this._core.run("google_ads.ad_details", input, options);
  }

  /**
   * Google Ads Advertiser Search
   *
   * Search the Google Ads Transparency Center for advertisers by keyword and get matching advertiser IDs, regions, and estimated ad counts as clean JSON.
   *
   * @example
   * const res = await client.googleAds.advertiserSearch({ query: "lululemon" });
   */
  advertiserSearch(
    input: GoogleAdsAdvertiserSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<GoogleAdsAdvertiserSearchData>> {
    return this._core.run("google_ads.advertiser_search", input, options);
  }

  /**
   * Google Ads Company Ads
   *
   * List the ads a company is running from the Google Ads Transparency Center by domain or advertiser ID (creative ID, format, ad URL, and first/last shown dates) with cursor pagination.
   *
   * @example
   * const res = await client.googleAds.companyAds({ domain: "lululemon.com" });
   */
  companyAds(
    input: GoogleAdsCompanyAdsInput,
    options?: RequestOptions,
  ): Promise<RunResult<GoogleAdsCompanyAdsData>> {
    return this._core.run("google_ads.company_ads", input, options);
  }

  /**
   * Iterate every result of Google Ads Company Ads across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterCompanyAds(
    input: GoogleAdsCompanyAdsInput,
    options?: RequestOptions,
  ): Paginator<GoogleAdsCompanyAdsAd, RunResult<GoogleAdsCompanyAdsData>> {
    return paginate<GoogleAdsCompanyAdsAd, RunResult<GoogleAdsCompanyAdsData>>(
      this._core,
      "google_ads.company_ads",
      input as unknown as Record<string, unknown>,
      "ads",
      false,
      options,
    );
  }

  /**
   * Google Ads Transparency
   *
   * Pull the ads an advertiser is running from the Google Ads Transparency Center (creative details, formats, run dates, and headline and text where Google publishes them) as clean JSON. Each ad's detail page is read, so a 20-ad call can take a minute or more; many text ads come back only as an image of the ad.
   *
   * @example
   * const res = await client.googleAds.search({ url: "https://adstransparency.google.com/?region=US&domain=nike.com", limit: 3 });
   */
  search(
    input: GoogleAdsSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<GoogleAdsSearchData>> {
    return this._core.run("google_ads.search", input, options);
  }
}
