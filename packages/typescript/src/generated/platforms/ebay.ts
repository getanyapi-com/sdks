// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for eBay Accepted Offer Prices (ebay.accepted_offers).
 */
export interface EbayAcceptedOffersInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Item condition filter (e.g. used).
   * One of: any, new, used.
   * Default: any.
   */
  condition?: "any" | "new" | "used";
  /**
   * Last sale day to include, as YYYY-MM-DD (e.g. 2026-10-31).
   * Format: date.
   */
  endDate?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Maximum number of sales to return (1-240, default 240). It is also the page size when you send page. Sales without a listing title or image are left out, so a page can hold fewer.
   * Range: minimum 1, maximum 240.
   * Default: 240.
   */
  limit?: number;
  /**
   * Optional maximum price paid, in USD (e.g. 2000). It trims the returned page; it does not search all history for sales at that price.
   * Range: minimum 0.
   */
  maxPrice?: number;
  /**
   * Optional minimum price paid, in USD (e.g. 200). It trims the returned page; it does not search all history for sales at that price.
   * Range: minimum 0.
   */
  minPrice?: number;
  /**
   * 1-based results page (e.g. 2); leave it out for the first page. Use with hasMore in the output to paginate, and keep query, dates, filters, and limit the same while walking pages, because limit sets the page size. Paging needs a limit of at least 10.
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
   * Search keyword for completed eBay sales (e.g. Gibson Les Paul Standard 60s).
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * First sale day to include, as YYYY-MM-DD (e.g. 2026-10-01). History is available back to December 2023. With neither date set, the last 90 days are searched.
   * Format: date.
   */
  startDate?: string;
}

