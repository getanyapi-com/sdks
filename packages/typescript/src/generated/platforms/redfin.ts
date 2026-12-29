// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for Redfin Property (redfin.property).
 */
export interface RedfinPropertyInput {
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
   * Redfin home details URL (e.g. https://www.redfin.com/TN/Memphis/3764-Elvis-Presley-Blvd-38116/home/163311947).
   */
  url: string;
}

export interface RedfinPropertyItem {
  /**
   * Street address line of the home.
   */
  addressLine?: string;
  /**
   * Name of the listing agent.
   */
  agentName?: string;
  /**
   * Number of bathrooms (fractional for half baths).
   */
  baths?: number;
  /**
   * Number of bedrooms.
   */
  beds?: number;
  /**
   * City the home is in.
   */
  city?: string;
  /**
   * ISO country code the home is in.
   */
  country?: string;
  /**
   * County the home is in.
   */
  county?: string;
  /**
   * Listing remarks written by the agent.
   */
  description?: string;
  /**
   * Redfin property type label (e.g. Single Family Residential, Condo/Co-op, Townhouse).
   */
  homeType?: string;
  /**
   * Primary listing photo URL.
   */
  image?: string;
  /**
   * Listing photos.
   */
  images?: RedfinPropertyImage[];
  /**
   * Latitude of the home in decimal degrees.
   */
  latitude?: number;
  /**
   * Redfin listing id of the home's current or most recent listing.
   */
  listingId?: string;
  /**
   * Longitude of the home in decimal degrees.
   */
  longitude?: number;
  /**
   * Lot size in square feet.
   */
  lotSize?: number;
  /**
   * MLS number of the listing.
   */
  mlsId?: string;
  /**
   * Postal (ZIP) code of the home.
   */
  postalCode?: string;
  /**
   * List price, or the last sale price for a sold home, in US dollars.
   */
  price?: number;
  /**
   * Price per square foot in US dollars.
   */
  pricePerSqft?: number;
  /**
   * Redfin property id, the stable identifier for the home. Populated whenever the provider has data for the entity.
   */
  propertyId: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  soldUtc?: number;
  /**
   * Interior living area in square feet.
   */
  sqft?: number;
  /**
   * Two-letter state code the home is in.
   */
  state?: string;
  /**
   * Number of storeys in the home.
   */
  stories?: number;
  /**
   * Street address line used as the home's title.
   */
  title?: string;
  /**
   * Canonical Redfin home details page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Year the home was built.
   */
  yearBuilt?: number;
  [extra: string]: unknown;
}

export interface RedfinPropertyImage {
  /**
   * Photo URL.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Redfin Property (redfin.property).
 */
export interface RedfinPropertyData {
  /**
   * The matched home record (single element for a property lookup). Populated whenever the provider has data for the entity.
   */
  items: RedfinPropertyItem[];
}

/**
 * Input for Redfin Search (redfin.search).
 */
export interface RedfinSearchInput {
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
   * Maximum number of results to return (1-25, default 25).
   * Range: minimum 1, maximum 25.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `description`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a listing that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "agentName"
    | "countryCode"
    | "daysOnMarket"
    | "description"
    | "garageSpaces"
    | "hoaFee"
    | "parkingSpaces"
    | "pricePerSqft"
    | "soldUtc"
    | "stories"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Redfin search results URL for a city, ZIP or map area (e.g. https://www.redfin.com/city/30772/CA/San-Francisco).
   */
  url: string;
}

export interface RedfinSearchItem {
  /**
   * Street address line of the home.
   */
  addressLine?: string;
  /**
   * Name of the listing agent.
   */
  agentName?: string | null;
  /**
   * Number of bathrooms (fractional for half baths).
   */
  baths?: number;
  /**
   * Number of bedrooms.
   */
  beds?: number;
  /**
   * City the home is in.
   */
  city?: string;
  /**
   * ISO country code the home is in.
   */
  countryCode?: string | null;
  /**
   * Days the listing has been on the market.
   */
  daysOnMarket?: number | null;
  /**
   * Listing remarks written by the agent.
   */
  description?: string | null;
  /**
   * Number of garage spaces.
   */
  garageSpaces?: number | null;
  /**
   * Homeowners association fee, in US dollars, at the frequency Redfin reports.
   */
  hoaFee?: number | null;
  /**
   * Latitude of the home in decimal degrees.
   */
  latitude?: number;
  /**
   * Redfin listing id for this specific listing.
   */
  listingId?: string;
  /**
   * Longitude of the home in decimal degrees.
   */
  longitude?: number;
  /**
   * Lot size in square feet, or null when the listing has no lot size (common on condos).
   */
  lotSize?: number | null;
  /**
   * MLS number for the listing.
   */
  mlsId?: string;
  /**
   * Number of parking spaces.
   */
  parkingSpaces?: number | null;
  /**
   * Postal (ZIP) code of the home.
   */
  postalCode?: string;
  /**
   * List (or last sale) price in US dollars.
   */
  price?: number;
  /**
   * Price per square foot in US dollars.
   */
  pricePerSqft?: number | null;
  /**
   * Redfin property id (stable identifier for the home). Populated whenever the provider has data for the entity.
   */
  propertyId: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  soldUtc?: number | null;
  /**
   * Interior living area in square feet.
   */
  sqft?: number;
  /**
   * Two-letter state code the home is in.
   */
  state?: string;
  /**
   * MLS listing status (e.g. Active, Coming Soon, Sold).
   */
  status?: string;
  /**
   * Number of storeys in the home.
   */
  stories?: number | null;
  /**
   * Street address line used as the listing title.
   */
  title?: string;
  /**
   * Canonical Redfin listing detail page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Year the home was built.
   */
  yearBuilt?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Redfin Search (redfin.search).
 */
export interface RedfinSearchData {
  /**
   * Matching Redfin home listing records. Populated whenever the provider has data for the entity.
   */
  items: RedfinSearchItem[];
}

/**
 * Typed methods for the redfin platform. Attached to the AnyAPI client as
 * `client.redfin`.
 */
export class RedfinNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Redfin Property
   *
   * Fetch full details for a single Redfin home by its listing URL (price, beds, baths, square feet, address, listing agent, description and photos) as normalized JSON.
   *
   * @example
   * const res = await client.redfin.property({ url: "https://www.redfin.com/TN/Memphis/3764-Elvis-Presley-Blvd-38116/home/163311947" });
   */
  property(
    input: RedfinPropertyInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedfinPropertyData>> {
    return this._core.run("redfin.property", input, options);
  }

  /**
   * Redfin Search
   *
   * Run a Redfin map search by URL and get matching home listings (price, address, beds, baths, status) as normalized JSON.
   *
   * @example
   * const res = await client.redfin.search({ url: "https://www.redfin.com/city/30818/TX/Austin", limit: 3 });
   */
  search(
    input: RedfinSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedfinSearchData>> {
    return this._core.run("redfin.search", input, options);
  }
}
