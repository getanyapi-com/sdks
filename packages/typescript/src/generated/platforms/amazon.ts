// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for Amazon Products by ASIN (amazon.asins).
 */
export interface AmazonAsinsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Amazon marketplace domain to fetch products from (e.g. amazon.com, amazon.de, amazon.co.uk).
   * Default: amazon.com.
   */
  amazonDomain?: string;
  /**
   * Up to 10 Amazon ASINs to look up (e.g. ["B0CHX1W1XY", "B09G9FPHY6"]).
   */
  asins: string[];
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

export interface AmazonAsinsItem {
  /**
   * Amazon Standard Identification Number. Populated whenever the provider has data for the entity.
   */
  asin: string;
  /**
   * Product detail attributes as name/value pairs (dimensions, weight, model, and similar).
   */
  attributes?: AmazonAsinsAttribute[];
  /**
   * Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  brand?: string;
  condition?: string;
  currency?: string;
  /**
   * Bullet-point feature list from the listing.
   */
  features?: string[];
  /**
   * Primary product image URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * High-resolution product image URLs.
   */
  images?: string[];
  inStock?: boolean;
  /**
   * Buy-box price; 0 when no offer is available.
   */
  price?: number;
  /**
   * Average star rating, 0-5.
   */
  rating?: number;
  reviewsCount?: number;
  sellerName?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * ASINs of the other variations of this product.
   */
  variantAsins?: string[];
  [extra: string]: unknown;
}

