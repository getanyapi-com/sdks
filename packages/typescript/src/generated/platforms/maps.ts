// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for Google Maps Contacts (maps.contacts).
 */
export interface MapsContactsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional list of Google Maps place-category names to keep; results are limited to places whose category matches one of these. Use lowercase category names as shown on Google Maps (e.g. ["dentist", "orthodontist"]). Omit to include all categories.
   */
  categoryFilterWords?: string[];
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Two-letter language code for the results (e.g. en).
   * Default: en.
   */
  language?: string;
  /**
   * Maximum number of results to return (1-20, default 20).
   * Range: minimum 1, maximum 20.
   */
  limit?: number;
  /**
   * Free-text location to search in, ideally city plus country (e.g. Denver, USA).
   */
  location: string;
  /**
   * Only return places with at least this average rating: two (2+), twoAndHalf (2.5+), three (3+), threeAndHalf (3.5+), four (4+), or fourAndHalf (4.5+). Places with no reviews are excluded. Omit for no rating filter.
   * One of: two, twoAndHalf, three, threeAndHalf, four, fourAndHalf.
   */
  placeMinimumStars?:
    "two" | "twoAndHalf" | "three" | "threeAndHalf" | "four" | "fourAndHalf";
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
   * What you would type in the Google Maps search bar (e.g. dentist).
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `city` or `postalCode`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a business that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "city"
    | "countryCode"
    | "language"
    | "neighborhood"
    | "postalCode"
    | "state"
    | "street"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Filter places by whether they list a website: allPlaces (default), withWebsite (only places that have a website), or withoutWebsite (only places without one). Contact enrichment pulls emails and social profiles from a place's website, so withWebsite targets leads that can be enriched.
   * One of: allPlaces, withWebsite, withoutWebsite.
   */
  website?: "allPlaces" | "withWebsite" | "withoutWebsite";
}

export interface MapsContactsItem {
  /**
   * Full formatted street address.
   */
  address?: string;
  /**
   * Every Google Maps category listed for the business.
   */
  categories?: string[];
  /**
   * Primary business category.
   */
  category?: string;
  /**
   * Google customer/place id (cid).
   */
  cid?: string;
  /**
   * City the business is in.
   */
  city?: string;
  /**
   * Two-letter country code.
   */
  countryCode?: string;
  /**
   * Registrable domain of the business website.
   */
  domain?: string;
  /**
   * Email addresses scraped from the business website.
   */
  emails?: string[];
  /**
   * Facebook profile URLs found on the business website.
   */
  facebooks?: string[];
  /**
   * Primary business photo URL.
   */
  image?: string;
  /**
   * Instagram profile URLs found on the business website.
   */
  instagrams?: string[];
  /**
   * Two-letter language code of the listing Google served.
   */
  language?: string;
  /**
   * Latitude of the business in decimal degrees.
   */
  latitude?: number;
  /**
   * LinkedIn profile URLs found on the business website.
   */
  linkedIns?: string[];
  /**
   * Longitude of the business in decimal degrees.
   */
  longitude?: number;
  /**
   * Business name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Neighborhood the business is in.
   */
  neighborhood?: string;
  /**
   * Business phone number in E.164 format, when listed on Google Maps.
   */
  phone?: string;
  /**
   * Additional phone numbers scraped from the business website.
   */
  phones?: string[];
  /**
   * Google Maps place id (stable identifier for the business). Populated whenever the provider has data for the entity.
   */
  placeId: string;
  /**
   * Postal code of the business.
   */
  postalCode?: string;
  /**
   * One-based position of the business in the Google Maps result order.
   */
  rank?: number;
  /**
   * Average star rating out of 5.
   */
  rating?: number;
  /**
   * Total number of reviews.
   */
  reviewCount?: number;
  /**
   * State or region the business is in.
   */
  state?: string;
  /**
   * Street portion of the address.
   */
  street?: string;
  /**
   * TikTok profile URLs found on the business website.
   */
  tiktoks?: string[];
  /**
   * X/Twitter profile URLs found on the business website.
   */
  twitters?: string[];
  /**
   * Canonical Google Maps URL for the business. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * The business website URL, when listed.
   */
  website?: string;
  /**
   * YouTube channel URLs found on the business website.
   */
  youtubes?: string[];
  [extra: string]: unknown;
}

