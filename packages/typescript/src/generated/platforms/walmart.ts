// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for Walmart Product (walmart.product).
 */
export interface WalmartProductInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `productId`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a product that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("productId" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Walmart product page URL.
   */
  url: string;
}

export interface WalmartProductItem {
  /**
   * Stock status, e.g. "IN_STOCK".
   */
  availability?: string;
  /**
   * Brand name; empty when not reported.
   */
  brand?: string;
  /**
   * Short product description; empty when the listing has none.
   */
  description?: string;
  /**
   * Primary product image URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * All product image URLs.
   */
  images?: string[];
  /**
   * Walmart US item id (usItemId). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  itemId?: string;
  /**
   * Manufacturer model number; empty when not reported.
   */
  model?: string;
  /**
   * Maximum units of this item one order may contain.
   */
  orderLimit?: number;
  /**
   * Current price as displayed, e.g. "$125.00"; empty when unavailable (Walmart returns a formatted string, not a numeric value).
   */
  priceText?: string;
  /**
   * Walmart internal product id.
   */
  productId?: string;
  /**
   * Average customer rating, 0-5; 0 when unrated.
   */
  rating?: number;
  /**
   * Days the buyer has to return the item.
   */
  returnWindow?: number;
  /**
   * Number of customer reviews; 0 when none.
   */
  reviewsCount?: number;
  /**
   * Identifier of the seller fulfilling the offer.
   */
  sellerId?: string;
  /**
   * Name of the seller fulfilling the offer.
   */
  sellerName?: string;
  /**
   * Product title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Universal Product Code; empty when not reported.
   */
  upc?: string;
  /**
   * Canonical Walmart product page URL (condition query param retained, as it selects the offer). Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Walmart Product (walmart.product).
 */
export interface WalmartProductData {
  /**
   * Product detail records (one per requested product URL). Populated whenever the provider has data for the entity.
   */
  items: WalmartProductItem[];
}

/**
 * Input for Walmart Reviews (walmart.reviews).
 */
export interface WalmartReviewsInput {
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
   * 1-based page of 10 reviews, Walmart's fixed page size; Walmart serves at most 100 pages. Each page is billed as one request; keep url and sort the same while walking pages.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `totalPages`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "helpfulVotes"
    | "rating"
    | "ratingDistribution"
    | "totalPages"
    | "totalReviews"
    | "verifiedPurchase"
    | (string & {})
  )[];
  /**
   * Review order: recent (newest first, the default), oldest, relevancy, helpful, rating_high, or rating_low (e.g. helpful).
   * One of: recent, oldest, relevancy, helpful, rating_high, rating_low.
   * Default: recent.
   */
  sort?:
    | "recent"
    | "oldest"
    | "relevancy"
    | "helpful"
    | "rating_high"
    | "rating_low";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Walmart product page URL (e.g. https://www.walmart.com/ip/Apple-AirPods-Pro-2/5689919121).
   */
  url: string;
}

export interface WalmartReviewsItem {
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Walmart publishes the review date only, so this is midnight UTC of that date; null when not reported. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number | null;
  /**
   * Number of "helpful" votes the review received, or null when not reported.
   */
  helpfulVotes?: number | null;
  /**
   * Star rating the reviewer gave, 1-5.
   */
  rating: number;
  /**
   * Walmart review id; use it to deduplicate across pages. Populated whenever the provider has data for the entity.
   */
  reviewId: string;
  /**
   * Reviewer display name as Walmart shows it, e.g. "anonymous"; empty when withheld.
   */
  reviewer?: string;
  /**
   * Full review body text. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Review headline; empty when the review has none.
   */
  title?: string;
  /**
   * True when Walmart marks the review a verified purchase; null when the serving source reports no badge either way.
   */
  verifiedPurchase?: boolean | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Walmart Reviews (walmart.reviews).
 */
export interface WalmartReviewsData {
  /**
   * Customer review records for the requested page. Populated whenever the provider has data for the entity.
   */
  items: WalmartReviewsItem[];
  /**
   * Overall product score (1-5), or null when the serving source does not report it.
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
   * Number of 10-review pages Walmart reports for the product (it can exceed the 100 pages this SKU serves), or absent or null when the serving source does not report it.
   */
  totalPages?: number | null;
  /**
   * Total number of reviews for the product, or null when the serving source does not report it.
   */
  totalReviews?: number | null;
}

/**
 * Input for Walmart Search (walmart.search).
 */
export interface WalmartSearchInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional Walmart facet filter token, e.g. brand:HP to keep only HP products.
   */
  facet?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional maximum product price in USD.
   * Range: minimum 0.
   */
  maxPrice?: number;
  /**
   * Optional minimum product price in USD.
   * Range: minimum 0.
   */
  minPrice?: number;
  /**
   * 1-based results page of about 40 to 60 products; Walmart serves no products past page 10. Each page is billed as one request. Walmart re-ranks between requests, so consecutive pages can repeat a product: deduplicate on itemId.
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
   * Search keywords, e.g. "airpods" or "paper towels".
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `totalPages`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "brand"
    | "inStock"
    | "isSponsored"
    | "listPrice"
    | "position"
    | "sellerId"
    | "totalPages"
    | (string & {})
  )[];
  /**
   * Result sort order; omit for Walmart's Best Match (e.g. price_low sorts by lowest price first).
   * One of: best_match, best_seller, price_low, price_high, rating_high, new.
   */
  sort?:
    | "best_match"
    | "best_seller"
    | "price_low"
    | "price_high"
    | "rating_high"
    | "new";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface WalmartSearchItem {
  /**
   * Stock status as Walmart reports it, e.g. "IN_STOCK" or "OUT_OF_STOCK".
   */
  availability?: string;
  /**
   * Brand name, or null when Walmart omits it from the search grid (it publishes brand on clothing-style grids and on no row elsewhere; the Walmart Product SKU always carries it).
   */
  brand?: string | null;
  /**
   * Price currency code, e.g. "USD"; empty when no price is shown.
   */
  currency?: string;
  /**
   * Primary product image URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * True when the product is in stock, false when it is not, or null when not reported.
   */
  inStock?: boolean | null;
  /**
   * True when the result is a sponsored placement.
   */
  isSponsored?: boolean | null;
  /**
   * Walmart US item id (usItemId), the number in a walmart.com/ip/ URL; use the product URL with the Walmart Product or Walmart Reviews SKU. Populated whenever the provider has data for the entity.
   */
  itemId: string;
  /**
   * Pre-discount "was" price when the product is on sale, or null when it is not discounted.
   */
  listPrice?: number | null;
  /**
   * 1-based position of the result in this page.
   */
  position?: number | null;
  /**
   * Current price in USD as a number, or null when the result shows no current price. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  price?: number | null;
  /**
   * Average customer rating, 0-5, or null when the product is unrated.
   */
  rating?: number | null;
  /**
   * Number of customer ratings, or null when the product has none.
   */
  reviewsCount?: number | null;
  /**
   * Identifier of the seller fulfilling the shown offer.
   */
  sellerId?: string;
  /**
   * Name of the seller fulfilling the shown offer.
   */
  sellerName?: string;
  /**
   * Product title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Walmart product page URL with tracking query parameters removed. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Walmart Search (walmart.search).
 */
export interface WalmartSearchData {
  /**
   * Matching Walmart product records for the requested page. Populated whenever the provider has data for the entity.
   */
  items: WalmartSearchItem[];
  /**
   * Highest page number available for the query; request pages 1 through this value. Absent or null when the serving source does not report it.
   */
  totalPages?: number | null;
  /**
   * Total number of matching products Walmart reports for the query, or null when not reported.
   */
  totalResults?: number | null;
}

/**
 * Input for Walmart Seller (walmart.seller).
 */
export interface WalmartSellerInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `email`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("address2" | "email" | "phone" | (string & {}))[];
  /**
   * Walmart seller id: the number in the storefront address https://www.walmart.com/seller/<sellerId>, e.g. 101074895.
   */
  sellerId: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface WalmartSellerItem {
  /**
   * What the seller writes about itself.
   */
  about?: string | null;
  /**
   * First line of the business's street address.
   */
  address?: string | null;
  /**
   * Second line of the business's street address (building, district), or null when it has none or the source does not report it.
   */
  address2?: string | null;
  /**
   * City of the business.
   */
  city?: string | null;
  /**
   * Two-letter country code of the business.
   */
  country?: string | null;
  /**
   * The business's email as the storefront publishes it, or null when the serving source does not report it.
   */
  email?: string | null;
  /**
   * The seller's logo.
   */
  image?: string | null;
  /**
   * The business's registered name, as Walmart publishes it.
   */
  legalName?: string | null;
  /**
   * The name the seller trades under on Walmart. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * The business's phone number as the storefront publishes it, or null when the serving source does not report it.
   */
  phone?: string | null;
  /**
   * Postal code of the business.
   */
  postalCode?: string | null;
  /**
   * The seller's average rating, out of 5.
   */
  rating?: number | null;
  /**
   * Ratings the seller has received.
   */
  ratingsCount?: number | null;
  /**
   * Walmart's id of the seller: the number in its storefront address. Populated whenever the provider has data for the entity.
   */
  sellerId: string;
  /**
   * Walmart's other id of the seller, the one Walmart Product returns as the seller id.
   */
  sellerKey?: string | null;
  /**
   * State or region of the business.
   */
  state?: string | null;
  /**
   * Walmart's status for the seller account (e.g. ACTIVE).
   */
  status?: string | null;
  /**
   * The seller's storefront on walmart.com. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Walmart Seller (walmart.seller).
 */
export interface WalmartSellerData {
  /**
   * Seller records (one per requested seller id). Populated whenever the provider has data for the entity.
   */
  items: WalmartSellerItem[];
}

/**
 * Input for Walmart Seller Products (walmart.seller_products).
 */
export interface WalmartSellerProductsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor: pass the previous response's nextCursor; omit for the first page.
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
   * Walmart seller id: the number in the storefront address https://www.walmart.com/seller/<sellerId>, e.g. 101074895. Walmart Seller returns it.
   */
  sellerId: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface WalmartSellerProductsItem {
  /**
   * ISO currency code of the price.
   */
  currency?: string | null;
  /**
   * Main product image.
   */
  image?: string | null;
  /**
   * True when the product can be bought now.
   */
  inStock?: boolean | null;
  /**
   * Walmart item id (the number in the product URL). Populated whenever the provider has data for the entity.
   */
  itemId: string;
  /**
   * Current price.
   */
  price?: number | null;
  /**
   * Average star rating, out of 5.
   */
  rating?: number | null;
  /**
   * Reviews the product has.
   */
  reviewsCount?: number | null;
  /**
   * The seller's name as Walmart shows it.
   */
  sellerName?: string | null;
  /**
   * Product title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Product page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Struck-through earlier price, when shown.
   */
  wasPrice?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Walmart Seller Products (walmart.seller_products).
 */
export interface WalmartSellerProductsData {
  /**
   * Products the seller sells on Walmart. Populated whenever the provider has data for the entity.
   */
  items: WalmartSellerProductsItem[];
  /**
   * Opaque cursor for the next page of products, or null when this is the last page. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for Walmart Store (walmart.store).
 */
export interface WalmartStoreInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `hours`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("hours" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Walmart store number, as in https://www.walmart.com/store/<storeId>, e.g. 2280.
   */
  storeId: string;
}

export interface WalmartStoreItem {
  /**
   * Street address.
   */
  address?: string | null;
  /**
   * City.
   */
  city?: string | null;
  /**
   * Two-letter country code.
   */
  country?: string | null;
  /**
   * The store format (e.g. Walmart Supercenter, Neighborhood Market).
   */
  format?: string | null;
  /**
   * Regular opening hours by day of the week, or null when the serving source does not report them.
   */
  hours?: WalmartStoreHour[] | null;
  /**
   * Latitude.
   */
  latitude?: number | null;
  /**
   * Longitude.
   */
  longitude?: number | null;
  /**
   * The store's name (e.g. Mountain View Supercenter). Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * The store's phone number.
   */
  phone?: string | null;
  /**
   * ZIP code.
   */
  postalCode?: string | null;
  /**
   * Two-letter state code.
   */
  state?: string | null;
  /**
   * Walmart's store number. Populated whenever the provider has data for the entity.
   */
  storeId: string;
  /**
   * The store's page on walmart.com. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

export interface WalmartStoreHour {
  /**
   * Closing time, 24-hour HH:MM local.
   */
  close?: string | null;
  /**
   * True when the store is closed that day.
   */
  closed?: boolean | null;
  /**
   * Day of the week.
   */
  day?: string | null;
  /**
   * Opening time, 24-hour HH:MM local.
   */
  open?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Walmart Store (walmart.store).
 */
export interface WalmartStoreData {
  /**
   * Store records (one per requested store number). Populated whenever the provider has data for the entity.
   */
  items: WalmartStoreItem[];
}

/**
 * Typed methods for the walmart platform. Attached to the AnyAPI client as
 * `client.walmart`.
 */
export class WalmartNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Walmart Product
   *
   * Fetch a Walmart product page by URL and get full product details (title, price, availability, ratings, images, and specs) in one normalized response.
   *
   * @example
   * const res = await client.walmart.product({ url: "https://www.walmart.com/ip/Apple-AirPods-Pro-2/5689919121" });
   */
  product(
    input: WalmartProductInput,
    options?: RequestOptions,
  ): Promise<RunResult<WalmartProductData>> {
    return this._core.run("walmart.product", input, options);
  }

  /**
   * Walmart Reviews
   *
   * Pull a page of 10 customer reviews for any Walmart product by URL, newest first or by relevance, helpfulness, or rating: rating, title, text, date and reviewer, plus the verified-purchase badge and helpful votes where the source has them (name them in requireFields to get them).
   *
   * @example
   * const res = await client.walmart.reviews({ url: "https://www.walmart.com/ip/Apple-AirPods-Pro-2/5689919121" });
   */
  reviews(
    input: WalmartReviewsInput,
    options?: RequestOptions,
  ): Promise<RunResult<WalmartReviewsData>> {
    return this._core.run("walmart.reviews", input, options);
  }

  /**
   * Walmart Search
   *
   * Search Walmart by keyword with optional sort, price-range, facet, and page filters and get title, price, rating, seller, and availability for each product in one normalized response.
   *
   * @example
   * const res = await client.walmart.search({ query: "airpods" });
   */
  search(
    input: WalmartSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<WalmartSearchData>> {
    return this._core.run("walmart.search", input, options);
  }

  /**
   * Walmart Seller
   *
   * Look up one Walmart Marketplace seller by its seller id and get the business name, registered name, about text, logo, the email, phone and address its storefront publishes, its rating and rating count, in one normalized response.
   *
   * @example
   * const res = await client.walmart.seller({ sellerId: "101074895" });
   */
  seller(
    input: WalmartSellerInput,
    options?: RequestOptions,
  ): Promise<RunResult<WalmartSellerData>> {
    return this._core.run("walmart.seller", input, options);
  }

  /**
   * Walmart Seller Products
   *
   * List the products one Walmart Marketplace seller sells, by seller id, about 40 a page: each product's item id, title, link, price and earlier price, rating, reviews count, stock and image.
   *
   * @example
   * const res = await client.walmart.sellerProducts({ sellerId: "101074895" });
   */
  sellerProducts(
    input: WalmartSellerProductsInput,
    options?: RequestOptions,
  ): Promise<RunResult<WalmartSellerProductsData>> {
    return this._core.run("walmart.seller_products", input, options);
  }

  /**
   * Iterate every result of Walmart Seller Products across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSellerProducts(
    input: WalmartSellerProductsInput,
    options?: RequestOptions,
  ): Paginator<
    WalmartSellerProductsItem,
    RunResult<WalmartSellerProductsData>
  > {
    return paginate<
      WalmartSellerProductsItem,
      RunResult<WalmartSellerProductsData>
    >(
      this._core,
      "walmart.seller_products",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * Walmart Store
   *
   * Look up one physical Walmart store by its store number and get its name, format, phone, street address, coordinates and weekly opening hours, in one normalized response.
   *
   * @example
   * const res = await client.walmart.store({ storeId: "2280" });
   */
  store(
    input: WalmartStoreInput,
    options?: RequestOptions,
  ): Promise<RunResult<WalmartStoreData>> {
    return this._core.run("walmart.store", input, options);
  }
}
