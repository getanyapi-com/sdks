// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for Sam's Club Product (samsclub.product).
 */
export interface SamsclubProductInput {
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
   * Sam's Club product page URL, e.g. https://www.samsclub.com/ip/Bounty-Select-A-Size-2-Ply-Paper-Towels-12-Rolls-110-sheets-roll/18040450426. Prices and stock are those of Sam's Club's default club.
   */
  url: string;
}

export interface SamsclubProductItem {
  /**
   * Stock status as Sam's Club reports it, e.g. "IN_STOCK", or null when not reported.
   */
  availability?: string | null;
  /**
   * Brand name, or null when not reported.
   */
  brand?: string | null;
  /**
   * Name of the Sam's Club location the price and stock come from, e.g. "Dallas Sam's Club", or null when not reported.
   */
  clubName?: string | null;
  /**
   * Price currency code, e.g. "USD", or null when no price is shown.
   */
  currency?: string | null;
  /**
   * Product description text, or null when the listing has none.
   */
  description?: string | null;
  /**
   * Key facts Sam's Club highlights on the product page.
   */
  highlights?: SamsclubProductHighlight[];
  /**
   * Primary product image URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * All product image URLs, primary first.
   */
  images?: string[];
  /**
   * Sam's Club item id. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  itemId?: string;
  /**
   * Price before Instant Savings, or null when the product is not discounted.
   */
  listPrice?: number | null;
  /**
   * Most units one member may buy, or null when no limit is shown.
   */
  memberLimit?: number | null;
  /**
   * Manufacturer model number, or null when not reported.
   */
  model?: string | null;
  /**
   * Most units one order may contain, or null when no limit is shown.
   */
  orderLimit?: number | null;
  /**
   * Current member price in USD, or null when no price is shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  price?: number | null;
  /**
   * Average customer rating, 0-5, or null when the product is unrated.
   */
  rating?: number | null;
  /**
   * Number of reviews at each star rating, keyed "1" through "5".
   */
  ratingDistribution?: {
    /**
     * Number of 1-star reviews.
     */
    "1"?: number | null;
    /**
     * Number of 2-star reviews.
     */
    "2"?: number | null;
    /**
     * Number of 3-star reviews.
     */
    "3"?: number | null;
    /**
     * Number of 4-star reviews.
     */
    "4"?: number | null;
    /**
     * Number of 5-star reviews.
     */
    "5"?: number | null;
  };
  /**
   * Number of customer reviews, or null when the product has none.
   */
  reviewsCount?: number | null;
  /**
   * Product title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Unit price as Sam's Club shows it, e.g. "$0.04/sft", or null when not shown.
   */
  unitPrice?: string | null;
  /**
   * Universal Product Code, or null when not reported.
   */
  upc?: string | null;
  /**
   * Sam's Club product page URL with tracking query parameters removed. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

export interface SamsclubProductHighlight {
  /**
   * Highlight name, e.g. "Brand".
   */
  label?: string | null;
  /**
   * Highlight value, e.g. "Bounty".
   */
  value?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Sam's Club Product (samsclub.product).
 */
export interface SamsclubProductData {
  /**
   * Product detail records (one per requested product URL). Populated whenever the provider has data for the entity.
   */
  items: SamsclubProductItem[];
}

/**
 * Input for Sam's Club Search (samsclub.search).
 */
export interface SamsclubSearchInput {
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
   * Optional maximum member price in USD.
   * Range: minimum 0.
   */
  maxPrice?: number;
  /**
   * Optional minimum member price in USD.
   * Range: minimum 0.
   */
  minPrice?: number;
  /**
   * 1-based results page of about 40 to 50 products. Each page is billed as one request.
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
   * Search keywords, e.g. "paper towels" or "tv".
   */
  query: string;
  /**
   * Result sort order; omit for Sam's Club's Best Match (e.g. price_low sorts by lowest price first).
   * One of: best_match, price_low, price_high.
   */
  sort?: "best_match" | "price_low" | "price_high";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface SamsclubSearchItem {
  /**
   * Stock status as Sam's Club reports it, e.g. "IN_STOCK", or null when not reported.
   */
  availability?: string | null;
  /**
   * Price currency code, e.g. "USD", or null when no price is shown.
   */
  currency?: string | null;
  /**
   * Ways the item can be fulfilled at the pickup club, e.g. "PICKUP", "DELIVERY", "SHIPPING"; empty when none is offered.
   */
  fulfillment?: string[];
  /**
   * Primary product image URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * Sam's Club item id, the number at the end of a samsclub.com/ip/ URL; use the product URL with the Sam's Club Product SKU. Populated whenever the provider has data for the entity.
   */
  itemId: string;
  /**
   * Price before Instant Savings, or null when the product is not discounted.
   */
  listPrice?: number | null;
  /**
   * Id of the Sam's Club location whose stock and fulfillment the result reflects, or null when not reported.
   */
  pickupClubId?: string | null;
  /**
   * 1-based organic position of the result in this page.
   */
  position?: number | null;
  /**
   * Current member price in USD, or null when the result shows no price. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  price?: number | null;
  /**
   * Promotion labels shown on the result, e.g. "$40 off" or "Sam's Cash Offer"; empty when none.
   */
  promotions?: string[];
  /**
   * Average customer rating, 0-5, or null when the product is unrated.
   */
  rating?: number | null;
  /**
   * Number of customer reviews, or null when the product has none.
   */
  reviewsCount?: number | null;
  /**
   * Product title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Sam's Club product page URL with tracking query parameters removed. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Sam's Club Search (samsclub.search).
 */
export interface SamsclubSearchData {
  /**
   * True when another page of results follows this one (request it with page + 1), or null when not reported.
   */
  hasMore?: boolean | null;
  /**
   * Matching Sam's Club product records for the requested page, sponsored tiles left out. Prices are those of Sam's Club's default club. Populated whenever the provider has data for the entity.
   */
  items: SamsclubSearchItem[];
  /**
   * Number of organic products Sam's Club returns for the query (sponsored tiles are left out), or null when not reported.
   */
  totalResults?: number | null;
  /**
   * True when totalResults is an exact count, false when it is an estimate, or null when not reported.
   */
  totalResultsExact?: boolean | null;
}

/**
 * Typed methods for the samsclub platform. Attached to the AnyAPI client as
 * `client.samsclub`.
 */
export class SamsclubNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Sam's Club Product
   *
   * Fetch a SamsClub.com product by URL and get title, member price, stock, brand, model, UPC, rating, description, and images in one normalized response.
   *
   * @example
   * const res = await client.samsclub.product({ url: "https://www.samsclub.com/ip/Bounty-Select-A-Size-2-Ply-Paper-Towels-12-Rolls-110-sheets-roll/18040450426" });
   */
  product(
    input: SamsclubProductInput,
    options?: RequestOptions,
  ): Promise<RunResult<SamsclubProductData>> {
    return this._core.run("samsclub.product", input, options);
  }

  /**
   * Sam's Club Search
   *
   * Search SamsClub.com by keyword with optional sort, price-range, and page filters and get title, member price, stock, and rating for each product in one normalized response.
   *
   * @example
   * const res = await client.samsclub.search({ query: "paper towels" });
   */
  search(
    input: SamsclubSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<SamsclubSearchData>> {
    return this._core.run("samsclub.search", input, options);
  }
}