/**
 * The `data` payload of Google Maps Contacts (maps.contacts).
 */
export interface MapsContactsData {
  /**
   * Matching business records, each enriched with contact details scraped from the business website. Populated whenever the provider has data for the entity.
   */
  items: MapsContactsItem[];
}

/**
 * Input for Google Maps Directions (maps.directions).
 */
export interface MapsDirectionsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * End point: an address, a place name, or lat,lng coordinates, e.g. JFK Airport, New York, NY.
   */
  destination: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Start point: an address, a place name, or lat,lng coordinates. Add the city and country for the best match, e.g. Times Square, New York, NY.
   */
  origin: string;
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
   * How to travel: driving (the default, with live traffic), transit (public transport, with fares and transfers), walking, or cycling.
   * One of: driving, transit, walking, cycling.
   * Default: driving.
   */
  travelMode?: "driving" | "transit" | "walking" | "cycling";
}

export interface MapsDirectionsRoute {
  /**
   * Transit only: arrival time. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  arrivalUtc?: number | null;
  /**
   * Transit only: departure time. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  departureUtc?: number | null;
  /**
   * Total route length in meters.
   */
  distanceMeters: number;
  /**
   * Total length as Google Maps shows it, e.g. 382 miles.
   */
  distanceText?: string | null;
  /**
   * Driving only: travel time in seconds with current traffic, null for other modes.
   */
  durationInTrafficSeconds?: number | null;
  /**
   * Driving only: travel time with current traffic as Google Maps shows it.
   */
  durationInTrafficText?: string | null;
  /**
   * Travel time for the route in seconds, as Google Maps shows it for the route.
   */
  durationSeconds: number;
  /**
   * Travel time as Google Maps shows it, e.g. 5 hr 59 min.
   */
  durationText?: string | null;
  /**
   * Transit only: total fare, null when Google shows none.
   */
  fareAmount?: number | null;
  /**
   * Transit only: ISO 4217 currency of the fare, e.g. USD.
   */
  fareCurrency?: string | null;
  /**
   * Transit only: fare as Google Maps shows it, e.g. $11.75.
   */
  fareText?: string | null;
  /**
   * Driving only: whether the route uses toll roads, null when Google does not say.
   */
  hasTolls?: boolean | null;
  /**
   * Transit only: number of changes between vehicles.
   */
  numTransfers?: number | null;
  /**
   * 1-based rank of the route among the alternatives; 1 is the route Google Maps recommends.
   */
  rank: number;
  /**
   * Turn-by-turn steps of the route in order.
   */
  steps?: MapsDirectionsStep[];
  /**
   * Main roads or lines the route takes, e.g. I-5 S.
   */
  summary?: string | null;
  /**
   * Driving only: current traffic on the route, e.g. light, moderate, heavy.
   */
  trafficLevel?: string | null;
  [extra: string]: unknown;
}

