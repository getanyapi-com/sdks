// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for Yelp Business (yelp.business).
 */
export interface YelpBusinessInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Yelp business URL or alias (e.g. https://www.yelp.com/biz/gary-danko-san-francisco or gary-danko-san-francisco).
   */
  business: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `closed`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be null on a business that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("claimed" | "closed" | "rating" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * One weekday's opening hours.
 */
export interface YelpBusinessHour {
  /**
   * Three-letter weekday, for example Mon.
   */
  day: string;
  /**
   * Hours that day as Yelp shows them, for example "5:00 PM - 10:00 PM" or "Closed".
   */
  hours: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Yelp Business (yelp.business).
 */
export interface YelpBusinessData {
  /**
   * Full address as the source formats it (one source separates lines with newlines), or null when not given.
   */
  address?: string | null;
  /**
   * Yelp business alias, as in yelp.com/biz/<alias>. Populated whenever the provider has data for the entity.
   */
  alias: string;
  /**
   * Yelp category titles, or null when not given.
   */
  categories?: string[] | null;
  /**
   * Whether the owner has claimed the page, or null when the source does not report it.
   */
  claimed?: boolean | null;
  /**
   * Whether Yelp marks the business closed, or null when the source does not report it.
   */
  closed?: boolean | null;
  /**
   * Opening hours by weekday, or null when Yelp shows none.
   */
  hours?: YelpBusinessHour[] | null;
  /**
   * Yelp business id (encid). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Business name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Phone number, or null when not given.
   */
  phone?: string | null;
  /**
   * Price level, from $ to $$$$, or null when Yelp shows none.
   */
  price?: string | null;
  /**
   * Average star rating out of 5, or null when it has none. One source rounds it to the half star; name rating in requireFields to get the unrounded value.
   */
  rating?: number | null;
  /**
   * Number of Yelp reviews, or null when not given.
   */
  reviewCount?: number | null;
  /**
   * Yelp business page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Business website, or null when not given.
   */
  website?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for Yelp Reviews (yelp.reviews).
 */
export interface YelpReviewsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Yelp's 22-character business id, e.g. DXwSYgiXqIVNdO9dazel6w. The Yelp Search SKU returns it as id. A business alias from the URL (pequods-pizza-chicago-3) is not accepted.
   */
  businessId: string;
  /**
   * Opaque cursor from a previous response's nextCursor; omit it for the first page.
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
   * Review order: relevance (Yelp's default), newest, oldest, highest (rating first) or lowest.
   * One of: relevance, newest, oldest, highest, lowest.
   * Default: relevance.
   */
  sort?: "relevance" | "newest" | "oldest" | "highest" | "lowest";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface YelpReviewsItem {
  /**
   * Reviewer display name, e.g. "Henry K.", or null when not shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  author?: string | null;
  /**
   * Number of Yelp friends the reviewer has, or null when not shown.
   */
  authorFriendCount?: number | null;
  /**
   * Yelp user id of the reviewer, or null when not shown.
   */
  authorId?: string | null;
  /**
   * Reviewer's home location, e.g. "Chicago, IL", or null when not shown.
   */
  authorLocation?: string | null;
  /**
   * Number of reviews the reviewer has written, or null when not shown.
   */
  authorReviewCount?: number | null;
  /**
   * Reviewer's Yelp profile URL, or null when not shown.
   */
  authorUrl?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number | null;
  /**
   * Review language code, e.g. "en", or null when not shown.
   */
  language?: string | null;
  /**
   * Star rating, 1-5. Populated whenever the provider has data for the entity.
   */
  rating: number;
  /**
   * Yelp review id. Populated whenever the provider has data for the entity.
   */
  reviewId: string;
  /**
   * Review text, or null when the review has none. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  text?: string | null;
  /**
   * Link to the review on Yelp, or null when not shown.
   */
  url?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Yelp Reviews (yelp.reviews).
 */
export interface YelpReviewsData {
  /**
   * Reviews on this page, in the requested order. A page holds 10 to 49 reviews depending on the source that serves it. Populated whenever the provider has data for the entity.
   */
  items: YelpReviewsItem[];
  /**
   * Cursor for the next page; pass it back as cursor. Null when there are no more pages.
   */
  nextCursor?: string | null;
  /**
   * Total reviews Yelp reports for the business in this view, or null when not reported.
   */
  totalResults?: number | null;
}

/**
 * Input for Yelp Search (yelp.search).
 */
export interface YelpSearchInput {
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
   * Maximum number of results to return (1 to 20, default 20).
   * Range: minimum 1, maximum 20.
   * Default: 20.
   */
  limit?: number;
  /**
   * City and state defining the search area (e.g. San Francisco, CA).
   */
  location: string;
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
   * Search term or category to look for (e.g. sushi).
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `is_closed` or `price`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a place that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "address2"
    | "address3"
    | "dialable_phone"
    | "is_closed"
    | "localized_phone"
    | "neighborhoods"
    | "photo_count"
    | "price"
    | "unrounded_avg_rating"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface YelpSearchItem {
  /**
   * Primary street address line.
   */
  address1?: string | null;
  /**
   * Secondary address line.
   */
  address2?: string | null;
  /**
   * Tertiary address line.
   */
  address3?: string | null;
  /**
   * URL slug for the business. Populated whenever the provider has data for the entity.
   */
  alias: string;
  /**
   * Rounded average star rating.
   */
  avg_rating?: number | null;
  /**
   * Business category tags.
   */
  categories?: YelpSearchCategorie[] | null;
  /**
   * City name.
   */
  city?: string | null;
  /**
   * ISO country code.
   */
  country?: string | null;
  /**
   * Dialable phone number.
   */
  dialable_phone?: string | null;
  /**
   * Stable Yelp business identifier. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Whether the business is permanently closed.
   */
  is_closed?: boolean | null;
  /**
   * Latitude of the business.
   */
  latitude?: number | null;
  /**
   * Formatted local phone number.
   */
  localized_phone?: string | null;
  /**
   * Localized price tier (e.g. $$).
   */
  localized_price?: string | null;
  /**
   * Longitude of the business.
   */
  longitude?: number | null;
  /**
   * Business display name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Neighborhood labels for the location.
   */
  neighborhoods?: string[] | null;
  /**
   * Raw phone number.
   */
  phone?: string | null;
  /**
   * Total photo count.
   */
  photo_count?: number | null;
  /**
   * Primary photo URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  photo_url?: string | null;
  /**
   * Numeric price tier.
   */
  price?: number | null;
  /**
   * Number of reviews.
   */
  review_count?: number | null;
  /**
   * State or region code.
   */
  state?: string | null;
  /**
   * Unrounded average star rating.
   */
  unrounded_avg_rating?: number | null;
  /**
   * Public Yelp business page URL.
   */
  url?: string;
  /**
   * Postal code.
   */
  zip?: string | null;
  [extra: string]: unknown;
}

export interface YelpSearchCategorie {
  [extra: string]: unknown;
}

/**
 * The `data` payload of Yelp Search (yelp.search).
 */
export interface YelpSearchData {
  /**
   * Business listing records: name, categories, rating, review count, address, and core business info. Populated whenever the provider has data for the entity.
   */
  items: YelpSearchItem[];
}

/**
 * Typed methods for the yelp platform. Attached to the AnyAPI client as
 * `client.yelp`.
 */
export class YelpNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Yelp Business
   *
   * Fetch a Yelp business page by URL or alias: star rating, review count, price level, categories, address, phone, website and opening hours.
   *
   * @example
   * const res = await client.yelp.business({ business: "https://www.yelp.com/biz/gary-danko-san-francisco" });
   */
  business(
    input: YelpBusinessInput,
    options?: RequestOptions,
  ): Promise<RunResult<YelpBusinessData>> {
    return this._core.run("yelp.business", input, options);
  }

  /**
   * Yelp Reviews
   *
   * Get a business's Yelp reviews by Yelp business id, a page at a time, with rating, text, date, language and reviewer name, location and review count in one normalized response.
   *
   * @example
   * const res = await client.yelp.reviews({ businessId: "DXwSYgiXqIVNdO9dazel6w" });
   */
  reviews(
    input: YelpReviewsInput,
    options?: RequestOptions,
  ): Promise<RunResult<YelpReviewsData>> {
    return this._core.run("yelp.reviews", input, options);
  }

  /**
   * Iterate every result of Yelp Reviews across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterReviews(
    input: YelpReviewsInput,
    options?: RequestOptions,
  ): Paginator<YelpReviewsItem, RunResult<YelpReviewsData>> {
    return paginate<YelpReviewsItem, RunResult<YelpReviewsData>>(
      this._core,
      "yelp.reviews",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * Yelp Search
   *
   * Search Yelp for businesses by keyword and location: up to 20 listings with ratings, categories, and core business info per request.
   *
   * @example
   * const res = await client.yelp.search({ location: "Chicago, IL", query: "pizza", limit: 20 });
   */
  search(
    input: YelpSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<YelpSearchData>> {
    return this._core.run("yelp.search", input, options);
  }
}
