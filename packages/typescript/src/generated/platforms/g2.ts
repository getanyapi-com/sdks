// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for G2 Alternatives (g2.alternatives).
 */
export interface G2AlternativesInput {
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
   * G2 product slug or URL (e.g. slack or https://www.g2.com/products/slack).
   */
  product: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * One alternative G2 lists for the product.
 */
export interface G2AlternativesItem {
  /**
   * Product description, or null when not given.
   */
  description?: string | null;
  /**
   * Product logo URL, or null when there is none.
   */
  image?: string | null;
  /**
   * Product name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Rank on G2's alternatives page, starting at 1. Populated whenever the provider has data for the entity.
   */
  position: number;
  /**
   * Average G2 star rating out of 5, or null when it has none.
   */
  rating?: number | null;
  /**
   * Number of G2 reviews, or null when not given.
   */
  reviewCount?: number | null;
  /**
   * What G2 reviewers say about it compared with the product asked about, for example "Easier to admin", or null when G2 shows none.
   */
  reviewersSay?: string[] | null;
  /**
   * G2 categories it shares with the product asked about, or null when G2 shows none.
   */
  sharedCategories?: string[] | null;
  /**
   * G2 product slug of the alternative. Populated whenever the provider has data for the entity.
   */
  slug: string;
  /**
   * G2 product reviews page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Name of the company that sells it, or null when not given.
   */
  vendorName?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of G2 Alternatives (g2.alternatives).
 */
export interface G2AlternativesData {
  /**
   * Alternatives in the order G2 ranks them. Populated whenever the provider has data for the entity.
   */
  items: G2AlternativesItem[];
}

/**
 * Input for G2 Category (g2.category).
 */
export interface G2CategoryInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * G2 category slug or URL (e.g. crm or https://www.g2.com/categories/crm).
   */
  category: string;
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
}

/**
 * One product listed in the G2 category.
 */
export interface G2CategoryItem {
  /**
   * Product logo URL, or null when there is none.
   */
  image?: string | null;
  /**
   * Product name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Rank in G2's ordering across the whole category, counting from 1: the second page continues from where the first ended. Populated whenever the provider has data for the entity.
   */
  position: number;
  /**
   * Average G2 star rating out of 5, or null when it has none.
   */
  rating?: number | null;
  /**
   * Number of G2 reviews, or null when not given.
   */
  reviewCount?: number | null;
  /**
   * G2 product slug; pass it to g2.product. Populated whenever the provider has data for the entity.
   */
  slug: string;
  /**
   * G2 product page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Name of the company that sells it, or null when not given.
   */
  vendorName?: string | null;
  /**
   * G2 seller slug of that company, or null when not given.
   */
  vendorSlug?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of G2 Category (g2.category).
 */
export interface G2CategoryData {
  /**
   * Products in G2's default ranking for the category. Populated whenever the provider has data for the entity.
   */
  items: G2CategoryItem[];
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
}

/**
 * Input for G2 Compare (g2.compare).
 */
export interface G2CompareInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * G2 product to compare it with slug or URL (e.g. microsoft-teams or https://www.g2.com/products/microsoft-teams).
   */
  compareWith: string;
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
   * G2 product slug or URL (e.g. slack or https://www.g2.com/products/slack).
   */
  product: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * One product in G2's side-by-side comparison.
 */
export interface G2CompareItem {
  /**
   * Average discount reviewers report, for example "11%", or null when G2 shows none.
   */
  averageDiscount?: string | null;
  /**
   * G2 categories the product is listed in, or null when not given.
   */
  categories?: string[] | null;
  /**
   * The themes reviewers most often dislike, as G2 labels them, or null when G2 shows none.
   */
  cons?: string[] | null;
  /**
   * Whether G2 shows a free trial, or null when not given.
   */
  freeTrial?: boolean | null;
  /**
   * Product logo URL, or null when there is none.
   */
  image?: string | null;
  /**
   * Product name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Name of the plan the entry price belongs to, or null when not given.
   */
  pricePlan?: string | null;
  /**
   * Entry price G2 shows, for example "$8.75", or null when not given.
   */
  priceText?: string | null;
  /**
   * What the entry price is per, for example "Per User Per Month", or null when not given.
   */
  priceUnit?: string | null;
  /**
   * The themes reviewers most often like, as G2 labels them, or null when G2 shows none.
   */
  pros?: string[] | null;
  /**
   * Average G2 star rating out of 5, or null when it has none.
   */
  rating?: number | null;
  /**
   * Reviewers' typical time to return on investment, or null when G2 shows none.
   */
  returnOnInvestment?: string | null;
  /**
   * Number of G2 reviews, or null when not given.
   */
  reviewCount?: number | null;
  /**
   * G2 product slug. Populated whenever the provider has data for the entity.
   */
  slug: string;
  /**
   * Reviewers' typical time to go live, for example "6 months", or null when G2 shows none.
   */
  timeToImplement?: string | null;
  /**
   * G2 product reviews page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of G2 Compare (g2.compare).
 */
export interface G2CompareData {
  /**
   * The two products, in the order asked. Populated whenever the provider has data for the entity.
   */
  items: G2CompareItem[];
}

/**
 * Input for G2 Product (g2.product).
 */
export interface G2ProductInput {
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
   * G2 product slug or URL (e.g. slack or https://www.g2.com/products/slack).
   */
  product: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `categories`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be null on a product that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("categories" | "id" | "image" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * The `data` payload of G2 Product (g2.product).
 */
export interface G2ProductData {
  /**
   * Names of the G2 categories the product is listed in, or null when the source does not report them (name it in requireFields to get a source that does).
   */
  categories?: string[] | null;
  /**
   * Product description, or null when the source does not report it.
   */
  description?: string | null;
  /**
   * G2 product id, or null when the source does not report it.
   */
  id?: string | null;
  /**
   * Product logo URL, or null when there is none or the source does not report it.
   */
  image?: string | null;
  /**
   * Product name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Average G2 star rating out of 5, or null when the product has none.
   */
  rating?: number | null;
  /**
   * Number of G2 reviews, or null when not given.
   */
  reviewCount?: number | null;
  /**
   * G2 product slug, as in g2.com/products/<slug>. Populated whenever the provider has data for the entity.
   */
  slug: string;
  /**
   * G2 product reviews page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Name of the company that sells the product, or null when not given.
   */
  vendorName?: string | null;
  /**
   * G2 seller slug of that company; pass it to g2.vendor. Null when not given.
   */
  vendorSlug?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for G2 Reviews (g2.reviews).
 */
export interface G2ReviewsInput {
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
   * Maximum number of reviews to return. The minimum is 50 because G2 review sources will not serve a smaller page. Most sources bill per returned review, so a lower limit costs less; a backup may bill per call or per page of ten instead. When the main source is down, a backup may answer the newest reviews with at most 25; the hint then says so.
   * Range: minimum 50, maximum 100.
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
   * G2 product slug, for example hubspot-marketing-hub. A full G2 product URL is also accepted and reduced to its slug.
   */
  product: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `productSlug`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a review that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "authorCountry"
    | "helpfulVotes"
    | "marketSegment"
    | "productId"
    | "productSlug"
    | "ratings"
    | "responseType"
    | "reviewSource"
    | "sourceType"
    | "status"
    | "switchedFrom"
    | (string & {})
  )[];
  /**
   * Sort order for the returned reviews: newest first, most helpful first, highest or lowest rated first, or G2's own default ordering.
   * One of: recent, helpful, highest, lowest, default.
   * Default: recent.
   */
  sortBy?: "recent" | "helpful" | "highest" | "lowest" | "default";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface G2ReviewsItem {
  /**
   * Reviewer's display name. G2 abbreviates most reviewers, for example Michael D. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  author?: string;
  /**
   * Country the reviewer is based in.
   */
  authorCountry?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) of when the review was published. On older reviews where G2 records no publication date, and from some sources, it is the date the review was submitted, usually a few hours earlier. Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * The reviewer's answer to G2's question about what they dislike. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  dislikes?: string;
  /**
   * Number of readers who marked the review helpful.
   */
  helpfulVotes?: number;
  /**
   * G2 identifier for the review. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * The reviewer's answer to G2's question about what they like best. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  likes?: string;
  /**
   * G2 market segment of the reviewer's company: Small-Business, Mid-Market, or Enterprise.
   */
  marketSegment?: string;
  /**
   * Likelihood the reviewer would recommend the product, on a 0 to 10 scale. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  nps?: number;
  /**
   * The reviewer's answer to G2's question about what problems the product solves and how that benefits them. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  problemsSolved?: string;
  /**
   * G2's numeric product id, as a string.
   */
  productId?: string;
  /**
   * Name of the product the review is about. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  productName?: string;
  /**
   * G2 slug of the product the review is about.
   */
  productSlug?: string;
  /**
   * Star rating the reviewer gave, on a 0.5 to 5 scale in half-star steps. Populated whenever the provider has data for the entity.
   */
  rating: number;
  /**
   * G2's rating rubric, each on G2's 1 to 7 scale. A reviewer may skip any of them, and the last two are asked far less often.
   */
  ratings?: {
    /**
     * Rating for how easy the product is to administer.
     */
    easeOfAdmin?: number;
    /**
     * Rating for how easy the vendor is to do business with.
     */
    easeOfDoingBusinessWith?: number;
    /**
     * Rating for how easy the product is to set up.
     */
    easeOfSetup?: number;
    /**
     * Rating for how easy the product is to use.
     */
    easeOfUse?: number;
    /**
     * Rating for how well the product meets the reviewer's requirements.
     */
    meetsRequirements?: number;
    /**
     * Rating for the quality of the vendor's support.
     */
    qualityOfSupport?: number;
  };
  /**
   * Form the review was submitted in, for example text or video.
   */
  responseType?: string;
  /**
   * How G2 collected the review, for example organic or vendor.
   */
  reviewSource?: string;
  /**
   * How G2 collected the review (e.g. vendor, organic).
   */
  sourceType?: string;
  /**
   * Moderation status of the review on G2 (e.g. approved).
   */
  status?: string;
  /**
   * Whether the reviewer switched from another product. Null when G2 does not record an answer.
   */
  switchedFrom?: boolean | null;
  /**
   * Headline the reviewer gave the review. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  title?: string;
  /**
   * Canonical G2 URL for the review. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of G2 Reviews (g2.reviews).
 */
export interface G2ReviewsData {
  /**
   * G2 reviews for the requested product. Populated whenever the provider has data for the entity.
   */
  items: G2ReviewsItem[];
}

/**
 * Input for G2 Vendor (g2.vendor).
 */
export interface G2VendorInput {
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
   * G2 seller slug or URL (e.g. salesforce or https://www.g2.com/sellers/salesforce).
   */
  vendor: string;
}

/**
 * One product the company sells on G2.
 */
export interface G2VendorProduct {
  /**
   * Product description, or null when not given.
   */
  description?: string | null;
  /**
   * Product name.
   */
  name: string;
  /**
   * Number of G2 reviews, or null when not given.
   */
  reviewCount?: number | null;
  /**
   * G2 product slug; pass it to g2.product.
   */
  slug: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of G2 Vendor (g2.vendor).
 */
export interface G2VendorData {
  /**
   * Number of G2 categories the company's products are in, or null when the source does not report it.
   */
  categoryCount?: number | null;
  /**
   * The company's description on G2, or null when not given.
   */
  description?: string | null;
  /**
   * Year the company was founded (G2's "serving customers since"), or null when not given.
   */
  founded?: number | null;
  /**
   * Headquarters location, or null when not given.
   */
  headquarters?: string | null;
  /**
   * Company name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Number of products the company lists on G2, or null when not given.
   */
  productCount?: number | null;
  /**
   * The first products listed on the seller page (G2 lists about 9 at a time), not the full list; productCount gives the total.
   */
  products?: G2VendorProduct[] | null;
  /**
   * Average G2 star rating across the company's products, or null when the source does not report it.
   */
  rating?: number | null;
  /**
   * Total G2 reviews across the company's products, or null when not given.
   */
  reviewCount?: number | null;
  /**
   * G2 seller slug, as in g2.com/sellers/<slug>. Populated whenever the provider has data for the entity.
   */
  slug: string;
  /**
   * G2 seller page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Company website, or null when not given or the source does not report it.
   */
  website?: string | null;
  [extra: string]: unknown;
}

/**
 * Typed methods for the g2 platform. Attached to the AnyAPI client as
 * `client.g2`.
 */
export class G2Namespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * G2 Alternatives
   *
   * List the alternatives G2 ranks for a software product, by slug or URL: each one's rating, review count, seller, what reviewers say in comparison, and the categories they share.
   *
   * @example
   * const res = await client.g2.alternatives({ product: "slack" });
   */
  alternatives(
    input: G2AlternativesInput,
    options?: RequestOptions,
  ): Promise<RunResult<G2AlternativesData>> {
    return this._core.run("g2.alternatives", input, options);
  }

  /**
   * G2 Category
   *
   * List the software products in a G2 category, by category slug or URL, in G2's default ranking: each product's rating, review count and seller. Page with cursor.
   *
   * @example
   * const res = await client.g2.category({ category: "crm" });
   */
  category(
    input: G2CategoryInput,
    options?: RequestOptions,
  ): Promise<RunResult<G2CategoryData>> {
    return this._core.run("g2.category", input, options);
  }

  /**
   * Iterate every result of G2 Category across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterCategory(
    input: G2CategoryInput,
    options?: RequestOptions,
  ): Paginator<G2CategoryItem, RunResult<G2CategoryData>> {
    return paginate<G2CategoryItem, RunResult<G2CategoryData>>(
      this._core,
      "g2.category",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * G2 Compare
   *
   * Compare two software products side by side on G2, by slug or URL: rating, review count, entry price and plan, free trial, time to implement, return on investment, average discount, and what reviewers most like and dislike.
   *
   * @example
   * const res = await client.g2.compare({ compareWith: "microsoft-teams", product: "slack" });
   */
  compare(
    input: G2CompareInput,
    options?: RequestOptions,
  ): Promise<RunResult<G2CompareData>> {
    return this._core.run("g2.compare", input, options);
  }

  /**
   * G2 Product
   *
   * Fetch a G2 software product profile by slug or URL: name, seller, star rating, review count, categories and description.
   *
   * @example
   * const res = await client.g2.product({ product: "slack" });
   */
  product(
    input: G2ProductInput,
    options?: RequestOptions,
  ): Promise<RunResult<G2ProductData>> {
    return this._core.run("g2.product", input, options);
  }

  /**
   * G2 Reviews
   *
   * Pull G2 software reviews for any product: star rating, what reviewers like and dislike, problems solved, market segment, and G2's rating rubric as clean JSON.
   *
   * @example
   * const res = await client.g2.reviews({ product: "hubspot-marketing-hub", limit: 50, sortBy: "recent" });
   */
  reviews(
    input: G2ReviewsInput,
    options?: RequestOptions,
  ): Promise<RunResult<G2ReviewsData>> {
    return this._core.run("g2.reviews", input, options);
  }

  /**
   * G2 Vendor
   *
   * Fetch a G2 seller (vendor) page by slug or URL: average rating and total reviews across its products, product and category counts, headquarters, founding year, description and the products it sells.
   *
   * @example
   * const res = await client.g2.vendor({ vendor: "salesforce" });
   */
  vendor(
    input: G2VendorInput,
    options?: RequestOptions,
  ): Promise<RunResult<G2VendorData>> {
    return this._core.run("g2.vendor", input, options);
  }
}