export interface MapsDirectionsStep {
  /**
   * Length of the step in meters.
   */
  distanceMeters?: number | null;
  /**
   * Length of the step as Google Maps shows it, e.g. 0.2 mi.
   */
  distanceText?: string | null;
  /**
   * Time for the step in seconds.
   */
  durationSeconds?: number | null;
  /**
   * Time for the step as Google Maps shows it, e.g. 3 min.
   */
  durationText?: string | null;
  /**
   * Latitude where the step ends.
   */
  endLat?: number | null;
  /**
   * Longitude where the step ends.
   */
  endLng?: number | null;
  /**
   * Turn-by-turn instruction, e.g. Head toward 8th Ave.
   */
  instruction?: string | null;
  /**
   * Maneuver code, e.g. straight, turn-left, ramp-right.
   */
  maneuver?: string | null;
  /**
   * Latitude where the step starts.
   */
  startLat?: number | null;
  /**
   * Longitude where the step starts.
   */
  startLng?: number | null;
  /**
   * Mode of this step: driving, walking, cycling, or a transit vehicle leg.
   */
  travelMode?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Google Maps Directions (maps.directions).
 */
export interface MapsDirectionsData {
  /**
   * The end point as Google Maps resolved it.
   */
  destination: {
    /**
     * Latitude in decimal degrees, null when Google matched no place.
     */
    lat?: number | null;
    /**
     * Longitude in decimal degrees, null when Google matched no place.
     */
    lng?: number | null;
    /**
     * Full name or address Google Maps resolved the end point to.
     */
    name: string;
    /**
     * Google place id of the resolved point, null when Google matched no place.
     */
    placeId?: string | null;
  };
  /**
   * Google Maps link that opens these directions.
   */
  googleMapsUrl: string | null;
  /**
   * The start point as Google Maps resolved it.
   */
  origin: {
    /**
     * Latitude in decimal degrees, null when Google matched no place.
     */
    lat?: number | null;
    /**
     * Longitude in decimal degrees, null when Google matched no place.
     */
    lng?: number | null;
    /**
     * Full name or address Google Maps resolved the start point to.
     */
    name: string;
    /**
     * Google place id of the resolved point, null when Google matched no place.
     */
    placeId?: string | null;
  };
  /**
   * Up to three route alternatives, best first. Populated whenever the provider has data for the entity.
   */
  routes: MapsDirectionsRoute[];
  /**
   * Travel mode the routes are for: driving, transit, walking, or cycling.
   */
  travelMode: string;
}

/**
 * Input for Google Maps Place Lookup (maps.place).
 */
export interface MapsPlaceInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional list of Google Maps place-category names to keep; the match is limited to a place whose category is one of these. Use lowercase category names as shown on Google Maps (e.g. ["coffee shop"]). Omit to allow any category and stay on the cheapest price; a category filter routes to a dearer source.
   */
  categoryFilterWords?: string[];
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Two-letter language code for the result details (e.g. en).
   * Default: en.
   */
  language?: string;
  /**
   * Optional free-text location to scope the search, ideally city plus state or country (e.g. San Francisco, CA). Narrows the query to the best match in that area.
   */
  location?: string;
  /**
   * Only match a place with at least this average rating: two (2+), twoAndHalf (2.5+), three (3+), threeAndHalf (3.5+), four (4+), or fourAndHalf (4.5+). Places with no reviews are excluded. Omit this field to stay on the cheapest price; a rating floor routes to a dearer source.
   * One of: two, twoAndHalf, three, threeAndHalf, four, fourAndHalf.
   */
  placeMinimumStars?:
    "two" | "twoAndHalf" | "three" | "threeAndHalf" | "four" | "fourAndHalf";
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
   * The business name or search text to look up, as you would type it into the Google Maps search bar (e.g. Blue Bottle Coffee).
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `plusCode` or `postalCode`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a place that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "city"
    | "claimed"
    | "countryCode"
    | "description"
    | "image"
    | "neighborhood"
    | "permanentlyClosed"
    | "plusCode"
    | "postalCode"
    | "priceLevel"
    | "state"
    | "street"
    | "temporarilyClosed"
    | "timezone"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Filter by whether the place lists a website: allPlaces (default), withWebsite (only if it has a website), or withoutWebsite (only if it has none). Omit this field, or send allPlaces, to stay on the cheapest price; withWebsite and withoutWebsite route to a dearer source.
   * One of: allPlaces, withWebsite, withoutWebsite.
   */
  website?: "allPlaces" | "withWebsite" | "withoutWebsite";
}

