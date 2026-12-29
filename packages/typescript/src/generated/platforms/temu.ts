// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for Temu Product (temu.product).
 */
export interface TemuProductInput {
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
   * Temu product id (goods_id), the goods_id in the product URL (https://www.temu.com/goods.html?goods_id=<id>), e.g. 607587797956228. The Temu Search SKU returns it as productId.
   */
  productId: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TemuProductItem {
  /**
   * Brand name, or null when the product has none.
   */
  brand?: string | null;
  /**
   * Price currency code, e.g. "USD". Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  currency?: string | null;
  /**
   * All product image URLs, primary first.
   */
  images: string[];
  /**
   * True when the product ships from a US warehouse, or null when not shown.
   */
  localWarehouse?: boolean | null;
  /**
   * High end of the price range Temu's storefront shows, or null when not shown. A variant can be priced higher; each variant's own price is in variants.
   */
  maxPrice?: number | null;
  /**
   * Headline price in USD, the low end of the price range Temu's storefront shows, or null when no price is shown. A variant can be priced lower; each variant's own price is in variants. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  price?: number | null;
  /**
   * Temu product id (goods_id). Populated whenever the provider has data for the entity.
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
   * Temu seller id, or null when not shown.
   */
  sellerId?: string | null;
  /**
   * Temu seller (store) name, or null when not shown.
   */
  sellerName?: string | null;
  /**
   * Units sold, from Temu's rounded figure (1.1K+ comes back as 1100); null when not shown.
   */
  soldCount?: number | null;
  /**
   * True when every variant is sold out, or null when not shown.
   */
  soldOut?: boolean | null;
  /**
   * Product attributes, each a name with one or more values, e.g. Main Material: TPU.
   */
  specifications: TemuProductSpecification[];
  /**
   * Product title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Temu product page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Variants (SKUs) of the product, each with its own price and stock. Every variant when variantsComplete is true; when it is false, only the one variant Temu's search listing shows.
   */
  variants: TemuProductVariant[];
  /**
   * True when variants lists every variant of the product. False when Temu's product page could not be read and the record was built from its search listing: variants then holds that listing's one variant, and stock, seller name and attributes are empty.
   */
  variantsComplete?: boolean | null;
  /**
   * Product video URLs; empty when the listing has none.
   */
  videos: string[];
  [extra: string]: unknown;
}

export interface TemuProductSpecification {
  /**
   * Attribute name.
   */
  name?: string;
  /**
   * Attribute values.
   */
  values?: string[];
  [extra: string]: unknown;
}

export interface TemuProductVariant {
  /**
   * The options that define this variant.
   */
  attributes: TemuProductAttribute[];
  /**
   * Image of this variant, or null when it has none.
   */
  image?: string | null;
  /**
   * Whether this variant can be bought, or null when not shown.
   */
  inStock?: boolean | null;
  /**
   * Price of this variant before the discount, or null when not shown.
   */
  originalPrice?: number | null;
  /**
   * Current price of this variant, or null when not shown.
   */
  price?: number | null;
  /**
   * Units of this variant in stock, or null when not shown.
   */
  quantityAvailable?: number | null;
  /**
   * Temu variant id.
   */
  skuId: string;
  [extra: string]: unknown;
}

export interface TemuProductAttribute {
  /**
   * Option name, e.g. Color.
   */
  name?: string;
  /**
   * Option value, e.g. Red.
   */
  value?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Temu Product (temu.product).
 */
export interface TemuProductData {
  /**
   * Product detail records (one per requested product). Populated whenever the provider has data for the entity.
   */
  items: TemuProductItem[];
}

/**
 * Input for Temu Search (temu.search).
 */
export interface TemuSearchInput {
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
   * 1-based results page of up to 40 products, 1 to 10. Each page is billed as one request.
   * Range: minimum 1, maximum 10.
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
   * Search keywords, e.g. "phone case".
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TemuSearchItem {
  /**
   * Brand name, or null when the product has none.
   */
  brand?: string | null;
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
   * True when the product ships from a US warehouse, or null when not shown.
   */
  localWarehouse?: boolean | null;
  /**
   * Price before the current discount, or null when not shown.
   */
  originalPrice?: number | null;
  /**
   * Current price in USD as the card shows it, or null when no price is shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  price?: number | null;
  /**
   * Temu product id (goods_id); pass it to the Temu Product SKU. Populated whenever the provider has data for the entity.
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
   * Temu id of the variant the card shows, or null when not shown.
   */
  skuId?: string | null;
  /**
   * Units sold, read from Temu's rounded label, so "1.1K+ sold" comes back as 1100; null when not shown.
   */
  soldCount?: number | null;
  /**
   * Product title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Temu product page URL (https://www.temu.com/goods.html?goods_id=<id>). Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Temu Search (temu.search).
 */
export interface TemuSearchData {
  /**
   * Matching Temu product cards for the requested page. Populated whenever the provider has data for the entity.
   */
  items: TemuSearchItem[];
  /**
   * The page number to request next, or null on the last page.
   */
  nextPage?: number | null;
}

/**
 * Typed methods for the temu platform. Attached to the AnyAPI client as
 * `client.temu`.
 */
export class TemuNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Temu Product
   *
   * Look up one Temu product by id in the US store and get its price range, units sold, rating, seller, attributes and its variants with their own price and stock in one normalized response. When Temu's product page cannot be read, only the search listing's one variant comes back and variantsComplete is false.
   *
   * @example
   * const res = await client.temu.product({ productId: "607587797956228" });
   */
  product(
    input: TemuProductInput,
    options?: RequestOptions,
  ): Promise<RunResult<TemuProductData>> {
    return this._core.run("temu.product", input, options);
  }

  /**
   * Temu Search
   *
   * Search the Temu US store by keyword and get title, price, original price, units sold, rating, review count, brand and image for each product in one normalized response.
   *
   * @example
   * const res = await client.temu.search({ query: "phone case" });
   */
  search(
    input: TemuSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<TemuSearchData>> {
    return this._core.run("temu.search", input, options);
  }
}
