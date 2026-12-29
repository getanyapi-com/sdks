// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for Trustpilot Company (trustpilot.company).
 */
export interface TrustpilotCompanyInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * The company's website domain or its Trustpilot review-page URL (e.g. stripe.com or https://www.trustpilot.com/review/stripe.com).
   */
  company: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `phone`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be null on a company that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "address"
    | "city"
    | "claimedUtc"
    | "closed"
    | "country"
    | "email"
    | "id"
    | "phone"
    | "postalCode"
    | "ratingDistribution"
    | "reviewCountLast12Months"
    | "website"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * The `data` payload of Trustpilot Company (trustpilot.company).
 */
export interface TrustpilotCompanyData {
  /**
   * Street address, or null when not given or the source does not report it.
   */
  address?: string | null;
  /**
   * Trustpilot categories the company is listed in, or null when not given.
   */
  categories?: string[] | null;
  /**
   * City, or null when not given or the source does not report it.
   */
  city?: string | null;
  /**
   * Whether the company has claimed its Trustpilot page, or null when not given.
   */
  claimed?: boolean | null;
  /**
   * When the page was claimed. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Null when not claimed or the source does not report it.
   */
  claimedUtc?: number | null;
  /**
   * Whether Trustpilot marks the business closed, or null when the source does not report it.
   */
  closed?: boolean | null;
  /**
   * ISO 3166-1 alpha-2 country code, or null when not given or the source does not report it.
   */
  country?: string | null;
  /**
   * The domain Trustpilot files the company under. Populated whenever the provider has data for the entity.
   */
  domain: string;
  /**
   * Contact email or contact page the company lists, or null when not given or the source does not report it.
   */
  email?: string | null;
  /**
   * Trustpilot business unit id, or null when the source does not report it.
   */
  id?: string | null;
  /**
   * Company name as Trustpilot shows it. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Contact phone, or null when not given or the source does not report it.
   */
  phone?: string | null;
  /**
   * Postal code, or null when not given or the source does not report it.
   */
  postalCode?: string | null;
  /**
   * Number of reviews at each star rating, or null when the source does not report it.
   */
  ratingDistribution?: {
    /**
     * 5-star reviews.
     */
    fiveStar?: number | null;
    /**
     * 4-star reviews.
     */
    fourStar?: number | null;
    /**
     * 1-star reviews.
     */
    oneStar?: number | null;
    /**
     * 3-star reviews.
     */
    threeStar?: number | null;
    /**
     * 2-star reviews.
     */
    twoStar?: number | null;
  } | null;
  /**
   * Total Trustpilot reviews, or null when not given.
   */
  reviewCount?: number | null;
  /**
   * Reviews in the last 12 months, or null when the source does not report it.
   */
  reviewCountLast12Months?: number | null;
  /**
   * Star rating shown, rounded to the half star, or null when the company has none.
   */
  stars?: number | null;
  /**
   * TrustScore from 1 to 5, or null when the company has none.
   */
  trustScore?: number | null;
  /**
   * Trustpilot review page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Company website, or null when not given or the source does not report it.
   */
  website?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for Trustpilot Reviews (trustpilot.reviews).
 */
export interface TrustpilotReviewsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Brand name or Trustpilot review-page URL to fetch reviews for (e.g. nike or https://www.trustpilot.com/review/nike.com).
   */
  company: string;
  /**
   * Only return reviews from reviewers in these ISO 3166-1 alpha-2 countries (e.g. ["US", "GB"]). Omit this field for all countries and to stay on the cheapest price; a country filter routes to the dearest source.
   */
  countries?: string[];
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Only return reviews in these ISO 639-1 languages (e.g. ["en", "de"]). Omit this field for all languages and to stay on the cheapest price; a language filter routes to the dearest source.
   */
  languages?: string[];
  /**
   * Maximum number of results to return (1-200, default 200). Trustpilot serves at most 200 reviews per company.
   * Range: minimum 1, maximum 200.
   * Default: 200.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `avatarUrl`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a review whose reviewer has no photo.
   */
  requireFields?: ("avatarUrl" | (string & {}))[];
  /**
   * Review ordering: auto, relevancy, or recent (e.g. recent).
   * One of: auto, relevancy, recent.
   * Default: auto.
   */
  sortBy?: "auto" | "relevancy" | "recent";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Limit reviews to a single star rating from 1 to 5 (e.g. 5).
   */
  stars?: string;
  /**
   * Only return reviews on or after this date, inclusive, in YYYY-MM-DD format (e.g. 2026-01-01). Omit this field to stay on the cheapest price; a date floor routes to the dearest source.
   */
  startDate?: string;
  /**
   * Set true to return only verified reviews (e.g. true). Omit this field, or send false, to stay on the cheapest price; true routes to a dearer source.
   * Default: false.
   */
  verifiedOnly?: boolean;
}

export interface TrustpilotReviewsItem {
  /**
   * Display name of the reviewer.
   */
  author?: string;
  /**
   * Two-letter country code of the reviewer.
   */
  authorCountry?: string;
  /**
   * URL of the reviewer's avatar image, or null when the reviewer has no photo.
   */
  avatarUrl?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Language code of the review text, e.g. en.
   */
  language?: string;
  /**
   * The company's public reply to the review. Absent when the company has not replied.
   */
  ownerResponseText?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the company replied; absent when it has not.
   */
  ownerResponseUtc?: number;
  /**
   * Star rating (1-5).
   */
  rating: number;
  /**
   * Number of reviews the reviewer has written on Trustpilot.
   */
  reviewerReviewsCount?: number;
  /**
   * Review body text. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Review title or headline. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  title?: string;
  /**
   * Canonical review URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  /**
   * Whether the reviewer is verified.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Trustpilot Reviews (trustpilot.reviews).
 */
export interface TrustpilotReviewsData {
  /**
   * Review records: star rating, review title and text, date, reviewer name and country, and company reply when present. Populated whenever the provider has data for the entity.
   */
  items: TrustpilotReviewsItem[];
}

/**
 * Input for Trustpilot Search (trustpilot.search).
 */
export interface TrustpilotSearchInput {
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
   * Page of results, 10 to a page, counting from 1; omit for the first page.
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
   * Company name or keyword to search for (e.g. coffee).
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * One company on Trustpilot that matches the search.
 */
export interface TrustpilotSearchItem {
  /**
   * Trustpilot categories the company is listed in, or null when not given.
   */
  categories?: string[] | null;
  /**
   * City, or null when not given.
   */
  city?: string | null;
  /**
   * Country name, or null when not given.
   */
  country?: string | null;
  /**
   * The domain Trustpilot files the company under; pass it to trustpilot.company or trustpilot.reviews. Populated whenever the provider has data for the entity.
   */
  domain: string;
  /**
   * Contact email, or null when not given.
   */
  email?: string | null;
  /**
   * Trustpilot business unit id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Company logo URL, or null when there is none.
   */
  image?: string | null;
  /**
   * Company name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Contact phone, or null when not given.
   */
  phone?: string | null;
  /**
   * Total Trustpilot reviews, or null when not given.
   */
  reviewCount?: number | null;
  /**
   * Star rating shown, or null when the company has none.
   */
  stars?: number | null;
  /**
   * TrustScore from 1 to 5, or null when the company has none.
   */
  trustScore?: number | null;
  /**
   * Trustpilot review page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Company website, or null when not given.
   */
  website?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Trustpilot Search (trustpilot.search).
 */
export interface TrustpilotSearchData {
  /**
   * True when another page of results follows this one (request it with page + 1), or null when not reported.
   */
  hasMore: boolean | null;
  /**
   * Matching companies on this page, in Trustpilot's order. Populated whenever the provider has data for the entity.
   */
  items: TrustpilotSearchItem[];
}

/**
 * Typed methods for the trustpilot platform. Attached to the AnyAPI client as
 * `client.trustpilot`.
 */
export class TrustpilotNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Trustpilot Company
   *
   * Fetch a company's Trustpilot page by domain or URL: TrustScore, star rating, total and last-12-months review counts, the count at each star, categories, contact details and whether the page is claimed.
   *
   * @example
   * const res = await client.trustpilot.company({ company: "stripe.com" });
   */
  company(
    input: TrustpilotCompanyInput,
    options?: RequestOptions,
  ): Promise<RunResult<TrustpilotCompanyData>> {
    return this._core.run("trustpilot.company", input, options);
  }

  /**
   * Trustpilot Reviews
   *
   * Pull Trustpilot reviews for any company by brand name: star ratings, review text, dates, and reviewer details as clean JSON.
   *
   * @example
   * const res = await client.trustpilot.reviews({ company: "stripe.com", limit: 3 });
   */
  reviews(
    input: TrustpilotReviewsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TrustpilotReviewsData>> {
    return this._core.run("trustpilot.reviews", input, options);
  }

  /**
   * Trustpilot Search
   *
   * Search Trustpilot for companies by name or keyword and get each match's domain, TrustScore, star rating, review count, categories and contact details, 10 to a page. Page by number with page.
   *
   * @example
   * const res = await client.trustpilot.search({ query: "coffee" });
   */
  search(
    input: TrustpilotSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<TrustpilotSearchData>> {
    return this._core.run("trustpilot.search", input, options);
  }
}
