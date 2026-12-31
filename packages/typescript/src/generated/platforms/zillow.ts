// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for Zillow Agent (zillow.agent).
 */
export interface ZillowAgentInput {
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
   * Zillow agent profile URL (e.g. https://www.zillow.com/profile/RyanSerhantTeam/).
   */
  url: string;
}

/**
 * The `data` payload of Zillow Agent (zillow.agent).
 */
export interface ZillowAgentData {
  /**
   * Agent's self-written biography, as HTML.
   */
  bio?: string;
  /**
   * Brokerage or business name the agent works under. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  company?: string;
  /**
   * Agent's email address as listed on the profile. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  email?: string;
  /**
   * Number of active for-sale listings.
   */
  forSaleCount?: number;
  /**
   * Profile photo URL. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * True when Zillow flags the agent as a top agent.
   */
  isTopAgent?: boolean;
  /**
   * Agent's full name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Agent's phone number as listed on the profile (the cell number when one is listed). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  phone?: string;
  /**
   * Average review rating out of 5.
   */
  rating?: number;
  /**
   * Number of reviews on the profile.
   */
  reviewCount?: number;
  /**
   * Cities and areas the agent lists as served, e.g. "Austin, TX".
   */
  serviceAreas?: string[];
  /**
   * Total sales on record for the agent (for a team lead, the team's total).
   */
  totalSales?: number;
  /**
   * Canonical Zillow profile URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Zillow screen name, the last segment of the profile URL. Populated whenever the provider has data for the entity.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * Input for Zillow Property (zillow.property).
 */
export interface ZillowPropertyInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `monthlyHoaFee`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be null on a property that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "agent"
    | "facts"
    | "monthlyHoaFee"
    | "nearbyHomes"
    | "priceHistory"
    | "schools"
    | "taxHistory"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Zillow property details URL (e.g. https://www.zillow.com/homedetails/123-Main-St-Anytown-CA-90210/12345678_zpid/).
   */
  url: string;
}

export interface ZillowPropertyItem {
  /**
   * Street address line of the property.
   */
  addressLine?: string;
  /**
   * Listing agent. Both members are null when the listing names no agent.
   */
  agent?: {
    /**
     * Listing agent's name.
     */
    name?: string | null;
    /**
     * Listing agent's phone number.
     */
    phone?: string | null;
  };
  /**
   * Number of bathrooms.
   */
  baths?: number;
  /**
   * Number of bedrooms.
   */
  beds?: number;
  /**
   * Listing brokerage. Both members are null when the listing names none.
   */
  broker?: {
    /**
     * Brokerage name.
     */
    name?: string | null;
    /**
     * Brokerage phone number.
     */
    phone?: string | null;
  };
  /**
   * City the property is in.
   */
  city?: string;
  /**
   * Country the property is in.
   */
  country?: string;
  /**
   * County the property is in.
   */
  county?: string;
  /**
   * Currency code for the price (e.g. USD).
   */
  currency?: string;
  /**
   * Days the listing has been on Zillow.
   */
  daysOnZillow?: number;
  /**
   * Listing description text.
   */
  description?: string;
  /**
   * Home facts and features from the listing. Each list is null when the listing does not state it.
   */
  facts?: {
    /**
     * Included appliances.
     */
    appliances?: string[] | null;
    /**
     * Cooling systems.
     */
    cooling?: string[] | null;
    /**
     * Exterior features.
     */
    exteriorFeatures?: string[] | null;
    /**
     * Flooring types.
     */
    flooring?: string[] | null;
    /**
     * Number of garage parking spaces, or null when the listing does not state it.
     */
    garageSpaces?: number | null;
    /**
     * Heating systems.
     */
    heating?: string[] | null;
    /**
     * Interior features.
     */
    interiorFeatures?: string[] | null;
    /**
     * Parking features, such as Attached or Driveway.
     */
    parkingFeatures?: string[] | null;
    /**
     * Number of stories, or null when the listing does not state it.
     */
    stories?: number | null;
  };
  /**
   * Listing status (e.g. FOR_SALE, RECENTLY_SOLD, OTHER).
   */
  homeStatus?: string;
  /**
   * Home type (e.g. SINGLE_FAMILY, CONDO, TOWNHOUSE).
   */
  homeType?: string;
  /**
   * Primary listing photo URL.
   */
  image?: string;
  /**
   * Listing photos.
   */
  images?: ZillowPropertyImage[];
  /**
   * Latitude of the property in decimal degrees.
   */
  latitude?: number;
  /**
   * Longitude of the property in decimal degrees.
   */
  longitude?: number;
  /**
   * Lot size as Zillow states it, in the unit named by lotSizeUnit, or null when the listing has no lot size.
   */
  lotSize?: number | null;
  /**
   * Unit of lotSize as the listing names it, such as sqft. Null when the listing names no unit.
   */
  lotSizeUnit?: string | null;
  /**
   * Name of the multiple listing service the listing came from.
   */
  mlsName?: string;
  /**
   * Monthly homeowners association fee, or null when the listing shows none or the serving source does not report it.
   */
  monthlyHoaFee?: number | null;
  /**
   * Homes near the property that Zillow shows on the listing. Left out when the serving source did not get them.
   */
  nearbyHomes?: ZillowPropertyNearbyHome[];
  /**
   * Postal (ZIP) code of the property.
   */
  postalCode?: string;
  /**
   * Listed price in the listing currency.
   */
  price?: number;
  /**
   * Listing and sale events, newest first. Left out when the serving source did not get them.
   */
  priceHistory?: ZillowPropertyPriceHistory[];
  /**
   * Listed price per square foot of living area, or null when Zillow shows none.
   */
  pricePerSqft?: number | null;
  /**
   * Annual property tax rate as a percentage.
   */
  propertyTaxRate?: number;
  /**
   * Zillow estimated monthly rent, or null when Zillow shows no rent Zestimate for the property.
   */
  rentZestimate?: number | null;
  /**
   * Schools near the property. Left out when the serving source did not get them.
   */
  schools?: ZillowPropertySchool[];
  /**
   * Interior living area in square feet.
   */
  sqft?: number;
  /**
   * Two-letter state code the property is in.
   */
  state?: string;
  /**
   * Annual property tax amount in the listing currency, or null when none is published.
   */
  taxAnnualAmount?: number | null;
  /**
   * Latest value the county tax authority assessed the property at, or null when none is published.
   */
  taxAssessedValue?: number | null;
  /**
   * Yearly property tax records, newest first. Left out when the serving source did not get them.
   */
  taxHistory?: ZillowPropertyTaxHistory[];
  /**
   * Street address line used as the property title.
   */
  title?: string;
  /**
   * Canonical Zillow property detail page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Year the home was built, or null when the listing does not state it.
   */
  yearBuilt?: number | null;
  /**
   * Zillow estimated market value, or null when Zillow shows no Zestimate for the property.
   */
  zestimate?: number | null;
  /**
   * Zillow property id (zpid), the stable identifier for the property. Populated whenever the provider has data for the entity.
   */
  zpid: string;
  [extra: string]: unknown;
}

export interface ZillowPropertyImage {
  /**
   * Photo URL.
   */
  url?: string;
  [extra: string]: unknown;
}

export interface ZillowPropertyNearbyHome {
  /**
   * Street address line.
   */
  addressLine?: string | null;
  /**
   * Number of bathrooms.
   */
  baths?: number | null;
  /**
   * Number of bedrooms.
   */
  beds?: number | null;
  /**
   * City.
   */
  city?: string | null;
  /**
   * Listing status (e.g. FOR_SALE, FOR_RENT, SOLD, OTHER).
   */
  homeStatus?: string | null;
  /**
   * Home type (e.g. SINGLE_FAMILY, CONDO).
   */
  homeType?: string | null;
  /**
   * Photo URL of the nearby home.
   */
  image?: string | null;
  /**
   * Postal (ZIP) code.
   */
  postalCode?: string | null;
  /**
   * Price Zillow shows for the home (list price, or an estimate when it is not listed).
   */
  price?: number | null;
  /**
   * Interior living area in square feet.
   */
  sqft?: number | null;
  /**
   * Two-letter state code.
   */
  state?: string | null;
  /**
   * Zillow property detail page URL of the nearby home, or null when the serving source does not give it.
   */
  url?: string | null;
  /**
   * Zillow property id (zpid) of the nearby home.
   */
  zpid?: string | null;
  [extra: string]: unknown;
}

export interface ZillowPropertyPriceHistory {
  /**
   * What happened, such as Listed for sale, Price change or Sold.
   */
  event?: string | null;
  /**
   * Date of the event. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  eventUtc?: number | null;
  /**
   * Price at the event in the listing currency.
   */
  price?: number | null;
  /**
   * Change from the previous price as a fraction (-0.05 is a 5% cut).
   */
  priceChangeRate?: number | null;
  /**
   * Price per square foot at the event.
   */
  pricePerSqft?: number | null;
  /**
   * Who reported the event, such as the listing's multiple listing service.
   */
  source?: string | null;
  [extra: string]: unknown;
}

export interface ZillowPropertySchool {
  /**
   * Distance from the property in miles.
   */
  distance?: number | null;
  /**
   * Grades the school serves, such as PK-5.
   */
  grades?: string | null;
  /**
   * URL of the school's rating page.
   */
  link?: string | null;
  /**
   * School name.
   */
  name?: string | null;
  /**
   * School rating out of 10, or null when the school is unrated.
   */
  rating?: number | null;
  [extra: string]: unknown;
}

export interface ZillowPropertyTaxHistory {
  /**
   * Date Zillow gives the tax record; its UTC year is the tax year. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  assessedUtc?: number | null;
  /**
   * Change in tax paid from the year before as a fraction.
   */
  taxIncreaseRate?: number | null;
  /**
   * Property tax paid that year, or null when none is published.
   */
  taxPaid?: number | null;
  /**
   * Assessed value that year.
   */
  value?: number | null;
  /**
   * Change in assessed value from the year before as a fraction.
   */
  valueIncreaseRate?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Zillow Property (zillow.property).
 */
export interface ZillowPropertyData {
  /**
   * The matched property record (single element for a property lookup). Populated whenever the provider has data for the entity.
   */
  items: ZillowPropertyItem[];
}

/**
 * Input for Zillow Search (zillow.search).
 */
export interface ZillowSearchInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Only include listings on Zillow at most this long (e.g. 1_week).
   * One of: 1_day, 1_week, 2_weeks, 1_month, 3_months, 6_months, 12_months, 24_months, 36_months.
   */
  daysOnZillow?:
    | "1_day"
    | "1_week"
    | "2_weeks"
    | "1_month"
    | "3_months"
    | "6_months"
    | "12_months"
    | "24_months"
    | "36_months";
  /**
   * Filter by property type; omit for any. Rentals support only singleFamily, multiFamily, townhome, and condo (e.g. ["singleFamily", "condo"]).
   */
  homeTypes?: (
    | "singleFamily"
    | "multiFamily"
    | "townhome"
    | "condo"
    | "apartment"
    | "manufactured"
    | "land"
  )[];
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Include listings accepting backup offers, which Zillow excludes by default (e.g. true).
   */
  includeAcceptingBackupOffers?: boolean;
  /**
   * Include pending and under-contract listings, which Zillow excludes by default (e.g. true).
   */
  includePendingAndUnderContract?: boolean;
  /**
   * Include room-for-rent listings in rent searches; when omitted or false only entire places are returned (e.g. true).
   */
  includeRoomForRent?: boolean;
  /**
   * Maximum number of results to return (1-25, default 25).
   * Range: minimum 1, maximum 25.
   * Default: 25.
   */
  limit?: number;
  /**
   * Listing types to include for buy searches; omit for all standard types. fsba = agent listed, fsbo = for sale by owner. Ignored for rent and sold (e.g. ["newConstruction"]).
   */
  listingTypes?: (
    | "fsba"
    | "fsbo"
    | "newConstruction"
    | "comingSoon"
    | "auction"
    | "foreclosure"
    | "foreclosed"
    | "preforeclosure"
  )[];
  /**
   * Region-level location to search: ZIP code, city and state, county, or neighborhood (e.g. 'Austin, TX' or '78701'). Street addresses are not supported; use the property's ZIP code instead.
   */
  location: string;
  /**
   * Maximum number of bedrooms (e.g. 5).
   * Range: minimum 0.
   */
  maxBedrooms?: number;
  /**
   * Maximum living area in square feet (e.g. 3000).
   * Range: minimum 0.
   */
  maxLivingAreaSqft?: number;
  /**
   * Maximum price in USD: monthly rent for rentals, total price for buy/sold (e.g. 750000).
   * Range: minimum 0.
   */
  maxPrice?: number;
  /**
   * Minimum number of bedrooms (e.g. 3).
   * Range: minimum 0.
   */
  minBedrooms?: number;
  /**
   * Minimum living area in square feet (e.g. 1500).
   * Range: minimum 0.
   */
  minLivingAreaSqft?: number;
  /**
   * Minimum price in USD: monthly rent for rentals, total price for buy/sold (e.g. 250000).
   * Range: minimum 0.
   */
  minPrice?: number;
  /**
   * Listing type: buy (for sale), rent, or sold.
   * One of: buy, rent, sold.
   * Default: buy.
   */
  operation?: "buy" | "rent" | "sold";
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `yearBuilt`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a listing that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "daysOnZillow"
    | "images"
    | "isZillowOwned"
    | "taxAssessedValue"
    | "yearBuilt"
    | (string & {})
  )[];
  /**
   * Only show listings with a price reduction. Buy searches only; ignored for rentals (e.g. true).
   */
  showOnlyPriceReductions?: boolean;
  /**
   * Sort order for results; omit for Zillow's default relevance. rentalPriorityScore applies to rent searches only (e.g. newest).
   * One of: newest, recentlyChanged, price_high, price_low, bedrooms, bathrooms, rentalPriorityScore.
   */
  sortBy?:
    | "newest"
    | "recentlyChanged"
    | "price_high"
    | "price_low"
    | "bedrooms"
    | "bathrooms"
    | "rentalPriorityScore";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface ZillowSearchItem {
  /**
   * Number of bathrooms.
   */
  baths?: number;
  /**
   * Number of bedrooms.
   */
  beds?: number;
  /**
   * Listing brokerage name.
   */
  brokerName?: string;
  city?: string;
  /**
   * ISO currency code of the price (e.g. USD).
   */
  currency?: string;
  /**
   * Days the listing has been on Zillow.
   */
  daysOnZillow?: number;
  /**
   * URL of the primary listing photo. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * Listing photo URLs.
   */
  images?: string[];
  /**
   * True when Zillow itself owns the property.
   */
  isZillowOwned?: boolean;
  latitude?: number;
  /**
   * Interior living area in square feet.
   */
  livingArea?: number;
  longitude?: number;
  /**
   * Lot size as Zillow states it, in the unit named by lotSizeUnit (square feet or acres), or null when the listing has no lot size.
   */
  lotSize?: number | null;
  /**
   * Unit of lotSize: sqft or acres. Null when the listing has no lot size or the serving source does not name the unit.
   */
  lotSizeUnit?: string | null;
  /**
   * List price in the listing currency.
   */
  price?: number;
  /**
   * Property type (e.g. SINGLE_FAMILY, CONDO, TOWNHOUSE).
   */
  propertyType?: string;
  /**
   * Zillow estimated monthly rent, or null when Zillow shows no rent Zestimate for the listing.
   */
  rentZestimate?: number | null;
  /**
   * Two-letter state code.
   */
  state?: string;
  /**
   * Listing status (e.g. FOR_SALE, FOR_RENT, RECENTLY_SOLD).
   */
  status?: string;
  /**
   * Street address of the property. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  streetAddress?: string;
  /**
   * Assessed value the county tax authority carries for the property, or null when none is published.
   */
  taxAssessedValue?: number | null;
  /**
   * Absolute Zillow listing URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Year the home was built, or null when the serving source does not publish it.
   */
  yearBuilt?: number | null;
  /**
   * Zillow estimated market value, or null when Zillow shows no Zestimate for the listing.
   */
  zestimate?: number | null;
  zipcode?: string;
  /**
   * Zillow's number for the listing (zpid). For a whole apartment building, which rent searches list, the building's own number; a source that does not have it gives the building's position instead, such as 30.12998--97.85514. The path of the building's url is the same either way, so match buildings by that. Populated whenever the provider has data for the entity.
   */
  zpid: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Zillow Search (zillow.search).
 */
export interface ZillowSearchData {
  /**
   * Property listing records matching the search: address, price, beds, baths, living area, property type, status, Zestimate, and coordinates. Populated whenever the provider has data for the entity.
   */
  items: ZillowSearchItem[];
}

/**
 * Typed methods for the zillow platform. Attached to the AnyAPI client as
 * `client.zillow`.
 */
export class ZillowNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Zillow Agent
   *
   * Fetch one Zillow real estate agent's profile by URL: name, phone, email, brokerage, rating, review count, sales, and service areas.
   *
   * @example
   * const res = await client.zillow.agent({ url: "https://www.zillow.com/profile/RyanSerhantTeam/" });
   */
  agent(
    input: ZillowAgentInput,
    options?: RequestOptions,
  ): Promise<RunResult<ZillowAgentData>> {
    return this._core.run("zillow.agent", input, options);
  }

  /**
   * Zillow Property
   *
   * Fetch full details for a single Zillow property listing by URL: price, facts and features, photos, price and tax history, schools, listing agent and nearby homes.
   *
   * @example
   * const res = await client.zillow.property({ url: "https://www.zillow.com/homedetails/1600-Pennsylvania-Ave-NW-Washington-DC-20500/84074482_zpid/" });
   */
  property(
    input: ZillowPropertyInput,
    options?: RequestOptions,
  ): Promise<RunResult<ZillowPropertyData>> {
    return this._core.run("zillow.property", input, options);
  }

  /**
   * Zillow Search
   *
   * Search Zillow for-sale, rental, or sold listings by region-level location (city, ZIP, county, or neighborhood) with optional price, bedroom, living-area, home-type, recency, and sort filters and get matching properties (price, address, beds, baths, living area, status, Zestimate) as normalized JSON.
   *
   * @example
   * const res = await client.zillow.search({ location: "Austin, TX", limit: 3, maxPrice: 900000, minBedrooms: 3, operation: "buy" });
   */
  search(
    input: ZillowSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<ZillowSearchData>> {
    return this._core.run("zillow.search", input, options);
  }
}
