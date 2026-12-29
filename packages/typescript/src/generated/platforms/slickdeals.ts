// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for Slickdeals Deal (slickdeals.deal).
 */
export interface SlickdealsDealInput {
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
   * Slickdeals deal page URL, e.g. https://slickdeals.net/f/20177112-lg-55-c6-series-oled-evo-ai-4k-smart-webos-tv-2026-best-buy-amazon-999-99.
   */
  url: string;
}

export interface SlickdealsDealItem {
  /**
   * Amazon ASIN of the product when the deal links to Amazon, or null otherwise.
   */
  asin?: string | null;
  /**
   * Username of the member who posted the deal, or null when not shown.
   */
  author?: string | null;
  /**
   * Brand Slickdeals files the deal under, or null when none.
   */
  brand?: string | null;
  /**
   * Slickdeals category, e.g. "4K TVs", or null when none.
   */
  category?: string | null;
  /**
   * Number of comments on the deal, or null when not reported.
   */
  commentsCount?: number | null;
  /**
   * Coupon code the deal needs, or null when it needs none.
   */
  couponCode?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the deal was posted; null when not reported. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number | null;
  /**
   * Price currency code, e.g. "USD", or null when no price is posted.
   */
  currency?: string | null;
  /**
   * Slickdeals deal id. Populated whenever the provider has data for the entity.
   */
  dealId: string;
  /**
   * Slickdeals' "Get Deal" link, which redirects to the store's offer, or null when the deal has none.
   */
  dealLink?: string | null;
  /**
   * Deal description as posted, or null when it has none.
   */
  description?: string | null;
  /**
   * Primary deal image URL.
   */
  image?: string;
  /**
   * Deal image URLs.
   */
  images?: string[];
  /**
   * True when the community marked the deal expired, or null when not reported.
   */
  isExpired?: boolean | null;
  /**
   * List price the deal compares against, or null when not posted.
   */
  listPrice?: number | null;
  /**
   * Deal price in USD, or null when the deal has no numeric price.
   */
  price?: number | null;
  /**
   * True when the price is a starting ("from") price, false when it is the price, or null when not reported.
   */
  priceIsFrom?: boolean | null;
  /**
   * How Slickdeals qualifies the price, e.g. "fixed" for a plain price, or null when the deal has no numeric price.
   */
  priceType?: string | null;
  /**
   * Net community thumbs score, or null when not reported.
   */
  score?: number | null;
  /**
   * Store selling the deal, e.g. "Best Buy", or null when not posted.
   */
  store?: string | null;
  /**
   * Deal title as posted. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Slickdeals deal page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Number of views of the deal, or null when not reported.
   */
  viewsCount?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Slickdeals Deal (slickdeals.deal).
 */
export interface SlickdealsDealData {
  /**
   * Deal detail records (one per requested deal URL). Populated whenever the provider has data for the entity.
   */
  items: SlickdealsDealItem[];
}

/**
 * Input for Slickdeals Search (slickdeals.search).
 */
export interface SlickdealsSearchInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional; true leaves out deals the community marked expired.
   */
  hideExpired?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional maximum deal price in USD; deals without a numeric price are left out.
   * Range: minimum 0.
   */
  maxPrice?: number;
  /**
   * Optional; keep only deals at least this many percent off the list price, e.g. 50.
   * Range: minimum 1, maximum 99.
   */
  minDiscount?: number;
  /**
   * Optional minimum deal price in USD; deals without a numeric price are left out.
   * Range: minimum 0.
   */
  minPrice?: number;
  /**
   * 1-based page of 40 deals; Slickdeals stops at page 25. Each page is billed as one request.
   * Range: minimum 1, maximum 25.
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
   * Search keywords, e.g. "airpods" or "laptop".
   */
  query: string;
  /**
   * Result order; omit for Slickdeals' relevance order (e.g. new for the most recently posted deals first).
   * One of: best_match, new, popular, price_low, price_high.
   */
  sort?: "best_match" | "new" | "popular" | "price_low" | "price_high";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface SlickdealsSearchItem {
  /**
   * Username of the member who posted the deal, or null when not shown.
   */
  author?: string | null;
  /**
   * Number of comments on the deal, or null when not reported.
   */
  commentsCount?: number | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the deal was posted; null when not reported. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number | null;
  /**
   * Price currency code, e.g. "USD", or null when no price is posted.
   */
  currency?: string | null;
  /**
   * Slickdeals deal id; use the deal URL with the Slickdeals Deal SKU. Populated whenever the provider has data for the entity.
   */
  dealId: string;
  /**
   * Percent off the list price, e.g. 21.9, or null when no list price is posted.
   */
  discountPercent?: number | null;
  /**
   * Deal thumbnail image URL.
   */
  image?: string;
  /**
   * True when the community marked the deal expired, or null when not reported.
   */
  isExpired?: boolean | null;
  /**
   * List price the deal compares against, or null when not posted.
   */
  listPrice?: number | null;
  /**
   * Deal price in USD, or null when the deal has no numeric price.
   */
  price?: number | null;
  /**
   * True when the price is a starting ("from") price, false when it is the price, or null when not reported.
   */
  priceIsFrom?: boolean | null;
  /**
   * How Slickdeals qualifies the price, e.g. "fixed" for a plain price, or null when the deal has no numeric price.
   */
  priceType?: string | null;
  /**
   * Net community thumbs score, or null when not reported.
   */
  score?: number | null;
  /**
   * Store selling the deal, e.g. "Amazon", or null when not posted.
   */
  store?: string | null;
  /**
   * Deal title as posted. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Slickdeals deal page URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  /**
   * Number of views of the deal, or null when not reported.
   */
  viewsCount?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Slickdeals Search (slickdeals.search).
 */
export interface SlickdealsSearchData {
  /**
   * True when another page of deals follows this one (request it with page + 1), or null when not reported.
   */
  hasMore?: boolean | null;
  /**
   * Matching Slickdeals deal records for the requested page. Populated whenever the provider has data for the entity.
   */
  items: SlickdealsSearchItem[];
  /**
   * Total number of matching deals Slickdeals reports (it stops counting at 1000), or null when not reported.
   */
  totalResults?: number | null;
}

/**
 * Typed methods for the slickdeals platform. Attached to the AnyAPI client as
 * `client.slickdeals`.
 */
export class SlickdealsNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Slickdeals Deal
   *
   * Fetch one Slickdeals deal by URL and get title, price, list price, store, coupon code, score, views, comments, and description in one normalized response.
   *
   * @example
   * const res = await client.slickdeals.deal({ url: "https://slickdeals.net/f/20177112-lg-55-c6-series-oled-evo-ai-4k-smart-webos-tv-2026-best-buy-amazon-999-99" });
   */
  deal(
    input: SlickdealsDealInput,
    options?: RequestOptions,
  ): Promise<RunResult<SlickdealsDealData>> {
    return this._core.run("slickdeals.deal", input, options);
  }

  /**
   * Slickdeals Search
   *
   * Search Slickdeals deals by keyword with optional sort, price, discount, and page filters and get title, price, list price, store, score, and comment count for each deal in one normalized response.
   *
   * @example
   * const res = await client.slickdeals.search({ query: "airpods" });
   */
  search(
    input: SlickdealsSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<SlickdealsSearchData>> {
    return this._core.run("slickdeals.search", input, options);
  }
}
