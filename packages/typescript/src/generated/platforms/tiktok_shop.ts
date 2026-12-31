// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for TikTok Shop Categories (tiktok_shop.categories).
 */
export interface TiktokShopCategoriesInput {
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
   * Country code of the TikTok Shop market whose category tree to list. Only US and VN publish a category tree.
   * One of: US, VN.
   * Default: US.
   */
  region?: "US" | "VN";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokShopCategoriesCategorie {
  /**
   * TikTok Shop category id. Populated whenever the provider has data for the entity.
   */
  categoryId: string;
  /**
   * Child categories one level down.
   */
  children?: TiktokShopCategoriesChildren[];
  /**
   * Category tile image URL.
   */
  image?: string;
  /**
   * True when the category has no children.
   */
  isLeaf?: boolean;
  /**
   * Display name of the category. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * URL slug of the category.
   */
  slug?: string;
  [extra: string]: unknown;
}

export interface TiktokShopCategoriesChildren {
  /**
   * TikTok Shop category id.
   */
  categoryId: string;
  /**
   * Category image URL.
   */
  image?: string;
  /**
   * True when the category has no children.
   */
  isLeaf?: boolean;
  /**
   * Display name of the category.
   */
  name: string;
  /**
   * URL slug of the category.
   */
  slug?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Shop Categories (tiktok_shop.categories).
 */
export interface TiktokShopCategoriesData {
  /**
   * Top-level TikTok Shop categories for the market, each with its child categories. Populated whenever the provider has data for the entity.
   */
  categories: TiktokShopCategoriesCategorie[];
}

/**
 * Input for TikTok Shop Creator (tiktok_shop.creator).
 */
export interface TiktokShopCreatorInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * TikTok handle of the creator or shop account, without the @ (e.g. golinutrition).
   */
  handle: string;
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
   * Country code of the TikTok Shop market. Only the US market is served; creators in other markets are not available.
   * One of: us, US.
   * Default: us.
   */
  region?: "us" | "US";
  /**
   * Optional; omit it and a creator not collected yet may come back as the shorter record. Name the output fields this request must be able to return, for example `promotedProducts` or `audienceAge`, and it is served only by a source that returns every one of them, so you never get the shorter record and a creator not collected yet fails as before. Fields you do not name are still returned whenever the serving source has them. A named field can still be absent on a creator that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "audienceAge"
    | "audienceGender"
    | "audienceLocations"
    | "avgCommissionRange"
    | "avgLiveLikes"
    | "avgLiveViews"
    | "avgVideoComments"
    | "avgVideoLikes"
    | "avgVideoViews"
    | "brandCollaborations"
    | "bucket"
    | "categoryId"
    | "gender"
    | "gpm"
    | "liveCount"
    | "liveEngagementRate"
    | "postRate"
    | "promotedProducts"
    | "rating"
    | "sharePct"
    | "state"
    | "videoCount"
    | "videoEngagementRate"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokShopCreatorAudienceAge {
  /**
   * Age bucket, e.g. 25-34.
   */
  bucket?: string;
  /**
   * Share of followers in this bucket, as a percentage.
   */
  sharePct?: number;
  [extra: string]: unknown;
}

export interface TiktokShopCreatorAudienceGender {
  /**
   * Gender label as published upstream.
   */
  gender?: string;
  /**
   * Share of followers, as a percentage.
   */
  sharePct?: number;
  [extra: string]: unknown;
}

export interface TiktokShopCreatorAudienceLocation {
  /**
   * Followers in this location.
   */
  followers?: number;
  /**
   * State or region name.
   */
  state?: string;
  [extra: string]: unknown;
}

export interface TiktokShopCreatorCategorie {
  /**
   * TikTok Shop category id. Null on the shorter record.
   */
  categoryId?: string | null;
  /**
   * Category display name.
   */
  name?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Shop Creator (tiktok_shop.creator).
 */
export interface TiktokShopCreatorData {
  /**
   * Follower age distribution. Null on the shorter record.
   */
  audienceAge?: TiktokShopCreatorAudienceAge[] | null;
  /**
   * Follower gender distribution. Null on the shorter record.
   */
  audienceGender?: TiktokShopCreatorAudienceGender[] | null;
  /**
   * Top follower locations. Null on the shorter record.
   */
  audienceLocations?: TiktokShopCreatorAudienceLocation[] | null;
  /**
   * Banded average affiliate commission rate the creator earns. Empty when upstream does not publish it. Null on the shorter record.
   */
  avgCommissionRange?: string | null;
  /**
   * Average likes per live stream. Null on the shorter record.
   */
  avgLiveLikes?: number | null;
  /**
   * Average viewers per live stream. Null on the shorter record.
   */
  avgLiveViews?: number | null;
  /**
   * Average comments per video. Null on the shorter record.
   */
  avgVideoComments?: number | null;
  /**
   * Average likes per video. Null on the shorter record.
   */
  avgVideoLikes?: number | null;
  /**
   * Average views per video. Null on the shorter record.
   */
  avgVideoViews?: number | null;
  /**
   * Creator bio text.
   */
  bio?: string;
  /**
   * Number of distinct brands the creator has collaborated with. Null on the shorter record.
   */
  brandCollaborations?: number | null;
  /**
   * TikTok Shop categories the creator sells in. On the shorter record, names only.
   */
  categories?: TiktokShopCreatorCategorie[];
  /**
   * Follower count.
   */
  followers?: number;
  /**
   * Banded gross merchandise value the creator has driven, e.g. "$25K-$60K". The source publishes a band rather than an exact figure, and on the shorter record it covers the last 30 days.
   */
  gmvRange?: string;
  /**
   * Gross merchandise value per thousand views. Null when upstream does not publish it. Null on the shorter record.
   */
  gpm?: number | null;
  /**
   * TikTok handle of the creator, without the @. Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Creator avatar URL.
   */
  image?: string;
  /**
   * Number of live streams in the measured window. Null on the shorter record.
   */
  liveCount?: number | null;
  /**
   * Engagement rate on live streams, as a percentage. Null on the shorter record.
   */
  liveEngagementRate?: number | null;
  /**
   * Display name of the creator. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  nickname?: string;
  /**
   * Share of the creator's posts that carry a shop product, as a percentage. Null on the shorter record.
   */
  postRate?: number | null;
  /**
   * Number of TikTok Shop products the creator has promoted. Null on the shorter record.
   */
  promotedProducts?: number | null;
  /**
   * Creator rating. Null when upstream does not publish it. Null on the shorter record.
   */
  rating?: number | null;
  /**
   * Two-letter country code of the creator's TikTok Shop market.
   */
  region?: string;
  /**
   * Number of videos posted in the measured window. Null on the shorter record.
   */
  videoCount?: number | null;
  /**
   * Engagement rate on videos, as a percentage. Null on the shorter record.
   */
  videoEngagementRate?: number | null;
  [extra: string]: unknown;
}

/**
 * Input for TikTok Shop Product (tiktok_shop.product).
 */
export interface TiktokShopProductInput {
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
   * Two-letter code of the country the product is sold in (e.g. US, GB, FR). Without it we look in the US shop only, and a product sold elsewhere comes back as not found.
   */
  region?: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `brand`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a product that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "amountOff"
    | "brand"
    | "couponId"
    | "coupons"
    | "flashSaleEndsUtc"
    | "maxAmountOff"
    | "minimumOrder"
    | "name"
    | "newCustomersOnly"
    | "options"
    | "percentOff"
    | "priceBeforeCoupons"
    | "specifications"
    | "stock"
    | "takenOffPrice"
    | "value"
    | "variantId"
    | "variants"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * TikTok Shop product detail page URL (e.g. https://www.tiktok.com/shop/pdp/.../1729587769570529799).
   */
  url: string;
}

export interface TiktokShopProductCoupon {
  /**
   * Fixed amount taken off, in `currency`. Null for a percentage coupon.
   */
  amountOff?: number | null;
  /**
   * TikTok Shop's id of this coupon.
   */
  couponId: string;
  /**
   * The most a percentage coupon takes off, in `currency`. Null for a coupon of a fixed amount.
   */
  maxAmountOff?: number | null;
  /**
   * Order value from which the coupon works, in `currency`. Null when there is no minimum.
   */
  minimumOrder?: number | null;
  /**
   * True when only first-time customers can use it, of TikTok Shop or of this shop. False when everyone can.
   */
  newCustomersOnly?: boolean | null;
  /**
   * Percentage taken off, e.g. 60. Null for a coupon of a fixed amount.
   */
  percentOff?: number | null;
  /**
   * True when this coupon is already taken off `price`. False when `price` is still without it, for example because the order is below its minimum; in the US that is the usual case. Left out when unknown.
   */
  takenOffPrice?: boolean;
  [extra: string]: unknown;
}

export interface TiktokShopProductSpecification {
  /**
   * Attribute name, e.g. Brand.
   */
  name: string;
  /**
   * Attribute value as the seller entered it.
   */
  value: string;
  [extra: string]: unknown;
}

export interface TiktokShopProductVariant {
  /**
   * The choices that make up this variant, such as its color and size.
   */
  options?: TiktokShopProductOption[];
  /**
   * This variant's struck-through list price, in `currency`.
   */
  originalPrice?: number | null;
  /**
   * This variant's price for one visitor in `currency`, with that visitor's coupons already taken off.
   */
  price?: number | null;
  /**
   * This variant's price without any coupon, in `currency`. Equal to `price` when no coupon was taken off. Null means unknown, not that there is no coupon.
   */
  priceBeforeCoupons?: number | null;
  /**
   * Units of this variant in stock.
   */
  stock?: number | null;
  /**
   * TikTok Shop's id of this variant.
   */
  variantId: string;
  [extra: string]: unknown;
}

export interface TiktokShopProductOption {
  /**
   * Name of the choice, e.g. Size.
   */
  name: string;
  /**
   * The value chosen, e.g. M.
   */
  value: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Shop Product (tiktok_shop.product).
 */
export interface TiktokShopProductData {
  /**
   * Brand as the seller listed it. Omitted when not listed or when the serving source does not report it.
   */
  brand?: string;
  /**
   * Top-level TikTok Shop category, e.g. "Health". Omitted when the serving source does not report it.
   */
  category?: string;
  /**
   * The coupons on the product's price that TikTok Shop offered the visitor `price` is for. `takenOffPrice` says which are already in `price`. Shipping coupons are left out. Empty when there are none, null when the serving source does not report them.
   */
  coupons?: TiktokShopProductCoupon[] | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  currency: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) when the running flash sale ends. Multiply by 1000 for milliseconds. Null when no flash sale is running or the serving source does not report it.
   */
  flashSaleEndsUtc?: number | null;
  /**
   * Product photo URLs, main photo first. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  images?: string[];
  /**
   * The struck-through list price the seller sets, as displayed. Customers usually pay less than this even without a coupon. Populated whenever the provider has data for the entity.
   */
  originalPrice: string;
  /**
   * The price TikTok Shop showed one visitor for the cheapest variant, as displayed, with the coupons that visitor gets already taken off. That is often a coupon for first-time customers, so it can be well below what others see and can change from call to call. For the price without coupons, read `priceBeforeCoupons`. Populated whenever the provider has data for the entity.
   */
  price: string;
  /**
   * What the product costs without any coupon, in `currency`: the price a returning customer without a coupon pays. A running flash sale is included, because everyone gets it. Equal to `price` when no coupon was taken off. For a product with variants it is the lowest price without coupons among those in stock, which can be another variant than the one `price` belongs to; `variants` has each. Null means unknown, never that there is no coupon: some sources for the US, the UK and Southeast Asia do not report it. Name it in `requireFields` to be served only by a source that does.
   */
  priceBeforeCoupons?: number | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  productId: string;
  rating: number;
  reviewCount: number;
  /**
   * TikTok Shop seller id, for joining to the seller's other products. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  sellerId?: string;
  /**
   * Where the seller is based, or null when the serving source does not report it.
   */
  sellerLocation: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  sellerName: string;
  soldCount: number;
  /**
   * The product's attribute table as the seller filled it in (brand, flavor, manufacturer and so on); the set of names varies by category. Omitted when the serving source does not report it.
   */
  specifications?: TiktokShopProductSpecification[];
  /**
   * Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Product detail page URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  /**
   * Every variant of the product, such as one per color and size, each with its own price. A product can have several hundred. Null when the serving source does not report variant prices.
   */
  variants?: TiktokShopProductVariant[] | null;
  [extra: string]: unknown;
}

/**
 * Input for TikTok Shop Product Affiliates (tiktok_shop.product_affiliates).
 */
export interface TiktokShopProductAffiliatesInput {
  /**
   * Only creators who promoted a product within this many days.
   * Range: minimum 1, maximum 3650.
   */
  activeWithinDays?: number;
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Comma-separated TikTok Shop category ids: only creators who promote products in them.
   */
  categoryIds?: string;
  /**
   * Comma-separated TikTok Shop product ids or links: leave out creators who promoted any of them.
   */
  excludePromotersOfProducts?: string;
  /**
   * Comma-separated TikTok Shop shop ids or links: leave out creators who promoted any of their products.
   */
  excludePromotersOfShops?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * How many creators to return, 1 to 25. Default 10. You are charged per creator returned.
   * Range: minimum 1, maximum 25.
   * Default: 10.
   */
  limit?: number;
  /**
   * Comma-separated TikTok Shop markets to search: US, GB, SG (up to 3). Default all three.
   */
  markets?: string;
  /**
   * Maximum followers.
   * Range: minimum 0.
   */
  maxFollowers?: number;
  /**
   * Maximum sales (GMV) over the period, USD.
   * Range: minimum 0.
   */
  maxGmvUsd?: number;
  /**
   * Maximum sales per 1,000 video views, USD.
   * Range: minimum 0.
   */
  maxGpmUsd?: number;
  /**
   * Maximum median comments of the creator's recent videos.
   * Range: minimum 0.
   */
  maxMedianComments?: number;
  /**
   * Maximum median likes of the creator's recent videos.
   * Range: minimum 0.
   */
  maxMedianLikes?: number;
  /**
   * Maximum median plays of the creator's recent videos.
   * Range: minimum 0.
   */
  maxMedianPlays?: number;
  /**
   * Minimum followers.
   * Range: minimum 0.
   */
  minFollowers?: number;
  /**
   * Minimum sales (GMV) over the period, USD.
   * Range: minimum 0.
   */
  minGmvUsd?: number;
  /**
   * Minimum sales per 1,000 video views, USD.
   * Range: minimum 0.
   */
  minGpmUsd?: number;
  /**
   * Minimum sales growth on the period before, percent.
   */
  minGrowthPct?: number;
  /**
   * Minimum median comments of the creator's recent videos.
   * Range: minimum 0.
   */
  minMedianComments?: number;
  /**
   * Minimum median likes of the creator's recent videos.
   * Range: minimum 0.
   */
  minMedianLikes?: number;
  /**
   * Minimum median plays of the creator's recent videos.
   * Range: minimum 0.
   */
  minMedianPlays?: number;
  /**
   * The period, in days, that the sales figures and the sort use: 7, 30 or 90. Default 30.
   * One of: 7, 30, 90.
   */
  periodDays?: "7" | "30" | "90";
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
   * Order, highest first: gmv (sales, the default), growth (sales growth on the period before) or followers.
   * One of: gmv, growth, followers.
   */
  sortBy?: "gmv" | "growth" | "followers";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * The product's TikTok Shop link, such as https://shop.tiktok.com/us/pdp/1732321194921726640, or its 19-digit product id.
   */
  url: string;
}

export interface TiktokShopProductAffiliatesCreator {
  /**
   * Average price of the items the creator sold, USD.
   */
  avgItemPriceUsd?: number | null;
  /**
   * The creator's profile bio.
   */
  bio?: string | null;
  /**
   * TikTok Shop categories of the products the creator promotes.
   */
  categories?: string[];
  /**
   * The creator's display name.
   */
  displayName?: string | null;
  /**
   * Follower count.
   */
  followers?: number | null;
  /**
   * How many accounts the creator follows.
   */
  following?: number | null;
  /**
   * Sales growth over the last 30 days against the 30 days before, percent.
   */
  gmvGrowthPct30d?: number | null;
  /**
   * Sales growth over the last 7 days against the 7 days before, percent.
   */
  gmvGrowthPct7d?: number | null;
  /**
   * Sales growth over the last 90 days against the 90 days before, percent. Often null.
   */
  gmvGrowthPct90d?: number | null;
  /**
   * Sales the creator drove in the last 30 days, USD.
   */
  gmvUsd30d?: number | null;
  /**
   * Sales (gross merchandise value) the creator drove in the last 7 days, USD.
   */
  gmvUsd7d?: number | null;
  /**
   * Sales the creator drove in the last 90 days, USD.
   */
  gmvUsd90d?: number | null;
  /**
   * Sales per 1,000 video views, USD.
   */
  gpmUsd?: number | null;
  /**
   * The creator's TikTok username, without the @. Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Avatar image URL. Often null.
   */
  image?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. The day the creator last promoted a product.
   */
  lastPromotionUtc?: number | null;
  /**
   * Sales the creator has driven in total, USD.
   */
  lifetimeGmvUsd?: number | null;
  /**
   * Total likes across the creator's videos.
   */
  likes?: number | null;
  /**
   * Products the creator promotes, with their sales through the creator.
   */
  products?: TiktokShopProductAffiliatesProduct[];
  /**
   * How many products the creator has promoted.
   */
  productsPromoted?: number | null;
  /**
   * The TikTok Shop market the sales figures are for: US, GB or SG.
   */
  salesMarket?: string | null;
  /**
   * TikTok's secure user id for the creator, accepted by the other TikTok APIs.
   */
  secUid?: string | null;
  /**
   * How many shops' products the creator has promoted.
   */
  shopsPromoted?: number | null;
  /**
   * Units sold through the creator over the requested period.
   */
  unitsSold?: number | null;
  /**
   * The creator's TikTok profile URL.
   */
  url?: string | null;
  /**
   * True when the account carries a verified badge.
   */
  verified?: boolean | null;
  /**
   * How many videos the creator has posted.
   */
  videos?: number | null;
  [extra: string]: unknown;
}

export interface TiktokShopProductAffiliatesProduct {
  /**
   * Sales of the product through the creator in the last 30 days, USD.
   */
  gmvUsd30d?: number | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. The day the creator last promoted the product.
   */
  lastPromotedUtc?: number | null;
  /**
   * Product name.
   */
  name?: string | null;
  /**
   * Product price, USD.
   */
  priceUsd?: number | null;
  /**
   * TikTok Shop product id.
   */
  productId: string;
  /**
   * TikTok Shop seller id.
   */
  sellerId?: string | null;
  /**
   * Name of the shop selling the product.
   */
  shopName?: string | null;
  /**
   * Units of the product sold through the creator in the last 30 days.
   */
  unitsSold30d?: number | null;
  /**
   * TikTok Shop product page URL.
   */
  url?: string | null;
  /**
   * How many of the creator's videos promote the product.
   */
  videos?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Shop Product Affiliates (tiktok_shop.product_affiliates).
 */
export interface TiktokShopProductAffiliatesData {
  /**
   * Matching TikTok Shop affiliate creators, highest first by the chosen sort.
   */
  creators: TiktokShopProductAffiliatesCreator[];
}

/**
 * Input for TikTok Shop Product Reviews (tiktok_shop.product_reviews).
 */
export interface TiktokShopProductReviewsInput {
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
   * 1-based results page. Use with hasMore in the output to paginate.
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
   * Two-letter code of the country the product is sold in (e.g. US, GB, FR). Without it we look in the US shop only, and a product sold elsewhere comes back as not found.
   */
  region?: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `rating`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be empty on a review that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("rating" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * TikTok Shop product URL (e.g. https://www.tiktok.com/shop/pdp/.../1729385633899532161).
   */
  url: string;
}

export interface TiktokShopProductReviewsReview {
  /**
   * Reviewer's avatar image URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  avatarUrl?: string;
  /**
   * Reviewer's country code.
   */
  country: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the review was posted. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Review identifier. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Photos the reviewer attached, as image URLs; empty when the review has none. Some are signed and short-lived, so the query string is kept intact. Omitted when the serving source does not report review photos.
   */
  images?: string[];
  /**
   * Identifier of the reviewed product.
   */
  productId?: string;
  /**
   * Star rating for this review (1-5).
   */
  rating: number;
  /**
   * Display name of the reviewer. Populated whenever the provider has data for the entity.
   */
  reviewerName: string;
  /**
   * Variant bought, e.g. "Color: Black". Populated whenever the provider has data for the entity.
   */
  sku: string;
  /**
   * Review text content. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * True when the review is from a verified purchase.
   */
  verifiedPurchase: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Shop Product Reviews (tiktok_shop.product_reviews).
 */
export interface TiktokShopProductReviewsData {
  /**
   * True when more reviews are available beyond this page.
   */
  hasMore: boolean;
  /**
   * Overall product score (1-5), or null when the serving source does not report it.
   */
  rating: number | null;
  /**
   * Product reviews. Populated whenever the provider has data for the entity.
   */
  reviews: TiktokShopProductReviewsReview[];
  /**
   * Total number of reviews for the product, or null when the serving source does not report it.
   */
  totalReviews: number | null;
}

/**
 * Input for TikTok Shop Search (tiktok_shop.search).
 */
export interface TiktokShopSearchInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Country code of the TikTok Shop market to search (e.g. US). Without it we search the US shop only.
   * One of: US, VN, TH, PH, MY, ID, GB, SG, ES, MX, DE, IT, FR, BR, JP.
   * Default: US.
   */
  country?:
    | "US"
    | "VN"
    | "TH"
    | "PH"
    | "MY"
    | "ID"
    | "GB"
    | "SG"
    | "ES"
    | "MX"
    | "DE"
    | "IT"
    | "FR"
    | "BR"
    | "JP";
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Maximum products to return, honoured on US searches up to 30. Other countries and larger values return every product TikTok Shop gives for the query, typically about 30 and occasionally more than 50. The price per call is the same either way.
   * Range: minimum 1.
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
   * Search keyword for TikTok Shop products (e.g. wireless earbuds).
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `reviewCount`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a product that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("reviewCount" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokShopSearchItem {
  /**
   * ISO currency name, e.g. USD.
   */
  currency?: string;
  /**
   * Discount off the original price as a percentage, e.g. 10 for 10% off. Omitted when the product is not discounted.
   */
  discountPct?: number;
  /**
   * Product image URL.
   */
  image?: string;
  /**
   * Pre-discount list price. Omitted when the product is not on sale.
   */
  originalPrice?: number;
  /**
   * The price TikTok Shop showed one visitor. It can have a coupon already taken off, often one for first-time customers, so it can be well below what others see and can change from call to call. For the price without coupons, ask `tiktok_shop.product` for the product and read `priceBeforeCoupons`.
   */
  price?: number;
  /**
   * TikTok Shop product id. Populated whenever the provider has data for the entity.
   */
  productId: string;
  /**
   * Average review score. Omitted when the product has no rating yet.
   */
  rating?: number;
  /**
   * Number of reviews. Omitted when the lane that served this request does not report it.
   */
  reviewCount?: number;
  /**
   * TikTok Shop seller id, for joining to the seller's other products.
   */
  sellerId?: string;
  /**
   * Seller shop name.
   */
  shopName?: string;
  /**
   * Units sold.
   */
  soldCount?: number;
  /**
   * Product title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Canonical product detail page URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Shop Search (tiktok_shop.search).
 */
export interface TiktokShopSearchData {
  /**
   * Product records matching the search query, one per product. Populated whenever the provider has data for the entity.
   */
  items: TiktokShopSearchItem[];
}

/**
 * Input for TikTok Shop Affiliate Search (tiktok_shop.search_affiliates).
 */
export interface TiktokShopSearchAffiliatesInput {
  /**
   * Only creators who promoted a product within this many days.
   * Range: minimum 1, maximum 3650.
   */
  activeWithinDays?: number;
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Comma-separated TikTok Shop category ids: only creators who promote products in them.
   */
  categoryIds?: string;
  /**
   * Comma-separated TikTok Shop product ids or links: leave out creators who promoted any of them.
   */
  excludePromotersOfProducts?: string;
  /**
   * Comma-separated TikTok Shop shop ids or links: leave out creators who promoted any of their products.
   */
  excludePromotersOfShops?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * How many creators to return, 1 to 25. Default 10. You are charged per creator returned.
   * Range: minimum 1, maximum 25.
   * Default: 10.
   */
  limit?: number;
  /**
   * Comma-separated TikTok Shop markets to search: US, GB, SG (up to 3). Default all three.
   */
  markets?: string;
  /**
   * Maximum followers.
   * Range: minimum 0.
   */
  maxFollowers?: number;
  /**
   * Maximum sales (GMV) over the period, USD.
   * Range: minimum 0.
   */
  maxGmvUsd?: number;
  /**
   * Maximum sales per 1,000 video views, USD.
   * Range: minimum 0.
   */
  maxGpmUsd?: number;
  /**
   * Maximum median comments of the creator's recent videos.
   * Range: minimum 0.
   */
  maxMedianComments?: number;
  /**
   * Maximum median likes of the creator's recent videos.
   * Range: minimum 0.
   */
  maxMedianLikes?: number;
  /**
   * Maximum median plays of the creator's recent videos.
   * Range: minimum 0.
   */
  maxMedianPlays?: number;
  /**
   * Minimum followers.
   * Range: minimum 0.
   */
  minFollowers?: number;
  /**
   * Minimum sales (GMV) over the period, USD.
   * Range: minimum 0.
   */
  minGmvUsd?: number;
  /**
   * Minimum sales per 1,000 video views, USD.
   * Range: minimum 0.
   */
  minGpmUsd?: number;
  /**
   * Minimum sales growth on the period before, percent.
   */
  minGrowthPct?: number;
  /**
   * Minimum median comments of the creator's recent videos.
   * Range: minimum 0.
   */
  minMedianComments?: number;
  /**
   * Minimum median likes of the creator's recent videos.
   * Range: minimum 0.
   */
  minMedianLikes?: number;
  /**
   * Minimum median plays of the creator's recent videos.
   * Range: minimum 0.
   */
  minMedianPlays?: number;
  /**
   * The period, in days, that the sales figures and the sort use: 7, 30 or 90. Default 30.
   * One of: 7, 30, 90.
   */
  periodDays?: "7" | "30" | "90";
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
   * Order, highest first: gmv (sales, the default), growth (sales growth on the period before) or followers.
   * One of: gmv, growth, followers.
   */
  sortBy?: "gmv" | "growth" | "followers";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokShopSearchAffiliatesCreator {
  /**
   * Average price of the items the creator sold, USD.
   */
  avgItemPriceUsd?: number | null;
  /**
   * The creator's profile bio.
   */
  bio?: string | null;
  /**
   * TikTok Shop categories of the products the creator promotes.
   */
  categories?: string[];
  /**
   * The creator's display name.
   */
  displayName?: string | null;
  /**
   * Follower count.
   */
  followers?: number | null;
  /**
   * How many accounts the creator follows.
   */
  following?: number | null;
  /**
   * Sales growth over the last 30 days against the 30 days before, percent.
   */
  gmvGrowthPct30d?: number | null;
  /**
   * Sales growth over the last 7 days against the 7 days before, percent.
   */
  gmvGrowthPct7d?: number | null;
  /**
   * Sales growth over the last 90 days against the 90 days before, percent. Often null.
   */
  gmvGrowthPct90d?: number | null;
  /**
   * Sales the creator drove in the last 30 days, USD.
   */
  gmvUsd30d?: number | null;
  /**
   * Sales (gross merchandise value) the creator drove in the last 7 days, USD.
   */
  gmvUsd7d?: number | null;
  /**
   * Sales the creator drove in the last 90 days, USD.
   */
  gmvUsd90d?: number | null;
  /**
   * Sales per 1,000 video views, USD.
   */
  gpmUsd?: number | null;
  /**
   * The creator's TikTok username, without the @. Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Avatar image URL. Often null.
   */
  image?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. The day the creator last promoted a product.
   */
  lastPromotionUtc?: number | null;
  /**
   * Sales the creator has driven in total, USD.
   */
  lifetimeGmvUsd?: number | null;
  /**
   * Total likes across the creator's videos.
   */
  likes?: number | null;
  /**
   * Products the creator promotes, with their sales through the creator.
   */
  products?: TiktokShopSearchAffiliatesProduct[];
  /**
   * How many products the creator has promoted.
   */
  productsPromoted?: number | null;
  /**
   * The TikTok Shop market the sales figures are for: US, GB or SG.
   */
  salesMarket?: string | null;
  /**
   * TikTok's secure user id for the creator, accepted by the other TikTok APIs.
   */
  secUid?: string | null;
  /**
   * How many shops' products the creator has promoted.
   */
  shopsPromoted?: number | null;
  /**
   * Units sold through the creator over the requested period.
   */
  unitsSold?: number | null;
  /**
   * The creator's TikTok profile URL.
   */
  url?: string | null;
  /**
   * True when the account carries a verified badge.
   */
  verified?: boolean | null;
  /**
   * How many videos the creator has posted.
   */
  videos?: number | null;
  [extra: string]: unknown;
}

export interface TiktokShopSearchAffiliatesProduct {
  /**
   * Sales of the product through the creator in the last 30 days, USD.
   */
  gmvUsd30d?: number | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. The day the creator last promoted the product.
   */
  lastPromotedUtc?: number | null;
  /**
   * Product name.
   */
  name?: string | null;
  /**
   * Product price, USD.
   */
  priceUsd?: number | null;
  /**
   * TikTok Shop product id.
   */
  productId: string;
  /**
   * TikTok Shop seller id.
   */
  sellerId?: string | null;
  /**
   * Name of the shop selling the product.
   */
  shopName?: string | null;
  /**
   * Units of the product sold through the creator in the last 30 days.
   */
  unitsSold30d?: number | null;
  /**
   * TikTok Shop product page URL.
   */
  url?: string | null;
  /**
   * How many of the creator's videos promote the product.
   */
  videos?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Shop Affiliate Search (tiktok_shop.search_affiliates).
 */
export interface TiktokShopSearchAffiliatesData {
  /**
   * Matching TikTok Shop affiliate creators, highest first by the chosen sort.
   */
  creators: TiktokShopSearchAffiliatesCreator[];
}

/**
 * Input for TikTok Shop Search Suggestions (tiktok_shop.search_suggestions).
 */
export interface TiktokShopSearchSuggestionsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Two-letter country code of the TikTok Shop market (e.g. US). Without it we return suggestions for the US shop only.
   * Default: US.
   */
  country?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Language tag for the suggestions (e.g. en-US).
   * Default: en-US.
   */
  language?: string;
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
   * Seed keyword to expand (e.g. ashwagandha gummies).
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * The `data` payload of TikTok Shop Search Suggestions (tiktok_shop.search_suggestions).
 */
export interface TiktokShopSearchSuggestionsData {
  /**
   * Autocomplete terms TikTok Shop suggests for the seed keyword, most relevant first. Populated whenever the provider has data for the entity.
   */
  suggestions: string[];
  [extra: string]: unknown;
}

/**
 * Input for TikTok Shop Store Products (tiktok_shop.shop_products).
 */
export interface TiktokShopShopProductsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor.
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
   * Two-letter country code of the store's market (e.g. US).
   */
  region?: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `shopRating`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a store that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    "productCount" | "shopRating" | "soldCount" | (string & {})
  )[];
  /**
   * Product ordering within the store.
   * One of: top, new_releases.
   * Default: top.
   */
  sortBy?: "top" | "new_releases";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * TikTok Shop store URL (e.g. https://www.tiktok.com/shop/store/<name>/<id> or https://shop.tiktok.com/us/store/<name>/<id>). The link must include the store's numeric id, the long number after the store name: a link with only the name (tiktok.com/shop/store/<name>) does not open a store page on TikTok. A link without the store id, a vt.tiktok.com or vm.tiktok.com share link, or any link that is not a store page, is refused as invalid input, with no charge; send the store page link with its id (tiktok.com/shop/store/<name>/<id>) instead.
   */
  url: string;
}

export interface TiktokShopShopProductsProduct {
  currency: string;
  /**
   * Discount off the original price as a percentage, e.g. 10 for 10% off. Omitted when the product is not discounted.
   */
  discountPct?: number;
  /**
   * Product image URL.
   */
  image?: string;
  /**
   * Pre-discount list price, or null when the product is not on sale.
   */
  originalPrice: number | null;
  /**
   * The price TikTok Shop showed one visitor. It can have a coupon already taken off, often one for first-time customers, so it can be well below what others see and can change from call to call. For the price without coupons, ask `tiktok_shop.product` for the product and read `priceBeforeCoupons`.
   */
  price: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  productId: string;
  /**
   * Average review score out of 5, or null when the product has no rating yet.
   */
  rating: number | null;
  reviewCount: number;
  /**
   * TikTok Shop seller id, for joining to the seller's other products. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  sellerId?: string;
  soldCount: number;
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
 * The `data` payload of TikTok Shop Store Products (tiktok_shop.shop_products).
 */
export interface TiktokShopShopProductsData {
  hasMore: boolean;
  /**
   * Opaque cursor for the next page of products, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Number of products the store has on sale, or null when the serving source does not report it.
   */
  productCount: number | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  products: TiktokShopShopProductsProduct[];
  /**
   * Populated whenever the provider has data for the entity.
   */
  shopName: string;
  /**
   * The store's rating out of 5, or null when the serving source does not report it.
   */
  shopRating: number | null;
  /**
   * Units the store has sold across all its products, or null when the serving source does not report it.
   */
  soldCount: number | null;
}

/**
 * Input for TikTok Shop Similar Affiliates (tiktok_shop.similar_affiliates).
 */
export interface TiktokShopSimilarAffiliatesInput {
  /**
   * Only creators who promoted a product within this many days.
   * Range: minimum 1, maximum 3650.
   */
  activeWithinDays?: number;
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Comma-separated TikTok Shop category ids: only creators who promote products in them.
   */
  categoryIds?: string;
  /**
   * Comma-separated TikTok Shop product ids or links: leave out creators who promoted any of them.
   */
  excludePromotersOfProducts?: string;
  /**
   * Comma-separated TikTok Shop shop ids or links: leave out creators who promoted any of their products.
   */
  excludePromotersOfShops?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * How many creators to return, 1 to 25. Default 10. You are charged per creator returned.
   * Range: minimum 1, maximum 25.
   * Default: 10.
   */
  limit?: number;
  /**
   * Comma-separated TikTok Shop markets to search: US, GB, SG (up to 3). Default all three.
   */
  markets?: string;
  /**
   * Maximum followers.
   * Range: minimum 0.
   */
  maxFollowers?: number;
  /**
   * Maximum sales (GMV) over the period, USD.
   * Range: minimum 0.
   */
  maxGmvUsd?: number;
  /**
   * Maximum sales per 1,000 video views, USD.
   * Range: minimum 0.
   */
  maxGpmUsd?: number;
  /**
   * Maximum median comments of the creator's recent videos.
   * Range: minimum 0.
   */
  maxMedianComments?: number;
  /**
   * Maximum median likes of the creator's recent videos.
   * Range: minimum 0.
   */
  maxMedianLikes?: number;
  /**
   * Maximum median plays of the creator's recent videos.
   * Range: minimum 0.
   */
  maxMedianPlays?: number;
  /**
   * Minimum followers.
   * Range: minimum 0.
   */
  minFollowers?: number;
  /**
   * Minimum sales (GMV) over the period, USD.
   * Range: minimum 0.
   */
  minGmvUsd?: number;
  /**
   * Minimum sales per 1,000 video views, USD.
   * Range: minimum 0.
   */
  minGpmUsd?: number;
  /**
   * Minimum sales growth on the period before, percent.
   */
  minGrowthPct?: number;
  /**
   * Minimum median comments of the creator's recent videos.
   * Range: minimum 0.
   */
  minMedianComments?: number;
  /**
   * Minimum median likes of the creator's recent videos.
   * Range: minimum 0.
   */
  minMedianLikes?: number;
  /**
   * Minimum median plays of the creator's recent videos.
   * Range: minimum 0.
   */
  minMedianPlays?: number;
  /**
   * The period, in days, that the sales figures and the sort use: 7, 30 or 90. Default 30.
   * One of: 7, 30, 90.
   */
  periodDays?: "7" | "30" | "90";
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
   * Describe your product in 3 to 500 characters, such as "vitamin C face serum".
   */
  query: string;
  /**
   * Order, highest first: gmv (sales, the default), growth (sales growth on the period before) or followers.
   * One of: gmv, growth, followers.
   */
  sortBy?: "gmv" | "growth" | "followers";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokShopSimilarAffiliatesCreator {
  /**
   * Average price of the items the creator sold, USD.
   */
  avgItemPriceUsd?: number | null;
  /**
   * The creator's profile bio.
   */
  bio?: string | null;
  /**
   * TikTok Shop categories of the products the creator promotes.
   */
  categories?: string[];
  /**
   * The creator's display name.
   */
  displayName?: string | null;
  /**
   * Follower count.
   */
  followers?: number | null;
  /**
   * How many accounts the creator follows.
   */
  following?: number | null;
  /**
   * Sales growth over the last 30 days against the 30 days before, percent.
   */
  gmvGrowthPct30d?: number | null;
  /**
   * Sales growth over the last 7 days against the 7 days before, percent.
   */
  gmvGrowthPct7d?: number | null;
  /**
   * Sales growth over the last 90 days against the 90 days before, percent. Often null.
   */
  gmvGrowthPct90d?: number | null;
  /**
   * Sales the creator drove in the last 30 days, USD.
   */
  gmvUsd30d?: number | null;
  /**
   * Sales (gross merchandise value) the creator drove in the last 7 days, USD.
   */
  gmvUsd7d?: number | null;
  /**
   * Sales the creator drove in the last 90 days, USD.
   */
  gmvUsd90d?: number | null;
  /**
   * Sales per 1,000 video views, USD.
   */
  gpmUsd?: number | null;
  /**
   * The creator's TikTok username, without the @. Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Avatar image URL. Often null.
   */
  image?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. The day the creator last promoted a product.
   */
  lastPromotionUtc?: number | null;
  /**
   * Sales the creator has driven in total, USD.
   */
  lifetimeGmvUsd?: number | null;
  /**
   * Total likes across the creator's videos.
   */
  likes?: number | null;
  /**
   * Products the creator promotes, with their sales through the creator.
   */
  products?: TiktokShopSimilarAffiliatesProduct[];
  /**
   * How many products the creator has promoted.
   */
  productsPromoted?: number | null;
  /**
   * The TikTok Shop market the sales figures are for: US, GB or SG.
   */
  salesMarket?: string | null;
  /**
   * TikTok's secure user id for the creator, accepted by the other TikTok APIs.
   */
  secUid?: string | null;
  /**
   * How many shops' products the creator has promoted.
   */
  shopsPromoted?: number | null;
  /**
   * Units sold through the creator over the requested period.
   */
  unitsSold?: number | null;
  /**
   * The creator's TikTok profile URL.
   */
  url?: string | null;
  /**
   * True when the account carries a verified badge.
   */
  verified?: boolean | null;
  /**
   * How many videos the creator has posted.
   */
  videos?: number | null;
  [extra: string]: unknown;
}

export interface TiktokShopSimilarAffiliatesProduct {
  /**
   * Sales of the product through the creator in the last 30 days, USD.
   */
  gmvUsd30d?: number | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. The day the creator last promoted the product.
   */
  lastPromotedUtc?: number | null;
  /**
   * Product name.
   */
  name?: string | null;
  /**
   * Product price, USD.
   */
  priceUsd?: number | null;
  /**
   * TikTok Shop product id.
   */
  productId: string;
  /**
   * TikTok Shop seller id.
   */
  sellerId?: string | null;
  /**
   * Name of the shop selling the product.
   */
  shopName?: string | null;
  /**
   * Units of the product sold through the creator in the last 30 days.
   */
  unitsSold30d?: number | null;
  /**
   * TikTok Shop product page URL.
   */
  url?: string | null;
  /**
   * How many of the creator's videos promote the product.
   */
  videos?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of TikTok Shop Similar Affiliates (tiktok_shop.similar_affiliates).
 */
export interface TiktokShopSimilarAffiliatesData {
  /**
   * Matching TikTok Shop affiliate creators, highest first by the chosen sort.
   */
  creators: TiktokShopSimilarAffiliatesCreator[];
}

/**
 * Input for TikTok Shop User Showcase (tiktok_shop.user_showcase).
 */
export interface TiktokShopUserShowcaseInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination token for retrieving subsequent product pages.
   */
  cursor?: string;
  /**
   * The handle of the TikTok user (e.g. mrtiktokreviews).
   */
  handle: string;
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
   * Geographical region for proxy placement (defaults to US).
   */
  region?: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TiktokShopUserShowcaseProduct {
  currency: string;
  /**
   * Discount off the original price as a percentage, e.g. 10 for 10% off. Omitted when the product is not discounted.
   */
  discountPct?: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  imageUrl: string;
  /**
   * Pre-discount list price, or null when the product is not on sale.
   */
  originalPrice: string | null;
  price: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  productId: string;
  /**
   * Average review score out of 5, or null when the product has no rating yet.
   */
  rating: number | null;
  reviewCount: number;
  /**
   * Identifier of the seller listing the product.
   */
  sellerId?: string;
  soldCount: number;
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
 * The `data` payload of TikTok Shop User Showcase (tiktok_shop.user_showcase).
 */
export interface TiktokShopUserShowcaseData {
  /**
   * Opaque cursor for the next page of products, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  products: TiktokShopUserShowcaseProduct[];
}

/**
 * Typed methods for the tiktok_shop platform. Attached to the AnyAPI client as
 * `client.tiktokShop`.
 */
export class TiktokShopNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * TikTok Shop Categories
   *
   * List the TikTok Shop category tree for a market: top-level categories with ids, slugs, and images, each with its child categories.
   *
   * @example
   * const res = await client.tiktokShop.categories({ region: "US" });
   */
  categories(
    input: TiktokShopCategoriesInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokShopCategoriesData>> {
    return this._core.run("tiktok_shop.categories", input, options);
  }

  /**
   * TikTok Shop Creator
   *
   * TikTok Shop creator performance by handle: GMV range, promoted product count, brand collaborations, follower age/gender/location demographics, category GMV split, and video versus live engagement. When the creator has not been collected yet, a second source answers with a shorter record: handle, display name, avatar, region, bio, followers, the last 30 days GMV range and category names, with every other field null. That lookup costs $12.02 per 1,000 calls. Name a field of the full record in requireFields to never get the shorter one. A creator neither source has fails while the data is still being collected; that call is charged at cost, a little less than a found creator.
   *
   * @example
   * const res = await client.tiktokShop.creator({ handle: "golinutrition" });
   */
  creator(
    input: TiktokShopCreatorInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokShopCreatorData>> {
    return this._core.run("tiktok_shop.creator", input, options);
  }

  /**
   * TikTok Shop Product
   *
   * Fetch TikTok Shop product details (title, price, sales, seller, and ratings) from a product URL.
   *
   * @example
   * const res = await client.tiktokShop.product({ url: "https://www.tiktok.com/shop/pdp/goli-ashwagandha-gummies-with-vitamin-d-ksm-66-vegan-non-gmo/1729587769570529799" });
   */
  product(
    input: TiktokShopProductInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokShopProductData>> {
    return this._core.run("tiktok_shop.product", input, options);
  }

  /**
   * TikTok Shop Product Affiliates
   *
   * Find the TikTok creators who promote a TikTok Shop product, with the sales each drives and the other products they promote. Charged per creator returned.
   *
   * @example
   * const res = await client.tiktokShop.productAffiliates({ url: "https://shop.tiktok.com/us/pdp/1732321194921726640", limit: 2 });
   */
  productAffiliates(
    input: TiktokShopProductAffiliatesInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokShopProductAffiliatesData>> {
    return this._core.run("tiktok_shop.product_affiliates", input, options);
  }

  /**
   * TikTok Shop Product Reviews
   *
   * Fetch customer reviews for a TikTok Shop product by URL (rating, text, reviewer, country, and verified-purchase flag).
   *
   * @example
   * const res = await client.tiktokShop.productReviews({ url: "https://www.tiktok.com/shop/pdp/cat-nail-clipper-by-potaroma-adjustable-sizes-built-in-file-safe-for-kittens-cats/1731578642912612516" });
   */
  productReviews(
    input: TiktokShopProductReviewsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokShopProductReviewsData>> {
    return this._core.run("tiktok_shop.product_reviews", input, options);
  }

  /**
   * TikTok Shop Search
   *
   * Search TikTok Shop products by keyword across 15 countries: price, sales, rating, and seller info per product, in one normalized response.
   *
   * @example
   * const res = await client.tiktokShop.search({ query: "phone case", limit: 3 });
   */
  search(
    input: TiktokShopSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokShopSearchData>> {
    return this._core.run("tiktok_shop.search", input, options);
  }

  /**
   * TikTok Shop Affiliate Search
   *
   * Find TikTok Shop affiliate creators ranked by the sales they drive, their sales growth or their followers, filtered by market, category, sales, followers and engagement. Each creator comes with their sales figures and the products they promote. Charged per creator returned.
   *
   * @example
   * const res = await client.tiktokShop.searchAffiliates({ limit: 2, markets: "US" });
   */
  searchAffiliates(
    input: TiktokShopSearchAffiliatesInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokShopSearchAffiliatesData>> {
    return this._core.run("tiktok_shop.search_affiliates", input, options);
  }

  /**
   * TikTok Shop Search Suggestions
   *
   * Get TikTok Shop search autocomplete terms for a keyword: the long-tail queries shoppers actually type, for keyword and demand research.
   *
   * @example
   * const res = await client.tiktokShop.searchSuggestions({ query: "ashwagandha gummies", country: "US" });
   */
  searchSuggestions(
    input: TiktokShopSearchSuggestionsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokShopSearchSuggestionsData>> {
    return this._core.run("tiktok_shop.search_suggestions", input, options);
  }

  /**
   * TikTok Shop Store Products
   *
   * List every product of a TikTok Shop store by URL (title, price, sales, and rating per product plus shop-level stats) with cursor pagination.
   *
   * @example
   * const res = await client.tiktokShop.shopProducts({ url: "https://www.tiktok.com/shop/store/goli-nutrition/7495794203056835079" });
   */
  shopProducts(
    input: TiktokShopShopProductsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokShopShopProductsData>> {
    return this._core.run("tiktok_shop.shop_products", input, options);
  }

  /**
   * Iterate every result of TikTok Shop Store Products across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterShopProducts(
    input: TiktokShopShopProductsInput,
    options?: RequestOptions,
  ): Paginator<
    TiktokShopShopProductsProduct,
    RunResult<TiktokShopShopProductsData>
  > {
    return paginate<
      TiktokShopShopProductsProduct,
      RunResult<TiktokShopShopProductsData>
    >(
      this._core,
      "tiktok_shop.shop_products",
      input as unknown as Record<string, unknown>,
      "products",
      false,
      options,
    );
  }

  /**
   * TikTok Shop Similar Affiliates
   *
   * Describe a product and find the TikTok Shop affiliate creators who promote products like it, with their sales figures and the products they promote. Charged per creator returned.
   *
   * @example
   * const res = await client.tiktokShop.similarAffiliates({ query: "vitamin C face serum", limit: 2 });
   */
  similarAffiliates(
    input: TiktokShopSimilarAffiliatesInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokShopSimilarAffiliatesData>> {
    return this._core.run("tiktok_shop.similar_affiliates", input, options);
  }

  /**
   * TikTok Shop User Showcase
   *
   * List the TikTok Shop products a creator showcases (title, price, rating, and sales per product).
   *
   * @example
   * const res = await client.tiktokShop.userShowcase({ handle: "mrtiktokreviews" });
   */
  userShowcase(
    input: TiktokShopUserShowcaseInput,
    options?: RequestOptions,
  ): Promise<RunResult<TiktokShopUserShowcaseData>> {
    return this._core.run("tiktok_shop.user_showcase", input, options);
  }

  /**
   * Iterate every result of TikTok Shop User Showcase across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterUserShowcase(
    input: TiktokShopUserShowcaseInput,
    options?: RequestOptions,
  ): Paginator<
    TiktokShopUserShowcaseProduct,
    RunResult<TiktokShopUserShowcaseData>
  > {
    return paginate<
      TiktokShopUserShowcaseProduct,
      RunResult<TiktokShopUserShowcaseData>
    >(
      this._core,
      "tiktok_shop.user_showcase",
      input as unknown as Record<string, unknown>,
      "products",
      false,
      options,
    );
  }
}
