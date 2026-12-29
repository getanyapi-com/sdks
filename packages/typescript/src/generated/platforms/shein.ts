// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for Shein Product (shein.product).
 */
export interface SheinProductInput {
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
   * Shein product id (goods_id), the number at the end of the product URL (https://us.shein.com/<name>-p-<id>.html), e.g. 462679564. The Shein Search SKU returns it as productId.
   */
  productId: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface SheinProductItem {
  /**
   * Shein category name, or null when not shown.
   */
  category?: string | null;
  /**
   * Price currency code, e.g. "USD". Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  currency?: string | null;
  /**
   * Primary product image URL, or null when the listing shows none. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string | null;
  /**
   * All product image URLs, primary first.
   */
  images: string[];
  /**
   * Whether any size is in stock, or null when not shown.
   */
  inStock?: boolean | null;
  /**
   * Price before the current discount, or null when not shown.
   */
  originalPrice?: number | null;
  /**
   * Current price in USD, or null when the price could not be verified. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  price?: number | null;
  /**
   * Shein product id (goods_id). Populated whenever the provider has data for the entity.
   */
  productId: string;
  /**
   * Units in stock across all sizes, or null when not shown. Shein caps the per-size count it shows, so this is a lower bound.
   */
  quantityAvailable?: number | null;
  /**
   * Every size the product is offered in, with its stock.
   */
  sizes: SheinProductSize[];
  /**
   * Product attributes as name and value pairs, e.g. Material: Polyester.
   */
  specifications: SheinProductSpecification[];
  /**
   * Name of the Shein store selling the product, or null when not shown.
   */
  storeName?: string | null;
  /**
   * Product title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Shein product page URL with tracking query parameters removed. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Product video URL, or null when the listing has none.
   */
  video?: string | null;
  [extra: string]: unknown;
}

export interface SheinProductSize {
  /**
   * Whether this size is in stock, or null when not shown.
   */
  inStock?: boolean | null;
  /**
   * Price of this size before the discount, or null when not shown.
   */
  originalPrice?: number | null;
  /**
   * Price of this size, or null when Shein shows no separate price for it (the product price applies).
   */
  price?: number | null;
  /**
   * Units of this size in stock, or null when not shown. Shein caps the count it shows, so a large number is a lower bound.
   */
  quantityAvailable?: number | null;
  /**
   * Size label, e.g. "M".
   */
  size: string;
  /**
   * Shein SKU code for this size, or null when not shown.
   */
  skuId?: string | null;
  [extra: string]: unknown;
}

export interface SheinProductSpecification {
  /**
   * Attribute name.
   */
  name?: string;
  /**
   * Attribute value.
   */
  value?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Shein Product (shein.product).
 */
export interface SheinProductData {
  /**
   * Product detail records (one per requested product). Populated whenever the provider has data for the entity.
   */
  items: SheinProductItem[];
}

/**
 * Input for Shein Search (shein.search).
 */
export interface SheinSearchInput {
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
   * 1-based results page of up to 100 products. An empty page means the list has ended. Each page is billed as one request.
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
   * Search keywords, e.g. "summer dress".
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface SheinSearchItem {
  /**
   * Brand name, or null when the product has none.
   */
  brand?: string | null;
  /**
   * Shein category name, e.g. "Women Long Dresses", or null when not shown.
   */
  category?: string | null;
  /**
   * Price currency code, e.g. "USD", or null when no price is shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  currency?: string | null;
  /**
   * Primary product image URL, or null when the card shows none. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string | null;
  /**
   * Every product image URL the card carries; empty when the card shows none.
   */
  images: string[];
  /**
   * Whether the product is in stock, or null when not shown.
   */
  inStock?: boolean | null;
  /**
   * Price before the current discount, or null when not shown.
   */
  originalPrice?: number | null;
  /**
   * Current price in USD as the listing shows it to one shopper session, or null when the price could not be verified. Shein runs price tests, so another session can see a different promotional price. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  price?: number | null;
  /**
   * Shein product id (goods_id), the number in the product URL; pass it to the Shein Product SKU. Populated whenever the provider has data for the entity.
   */
  productId: string;
  /**
   * Average customer rating, 0-5, or null when the product is unrated.
   */
  rating?: number | null;
  /**
   * Number of customer reviews, or null when not shown.
   */
  reviewsCount?: number | null;
  /**
   * Product title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Shein product page URL with tracking query parameters removed. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Shein Search (shein.search).
 */
export interface SheinSearchData {
  /**
   * True when a further page exists, or null when the serving source does not say.
   */
  hasMore?: boolean | null;
  /**
   * Matching Shein product cards for the requested page. Populated whenever the provider has data for the entity.
   */
  items: SheinSearchItem[];
  /**
   * Total products Shein reports for the search, or null when not reported. It can exceed what the pages return.
   */
  totalResults?: number | null;
}

/**
 * Typed methods for the shein platform. Attached to the AnyAPI client as
 * `client.shein`.
 */
export class SheinNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Shein Product
   *
   * Look up one Shein product by id in the US store and get its price, original price, stock, sizes with stock, attributes, store, category and images in one normalized response.
   *
   * @example
   * const res = await client.shein.product({ productId: "462679564" });
   */
  product(
    input: SheinProductInput,
    options?: RequestOptions,
  ): Promise<RunResult<SheinProductData>> {
    return this._core.run("shein.product", input, options);
  }

  /**
   * Shein Search
   *
   * Search the Shein US store by keyword and get title, price, original price, stock, rating, review count, category and image for each product in one normalized response.
   *
   * @example
   * const res = await client.shein.search({ query: "summer dress" });
   */
  search(
    input: SheinSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<SheinSearchData>> {
    return this._core.run("shein.search", input, options);
  }
}