export interface MapsPlaceItem {
  /**
   * Full formatted street address. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  address?: string;
  /**
   * Every Google Maps category listed for the place.
   */
  categories?: string[];
  /**
   * Primary Google Maps category (e.g. Coffee shop). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  category?: string;
  city?: string;
  /**
   * Whether the business owner has claimed the listing on Google. Absent when the source that answered does not report it; name claimed in requireFields to be served only by a source that does.
   */
  claimed?: boolean;
  /**
   * Two-letter country code.
   */
  countryCode?: string;
  /**
   * Google's one-line description of the place. Absent when Google shows none or the source that answered does not report it.
   */
  description?: string;
  /**
   * Opening hours by day: each element is an object with the day name and its hours.
   */
  hours?: MapsPlaceHour[];
  /**
   * URL of the primary place photo.
   */
  image?: string;
  /**
   * Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  latitude?: number;
  /**
   * Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  longitude?: number;
  /**
   * Business or place name. If no place has the name you asked for, this can be Google's closest match, a different business: compare it before you rely on the result. Populated whenever the provider has data for the entity.
   */
  name: string;
  neighborhood?: string;
  /**
   * Whether the place is permanently closed. Absent when the source that answered does not report it.
   */
  permanentlyClosed?: boolean;
  /**
   * Formatted phone number.
   */
  phone?: string;
  /**
   * Google Maps place id. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  placeId?: string;
  /**
   * Google Plus Code for the location.
   */
  plusCode?: string;
  postalCode?: string;
  /**
   * Price level indicator (e.g. a price range). Absent when the source that answered does not report it.
   */
  priceLevel?: string;
  /**
   * Average star rating.
   */
  rating?: number;
  /**
   * Total number of reviews.
   */
  reviewsCount?: number;
  /**
   * State or region name.
   */
  state?: string;
  /**
   * Street portion of the address.
   */
  street?: string;
  /**
   * Whether the place is temporarily closed. Absent when the source that answered does not report it; name temporarilyClosed in requireFields to be served only by a source that does.
   */
  temporarilyClosed?: boolean;
  /**
   * IANA time zone of the place, e.g. America/Los_Angeles. Absent when the source that answered does not report it; name timezone in requireFields to be served only by a source that does.
   */
  timezone?: string;
  /**
   * Google Maps URL for the place. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Business website URL.
   */
  website?: string;
  [extra: string]: unknown;
}

export interface MapsPlaceHour {
  [extra: string]: unknown;
}

/**
 * The `data` payload of Google Maps Place Lookup (maps.place).
 */
export interface MapsPlaceData {
  /**
   * The best-matching place for the query, with available address, contact, category, rating, opening-hours, and coordinate details. Up to one element (empty when nothing matched). Populated whenever the provider has data for the entity.
   */
  items: MapsPlaceItem[];
}

/**
 * Input for Google Maps Posts (maps.posts).
 */
export interface MapsPostsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque cursor from a previous response's nextCursor; omit it for the first page.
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
   * The Google Maps place ID of the business (e.g. ChIJByq0twMKlVQRL5HMcgiC2GA). The Google Maps Search and Place SKUs return it as placeId.
   */
  placeId: string;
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