export interface AmazonAsinsAttribute {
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
 * The `data` payload of Amazon Products by ASIN (amazon.asins).
 */
export interface AmazonAsinsData {
  /**
   * Product records: ASIN, title, brand, price, ratings, images, and attributes. Populated whenever the provider has data for the entity.
   */
  items: AmazonAsinsItem[];
}

/**
 * Input for Amazon Bestsellers (amazon.bestsellers).
 */
export interface AmazonBestsellersInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `offersCount` or `categoryName`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a product that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("categoryName" | "offersCount" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Amazon Best Sellers category URL (e.g. https://www.amazon.com/Best-Sellers-Electronics/zgbs/electronics).
   */
  url: string;
}

export interface AmazonBestsellersItem {
  /**
   * Amazon Standard Identification Number. Populated whenever the provider has data for the entity.
   */
  asin: string;
  /**
   * Best Sellers category name the product ranks in, or null when the serving source does not publish it.
   */
  categoryName?: string | null;
  /**
   * Price currency symbol or code, e.g. "$".
   */
  currency?: string;
  /**
   * Primary product thumbnail image URL.
   */
  image?: string;
  /**
   * Number of available offers, or null when the serving source does not publish it.
   */
  offersCount?: number | null;
  /**
   * Listed price; 0 when no offer is available.
   */
  price?: number;
  /**
   * Best-seller rank within the category (1 = top).
   */
  rank?: number;
  /**
   * Average star rating, 0-5; 0 when unrated.
   */
  rating?: number;
  /**
   * Number of customer ratings Amazon shows beside the stars. Left out when the serving source could not read it, as on books and Kindle lists.
   */
  reviewsCount?: number;
  /**
   * Product title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Canonical product detail page URL (tracking query params stripped). Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Amazon Bestsellers (amazon.bestsellers).
 */
export interface AmazonBestsellersData {
  /**
   * Best-seller product records ordered by category rank. Populated whenever the provider has data for the entity.
   */
  items: AmazonBestsellersItem[];
}

/**
 * Input for Amazon Deals (amazon.deals).
 */
export interface AmazonDealsInput {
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
   * Amazon marketplace to read, as its domain (e.g. amazon.co.uk); omit it for amazon.com.
   * One of: amazon.com, amazon.co.uk, amazon.de, amazon.fr, amazon.it, amazon.es, amazon.nl, amazon.se, amazon.pl, amazon.ca, amazon.com.mx, amazon.com.br, amazon.co.jp, amazon.in, amazon.com.au, amazon.sg, amazon.ae, amazon.sa, amazon.com.tr, amazon.eg.
   */
  region?:
    | "amazon.com"
    | "amazon.co.uk"
    | "amazon.de"
    | "amazon.fr"
    | "amazon.it"
    | "amazon.es"
    | "amazon.nl"
    | "amazon.se"
    | "amazon.pl"
    | "amazon.ca"
    | "amazon.com.mx"
    | "amazon.com.br"
    | "amazon.co.jp"
    | "amazon.in"
    | "amazon.com.au"
    | "amazon.sg"
    | "amazon.ae"
    | "amazon.sa"
    | "amazon.com.tr"
    | "amazon.eg";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `badge`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a deal that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("badge" | "dealType" | "inStock" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface AmazonDealsItem {
  /**
   * Amazon Standard Identification Number; pass it to the Amazon Products by ASIN or Amazon Offers SKUs. Populated whenever the provider has data for the entity.
   */
  asin: string;
  /**
   * Deal badge text as Amazon prints it, e.g. "Limited time deal", or null when not shown.
   */
  badge?: string | null;
  /**
   * Price currency code, e.g. "USD", or null when not reported.
   */
  currency?: string | null;
  /**
   * Deal kind as Amazon names it, e.g. "BEST_DEAL" or "LIGHTNING_DEAL", or null when not reported.
   */
  dealType?: string | null;
  /**
   * Discount off the list price in percent, e.g. 31, or null when not reported.
   */
  discountPercent?: number | null;
  /**
   * Primary product image URL, or null when the deal has none. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string | null;
  /**
   * True when the product can be bought now, or null when not reported.
   */
  inStock?: boolean | null;
  /**
   * Price before the deal, or null when not shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  listPrice?: number | null;
  /**
   * 1-based position of the deal in the feed.
   */
  position: number;
  /**
   * Deal price as a numeric amount, or null when not shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  price?: number | null;
  /**
   * Product title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Product detail page URL with tracking removed, or null when not reported.
   */
  url?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Amazon Deals (amazon.deals).
 */
export interface AmazonDealsData {
  /**
   * Today's deals in Amazon's order. Populated whenever the provider has data for the entity.
   */
  items: AmazonDealsItem[];
}

/**
 * Input for Amazon Offers (amazon.offers).
 */
export interface AmazonOffersInput {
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
   * 1-based page of the other sellers' offers, about 10 a page; page 1 also carries the Buy Box. Each page is billed as one request.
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
   * Amazon product ASIN (e.g. B006MIWDCC) or a product link on one of the marketplaces listed under region, such as https://www.amazon.co.uk/dp/<ASIN>, with the ASIN after /dp/, /gp/product/ or /product-reviews/. A link without an ASIN, such as a search results page (/s?k=...), or a link to another site or marketplace is refused as invalid input, with no charge.
   */
  product: string;
  /**
   * Amazon marketplace the product ASIN belongs to (e.g. amazon.co.uk); a product URL sets it from its own domain.
   * One of: amazon.com, amazon.co.uk, amazon.de, amazon.fr, amazon.it, amazon.es, amazon.nl, amazon.se, amazon.pl, amazon.ca, amazon.com.mx, amazon.com.br, amazon.co.jp, amazon.in, amazon.com.au, amazon.sg, amazon.ae, amazon.sa, amazon.com.tr, amazon.eg.
   */
  region?:
    | "amazon.com"
    | "amazon.co.uk"
    | "amazon.de"
    | "amazon.fr"
    | "amazon.it"
    | "amazon.es"
    | "amazon.nl"
    | "amazon.se"
    | "amazon.pl"
    | "amazon.ca"
    | "amazon.com.mx"
    | "amazon.com.br"
    | "amazon.co.jp"
    | "amazon.in"
    | "amazon.com.au"
    | "amazon.sg"
    | "amazon.ae"
    | "amazon.sa"
    | "amazon.com.tr"
    | "amazon.eg";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `sellerId`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a offer that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "freeDelivery"
    | "fulfilledByAmazon"
    | "sellerFeedbackPercent"
    | "sellerId"
    | "sellerRating"
    | "sellerRatingCount"
    | "shipsFrom"
    | "totalResults"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface AmazonOffersItem {
  /**
   * Item condition as Amazon names it, e.g. "New" or "Used - Like New", or null when not reported. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  condition?: string | null;
  /**
   * Price currency code, e.g. "USD", or null when not reported. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  currency?: string | null;
  /**
   * Delivery estimate as Amazon prints it, e.g. "Thursday, October 29" or a full "FREE delivery ..." line, or null when not shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  delivery?: string | null;
  /**
   * True when delivery is free, or null when not reported.
   */
  freeDelivery?: boolean | null;
  /**
   * True when Amazon ships the order for the seller, or null when not reported.
   */
  fulfilledByAmazon?: boolean | null;
  /**
   * True when the offer is Prime eligible. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  isPrime?: boolean | null;
  /**
   * Offer price as a numeric amount. Populated whenever the provider has data for the entity.
   */
  price: number;
  /**
   * Seller's positive feedback percentage, or null when not reported.
   */
  sellerFeedbackPercent?: number | null;
  /**
   * Amazon seller ID of the seller making the offer; pass it to the Amazon Seller SKU. Null when not reported.
   */
  sellerId?: string | null;
  /**
   * Name of the seller making the offer, or null when Amazon does not name it. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  sellerName?: string | null;
  /**
   * Seller's star rating, 0-5, or null when not reported.
   */
  sellerRating?: number | null;
  /**
   * Number of ratings behind the seller's star rating, or null when not reported.
   */
  sellerRatingCount?: number | null;
  /**
   * Who ships the order, e.g. "Amazon", or null when not reported.
   */
  shipsFrom?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Amazon Offers (amazon.offers).
 */
export interface AmazonOffersData {
  /**
   * The offer Amazon features on the product page (the Buy Box), with the same fields as an item; every field is null when Amazon features none. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  buyBox?: {
    /**
     * Item condition as Amazon names it, e.g. "New" or "Used - Like New", or null when not reported. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    condition?: string | null;
    /**
     * Price currency code, e.g. "USD", or null when not reported. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    currency?: string | null;
    /**
     * Delivery estimate as Amazon prints it, e.g. "Thursday, October 29" or a full "FREE delivery ..." line, or null when not shown. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    delivery?: string | null;
    /**
     * True when delivery is free, or null when not reported.
     */
    freeDelivery?: boolean | null;
    /**
     * True when Amazon ships the order for the seller, or null when not reported.
     */
    fulfilledByAmazon?: boolean | null;
    /**
     * True when the offer is Prime eligible. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    isPrime?: boolean | null;
    /**
     * Buy Box price as a numeric amount, or null when Amazon features no offer.
     */
    price?: number | null;
    /**
     * Seller's positive feedback percentage, or null when not reported.
     */
    sellerFeedbackPercent?: number | null;
    /**
     * Amazon seller ID of the seller making the offer; pass it to the Amazon Seller SKU. Null when not reported.
     */
    sellerId?: string | null;
    /**
     * Name of the seller making the offer, or null when Amazon does not name it. Populated whenever the provider has data for the entity.
     * Present whenever the upstream returns this record.
     */
    sellerName?: string | null;
    /**
     * Seller's star rating, 0-5, or null when not reported.
     */
    sellerRating?: number | null;
    /**
     * Number of ratings behind the seller's star rating, or null when not reported.
     */
    sellerRatingCount?: number | null;
    /**
     * Who ships the order, e.g. "Amazon", or null when not reported.
     */
    shipsFrom?: string | null;
  };
  /**
   * The other sellers' offers on the requested page, in Amazon's order; the Buy Box offer is in buyBox. Populated whenever the provider has data for the entity.
   */
  items: AmazonOffersItem[];
  /**
   * Total offers Amazon lists for the product across every page, the Buy Box included, or null when not reported.
   */
  totalResults?: number | null;
}

/**
 * Input for Amazon Product (amazon.product).
 */
export interface AmazonProductInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `category` or `condition`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a product that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("category" | "condition" | "variantAsins" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full Amazon product URL (e.g. https://www.amazon.com/dp/B0CX23V2ZK). A /dp/ or /gp/product/ link whose product id (ASIN) is shorter than 10 characters names no product and is refused as invalid input, with no charge.
   */
  url: string;
}

export interface AmazonProductItem {
  /**
   * Amazon Standard Identification Number. Populated whenever the provider has data for the entity.
   */
  asin: string;
  /**
   * Manufacturer or brand name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  brand?: string;
  /**
   * Category breadcrumb path, e.g. "Health & Household > Household Supplies".
   */
  category?: string;
  /**
   * Item condition, e.g. "New"; empty when not reported.
   */
  condition?: string;
  /**
   * Price currency symbol or code, e.g. "$".
   */
  currency?: string;
  /**
   * Product description text; empty when the listing has none.
   */
  description?: string;
  /**
   * Bullet-point feature list from the listing.
   */
  features?: string[];
  /**
   * Primary product image URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * High-resolution product image URLs.
   */
  images?: string[];
  /**
   * True when the product is purchasable.
   */
  inStock?: boolean;
  /**
   * Current buy-box price as a numeric amount; 0 when the listing has no buyable price (out of stock).
   */
  price?: number;
  /**
   * Average customer star rating, 0-5; 0 when unrated.
   */
  rating?: number;
  /**
   * Total number of customer reviews; 0 when none.
   */
  reviewsCount?: number;
  /**
   * Name of the seller fulfilling the buy box.
   */
  sellerName?: string;
  /**
   * Product title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Canonical product detail page URL (tracking query params stripped). Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * ASINs of the other variations of this product, or null when the serving source does not publish them.
   */
  variantAsins?: string[] | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Amazon Product (amazon.product).
 */
export interface AmazonProductData {
  /**
   * Product detail records (one per requested product URL). Populated whenever the provider has data for the entity.
   */
  items: AmazonProductItem[];
}

/**
 * Input for Amazon Reviews (amazon.reviews).
 */
export interface AmazonReviewsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Only return reviews on or before this date, inclusive, in YYYY-MM-DD format (e.g. 2026-06-30).
   */
  endDate?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Only return reviews whose title or text contains this keyword, case-insensitively (e.g. battery).
   */
  keyword?: string;
  /**
   * Maximum number of results to return (1-50, default 50).
   * Range: minimum 1, maximum 50.
   * Default: 50.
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
   * Amazon product ASIN (e.g. B07CMS5Q6P) or a product link on one of the marketplaces listed under region, such as https://www.amazon.co.uk/dp/<ASIN>, with the ASIN after /dp/, /gp/product/ or /product-reviews/. A link without an ASIN, such as a search results page (/s?k=...), or a link to another site or marketplace is refused as invalid input, with no charge.
   */
  product: string;
  /**
   * Only return reviews whose star rating is in this set (e.g. ["5", "4"] for 4 and 5 star reviews); omit for all ratings.
   */
  ratings?: ("1" | "2" | "3" | "4" | "5")[];
  /**
   * Amazon marketplace domain the product ASIN belongs to (e.g. amazon.co.uk).
   * One of: amazon.com, amazon.ca, amazon.de, amazon.fr, amazon.co.uk, amazon.it, amazon.es, amazon.com.au, amazon.co.jp, amazon.com.br, amazon.com.mx, amazon.nl, amazon.ie, amazon.se, amazon.com.tr, amazon.ae, amazon.sg, amazon.sa, amazon.pl, amazon.com.be, amazon.eg, amazon.in.
   */
  region?:
    | "amazon.com"
    | "amazon.ca"
    | "amazon.de"
    | "amazon.fr"
    | "amazon.co.uk"
    | "amazon.it"
    | "amazon.es"
    | "amazon.com.au"
    | "amazon.co.jp"
    | "amazon.com.br"
    | "amazon.com.mx"
    | "amazon.nl"
    | "amazon.ie"
    | "amazon.se"
    | "amazon.com.tr"
    | "amazon.ae"
    | "amazon.sg"
    | "amazon.sa"
    | "amazon.pl"
    | "amazon.com.be"
    | "amazon.eg"
    | "amazon.in";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `url`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a review that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("url" | (string & {}))[];
  /**
   * Review sort order: most helpful first or most recent first (e.g. recent).
   * One of: helpful, recent.
   */
  sort?: "helpful" | "recent";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Only return reviews on or after this date, inclusive, in YYYY-MM-DD format (e.g. 2026-01-01).
   */
  startDate?: string;
  /**
   * Set true to return only verified-purchase reviews (e.g. true).
   */
  verifiedOnly?: boolean;
}

export interface AmazonReviewsItem {
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. 0 when the review date is not reported in a parseable form.
   */
  createdUtc?: number;
  /**
   * Number of "helpful" votes the review received; 0 when none.
   */
  helpfulVotes?: number;
  /**
   * Star rating the reviewer gave, 1-5; 0 when not reported.
   */
  rating: number;
  /**
   * Reviewer display name; empty when withheld.
   */
  reviewer?: string;
  /**
   * Full review body text. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Review headline / title; empty when the review has none.
   */
  title?: string;
  /**
   * Public Amazon page for this review, when supplied by the serving lane.
   * Format: uri.
   */
  url?: string;
  /**
   * True when Amazon marks the review a verified purchase.
   */
  verifiedPurchase?: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Amazon Reviews (amazon.reviews).
 */
export interface AmazonReviewsData {
  /**
   * Customer review records. Populated whenever the provider has data for the entity.
   */
  items: AmazonReviewsItem[];
}

/**
 * Input for Amazon Search (amazon.search).
 */
export interface AmazonSearchInput {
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
   * Amazon search or category URL. For U.S. URLs, include page to select an Amazon results page; limit caps that page. Supported keyword, category, price, brand, rating and Prime selectors and standard Amazon sort orders are preserved. Unsupported selectors are rejected.
   */
  url: string;
}

export interface AmazonSearchItem {
  /**
   * Amazon Standard Identification Number; use it with the Amazon Products by ASIN SKU for full detail. Populated whenever the provider has data for the entity.
   */
  asin: string;
  /**
   * Price currency symbol or code, e.g. "$".
   */
  currency?: string;
  /**
   * Primary product thumbnail image URL.
   */
  image?: string;
  /**
   * True when the result is a sponsored placement.
   */
  isSponsored?: boolean;
  /**
   * Pre-discount list price when on sale, or null when the product is not discounted or the serving source does not publish it.
   */
  listPrice?: number | null;
  /**
   * Number of available offers, or null when the serving source does not publish it.
   */
  offersCount?: number | null;
  /**
   * 1-based position of the result on the search page.
   */
  position?: number;
  /**
   * Current price as a numeric amount, or null when the result shows no current price (no offer, or only a secondary offer).
   */
  price?: number | null;
  /**
   * Average star rating, 0-5, or null when the product is unrated.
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
   * Canonical product detail page URL.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Amazon Search (amazon.search).
 */
export interface AmazonSearchData {
  /**
   * Matching Amazon product records. Populated whenever the provider has data for the entity.
   */
  items: AmazonSearchItem[];
}

/**
 * Input for Amazon Seller (amazon.seller).
 */
export interface AmazonSellerInput {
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
   * Amazon marketplace to read, as its domain (e.g. amazon.co.uk); omit it for amazon.com.
   * One of: amazon.com, amazon.co.uk, amazon.de, amazon.fr, amazon.it, amazon.es, amazon.nl, amazon.se, amazon.pl, amazon.ca, amazon.com.mx, amazon.com.br, amazon.co.jp, amazon.in, amazon.com.au, amazon.sg, amazon.ae, amazon.sa, amazon.com.tr, amazon.eg.
   */
  region?:
    | "amazon.com"
    | "amazon.co.uk"
    | "amazon.de"
    | "amazon.fr"
    | "amazon.it"
    | "amazon.es"
    | "amazon.nl"
    | "amazon.se"
    | "amazon.pl"
    | "amazon.ca"
    | "amazon.com.mx"
    | "amazon.com.br"
    | "amazon.co.jp"
    | "amazon.in"
    | "amazon.com.au"
    | "amazon.sg"
    | "amazon.ae"
    | "amazon.sa"
    | "amazon.com.tr"
    | "amazon.eg";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `businessName`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a seller that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "businessAddress"
    | "businessName"
    | "feedbackCount"
    | "feedbackCountLast12Months"
    | "feedbackCountLast30Days"
    | "feedbackCountLast90Days"
    | "url"
    | (string & {})
  )[];
  /**
   * Amazon seller ID, the value after seller= in a seller page URL (https://www.amazon.com/sp?seller=<id>), e.g. A11V4PRB7HXYNG.
   */
  sellerId: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface AmazonSellerItem {
  /**
   * Registered business address from the Detailed Seller Information section, or null when the seller page does not show one.
   */
  businessAddress?: string | null;
  /**
   * Registered business name from the Detailed Seller Information section, or null when the seller page does not show one.
   */
  businessName?: string | null;
  /**
   * Lifetime number of seller feedback ratings, or null when not reported.
   */
  feedbackCount?: number | null;
  /**
   * Seller feedback ratings received in the last 12 months, or null when not reported.
   */
  feedbackCountLast12Months?: number | null;
  /**
   * Seller feedback ratings received in the last 30 days, or null when not reported.
   */
  feedbackCountLast30Days?: number | null;
  /**
   * Seller feedback ratings received in the last 90 days, or null when not reported.
   */
  feedbackCountLast90Days?: number | null;
  /**
   * Seller display name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Positive feedback percentage shown at the top of the seller page (the last 12 months, or lifetime when the seller has no ratings in that window), or null when the seller has no ratings. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  positiveFeedbackPercent?: number | null;
  /**
   * Seller star rating, 0-5, as shown at the top of the seller page, or null when the seller has no ratings. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  rating?: number | null;
  /**
   * Amazon seller ID. Populated whenever the provider has data for the entity.
   */
  sellerId: string;
  /**
   * Seller profile page URL (https://www.amazon.<domain>/sp?seller=<id>), or null when not reported.
   */
  url?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Amazon Seller (amazon.seller).
 */
export interface AmazonSellerData {
  /**
   * Seller profile records (one per requested seller ID). Populated whenever the provider has data for the entity.
   */
  items: AmazonSellerItem[];
}

/**
 * Input for Amazon Seller Products (amazon.seller_products).
 */
export interface AmazonSellerProductsInput {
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
   * 1-based page of the seller's storefront. Each page is billed as one request.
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
   * Amazon marketplace to read, as its domain (e.g. amazon.co.uk); omit it for amazon.com.
   * One of: amazon.com, amazon.co.uk, amazon.de, amazon.fr, amazon.it, amazon.es, amazon.nl, amazon.se, amazon.pl, amazon.ca, amazon.com.mx, amazon.com.br, amazon.co.jp, amazon.in, amazon.com.au, amazon.sg, amazon.ae, amazon.sa, amazon.com.tr, amazon.eg.
   */
  region?:
    | "amazon.com"
    | "amazon.co.uk"
    | "amazon.de"
    | "amazon.fr"
    | "amazon.it"
    | "amazon.es"
    | "amazon.nl"
    | "amazon.se"
    | "amazon.pl"
    | "amazon.ca"
    | "amazon.com.mx"
    | "amazon.com.br"
    | "amazon.co.jp"
    | "amazon.in"
    | "amazon.com.au"
    | "amazon.sg"
    | "amazon.ae"
    | "amazon.sa"
    | "amazon.com.tr"
    | "amazon.eg";
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `listPrice`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a product that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "availability"
    | "boughtPastMonth"
    | "inStock"
    | "isAmazonsChoice"
    | "isBestSeller"
    | "isPrime"
    | "listPrice"
    | "totalResults"
    | (string & {})
  )[];
  /**
   * Amazon seller ID, the value after seller= in a seller page URL (https://www.amazon.com/sp?seller=<id>), e.g. A11V4PRB7HXYNG.
   */
  sellerId: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface AmazonSellerProductsItem {
  /**
   * Amazon Standard Identification Number; pass it to the Amazon Products by ASIN or Amazon Offers SKUs. Populated whenever the provider has data for the entity.
   */
  asin: string;
  /**
   * Stock note as Amazon prints it, e.g. "Only 4 left in stock - order soon.", or null when not shown.
   */
  availability?: string | null;
  /**
   * Recent purchase volume as Amazon prints it, e.g. "100+ bought in past month", or null when not shown.
   */
  boughtPastMonth?: string | null;
  /**
   * Coupon text Amazon shows on the product, e.g. "5% off coupon applied", or null when there is none.
   */
  coupon?: string | null;
  /**
   * Price currency code, e.g. "USD", or null when no price is shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  currency?: string | null;
  /**
   * Primary product thumbnail image URL, or null when the product has none. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string | null;
  /**
   * True when the product can be bought now.
   */
  inStock?: boolean | null;
  /**
   * True when the product carries the Amazon's Choice badge.
   */
  isAmazonsChoice?: boolean | null;
  /**
   * True when the product carries the Best Seller badge.
   */
  isBestSeller?: boolean | null;
  /**
   * True when the product carries the Prime badge.
   */
  isPrime?: boolean | null;
  /**
   * True when the result is a sponsored placement. Populated whenever the provider has data for the entity.
   */
  isSponsored: boolean | null;
  /**
   * Pre-discount list price when on sale, or null when the product is not discounted.
   */
  listPrice?: number | null;
  /**
   * 1-based position of the product on the page.
   */
  position: number;
  /**
   * Current price as a numeric amount, or null when the product shows no price. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  price?: number | null;
  /**
   * Average star rating, 0-5, or null when the product is unrated. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  rating?: number | null;
  /**
   * Number of customer ratings, or null when the product has none. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  reviewsCount?: number | null;
  /**
   * Product title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Product detail page URL with tracking removed, or null when not reported.
   */
  url?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Amazon Seller Products (amazon.seller_products).
 */
export interface AmazonSellerProductsData {
  /**
   * The seller's products on the requested page, in Amazon's storefront order. Populated whenever the provider has data for the entity.
   */
  items: AmazonSellerProductsItem[];
  /**
   * Total products in the seller's storefront, or null when not reported.
   */
  totalResults?: number | null;
}

/**
 * Typed methods for the amazon platform. Attached to the AnyAPI client as
 * `client.amazon`.
 */
export class AmazonNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Amazon Products by ASIN
   *
   * Look up to 10 Amazon products in one call by ASIN (title, brand, price, ratings, images, and attributes) as normalized JSON.
   *
   * @example
   * const res = await client.amazon.asins({ asins: ["B09G9FPHY6"], limit: 3 });
   */
  asins(
    input: AmazonAsinsInput,
    options?: RequestOptions,
  ): Promise<RunResult<AmazonAsinsData>> {
    return this._core.run("amazon.asins", input, options);
  }

  /**
   * Amazon Bestsellers
   *
   * List the top-ranked products of any Amazon Best Sellers category (rank, title, price, and rating) in one normalized request.
   *
   * @example
   * const res = await client.amazon.bestsellers({ url: "https://www.amazon.com/gp/bestsellers/electronics", limit: 3 });
   */
  bestsellers(
    input: AmazonBestsellersInput,
    options?: RequestOptions,
  ): Promise<RunResult<AmazonBestsellersData>> {
    return this._core.run("amazon.bestsellers", input, options);
  }

  /**
   * Amazon Deals
   *
   * List today's Amazon deals for one marketplace and get ASIN, title, deal price, list price, discount, deal type, badge and image for each deal in one normalized response.
   *
   * @example
   * const res = await client.amazon.deals({ region: "amazon.com" });
   */
  deals(
    input: AmazonDealsInput,
    options?: RequestOptions,
  ): Promise<RunResult<AmazonDealsData>> {
    return this._core.run("amazon.deals", input, options);
  }

  /**
   * Amazon Offers
   *
   * List every offer for one Amazon product by ASIN or product URL, the Buy Box first and then the other sellers, and get price, condition, seller name and ID, seller rating, Prime, delivery estimate and fulfillment for each in one normalized response.
   *
   * @example
   * const res = await client.amazon.offers({ product: "B00000IZJB" });
   */
  offers(
    input: AmazonOffersInput,
    options?: RequestOptions,
  ): Promise<RunResult<AmazonOffersData>> {
    return this._core.run("amazon.offers", input, options);
  }

  /**
   * Amazon Product
   *
   * Fetch full Amazon product details (title, brand, price when in stock, images, ratings, review count, variants, and attributes) from a product URL.
   *
   * @example
   * const res = await client.amazon.product({ url: "https://www.amazon.com/dp/B00NTCH52W" });
   */
  product(
    input: AmazonProductInput,
    options?: RequestOptions,
  ): Promise<RunResult<AmazonProductData>> {
    return this._core.run("amazon.product", input, options);
  }

  /**
   * Amazon Reviews
   *
   * Pull customer reviews for any Amazon product by ASIN or URL: rating, title, text, date, and verified-purchase badge.
   *
   * @example
   * const res = await client.amazon.reviews({ product: "B07PXGQC1Q", limit: 3 });
   */
  reviews(
    input: AmazonReviewsInput,
    options?: RequestOptions,
  ): Promise<RunResult<AmazonReviewsData>> {
    return this._core.run("amazon.reviews", input, options);
  }

  /**
   * Amazon Search
   *
   * Search Amazon products by search or category URL: title, price, rating, and image for up to 20 products per call.
   *
   * @example
   * const res = await client.amazon.search({ url: "https://www.amazon.com/s?k=laptop", limit: 3 });
   */
  search(
    input: AmazonSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<AmazonSearchData>> {
    return this._core.run("amazon.search", input, options);
  }

  /**
   * Amazon Seller
   *
   * Look up one Amazon seller by seller ID and get its name, star rating, positive feedback percentage, feedback counts for the last 30 days, 90 days, 12 months and lifetime, and its registered business name and address in one normalized response.
   *
   * @example
   * const res = await client.amazon.seller({ sellerId: "A11V4PRB7HXYNG" });
   */
  seller(
    input: AmazonSellerInput,
    options?: RequestOptions,
  ): Promise<RunResult<AmazonSellerData>> {
    return this._core.run("amazon.seller", input, options);
  }

  /**
   * Amazon Seller Products
   *
   * List one Amazon seller's storefront by seller ID, a page at a time, and get ASIN, title, price, list price, rating, reviews count, image, coupon and sponsored, Prime, best seller and Amazon's Choice flags for each product in one normalized response.
   *
   * @example
   * const res = await client.amazon.sellerProducts({ sellerId: "A1AU32JJ4K70WE" });
   */
  sellerProducts(
    input: AmazonSellerProductsInput,
    options?: RequestOptions,
  ): Promise<RunResult<AmazonSellerProductsData>> {
    return this._core.run("amazon.seller_products", input, options);
  }
}
