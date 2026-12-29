// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for Etsy Category Listings (etsy.category_listings).
 */
export interface EtsyCategoryListingsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Etsy category path, as in https://www.etsy.com/c/<category>, e.g. jewelry/necklaces.
   */
  category: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Page of the category, from 1 (Etsy serves at most 250).
   * Range: minimum 1, maximum 250.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `shopName`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("shopName" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface EtsyCategoryListingsItem {
  /**
   * ISO currency code of the price.
   */
  currency?: string | null;
  /**
   * Main listing image.
   */
  image?: string | null;
  /**
   * True for a paid placement.
   */
  isAd?: boolean | null;
  /**
   * Etsy listing id. Populated whenever the provider has data for the entity.
   */
  listingId: string;
  /**
   * Price before a sale, when the listing is reduced.
   */
  originalPrice?: number | null;
  /**
   * Current price.
   */
  price?: number | null;
  /**
   * Etsy id of the shop selling it.
   */
  shopId?: string | null;
  /**
   * The shop's name, or null when the serving source does not report it.
   */
  shopName?: string | null;
  /**
   * Listing title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Listing URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Etsy Category Listings (etsy.category_listings).
 */
export interface EtsyCategoryListingsData {
  /**
   * Listings on the category page, in Etsy's order. Populated whenever the provider has data for the entity.
   */
  items: EtsyCategoryListingsItem[];
}

/**
 * Input for Etsy Product (etsy.product).
 */
export interface EtsyProductInput {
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
   * Etsy listing id, the number in the listing URL (https://www.etsy.com/listing/<id>/...), e.g. 1810545592. The Etsy Search and Etsy Shop Listings SKUs return it as listingId.
   */
  listingId: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `materials`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    "favoriteCount" | "materials" | "shipFrom" | "video" | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface EtsyProductItem {
  /**
   * Etsy category trail from top level down, joined with " > ", e.g. "Jewelry > Necklaces > Monogram & Name Necklaces", or null when not reported. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  category?: string | null;
  /**
   * Price currency code, e.g. "USD", or null when no price is shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  currency?: string | null;
  /**
   * The seller's listing description, or null when not reported. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  description?: string | null;
  /**
   * Number of shoppers who favorited the listing, or null when the serving source does not report it.
   */
  favoriteCount?: number | null;
  /**
   * Listing image URLs, primary first. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  images?: string[];
  /**
   * Etsy listing id. Populated whenever the provider has data for the entity.
   */
  listingId: string;
  /**
   * Materials the seller lists, e.g. ["14k/Yellow Gold/Pearl"], or null when the serving source does not report them.
   */
  materials?: string[] | null;
  /**
   * Current price in the listing currency (the lowest variation price when the listing shows a range), or null when not shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  price?: number | null;
  /**
   * Units in stock, or null when the serving source does not report it.
   */
  quantityAvailable?: number | null;
  /**
   * Average rating, 0-5, or null when the listing is unrated. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  rating?: number | null;
  /**
   * Number of reviews, or null when not reported. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  reviewsCount?: number | null;
  /**
   * Country the listing ships from as a 2-letter ISO code, e.g. "US", or null when not reported.
   */
  shipFrom?: string | null;
  /**
   * Etsy id of the shop selling the listing, or null when not reported.
   */
  shopId: string | null;
  /**
   * Name of the shop selling the listing; pass it to the Etsy Shop SKU. Null when not reported. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  shopName?: string | null;
  /**
   * Listing title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Etsy listing page URL with tracking query parameters removed.
   */
  url: string;
  /**
   * The choices a buyer picks from, e.g. Finish and Length, each with its values. Empty when the listing has none. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  variations?: EtsyProductVariation[];
  /**
   * Listing video URL (MP4), or null when the listing has none or the serving source does not report it.
   */
  video?: string | null;
  [extra: string]: unknown;
}

export interface EtsyProductVariation {
  /**
   * Variation name as the seller lists it, e.g. "Length", or null when the serving source does not report it.
   */
  name?: string | null;
  /**
   * Values a buyer can pick, as Etsy labels them, e.g. ["14 inches ($29.25)", "16 inches ($29.25)"].
   */
  values?: string[];
  [extra: string]: unknown;
}

/**
 * The `data` payload of Etsy Product (etsy.product).
 */
export interface EtsyProductData {
  /**
   * Listing detail records (one per requested listing id). Populated whenever the provider has data for the entity.
   */
  items: EtsyProductItem[];
}

/**
 * Input for Etsy Search (etsy.search).
 */
export interface EtsySearchInput {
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
   * Optional maximum listing price, in USD. Etsy ignores cents, so they are rounded up.
   * Range: minimum 0.
   */
  maxPrice?: number;
  /**
   * Optional minimum listing price, in USD. Etsy ignores cents, so they are rounded down.
   * Range: minimum 0.
   */
  minPrice?: number;
  /**
   * 1-based results page. Each page is billed as one request.
   * Range: minimum 1, maximum 250.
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
   * Search keywords, e.g. "cover letter template". For an Etsy /market page, pass its words: https://www.etsy.com/market/habit_tracker_2027 is the query "habit tracker 2027".
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `rating`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("rating" | "totalResults" | (string & {}))[];
  /**
   * Result order: relevance (Etsy's own order, the default), newest, price_low, or price_high.
   * One of: relevance, newest, price_low, price_high.
   * Default: relevance.
   */
  sort?: "relevance" | "newest" | "price_low" | "price_high";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface EtsySearchItem {
  /**
   * Price currency code, e.g. "USD", or null when no price is shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  currency?: string | null;
  /**
   * Primary listing image URL, or null when the listing has none. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string | null;
  /**
   * True when the listing is an ad Etsy placed in the results, or null when not reported.
   */
  isSponsored?: boolean | null;
  /**
   * Etsy listing id, the number in the listing URL (https://www.etsy.com/listing/<id>/...); pass it to the Etsy Product SKU. Populated whenever the provider has data for the entity.
   */
  listingId: string;
  /**
   * Price before the current sale, or null when the listing is not on sale.
   */
  originalPrice?: number | null;
  /**
   * Current price in the listing currency, or null when not shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  price?: number | null;
  /**
   * Average rating of the shop selling the listing, 0-5, or null when the shop is unrated or the serving source does not report it.
   */
  rating?: number | null;
  /**
   * Number of reviews of the listing, or null when the serving source does not report it.
   */
  reviewsCount?: number | null;
  /**
   * Etsy's numeric shop id, or null when not reported.
   */
  shopId?: string | null;
  /**
   * Name of the shop selling the listing; pass it to the Etsy Shop or Etsy Shop Listings SKU. Null when not reported. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  shopName?: string | null;
  /**
   * Listing title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Etsy listing page URL with tracking query parameters removed. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Etsy Search (etsy.search).
 */
export interface EtsySearchData {
  /**
   * Matching Etsy listing cards for the requested page, ads included where Etsy shows them. Populated whenever the provider has data for the entity.
   */
  items: EtsySearchItem[];
  /**
   * Total listings Etsy reports for the search, or null when the serving source does not report it.
   */
  totalResults?: number | null;
}

/**
 * Input for Etsy Shop (etsy.shop).
 */
export interface EtsyShopInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `followers`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "banner"
    | "description"
    | "followers"
    | "image"
    | "ownerId"
    | "reviewsCount"
    | (string & {})
  )[];
  /**
   * Etsy shop name, as in the shop URL (https://www.etsy.com/shop/<name>), e.g. StudioStelleHD. The Etsy Search and Etsy Product SKUs return it as shopName.
   */
  shopName: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface EtsyShopItem {
  /**
   * Shop banner image URL, or null when the shop has none or the serving source does not report it.
   */
  banner?: string | null;
  /**
   * The shop's headline, or null when the serving source does not report it.
   */
  description?: string | null;
  /**
   * Number of shoppers following the shop, or null when the serving source does not report it.
   */
  followers?: number | null;
  /**
   * Shop logo URL, or null when the serving source does not report it.
   */
  image?: string | null;
  /**
   * Number of active listings, or null when not reported. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  listingCount?: number | null;
  /**
   * Where the shop says it is based, e.g. "Shrewsbury, United Kingdom", or null when not shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  location?: string | null;
  /**
   * Shop name as Etsy shows it. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Etsy user id of the shop owner, or null when the serving source does not report it.
   */
  ownerId?: string | null;
  /**
   * Average shop rating, 0-5, or null when unrated. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  rating?: number | null;
  /**
   * Number of shop reviews, or null when the serving source does not report it.
   */
  reviewsCount?: number | null;
  /**
   * Lifetime sales the shop shows, or null when hidden. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  salesCount?: number | null;
  /**
   * Etsy's numeric shop id. Populated whenever the provider has data for the entity.
   */
  shopId: string;
  /**
   * Etsy shop page URL with tracking query parameters removed. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Etsy Shop (etsy.shop).
 */
export interface EtsyShopData {
  /**
   * Shop profile records (one per requested shop name). Populated whenever the provider has data for the entity.
   */
  items: EtsyShopItem[];
}

/**
 * Input for Etsy Shop Listings (etsy.shop_listings).
 */
export interface EtsyShopListingsInput {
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
   * 1-based results page of the shop's listings. Each page is billed as one request.
   * Range: minimum 1, maximum 250.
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
   * Etsy shop name, as in the shop URL (https://www.etsy.com/shop/<name>), e.g. StudioStelleHD. The Etsy Search and Etsy Product SKUs return it as shopName.
   */
  shopName: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface EtsyShopListingsItem {
  /**
   * Price currency code, e.g. "USD", or null when no price is shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  currency?: string | null;
  /**
   * Primary listing image URL, or null when the listing has none. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string | null;
  /**
   * Etsy listing id, the number in the listing URL (https://www.etsy.com/listing/<id>/...); pass it to the Etsy Product SKU. Populated whenever the provider has data for the entity.
   */
  listingId: string;
  /**
   * Price before the current sale, or null when the listing is not on sale.
   */
  originalPrice?: number | null;
  /**
   * Current price in the listing currency, or null when not shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  price?: number | null;
  /**
   * Listing title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Etsy listing page URL with tracking query parameters removed. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Etsy Shop Listings (etsy.shop_listings).
 */
export interface EtsyShopListingsData {
  /**
   * The shop's active listings for the requested page, in the shop's own order. Populated whenever the provider has data for the entity.
   */
  items: EtsyShopListingsItem[];
  /**
   * Total listings the shop has for sale, or null when not reported.
   */
  totalResults: number | null;
}

/**
 * Input for Etsy Shop Reviews (etsy.shop_reviews).
 */
export interface EtsyShopReviewsInput {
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
   * Etsy shop name, as in the shop URL (https://www.etsy.com/shop/<name>), e.g. StudioStelleHD. Etsy Search and Etsy Product return it as shopName.
   */
  shopName: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface EtsyShopReviewsItem {
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Etsy shows only the day a review was left, so this is midnight UTC of that day.
   */
  createdUtc?: number | null;
  /**
   * The Etsy listing the review is about.
   */
  listingId?: string | null;
  /**
   * The title of that listing.
   */
  listingTitle?: string | null;
  /**
   * The listing's URL.
   */
  listingUrl?: string | null;
  /**
   * Stars given, 1 to 5. Populated whenever the provider has data for the entity.
   */
  rating: number;
  /**
   * Etsy's id of the review. Populated whenever the provider has data for the entity.
   */
  reviewId: string;
  /**
   * The reviewer's display name.
   */
  reviewer?: string | null;
  /**
   * The review text (empty for a star-only review).
   */
  text?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Etsy Shop Reviews (etsy.shop_reviews).
 */
export interface EtsyShopReviewsData {
  /**
   * Reviews of the shop, newest first. Populated whenever the provider has data for the entity.
   */
  items: EtsyShopReviewsItem[];
  /**
   * Opaque cursor for the next page of reviews, or null when this is the last page. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Typed methods for the etsy platform. Attached to the AnyAPI client as
 * `client.etsy`.
 */
export class EtsyNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Etsy Category Listings
   *
   * List the listings on one page of an Etsy category (for example jewelry/necklaces): each listing's id, title, link, price and sale price, currency, image, the shop selling it, and whether it is an ad.
   *
   * @example
   * const res = await client.etsy.categoryListings({ category: "jewelry/necklaces" });
   */
  categoryListings(
    input: EtsyCategoryListingsInput,
    options?: RequestOptions,
  ): Promise<RunResult<EtsyCategoryListingsData>> {
    return this._core.run("etsy.category_listings", input, options);
  }

  /**
   * Etsy Product
   *
   * Look up one Etsy listing by id and get its price, images, description, rating, reviews count, shop, category, variations, stock, ship-from country, favorites and materials in one normalized response.
   *
   * @example
   * const res = await client.etsy.product({ listingId: "1810545592" });
   */
  product(
    input: EtsyProductInput,
    options?: RequestOptions,
  ): Promise<RunResult<EtsyProductData>> {
    return this._core.run("etsy.product", input, options);
  }

  /**
   * Etsy Search
   *
   * Search Etsy listings by keyword, the same results an Etsy search or /market page shows, with optional sort, price range and page, and get title, price, original price, image, shop, shop rating and ad flag for each listing in one normalized response.
   *
   * @example
   * const res = await client.etsy.search({ query: "cover letter template" });
   */
  search(
    input: EtsySearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<EtsySearchData>> {
    return this._core.run("etsy.search", input, options);
  }

  /**
   * Etsy Shop
   *
   * Look up one Etsy shop by name and get its id, location, sales, active listings, rating, reviews count, followers, description, logo and banner in one normalized response.
   *
   * @example
   * const res = await client.etsy.shop({ shopName: "StudioStelleHD" });
   */
  shop(
    input: EtsyShopInput,
    options?: RequestOptions,
  ): Promise<RunResult<EtsyShopData>> {
    return this._core.run("etsy.shop", input, options);
  }

  /**
   * Etsy Shop Listings
   *
   * List one Etsy shop's active listings by shop name, a page at a time, and get title, price, original price and image for each listing in one normalized response.
   *
   * @example
   * const res = await client.etsy.shopListings({ shopName: "StudioStelleHD" });
   */
  shopListings(
    input: EtsyShopListingsInput,
    options?: RequestOptions,
  ): Promise<RunResult<EtsyShopListingsData>> {
    return this._core.run("etsy.shop_listings", input, options);
  }

  /**
   * Etsy Shop Reviews
   *
   * Read the reviews buyers left on one Etsy shop, by shop name, newest first: each review's stars, text, reviewer, date and the listing it is about.
   *
   * @example
   * const res = await client.etsy.shopReviews({ shopName: "StudioStelleHD" });
   */
  shopReviews(
    input: EtsyShopReviewsInput,
    options?: RequestOptions,
  ): Promise<RunResult<EtsyShopReviewsData>> {
    return this._core.run("etsy.shop_reviews", input, options);
  }

  /**
   * Iterate every result of Etsy Shop Reviews across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterShopReviews(
    input: EtsyShopReviewsInput,
    options?: RequestOptions,
  ): Paginator<EtsyShopReviewsItem, RunResult<EtsyShopReviewsData>> {
    return paginate<EtsyShopReviewsItem, RunResult<EtsyShopReviewsData>>(
      this._core,
      "etsy.shop_reviews",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }
}