export interface MapsPostsItem {
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number | null;
  /**
   * End of the offer or event the post announces. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Null on posts that are not offers or events.
   */
  endUtc?: number | null;
  /**
   * Image URLs attached to the post; empty when it has none.
   */
  images: string[];
  /**
   * The call-to-action button text, e.g. "Learn more" or "View Offer", or null when the post has none.
   */
  linkText?: string | null;
  /**
   * The post's call-to-action link (an offer page, the business's site), or null when it has none.
   */
  linkUrl?: string | null;
  /**
   * Start of the offer or event the post announces. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Null on posts that are not offers or events.
   */
  startUtc?: number | null;
  /**
   * Post text, or null when the post has only an image. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  text?: string | null;
  /**
   * Post title, set on offer and event posts; null on plain updates.
   */
  title?: string | null;
  /**
   * Link to the post on Google. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Google Maps Posts (maps.posts).
 */
export interface MapsPostsData {
  /**
   * Posts on this page, newest first, up to 10. Populated whenever the provider has data for the entity.
   */
  items: MapsPostsItem[];
  /**
   * Cursor for the next page; pass it back as cursor. Null when there are no more pages.
   */
  nextCursor?: string | null;
}

/**
 * Input for Google Maps Reviews (maps.reviews).
 */
export interface MapsReviewsInput {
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
   * Two-letter language code for the wording of `publishedAgo` and `ownerResponseAgo` (e.g. en). A source may still word them in English. Review texts keep the language they were written in.
   * Default: en.
   */
  language?: string;
  /**
   * Maximum number of results to return (1-100, default 100).
   * Range: minimum 1, maximum 100.
   */
  limit?: number;
  /**
   * Google Maps place ID (e.g. ChIJN1t_tDeuEmsRUsoyG83frY4) or decimal CID as a string (e.g. 10281119596374313554). Fewer sources support CIDs, so some filters and output fields may be unavailable.
   */
  placeId: string;
  /**
   * Only return reviews posted within this window: 24h (past 24 hours), week (past 7 days), month (past month), or year (past year). Omit for no recency filter.
   * One of: 24h, week, month, year.
   */
  postedLimit?: "24h" | "week" | "month" | "year";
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `isLocalGuide` or `placeId`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a review that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "avatarUrl"
    | "isLocalGuide"
    | "likes"
    | "origin"
    | "ownerResponseAgo"
    | "ownerResponseAt"
    | "placeId"
    | "publishedAgo"
    | (string & {})
  )[];
  /**
   * Only return reviews that Google's review search matches for this keyword or phrase. It matches whole words, case-insensitive, so mail does not match email. Omit to return all reviews (e.g. parking).
   */
  reviewsFilterString?: string;
  /**
   * Order in which reviews are returned (e.g. newest).
   * One of: newest, mostRelevant, highestRanking, lowestRanking.
   * Default: newest.
   */
  sort?: "newest" | "mostRelevant" | "highestRanking" | "lowestRanking";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface MapsReviewsItem {
  /**
   * Reviewer display name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  author?: string;
  /**
   * Google Maps contributor page URL for the reviewer.
   */
  authorUrl?: string;
  /**
   * Reviewer profile photo URL.
   */
  avatarUrl?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Whether the reviewer is a Google Local Guide.
   */
  isLocalGuide?: boolean;
  /**
   * Number of likes on the review.
   */
  likes?: number;
  /**
   * Source of the review (e.g. Google).
   */
  origin?: string;
  /**
   * Owner's reply text; empty when there is none.
   */
  ownerResponse?: string;
  /**
   * How long ago the owner replied, as Google shows it (e.g. '4 days ago'). Left out when there is no reply or the source does not report it.
   */
  ownerResponseAgo?: string;
  /**
   * ISO 8601 timestamp of the owner's reply; empty when there is none. One source knows it only for the first few reviews of a call and omits it on later replies; name it in requireFields to be served by a source that returns it for every reply.
   */
  ownerResponseAt?: string;
  /**
   * Google Maps place ID for the reviewed business, when available. If you send a decimal CID, this can be the corresponding Google place ID rather than the CID.
   */
  placeId?: string;
  /**
   * Human-relative publish time (e.g. '7 hours ago').
   */
  publishedAgo?: string;
  /**
   * Star rating the reviewer gave (1-5).
   */
  rating?: number;
  /**
   * Stable Google review id. Populated whenever the provider has data for the entity.
   */
  reviewId: string;
  /**
   * Stable Google id of the reviewer.
   */
  reviewerId?: string;
  /**
   * Total number of reviews the reviewer has written.
   */
  reviewerReviewsCount?: number;
  /**
   * Review text; empty string when the reviewer left only a star rating.
   */
  text?: string;
  /**
   * Direct URL to the review on Google Maps. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Google Maps Reviews (maps.reviews).
 */
export interface MapsReviewsData {
  /**
   * Review records: reviewer, star rating, review text (empty when the reviewer left only a rating), publish date, likes, and owner response where present. Populated whenever the provider has data for the entity.
   */
  items: MapsReviewsItem[];
}

/**
 * Input for Google Maps Search (maps.search).
 */
export interface MapsSearchInput {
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
   * Two-letter language code for the results (e.g. en).
   * Default: en.
   */
  language?: string;
  /**
   * Maximum number of results to return (1-20, default 20). Pricing depends on the selected provider and may be flat per request.
   * Range: minimum 1, maximum 20.
   */
  limit?: number;
  /**
   * Free-text location to search in, ideally city plus country (e.g. Austin, USA).
   */
  location: string;
  /**
   * Only return places with at least this average rating: two (2+), twoAndHalf (2.5+), three (3+), threeAndHalf (3.5+), four (4+), or fourAndHalf (4.5+). Places with no reviews are excluded. Omit this field to stay on the cheapest price; a rating floor routes to a dearer source.
   * One of: two, twoAndHalf, three, threeAndHalf, four, fourAndHalf.
   */
  placeMinimumStars?:
    "two" | "twoAndHalf" | "three" | "threeAndHalf" | "four" | "fourAndHalf";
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
   * What you would type in the Google Maps search bar (e.g. coffee shop).
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `cid` or `street`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a place that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "cid"
    | "city"
    | "countryCode"
    | "hours"
    | "image"
    | "permanentlyClosed"
    | "postalCode"
    | "priceLevel"
    | "state"
    | "street"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Filter places by whether they list a website: allPlaces (default), withWebsite (only places that have a website), or withoutWebsite (only places without one). Omit this field, or send allPlaces, to stay on the cheapest price; withWebsite and withoutWebsite route to a dearer source.
   * One of: allPlaces, withWebsite, withoutWebsite.
   */
  website?: "allPlaces" | "withWebsite" | "withoutWebsite";
}

export interface MapsSearchItem {
  /**
   * Full formatted street address.
   */
  address?: string;
  /**
   * Every Google Maps category listed for the place.
   */
  categories?: string[];
  /**
   * Primary place category (e.g. Coffee shop).
   */
  category?: string;
  /**
   * Google customer/place id (cid).
   */
  cid?: string;
  /**
   * City the place is in.
   */
  city?: string;
  /**
   * Two-letter country code.
   */
  countryCode?: string;
  /**
   * Opening hours by day: each element is an object with the day name and its hours. null when the serving source does not return hours; name `hours` in `requireFields` to be served by one that does.
   */
  hours?: MapsSearchHour[] | null;
  /**
   * Primary place photo URL.
   */
  image?: string;
  /**
   * Latitude of the place in decimal degrees.
   */
  latitude?: number;
  /**
   * Longitude of the place in decimal degrees.
   */
  longitude?: number;
  /**
   * Place name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * True when the place is marked permanently closed.
   */
  permanentlyClosed?: boolean;
  /**
   * Business phone number in E.164 format, when listed.
   */
  phone?: string;
  /**
   * Google Maps place id (stable identifier for the place). Populated whenever the provider has data for the entity.
   */
  placeId: string;
  /**
   * Postal code of the place.
   */
  postalCode?: string;
  /**
   * Relative price level indicator (e.g. $, $10-20).
   */
  priceLevel?: string;
  /**
   * Average star rating out of 5.
   */
  rating?: number;
  /**
   * Total number of reviews.
   */
  reviewCount?: number;
  /**
   * State or region the place is in.
   */
  state?: string;
  /**
   * Street line of the address.
   */
  street?: string;
  /**
   * IANA time zone of the place, e.g. America/Los_Angeles. Absent or null when the serving source does not report it.
   */
  timezone?: string | null;
  /**
   * Canonical Google Maps URL for the place. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * The place's own website URL, when listed.
   */
  website?: string;
  [extra: string]: unknown;
}

export interface MapsSearchHour {
  [extra: string]: unknown;
}

/**
 * The `data` payload of Google Maps Search (maps.search).
 */
export interface MapsSearchData {
  /**
   * Matching Google Maps place records. Populated whenever the provider has data for the entity.
   */
  items: MapsSearchItem[];
}

/**
 * Input for Google Maps Nearby Search (maps.search_nearby).
 */
export interface MapsSearchNearbyInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * The exact map centre to search around. Use maps.search instead if you only have a place name.
   */
  coordinates: {
    /**
     * Latitude of the map centre in decimal degrees.
     * Range: minimum -90, maximum 90.
     */
    latitude: number;
    /**
     * Longitude of the map centre in decimal degrees.
     * Range: minimum -180, maximum 180.
     */
    longitude: number;
  };
  /**
   * Opaque cursor from a previous response's nextCursor. Pass it back to get the next page of places.
   */
  cursor?: string | null;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Two-letter language code for the results (e.g. en).
   * Default: en.
   */
  language?: string;
  /**
   * Accepted but does not change the page: every call returns one full Google Maps viewport of about 20 places, never trimmed, so nextCursor continues exactly where this response ended. Price is flat per request.
   * Range: minimum 1, maximum 20.
   * Default: 20.
   */
  limit?: number;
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
   * What you would type in the Google Maps search bar (e.g. coffee shop).
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged. Name the output fields this request must be able to return, for example `street` or `countryCode`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. A named field can still be absent on a place that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "city"
    | "countryCode"
    | "domain"
    | "neighborhood"
    | "postalCode"
    | "state"
    | "street"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Google Maps viewport zoom. Lower covers a wider area, higher focuses more tightly around the coordinates.
   * Range: minimum 3, maximum 21.
   * Default: 13.1.
   */
  zoom?: number;
}

export interface MapsSearchNearbyItem {
  /**
   * Full formatted street address.
   */
  address?: string;
  /**
   * Every Google Maps category listed for the place.
   */
  categories?: string[];
  /**
   * Primary place category (e.g. Coffee shop).
   */
  category?: string;
  /**
   * Google customer/place id (cid).
   */
  cid?: string;
  /**
   * City the place is in.
   */
  city?: string;
  /**
   * Two-letter country code.
   */
  countryCode?: string;
  /**
   * Google's one-line description of the place.
   */
  description?: string;
  /**
   * Registrable domain of the place website.
   */
  domain?: string;
  /**
   * Thumbnail photo URL for the place.
   */
  image?: string;
  /**
   * Latitude of the place in decimal degrees.
   */
  latitude?: number;
  /**
   * Longitude of the place in decimal degrees.
   */
  longitude?: number;
  /**
   * Place name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Neighborhood the place is in.
   */
  neighborhood?: string;
  /**
   * Business phone number, when listed.
   */
  phone?: string;
  /**
   * Google Maps place id (stable identifier for the place). Populated whenever the provider has data for the entity.
   */
  placeId: string;
  /**
   * Postal code of the place.
   */
  postalCode?: string;
  /**
   * One-based position of the place in the Google Maps result order.
   */
  rank?: number;
  /**
   * Average Google rating out of 5.
   */
  rating?: number;
  /**
   * Number of Google reviews the place has.
   */
  reviewCount?: number;
  /**
   * State or region the place is in, spelled in full (e.g. Texas).
   */
  state?: string;
  /**
   * Street line of the address.
   */
  street?: string;
  /**
   * Canonical Google Maps URL for the place. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * The place's own website URL, when listed.
   */
  website?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Google Maps Nearby Search (maps.search_nearby).
 */
export interface MapsSearchNearbyData {
  /**
   * Matching Google Maps place records, nearest the requested coordinates first. Populated whenever the provider has data for the entity.
   */
  items: MapsSearchNearbyItem[];
  /**
   * Opaque cursor for the next page of places, or null when this search is complete. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Typed methods for the maps platform. Attached to the AnyAPI client as
 * `client.maps`.
 */
export class MapsNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Google Maps Contacts
   *
   * Search Google Maps for businesses and enrich each result with contact details (emails, phones, and social profiles from their websites), up to 20 records per request.
   *
   * @example
   * const res = await client.maps.contacts({ location: "Austin, TX", query: "coffee shop", limit: 3, placeMinimumStars: "four", website: "withWebsite" });
   */
  contacts(
    input: MapsContactsInput,
    options?: RequestOptions,
  ): Promise<RunResult<MapsContactsData>> {
    return this._core.run("maps.contacts", input, options);
  }