export interface EbayAcceptedOffersItem {
  /**
   * True when the sale was identified as a Best Offer the seller accepted, so soldPrice is the accepted offer (on a multi-unit listing, the rounded average paid per unit). Auctions are never Best Offers, so it is true only on fixed-price sales. False when it was not identified as one, which does not prove a full-price sale; sales from the last few hours are often not flagged yet. Absent when it could not be determined: on busy searches some older date windows come back with no Best Offer flag at all.
   */
  bestOfferAccepted?: boolean;
  /**
   * Number of bids the listing received, for auction sales.
   */
  bidCount?: number;
  /**
   * Item condition (new or used), returned only when the request filtered by condition.
   */
  condition?: string;
  /**
   * Primary listing image URL. Populated whenever the provider has data for the entity.
   */
  image: string;
  /**
   * eBay item identifier. Populated whenever the provider has data for the entity.
   */
  itemId: string;
  /**
   * Sale format: Auction or Fixed price.
   */
  listingType?: string;
  /**
   * Shipping the buyer paid, in USD (e.g. "$18"; "$0" is free shipping).
   */
  shippingCost?: string;
  /**
   * ISO currency code of the price paid (USD).
   */
  soldCurrency?: string;
  /**
   * Price the buyer actually paid, in USD. On a Best Offer sale this is the accepted offer where available; when a listing sold more than one unit it is the average per unit (see unitsSold and totalSales, where reported).
   */
  soldPrice?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  soldUtc?: number;
  /**
   * Listing title as it appeared on eBay. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Total paid across all units sold, in USD, as the listing reported it. soldPrice is this total divided by unitsSold, rounded, so their product can differ slightly. Absent when eBay did not report it for this sale.
   */
  totalSales?: number;
  /**
   * Units sold in this sale; above 1 for a multi-unit listing. Absent when eBay did not report it for this sale.
   */
  unitsSold?: number;
  /**
   * Canonical listing URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of eBay Accepted Offer Prices (ebay.accepted_offers).
 */
export interface EbayAcceptedOffersData {
  /**
   * True when another results page exists. A page can be short or empty while this is still true, because sales without a title or image and sales outside minPrice or maxPrice are left out; request page + 1 with the same inputs to continue. Paging needs a limit of at least 10, so with a smaller limit treat hasMore as a hint to search again with a larger limit.
   */
  hasMore?: boolean;
  /**
   * Completed eBay sales, newest first: title, the price the buyer actually paid, sale date, units sold where reported, shipping, format, and item URL. Populated whenever the provider has data for the entity.
   */
  items: EbayAcceptedOffersItem[];
}

/**
 * Input for eBay Product (ebay.product).
 */
export interface EbayProductInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `watchers`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a listing that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    "productId" | "subtitle" | "updatedUtc" | "watchers" | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full eBay listing URL (e.g. https://www.ebay.com/itm/133576802017). The marketplace is taken from the host, so an ebay.co.uk or ebay.de URL returns that site's listing and currency. Item ids come back on every row of ebay.search and ebay.sold_listings.
   */
  url: string;
}

export interface EbayProductItem {
  /**
   * Stock state as eBay reports it (e.g. InStock, OutOfStock).
   */
  availability?: string;
  /**
   * True when the seller accepts Best Offer on this listing.
   */
  bestOfferEnabled?: boolean;
  /**
   * Bids placed so far, for auction listings.
   */
  bidCount?: number;
  /**
   * Brand as listed, when the seller filled it in.
   */
  brand?: string;
  /**
   * eBay category path the listing sits in.
   */
  categories?: string[];
  /**
   * Item condition as listed (e.g. New, Used). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  condition?: string;
  /**
   * ISO currency code of the price (e.g. USD, GBP).
   */
  currency?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  endsUtc?: number;
  /**
   * True when the listing ships free.
   */
  freeShipping?: boolean;
  /**
   * Global Trade Item Number (UPC/EAN) as listed.
   */
  gtin?: string;
  /**
   * Primary listing image URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * All listing images, primary first.
   */
  images?: EbayProductImage[];
  /**
   * eBay item identifier. Populated whenever the provider has data for the entity.
   */
  itemId: string;
  /**
   * Where the item ships from, as displayed (e.g. Brooklyn, New York, United States).
   */
  itemLocation?: string;
  /**
   * Sale format (e.g. Buy It Now, Auction).
   */
  listingType?: string;
  /**
   * Model as listed, when the seller filled it in.
   */
  model?: string;
  /**
   * Manufacturer part number as listed. eBay sellers frequently set this to the literal "Does Not Apply"; ebay.product_full returns the full item-specifics table instead.
   */
  mpn?: string;
  /**
   * Current asking price, or the current bid on a live auction, in the site currency. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  price?: number;
  /**
   * eBay catalog product identifier the listing is matched to.
   */
  productId?: string;
  /**
   * Units the seller still has available, when the listing shows a quantity.
   */
  quantityAvailable?: number;
  /**
   * Units sold on this listing, when eBay shows a sold count.
   */
  quantitySold?: number;
  /**
   * True when the seller accepts returns.
   */
  returnsAccepted?: boolean;
  /**
   * Seller's lifetime feedback count.
   */
  sellerFeedbackCount?: number;
  /**
   * Seller's positive-feedback percentage.
   */
  sellerFeedbackPercent?: number;
  /**
   * Seller's eBay username, or the store's display name when the seller runs an eBay Store. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  sellerName?: string;
  /**
   * Seller's eBay store or listings page.
   */
  sellerUrl?: string;
  /**
   * Shipping cost to the default destination as a numeric amount; absent when eBay quotes no flat cost.
   */
  shippingCost?: number;
  /**
   * Seller subtitle shown under the listing title.
   */
  subtitle?: string;
  /**
   * Listing title as it appears on eBay. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the listing was last modified.
   */
  updatedUtc?: number;
  /**
   * Canonical listing URL (tracking query params stripped). Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Number of shoppers watching the listing, when eBay shows it.
   */
  watchers?: number;
  [extra: string]: unknown;
}

export interface EbayProductImage {
  /**
   * Image height in pixels.
   */
  height?: number;
  /**
   * Image URL.
   */
  url?: string;
  /**
   * Image width in pixels.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of eBay Product (ebay.product).
 */
export interface EbayProductData {
  /**
   * Listing detail record (one element, for the requested listing URL). Populated whenever the provider has data for the entity.
   */
  items: EbayProductItem[];
}

/**
 * Input for eBay Product Full (ebay.product_full).
 */
export interface EbayProductFullInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `countryCode`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a listing that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("countryCode" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full eBay listing URL (e.g. https://www.ebay.com/itm/133576802017). Works on ended and sold listings as well as live ones, so it composes with ebay.sold_listings: pull the comps cheaply, then enrich the few you care about.
   */
  url: string;
}

export interface EbayProductFullItem {
  /**
   * Stock state as eBay reports it (e.g. in_stock, out_of_stock).
   */
  availability?: string;
  /**
   * Brand as listed, when the seller filled it in.
   */
  brand?: string;
  /**
   * Full category path, e.g. "Electronics>Cell Phones & Accessories>Cell Phones & Smartphones".
   */
  category?: string;
  /**
   * Item condition as listed (e.g. New, Used). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  condition?: string;
  /**
   * ISO country code of the eBay marketplace the listing is on, or null when the serving source does not report it.
   */
  countryCode?: string | null;
  /**
   * ISO currency code of the price (e.g. USD, GBP).
   */
  currency?: string;
  /**
   * The seller's own listing description, as plain text. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  description?: string;
  /**
   * Global Trade Item Number (UPC/EAN) as listed.
   */
  gtin?: string;
  /**
   * Primary listing image URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * All listing image URLs, primary first. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  images?: string[];
  /**
   * eBay item identifier. Populated whenever the provider has data for the entity.
   */
  itemId: string;
  /**
   * Where the item ships from, as displayed (e.g. Brooklyn, New York, United States).
   */
  itemLocation?: string;
  /**
   * Sale format (e.g. Buy It Now, Auction, Buy It Now + Best Offer).
   */
  listingType?: string;
  /**
   * Current effective price in the site currency: the discounted price when the seller is running a sale, otherwise the asking price. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  price?: number;
  /**
   * Units the seller still has available, when the listing shows a quantity.
   */
  quantityAvailable?: number;
  /**
   * Units sold on this listing, when eBay shows a sold count.
   */
  quantitySold?: number;
  /**
   * Days the buyer has to return the item, when the seller accepts returns.
   */
  returnWindow?: number;
  /**
   * Seller's lifetime feedback count.
   */
  sellerFeedbackCount?: number;
  /**
   * Seller's positive-feedback percentage.
   */
  sellerFeedbackPercent?: number;
  /**
   * Seller's eBay username, or the store's display name when the seller runs an eBay Store. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  sellerName?: string;
  /**
   * Seller's eBay store or listings page.
   */
  sellerUrl?: string;
  /**
   * The listing's item-specifics table, as the seller filled it in. This is where MPN, Model, Storage Capacity, Compatible Brand and every other per-category attribute lives; the set of names varies by category. eBay's boilerplate condition blurb is removed. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  specifications?: EbayProductFullSpecification[];
  /**
   * Listing title as it appears on eBay. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Canonical listing URL (tracking query params stripped). Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

export interface EbayProductFullSpecification {
  /**
   * Attribute name as eBay labels it (e.g. MPN, Storage Capacity).
   */
  name?: string;
  /**
   * Attribute value as the seller entered it.
   */
  value?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of eBay Product Full (ebay.product_full).
 */
export interface EbayProductFullData {
  /**
   * Listing detail record with the full item-specifics table (one element, for the requested listing URL). Populated whenever the provider has data for the entity.
   */
  items: EbayProductFullItem[];
}

/**
 * Input for eBay Product Reviews (ebay.product_reviews).
 */
export interface EbayProductReviewsInput {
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
   * eBay catalog product id (ePID), the number in https://www.ebay.com/p/<productId>, e.g. 19040936896. eBay Product returns it for a listing tied to a catalog product.
   */
  productId: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface EbayProductReviewsItem {
  /**
   * The condition the reviewer bought (new, pre-owned, ...), when shown.
   */
  condition?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. eBay shows only the day a review was written, so this is midnight UTC of that day.
   */
  createdUtc?: number | null;
  /**
   * Readers who marked it helpful.
   */
  helpfulVotes?: number | null;
  /**
   * Stars given, 1 to 5. Populated whenever the provider has data for the entity.
   */
  rating: number;
  /**
   * eBay's id of the review. Populated whenever the provider has data for the entity.
   */
  reviewId: string;
  /**
   * The reviewer's eBay username.
   */
  reviewer?: string | null;
  /**
   * The eBay seller the reviewer bought from, when shown.
   */
  soldBy?: string | null;
  /**
   * The review text.
   */
  text?: string;
  /**
   * The review's headline.
   */
  title?: string | null;
  /**
   * Readers who marked it not helpful.
   */
  unhelpfulVotes?: number | null;
  /**
   * True when eBay marks it a verified purchase.
   */
  verifiedPurchase?: boolean | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of eBay Product Reviews (ebay.product_reviews).
 */
export interface EbayProductReviewsData {
  /**
   * Buyer reviews of the product. Populated whenever the provider has data for the entity.
   */
  items: EbayProductReviewsItem[];
  /**
   * Opaque cursor for the next page of reviews, or null when this is the last page. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
  /**
   * Average star rating, out of 5.
   */
  rating?: number | null;
  /**
   * Ratings at each star level, keyed "1" to "5".
   */
  ratingDistribution?: {
    "1"?: number | null;
    "2"?: number | null;
    "3"?: number | null;
    "4"?: number | null;
    "5"?: number | null;
  } | null;
  /**
   * Star ratings the product has in all.
   */
  totalRatings?: number | null;
  /**
   * Written reviews the product has in all.
   */
  totalReviews?: number | null;
}

/**
 * Input for eBay Search (ebay.search).
 */
export interface EbaySearchInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Filter by one or more item conditions; omit for all conditions (e.g. ["new", "open_box"]).
   */
  condition?: ("new" | "open_box" | "refurbished" | "used" | "for_parts")[];
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Maximum number of results to return (1 to 25, default 25).
   * Range: minimum 1, maximum 25.
   */
  limit?: number;
  /**
   * Restrict to a listing format; omit or use all for both (e.g. buy_it_now for fixed-price only).
   * One of: all, auction, buy_it_now.
   */
  listingType?: "all" | "auction" | "buy_it_now";
  /**
   * Optional maximum item price in USD.
   * Range: minimum 0.
   */
  maxPrice?: number;
  /**
   * Optional minimum item price in USD.
   * Range: minimum 0.
   */
  minPrice?: number;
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
   * Search keywords, e.g. "nintendo switch" or "vintage levis 501".
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `sellerName`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a listing that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "listingType"
    | "sellerFeedbackCount"
    | "sellerFeedbackPercent"
    | "sellerName"
    | (string & {})
  )[];
  /**
   * Result sort order; omit for eBay's Best Match (e.g. price_low sorts by lowest price plus shipping first).
   * One of: best_match, ending_soonest, newly_listed, price_low, price_high.
   */
  sort?:
    | "best_match"
    | "ending_soonest"
    | "newly_listed"
    | "price_low"
    | "price_high";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface EbaySearchItem {
  /**
   * Bids placed so far, for auction listings.
   */
  bidCount?: number;
  condition?: string;
  /**
   * ISO currency code of the price (e.g. USD).
   */
  currency?: string;
  /**
   * Primary listing image URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * eBay item identifier. Populated whenever the provider has data for the entity.
   */
  itemId: string;
  /**
   * Auction, FixedPrice, etc. Null when the serving source does not publish the listing format.
   */
  listingType?: string | null;
  /**
   * Listing price.
   */
  price?: number;
  /**
   * Seller's lifetime feedback count, or null when the serving source does not publish it.
   */
  sellerFeedbackCount?: number | null;
  /**
   * Seller positive-feedback percentage, or null when the serving source does not publish it.
   */
  sellerFeedbackPercent?: number | null;
  /**
   * Seller username, or null when the serving source does not publish the seller.
   */
  sellerName?: string | null;
  /**
   * Shipping cost or free-delivery label.
   */
  shippingCost?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of eBay Search (ebay.search).
 */
export interface EbaySearchData {
  /**
   * Listing records: title, price, condition, shipping cost, seller info, image, and item URL. Populated whenever the provider has data for the entity.
   */
  items: EbaySearchItem[];
}

/**
 * Input for eBay Seller (ebay.seller).
 */
export interface EbaySellerInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `feedbackScore`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "description"
    | "feedbackScore"
    | "isBusiness"
    | "location"
    | "memberSinceUtc"
    | "negativeLast12Months"
    | "neutralLast12Months"
    | "positiveLast12Months"
    | "topRated"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * eBay seller username, as in https://www.ebay.com/usr/<username>, e.g. musicmagpie. eBay Search and eBay Product return it as sellerName.
   */
  username: string;
}

export interface EbaySellerItem {
  /**
   * What the seller writes about itself on its store page, or null.
   */
  description?: string | null;
  /**
   * The seller's lifetime feedback score, or null when the serving source does not report it.
   */
  feedbackScore?: number | null;
  /**
   * People following the seller, as eBay shows it: rounded where eBay rounds it (505K is 505000).
   */
  followers?: number | null;
  /**
   * True for a registered business seller, or null when the serving source does not report it.
   */
  isBusiness?: boolean | null;
  /**
   * Items the seller has sold, as eBay shows it: rounded where eBay rounds it (52.1M is 52100000).
   */
  itemsSold?: number | null;
  /**
   * The country the seller is registered in, or null when the serving source does not report it.
   */
  location?: string | null;
  /**
   * When the seller joined eBay. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Null when the serving source does not report it.
   */
  memberSinceUtc?: number | null;
  /**
   * Negative ratings received in the last 12 months, or null when the serving source does not report it.
   */
  negativeLast12Months?: number | null;
  /**
   * Neutral ratings received in the last 12 months, or null when the serving source does not report it.
   */
  neutralLast12Months?: number | null;
  /**
   * Positive ratings received in the last 12 months, or null when the serving source does not report it.
   */
  positiveLast12Months?: number | null;
  /**
   * Positive feedback over the last 12 months, as a percentage (99.5 means 99.5%). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  positivePercent?: number;
  /**
   * The seller's eBay Store name, or null when the seller has no store.
   */
  storeName?: string | null;
  /**
   * The seller's eBay Store page, or null when the seller has no store.
   */
  storeUrl?: string | null;
  /**
   * True when eBay shows the seller as Top Rated, or null when the serving source does not report it.
   */
  topRated?: boolean | null;
  /**
   * The seller's eBay profile page. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * The seller's eBay username. Populated whenever the provider has data for the entity.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of eBay Seller (ebay.seller).
 */
export interface EbaySellerData {
  /**
   * Seller profile records (one per requested username). Populated whenever the provider has data for the entity.
   */
  items: EbaySellerItem[];
}

/**
 * Input for eBay Seller Feedback (ebay.seller_feedback).
 */
export interface EbaySellerFeedbackInput {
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
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * eBay seller username, as in https://www.ebay.com/usr/<username>, e.g. musicmagpie. eBay Search and eBay Product return it as sellerName.
   */
  username: string;
}

export interface EbaySellerFeedbackItem {
  /**
   * True for eBay's automatic feedback on an order delivered on time.
   */
  automated?: boolean | null;
  /**
   * The feedback text.
   */
  comment?: string;
  /**
   * eBay's id of the feedback entry. Populated whenever the provider has data for the entity.
   */
  feedbackId: string;
  /**
   * Who left it, as eBay shows it (masked, e.g. c***7, or "eBay automated feedback").
   */
  from?: string | null;
  /**
   * The feedback score of whoever left it, when eBay shows it.
   */
  fromFeedbackScore?: number | null;
  /**
   * Currency code of itemPrice (e.g. USD, GBP).
   */
  itemCurrency?: string | null;
  /**
   * The eBay item the feedback is about.
   */
  itemId?: string | null;
  /**
   * What the item sold for, in itemCurrency.
   */
  itemPrice?: number | null;
  /**
   * The title of that item.
   */
  itemTitle?: string | null;
  /**
   * positive, neutral or negative. Populated whenever the provider has data for the entity.
   */
  rating: string;
  /**
   * When it was left, as eBay labels it (e.g. "Past month", "Past 6 months"); eBay shows no exact date.
   */
  timeframe?: string | null;
  /**
   * True when eBay marks it a verified purchase.
   */
  verifiedPurchase?: boolean | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of eBay Seller Feedback (ebay.seller_feedback).
 */
export interface EbaySellerFeedbackData {
  /**
   * Detailed seller rating for accurate description, out of 5.
   */
  accurateDescriptionRating?: number | null;
  /**
   * Detailed seller rating for communication, out of 5.
   */
  communicationRating?: number | null;
  /**
   * Feedback entries the seller received, newest first. Populated whenever the provider has data for the entity.
   */
  items: EbaySellerFeedbackItem[];
  /**
   * Negative ratings in the last 12 months.
   */
  negativeLast12Months?: number | null;
  /**
   * Negative ratings in the last 6 months.
   */
  negativeLast6Months?: number | null;
  /**
   * Negative ratings in the last month.
   */
  negativeLastMonth?: number | null;
  /**
   * Neutral ratings in the last 12 months.
   */
  neutralLast12Months?: number | null;
  /**
   * Neutral ratings in the last 6 months.
   */
  neutralLast6Months?: number | null;
  /**
   * Neutral ratings in the last month.
   */
  neutralLastMonth?: number | null;
  /**
   * Opaque cursor for the next page of feedback, or null when this is the last page. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
  /**
   * Positive ratings in the last 12 months.
   */
  positiveLast12Months?: number | null;
  /**
   * Positive ratings in the last 6 months.
   */
  positiveLast6Months?: number | null;
  /**
   * Positive ratings in the last month.
   */
  positiveLastMonth?: number | null;
  /**
   * Detailed seller rating for reasonable shipping cost, out of 5.
   */
  shippingCostRating?: number | null;
  /**
   * Detailed seller rating for shipping speed, out of 5.
   */
  shippingSpeedRating?: number | null;
  /**
   * Feedback entries the member has received in all.
   */
  totalFeedback?: number | null;
}

/**
 * Input for eBay Seller Listings (ebay.seller_listings).
 */
export interface EbaySellerListingsInput {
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
   * 1-based page of the seller's listings, 60 a page. Each page is billed as one request.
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
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * eBay seller username, as in https://www.ebay.com/usr/<username>, e.g. musicmagpie. eBay Search and eBay Product return it as sellerName.
   */
  username: string;
}

export interface EbaySellerListingsItem {
  /**
   * Condition as eBay shows it (Brand New, Pre-Owned, ...).
   */
  condition?: string | null;
  /**
   * ISO currency code of the price (e.g. USD).
   */
  currency?: string | null;
  /**
   * Primary listing image URL.
   */
  image?: string | null;
  /**
   * eBay item identifier. Populated whenever the provider has data for the entity.
   */
  itemId: string;
  /**
   * Buy It Now or Auction, as eBay shows it.
   */
  listingType?: string | null;
  /**
   * Where the item ships from.
   */
  location?: string | null;
  /**
   * Listing price.
   */
  price?: number | null;
  /**
   * Shipping cost or free-delivery label.
   */
  shippingCost?: string | null;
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
 * The `data` payload of eBay Seller Listings (ebay.seller_listings).
 */
export interface EbaySellerListingsData {
  /**
   * True when another page of listings follows this one (request it with page + 1), or null when not reported.
   */
  hasMore?: boolean | null;
  /**
   * The seller's active listings. Populated whenever the provider has data for the entity.
   */
  items: EbaySellerListingsItem[];
}

/**
 * Input for eBay Sold Listings (ebay.sold_listings).
 */
export interface EbaySoldListingsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional numeric eBay category id to search within (e.g. 9355 for Cell Phones & Smartphones, 9394 for Cell Phone Accessories).
   */
  categoryId?: string;
  /**
   * Item condition filter (e.g. used).
   * One of: any, new, used.
   * Default: any.
   */
  condition?: "any" | "new" | "used";
  /**
   * Only return listings sold on or before this date, inclusive, in YYYY-MM-DD format (e.g. 2026-09-15). This bound is applied to each page after it is fetched, so a page can hold fewer than limit listings, or none, while hasMore is still true: keep requesting the next page until hasMore is false.
   */
  endDate?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Maximum number of results to return (1-60, default 60).
   * Range: minimum 1, maximum 60.
   * Default: 60.
   */
  limit?: number;
  /**
   * Restrict to a listing format; omit or use all for both (e.g. auction for auction sales only).
   * One of: all, auction, buy_it_now.
   */
  listingType?: "all" | "auction" | "buy_it_now";
  /**
   * Optional maximum sold price in the site currency (e.g. 500).
   * Range: minimum 0.
   */
  maxPrice?: number;
  /**
   * Optional minimum sold price in the site currency (e.g. 200).
   * Range: minimum 0.
   */
  minPrice?: number;
  /**
   * 1-based results page. Use with hasMore in the output to paginate, and keep query, filters, and limit the same while walking pages, because limit sets the page size.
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
   * Search keyword for sold items (e.g. iphone 13 pro).
   */
  query: string;
  /**
   * Only this eBay seller's sold listings (eBay username).
   */
  seller?: string;
  /**
   * eBay country site to search. Sold-listing coverage is currently US only.
   * One of: ebay.com.
   * Default: ebay.com.
   */
  site?: "ebay.com";
  /**
   * Result sort order; omitted means ended_recently (e.g. price_high sorts by highest sold price plus shipping first).
   * One of: ended_recently, price_low, price_high.
   */
  sort?: "ended_recently" | "price_low" | "price_high";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Only return listings sold on or after this date, inclusive, in YYYY-MM-DD format (e.g. 2026-09-01).
   */
  startDate?: string;
}

export interface EbaySoldListingsItem {
  /**
   * True when eBay marked the sale as Best Offer accepted. Absent when the source could not tell.
   */
  bestOfferAccepted?: boolean;
  /**
   * Number of bids the listing received, for auction sales.
   */
  bidCount?: number;
  /**
   * Item condition as listed (e.g. Pre-Owned).
   */
  condition?: string;
  /**
   * ISO country code of the eBay marketplace the sale happened on.
   */
  countryCode?: string;
  /**
   * eBay catalog product identifier (ePID), when the listing is matched to a catalog product.
   */
  epid?: string;
  /**
   * Primary listing image URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * All listing image URLs, primary first.
   */
  images?: string[];
  /**
   * eBay item identifier. Populated whenever the provider has data for the entity.
   */
  itemId: string;
  /**
   * Sale format: Auction or Fixed price.
   */
  listingType?: string;
  /**
   * Seller's lifetime feedback count. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  sellerFeedbackCount?: number;
  /**
   * Seller's positive-feedback percentage. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  sellerFeedbackPercent?: number;
  /**
   * Seller's eBay username. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  sellerUsername?: string;
  /**
   * Shipping the buyer paid, in the site currency (e.g. "$5.55"; "$0" is free shipping).
   */
  shippingCost?: string;
  /**
   * ISO currency code of the sold price (e.g. USD).
   */
  soldCurrency?: string;
  /**
   * Final sold price in the site currency. When bestOfferAccepted is true this is the listing's asking price: eBay does not publish the accepted offer amount.
   */
  soldPrice?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the sale ended. Most sales carry the time to the minute; some carry only the day, as midnight UTC.
   */
  soldUtc?: number;
  /**
   * Listing title as it appeared on eBay. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Canonical listing URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of eBay Sold Listings (ebay.sold_listings).
 */
export interface EbaySoldListingsData {
  /**
   * True when another results page exists. With endDate set a page can be short or empty while this is still true; request page + 1 to continue.
   */
  hasMore?: boolean;
  /**
   * Sold listing records: title, sold price, sale date, condition, seller, and item URL. Populated whenever the provider has data for the entity.
   */
  items: EbaySoldListingsItem[];
}

/**
 * Input for eBay Sold Listings Full (ebay.sold_listings_full).
 */
export interface EbaySoldListingsFullInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional numeric eBay category id to search within (e.g. 9355 for Cell Phones & Smartphones, 9394 for Cell Phone Accessories).
   */
  categoryId?: string;
  /**
   * Item condition filter (e.g. used).
   * One of: any, new, used.
   * Default: any.
   */
  condition?: "any" | "new" | "used";
  /**
   * Only return listings sold on or before this date, inclusive, in YYYY-MM-DD format (e.g. 2026-09-15). This bound is applied to each page after it is fetched, so a page can hold fewer than limit listings, or none, while hasMore is still true: keep requesting the next page until hasMore is false.
   */
  endDate?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Maximum number of sold listings to return with their details (1-60, default 20). You pay per listing whose details came back, and a larger limit takes longer.
   * Range: minimum 1, maximum 60.
   * Default: 20.
   */
  limit?: number;
  /**
   * Restrict to a listing format; omit or use all for both (e.g. auction for auction sales only).
   * One of: all, auction, buy_it_now.
   */
  listingType?: "all" | "auction" | "buy_it_now";
  /**
   * Optional maximum sold price in the site currency (e.g. 500).
   * Range: minimum 0.
   */
  maxPrice?: number;
  /**
   * Optional minimum sold price in the site currency (e.g. 200).
   * Range: minimum 0.
   */
  minPrice?: number;
  /**
   * 1-based results page. Use with hasMore in the output to paginate, and keep query, filters, and limit the same while walking pages, because limit sets the page size.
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
   * Search keyword for sold items (e.g. iphone 13 pro).
   */
  query: string;
  /**
   * Only this eBay seller's sold listings (eBay username).
   */
  seller?: string;
  /**
   * eBay country site to search. Sold-listing coverage is currently US only.
   * One of: ebay.com.
   * Default: ebay.com.
   */
  site?: "ebay.com";
  /**
   * Result sort order; omitted means ended_recently (e.g. price_high sorts by highest sold price plus shipping first).
   * One of: ended_recently, price_low, price_high.
   */
  sort?: "ended_recently" | "price_low" | "price_high";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Only return listings sold on or after this date, inclusive, in YYYY-MM-DD format (e.g. 2026-09-01).
   */
  startDate?: string;
}

export interface EbaySoldListingsFullItem {
  /**
   * True when eBay marked the sale as Best Offer accepted. Absent when the source could not tell.
   */
  bestOfferAccepted?: boolean;
  /**
   * Number of bids the listing received, for auction sales.
   */
  bidCount?: number;
  /**
   * Brand as listed, when the seller filled it in.
   */
  brand?: string;
  /**
   * Full category path, e.g. "Electronics>Cell Phones & Accessories>Cell Phones & Smartphones".
   */
  category?: string;
  /**
   * Item condition as listed (e.g. Pre-Owned).
   */
  condition?: string;
  /**
   * ISO country code of the eBay marketplace the sale happened on.
   */
  countryCode?: string;
  /**
   * The seller's own listing description, as plain text.
   */
  description?: string;
  /**
   * True when the listing's own page was read, so specifications, all photos and the description are included. False when eBay did not serve that page in time: the sold record is still returned, and the listing is not charged.
   */
  detailsFound: boolean;
  /**
   * eBay catalog product identifier (ePID), when the listing is matched to a catalog product.
   */
  epid?: string;
  /**
   * Primary listing image URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * All listing photos, full size, main photo first. Only the main photo when detailsFound is false.
   */
  images?: string[];
  /**
   * eBay item identifier. Populated whenever the provider has data for the entity.
   */
  itemId: string;
  /**
   * Where the item ships from, as displayed (e.g. Brooklyn, New York, United States).
   */
  itemLocation?: string;
  /**
   * Sale format: Auction or Fixed price.
   */
  listingType?: string;
  /**
   * Seller's lifetime feedback count. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  sellerFeedbackCount?: number;
  /**
   * Seller's positive-feedback percentage. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  sellerFeedbackPercent?: number;
  /**
   * Seller's eBay username. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  sellerUsername?: string;
  /**
   * Shipping the buyer paid, in the site currency (e.g. "$5.55"; "$0" is free shipping).
   */
  shippingCost?: string;
  /**
   * ISO currency code of the sold price (e.g. USD).
   */
  soldCurrency?: string;
  /**
   * Final sold price in the site currency. When bestOfferAccepted is true this is the listing's asking price: eBay does not publish the accepted offer amount.
   */
  soldPrice?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the sale ended. Most sales carry the time to the minute; some carry only the day, as midnight UTC.
   */
  soldUtc?: number;
  /**
   * The listing's item-specifics table, as the seller filled it in. This is where MPN, Model, Storage Capacity, Compatible Brand and every other per-category attribute lives; the set of names varies by category. eBay's boilerplate condition blurb is removed.
   */
  specifications?: EbaySoldListingsFullSpecification[];
  /**
   * Listing title as it appeared on eBay. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Canonical listing URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

export interface EbaySoldListingsFullSpecification {
  /**
   * Attribute name as eBay labels it (e.g. MPN, Storage Capacity).
   */
  name?: string;
  /**
   * Attribute value as the seller entered it.
   */
  value?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of eBay Sold Listings Full (ebay.sold_listings_full).
 */
export interface EbaySoldListingsFullData {
  /**
   * True when another results page exists. With endDate set a page can be short or empty while this is still true; request page + 1 to continue.
   */
  hasMore?: boolean;
  /**
   * Sold listing records: title, sold price, sale date, condition and seller, with the listing's item specifics, photos and description. Populated whenever the provider has data for the entity.
   */
  items: EbaySoldListingsFullItem[];
}

/**
 * Input for eBay Sold Listings (Basic) (ebay.sold_listings_thin).
 */
export interface EbaySoldListingsThinInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Item condition filter (e.g. used).
   * One of: any, new, used.
   * Default: any.
   */
  condition?: "any" | "new" | "used";
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Maximum number of results to return (1-60, default 25).
   * Range: minimum 1, maximum 60.
   * Default: 25.
   */
  limit?: number;
  /**
   * Restrict to a listing format; omit or use all for both (e.g. auction for auction sales only).
   * One of: all, auction, buy_it_now.
   */
  listingType?: "all" | "auction" | "buy_it_now";
  /**
   * Optional maximum sold price in the site currency (e.g. 500).
   * Range: minimum 0.
   */
  maxPrice?: number;
  /**
   * Optional minimum sold price in the site currency (e.g. 200).
   * Range: minimum 0.
   */
  minPrice?: number;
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
   * Search keyword for sold items (e.g. iphone 13 pro).
   */
  query: string;
  /**
   * eBay country site to search. Sold-listing coverage is currently US only.
   * One of: ebay.com.
   * Default: ebay.com.
   */
  site?: "ebay.com";
  /**
   * Result sort order; omitted means ended_recently (e.g. price_high sorts by highest sold price plus shipping first).
   * One of: ended_recently, price_low, price_high.
   */
  sort?: "ended_recently" | "price_low" | "price_high";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface EbaySoldListingsThinItem {
  /**
   * True when eBay marked the sale as Best Offer accepted. Absent when the source could not tell.
   */
  bestOfferAccepted?: boolean;
  /**
   * Number of bids the listing received, for auction sales.
   */
  bidCount?: number;
  /**
   * Item condition as listed (e.g. Pre-Owned).
   */
  condition?: string;
  /**
   * Primary listing image URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * eBay item identifier. Populated whenever the provider has data for the entity.
   */
  itemId: string;
  /**
   * Sale format: Auction or Fixed price.
   */
  listingType?: string;
  /**
   * Shipping the buyer paid, in the site currency (e.g. "$5.55"; "$0" is free shipping).
   */
  shippingCost?: string;
  /**
   * ISO currency code of the sold price (e.g. USD).
   */
  soldCurrency?: string;
  /**
   * Final sold price in the site currency. When bestOfferAccepted is true this is the listing's asking price: eBay does not publish the accepted offer amount.
   */
  soldPrice?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the sale ended. Most sales carry the time to the minute; some carry only the day, as midnight UTC.
   */
  soldUtc?: number;
  /**
   * Listing title as it appeared on eBay. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Canonical listing URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of eBay Sold Listings (Basic) (ebay.sold_listings_thin).
 */
export interface EbaySoldListingsThinData {
  /**
   * Sold listing records: title, sold price, sale date, condition, format, bids, and item URL, without seller details. Populated whenever the provider has data for the entity.
   */
  items: EbaySoldListingsThinItem[];
}

/**
 * Typed methods for the ebay platform. Attached to the AnyAPI client as
 * `client.ebay`.
 */
export class EbayNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * eBay Accepted Offer Prices
   *
   * Retrieve completed eBay sales for any keyword with the price the buyer actually paid, including accepted Best Offer amounts where available, plus the sale date, units sold, shipping, and format. History is available back to December 2023. Auctions are never Best Offers, so look at fixed-price sales. Results come back newest first, so with a small limit the sales can cover only the last few days of a date window; raise limit (up to 240) or walk pages to cover more of it. To page, send page 2, 3 and so on while hasMore is true, keeping query, dates, filters and limit the same; paging needs a limit of at least 10.
   *
   * @example
   * const res = await client.ebay.acceptedOffers({ query: "Gibson Les Paul Standard 60s", condition: "used", limit: 10 });
   */
  acceptedOffers(
    input: EbayAcceptedOffersInput,
    options?: RequestOptions,
  ): Promise<RunResult<EbayAcceptedOffersData>> {
    return this._core.run("ebay.accepted_offers", input, options);
  }

  /**
   * eBay Product
   *
   * Fetch one eBay listing by URL and get the full offer record: price, condition, shipping, item location, seller feedback, quantity, watchers, and live auction state (bid count and end time).
   *
   * @example
   * const res = await client.ebay.product({ url: "https://www.ebay.com/itm/133576802017" });
   */
  product(
    input: EbayProductInput,
    options?: RequestOptions,
  ): Promise<RunResult<EbayProductData>> {
    return this._core.run("ebay.product", input, options);
  }

  /**
   * eBay Product Full
   *
   * Fetch one eBay listing by URL with the complete item-specifics table the seller filled in (MPN, model, capacity, compatibility and every other per-category attribute), the seller's full description, every listing image, and the seller's feedback record.
   *
   * @example
   * const res = await client.ebay.productFull({ url: "https://www.ebay.com/itm/133576802017" });
   */
  productFull(
    input: EbayProductFullInput,
    options?: RequestOptions,
  ): Promise<RunResult<EbayProductFullData>> {
    return this._core.run("ebay.product_full", input, options);
  }

  /**
   * eBay Product Reviews
   *
   * Read buyer reviews of one eBay catalog product (the eBay product page, by its product id), 10 a page, newest first: each review's stars, title, text, reviewer, date, verified-purchase flag, condition bought and seller, plus the product's average rating, rating and review counts and star distribution.
   *
   * @example
   * const res = await client.ebay.productReviews({ productId: "19040936896" });
   */
  productReviews(
    input: EbayProductReviewsInput,
    options?: RequestOptions,
  ): Promise<RunResult<EbayProductReviewsData>> {
    return this._core.run("ebay.product_reviews", input, options);
  }

  /**
   * Iterate every result of eBay Product Reviews across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterProductReviews(
    input: EbayProductReviewsInput,
    options?: RequestOptions,
  ): Paginator<EbayProductReviewsItem, RunResult<EbayProductReviewsData>> {
    return paginate<EbayProductReviewsItem, RunResult<EbayProductReviewsData>>(
      this._core,
      "ebay.product_reviews",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * eBay Search
   *
   * Search eBay active listings by keyword with optional price-range, item-condition, listing-type, and sort filters and get title, price, condition, shipping, and seller in one normalized response.
   *
   * @example
   * const res = await client.ebay.search({ query: "nintendo switch", limit: 3, sort: "price_low" });
   */
  search(
    input: EbaySearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<EbaySearchData>> {
    return this._core.run("ebay.search", input, options);
  }

  /**
   * eBay Seller
   *
   * Look up one eBay seller by username and get its store name and link, positive feedback share, items sold, followers, feedback score, member-since date, country, business and Top Rated status, and 12-month rating counts, in one normalized response.
   *
   * @example
   * const res = await client.ebay.seller({ username: "musicmagpie" });
   */
  seller(
    input: EbaySellerInput,
    options?: RequestOptions,
  ): Promise<RunResult<EbaySellerData>> {
    return this._core.run("ebay.seller", input, options);
  }

  /**
   * eBay Seller Feedback
   *
   * Read the feedback an eBay seller has received, newest first, 25 entries a page: each entry's rating, comment, who left it, when, and the item and price it was about, plus the seller's total feedback count, 1, 6 and 12-month rating counts and detailed seller ratings.
   *
   * @example
   * const res = await client.ebay.sellerFeedback({ username: "musicmagpie" });
   */
  sellerFeedback(
    input: EbaySellerFeedbackInput,
    options?: RequestOptions,
  ): Promise<RunResult<EbaySellerFeedbackData>> {
    return this._core.run("ebay.seller_feedback", input, options);
  }

  /**
   * Iterate every result of eBay Seller Feedback across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSellerFeedback(
    input: EbaySellerFeedbackInput,
    options?: RequestOptions,
  ): Paginator<EbaySellerFeedbackItem, RunResult<EbaySellerFeedbackData>> {
    return paginate<EbaySellerFeedbackItem, RunResult<EbaySellerFeedbackData>>(
      this._core,
      "ebay.seller_feedback",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * eBay Seller Listings
   *
   * List the items one eBay seller has for sale, by username, 60 a page: each listing's item id, title, link, price, currency, condition, Buy It Now or auction, shipping, location and image.
   *
   * @example
   * const res = await client.ebay.sellerListings({ username: "musicmagpie" });
   */
  sellerListings(
    input: EbaySellerListingsInput,
    options?: RequestOptions,
  ): Promise<RunResult<EbaySellerListingsData>> {
    return this._core.run("ebay.seller_listings", input, options);
  }

  /**
   * eBay Sold Listings
   *
   * Retrieve recently sold eBay listings for any keyword with optional price-range, condition, category, sold-date, and sort filters, page by page (sold price, sale date, condition, seller, item details); ideal for pricing research.
   *
   * @example
   * const res = await client.ebay.soldListings({ query: "iphone 13 pro", sort: "ended_recently" });
   */
  soldListings(
    input: EbaySoldListingsInput,
    options?: RequestOptions,
  ): Promise<RunResult<EbaySoldListingsData>> {
    return this._core.run("ebay.sold_listings", input, options);
  }

  /**
   * eBay Sold Listings Full
   *
   * Search recently sold eBay listings and get each one's item specifics, every photo and the seller's description in the same answer, with the sold price, sale date, condition and seller; ideal for checking the exact model and condition of comps without a second call.
   *
   * @example
   * const res = await client.ebay.soldListingsFull({ query: "fender stratocaster american professional ii", condition: "used", limit: 5 });
   */
  soldListingsFull(
    input: EbaySoldListingsFullInput,
    options?: RequestOptions,
  ): Promise<RunResult<EbaySoldListingsFullData>> {
    return this._core.run("ebay.sold_listings_full", input, options);
  }

  /**
   * eBay Sold Listings (Basic)
   *
   * Retrieve recently sold eBay listings for any keyword with the sold price, sale date, condition, format, bids, and whether a Best Offer was accepted, without seller details; the lighter sibling of eBay Sold Listings for price comps.
   *
   * @example
   * const res = await client.ebay.soldListingsThin({ query: "iphone 13 pro", limit: 10, sort: "ended_recently" });
   */
  soldListingsThin(
    input: EbaySoldListingsThinInput,
    options?: RequestOptions,
  ): Promise<RunResult<EbaySoldListingsThinData>> {
    return this._core.run("ebay.sold_listings_thin", input, options);
  }
}