  /**
   * Google Maps Directions
   *
   * Get Google Maps directions between two places by car, transit, walking or bicycle: the resolved start and end points, and up to three route alternatives with distance, duration, live traffic time, tolls, transit fare and transfers, and turn-by-turn steps.
   *
   * @example
   * const res = await client.maps.directions({ destination: "Los Angeles, CA", origin: "San Francisco, CA", travelMode: "driving" });
   */
  directions(
    input: MapsDirectionsInput,
    options?: RequestOptions,
  ): Promise<RunResult<MapsDirectionsData>> {
    return this._core.run("maps.directions", input, options);
  }

  /**
   * Google Maps Place Lookup
   *
   * Look up a place on Google Maps by name or search query (optionally scoped to a location) and get the best-matching place with available address, contact, rating, and coordinate details as normalized JSON. If no place has that name, the result can be Google's closest match, a different business: compare the returned name before you rely on it.
   *
   * @example
   * const res = await client.maps.place({ query: "Blue Bottle Coffee", location: "San Francisco, CA" });
   */
  place(
    input: MapsPlaceInput,
    options?: RequestOptions,
  ): Promise<RunResult<MapsPlaceData>> {
    return this._core.run("maps.place", input, options);
  }

  /**
   * Google Maps Posts
   *
   * Get the posts, offers and events a business has published on its Google Maps profile, newest first, by place ID: text, title, date, images, offer or event dates and the call-to-action link, a page at a time.
   *
   * @example
   * const res = await client.maps.posts({ placeId: "ChIJByq0twMKlVQRL5HMcgiC2GA" });
   */
  posts(
    input: MapsPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<MapsPostsData>> {
    return this._core.run("maps.posts", input, options);
  }

  /**
   * Iterate every result of Google Maps Posts across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterPosts(
    input: MapsPostsInput,
    options?: RequestOptions,
  ): Paginator<MapsPostsItem, RunResult<MapsPostsData>> {
    return paginate<MapsPostsItem, RunResult<MapsPostsData>>(
      this._core,
      "maps.posts",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * Google Maps Reviews
   *
   * Get Google reviews for a business or place: up to 100 Google Maps reviews with rating, text, author, and date, by place ID.
   *
   * @example
   * const res = await client.maps.reviews({ placeId: "ChIJN1t_tDeuEmsRUsoyG83frY4", limit: 3 });
   */
  reviews(
    input: MapsReviewsInput,
    options?: RequestOptions,
  ): Promise<RunResult<MapsReviewsData>> {
    return this._core.run("maps.reviews", input, options);
  }

  /**
   * Google Maps Search
   *
   * Search Google Maps places and local businesses by query and location: name, rating, address, and contact details, up to 20 places per call.
   *
   * @example
   * const res = await client.maps.search({ location: "Austin, TX", query: "coffee", limit: 3 });
   */
  search(
    input: MapsSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<MapsSearchData>> {
    return this._core.run("maps.search", input, options);
  }

  /**
   * Google Maps Nearby Search
   *
   * Search Google Maps around an exact latitude and longitude and get up to 20 normalized places per call, each with the address broken into street, city, state, postal code and country (name those fields in requireFields when they must be present). Use this when you have coordinates and want the map viewport centred on them; use maps.search when you only have a place name. Pass the returned nextCursor back as cursor for the next 20 places.
   *
   * @example
   * const res = await client.maps.searchNearby({ coordinates: { latitude: 30.2672, longitude: -97.7431 }, query: "coffee shop", limit: 20 });
   */
  searchNearby(
    input: MapsSearchNearbyInput,
    options?: RequestOptions,
  ): Promise<RunResult<MapsSearchNearbyData>> {
    return this._core.run("maps.search_nearby", input, options);
  }

  /**
   * Iterate every result of Google Maps Nearby Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchNearby(
    input: MapsSearchNearbyInput,
    options?: RequestOptions,
  ): Paginator<MapsSearchNearbyItem, RunResult<MapsSearchNearbyData>> {
    return paginate<MapsSearchNearbyItem, RunResult<MapsSearchNearbyData>>(
      this._core,
      "maps.search_nearby",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }
}
