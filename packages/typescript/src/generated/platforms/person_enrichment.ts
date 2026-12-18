// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for Person Enrichment - Aviato (person_enrichment.aviato).
 */
export interface PersonEnrichmentAviatoInput {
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
   * LinkedIn profile URL, e.g. https://www.linkedin.com/in/satyanadella.
   */
  linkedinUrl?: string;
  /**
   * Aviato person id, as any Aviato SKU's personId output returns it.
   */
  personId?: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface PersonEnrichmentAviatoDegree {
  /**
   * Field of study.
   */
  fieldOfStudy?: string | null;
  /**
   * Degree, e.g. Master's Degree.
   */
  name?: string | null;
  /**
   * School that awarded the degree.
   */
  school?: string | null;
  [extra: string]: unknown;
}

export interface PersonEnrichmentAviatoEducation {
  /**
   * When the person left the school. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  endedUtc?: number | null;
  /**
   * School name.
   */
  school?: string | null;
  /**
   * When the person started at the school. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  startedUtc?: number | null;
  [extra: string]: unknown;
}

export interface PersonEnrichmentAviatoExperience {
  /**
   * Aviato company id of the employer.
   */
  companyId?: string | null;
  /**
   * Employer LinkedIn page URL.
   * Format: uri.
   */
  companyLinkedinUrl?: string | null;
  /**
   * Employer name.
   */
  companyName?: string | null;
  /**
   * Employer website URL.
   * Format: uri.
   */
  companyWebsite?: string | null;
  /**
   * When the person left the employer; absent while current. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  endedUtc?: number | null;
  /**
   * Positions held at the employer.
   */
  positions?: PersonEnrichmentAviatoPosition[] | null;
  /**
   * When the person joined the employer. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  startedUtc?: number | null;
  [extra: string]: unknown;
}

export interface PersonEnrichmentAviatoPosition {
  /**
   * Department, e.g. ENGINEERING.
   */
  department?: string | null;
  /**
   * When the position ended; absent while current. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  endedUtc?: number | null;
  /**
   * When the position started. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  startedUtc?: number | null;
  /**
   * Job title.
   */
  title?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Person Enrichment - Aviato (person_enrichment.aviato).
 */
export interface PersonEnrichmentAviatoData {
  /**
   * What contact details Aviato holds for the person. Get them with Contact Enrichment - Aviato.
   */
  available?: {
    /**
     * True when a personal email is held.
     */
    personalEmail?: boolean | null;
    /**
     * True when a work email is held.
     */
    workEmail?: boolean | null;
  } | null;
  /**
   * City.
   */
  city?: string | null;
  /**
   * Country.
   */
  country?: string | null;
  /**
   * Crunchbase profile URL.
   * Format: uri.
   */
  crunchbaseUrl?: string | null;
  /**
   * Degrees earned.
   */
  degrees?: PersonEnrichmentAviatoDegree[] | null;
  /**
   * Schools attended.
   */
  education?: PersonEnrichmentAviatoEducation[] | null;
  /**
   * Work history, one entry per employer, in Aviato's order.
   */
  experience?: PersonEnrichmentAviatoExperience[] | null;
  /**
   * Facebook profile URL.
   * Format: uri.
   */
  facebookUrl?: string | null;
  /**
   * First name.
   */
  firstName?: string | null;
  /**
   * Person's full name.
   */
  fullName: string | null;
  /**
   * Gender Aviato records for the person.
   */
  gender?: string | null;
  /**
   * GitHub profile URL.
   * Format: uri.
   */
  githubUrl?: string | null;
  /**
   * Aviato's career highlight tags, e.g. bigTechAlumPublic.
   */
  highlights?: string[] | null;
  /**
   * Sectors the person invests in, e.g. Enterprise.
   */
  investorCategories?: string[] | null;
  /**
   * Title Aviato shows for the person as an investor.
   */
  investorTitle?: string | null;
  /**
   * Last name.
   */
  lastName?: string | null;
  /**
   * LinkedIn connections; LinkedIn caps the shown count at 500.
   */
  linkedinConnections?: number | null;
  /**
   * LinkedIn followers.
   */
  linkedinFollowers?: number | null;
  /**
   * LinkedIn numeric member id.
   */
  linkedinId?: string | null;
  /**
   * LinkedIn profile URL.
   * Format: uri.
   */
  linkedinUrl?: string | null;
  /**
   * LinkedIn vanity handle.
   */
  linkedinUsername?: string | null;
  /**
   * Location, e.g. Redmond, Washington, United States.
   */
  location?: string | null;
  /**
   * Aviato person id. Send it back as the personId input of Person or Contact Enrichment - Aviato.
   */
  personId?: string | null;
  /**
   * State or region.
   */
  region?: string | null;
  /**
   * Skills listed on the profile.
   */
  skills?: string[] | null;
  /**
   * X (Twitter) profile URL.
   * Format: uri.
   */
  twitterUrl?: string | null;
  /**
   * When Aviato last updated the record. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  updatedUtc?: number | null;
  [extra: string]: unknown;
}

/**
 * Input for Person Enrichment - BetterContact (person_enrichment.bettercontact).
 */
export interface PersonEnrichmentBettercontactInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Employer name, for when you have no domain.
   */
  company?: string;
  /**
   * Employer domain, e.g. stripe.com. The strongest company signal for the waterfall.
   */
  companyDomain?: string;
  /**
   * Arbitrary identifiers echoed back on the result, for joining the answer to your own records.
   */
  customFields?: {};
  /**
   * Contact's first name.
   */
  firstName: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Contact's last name.
   */
  lastName: string;
  /**
   * Contact's LinkedIn profile URL, which raises the match rate.
   * Format: uri.
   */
  linkedinUrl?: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * The `data` payload of Person Enrichment - BetterContact (person_enrichment.bettercontact).
 */
export interface PersonEnrichmentBettercontactData {
  /**
   * City.
   */
  city?: string | null;
  /**
   * The contact's employer.
   */
  company?: {
    /**
     * Company about text.
     */
    about?: string;
    /**
     * Address city.
     */
    addressCity?: string;
    /**
     * Address country.
     */
    addressCountry?: string;
    /**
     * Address state or region.
     */
    addressState?: string;
    /**
     * Street address.
     */
    addressStreet?: string;
    /**
     * Address postal code.
     */
    addressZipcode?: string;
    /**
     * BetterContact's own company identifier.
     */
    companyId?: string;
    /**
     * ISO 3166-1 alpha-2 country code.
     */
    countryCode?: string;
    /**
     * Company Crunchbase profile URL.
     * Format: uri.
     */
    crunchbaseUrl?: string;
    /**
     * Company description.
     */
    description?: string;
    /**
     * Map directions URL for the office.
     * Format: uri.
     */
    directionsUrl?: string;
    /**
     * Company domain.
     */
    domain?: string;
    /**
     * Employees BetterContact counts.
     */
    employees?: number;
    /**
     * Employees LinkedIn shows for the company.
     */
    employeesOnLinkedin?: number;
    /**
     * LinkedIn follower count.
     */
    followers?: number;
    /**
     * Year the company was founded.
     */
    founded?: number;
    /**
     * Headquarters as one display string.
     */
    headquarters?: string;
    /**
     * Headquarters street address.
     */
    headquartersAddress?: string;
    /**
     * Headquarters city.
     */
    headquartersCity?: string;
    /**
     * Headquarters country.
     */
    headquartersCountry?: string;
    /**
     * Company logo URL.
     * Format: uri.
     */
    image?: string;
    /**
     * Industry classification code.
     */
    industryCode?: string;
    /**
     * Company registration number.
     */
    legalId?: string;
    /**
     * Registered legal name.
     */
    legalName?: string;
    /**
     * Company LinkedIn numeric id.
     */
    linkedinId?: string;
    /**
     * Company LinkedIn page URL.
     * Format: uri.
     */
    linkedinUrl?: string;
    /**
     * Company name.
     */
    name?: string;
    /**
     * Organization type.
     */
    organizationType?: string;
    /**
     * Company switchboard number.
     */
    phone?: string;
    /**
     * Employee headcount band.
     */
    size?: string;
    /**
     * Company website URL.
     * Format: uri.
     */
    website?: string;
  } | null;
  /**
   * LinkedIn connection count.
   */
  connections?: number | null;
  /**
   * BetterContact's own contact identifier.
   */
  contactId?: string | null;
  /**
   * Country.
   */
  country?: string | null;
  /**
   * ISO 3166-1 alpha-2 country code.
   */
  countryCode?: string | null;
  /**
   * Current employer as BetterContact names it.
   */
  currentCompany?: string | null;
  /**
   * True when the contact is on a do-not-contact list.
   */
  doNotContact?: boolean | null;
  /**
   * The email address the waterfall settled on.
   */
  email?: string | null;
  /**
   * Mailbox provider behind the address, e.g. Google.
   */
  emailProvider?: string | null;
  /**
   * Deliverability verdict for the address, e.g. valid, catch_all_safe, catch_all_not_safe, undeliverable, not_found.
   */
  emailStatus?: string | null;
  /**
   * True when the waterfall matched a contact. A false answer is a legitimate miss and is not billed.
   */
  enriched: boolean | null;
  /**
   * First name.
   */
  firstName?: string | null;
  /**
   * LinkedIn follower count.
   */
  followers?: number | null;
  /**
   * Contact's full name.
   */
  fullName?: string | null;
  /**
   * Gender recorded for the contact.
   */
  gender?: string | null;
  /**
   * Contact's profile picture URL.
   * Format: uri.
   */
  image?: string | null;
  /**
   * Current job title.
   */
  jobTitle?: string | null;
  /**
   * Last name.
   */
  lastName?: string | null;
  /**
   * Contact's LinkedIn numeric id.
   */
  linkedinId?: string | null;
  /**
   * Contact's LinkedIn profile URL.
   * Format: uri.
   */
  linkedinUrl?: string | null;
  /**
   * Location as one display string.
   */
  location?: string | null;
  /**
   * Postal code.
   */
  postalCode?: string | null;
  /**
   * Which data source in the waterfall produced the address.
   */
  provider?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for Person Enrichment - Crustdata v3 (person_enrichment.crustdata_v3).
 */
export interface PersonEnrichmentCrustdataV3Input {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * The person's business email address.
   * Format: email.
   */
  email?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * LinkedIn profile URL, e.g. https://www.linkedin.com/in/satyanadella. Send exactly one of linkedinUrl or email.
   * Format: uri.
   */
  linkedinUrl?: string;
  /**
   * For an email lookup, the lowest match similarity from 0 to 1 to accept. Leave unset to use Crustdata's default.
   * Range: minimum 0, maximum 1.
   */
  minSimilarityScore?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface PersonEnrichmentCrustdataV3CurrentPosition {
  /**
   * Employer website domain.
   */
  companyDomain?: string;
  /**
   * Employer Crustdata company id, usable as companyId in Company Identify - Crustdata v3.
   */
  companyId?: string;
  /**
   * Employer LinkedIn company page URL.
   * Format: uri.
   */
  companyLinkedinUrl?: string;
  /**
   * Employer name.
   */
  companyName?: string;
  /**
   * Role description.
   */
  description?: string;
  /**
   * Employment type, e.g. Full-time.
   */
  employmentType?: string;
  /**
   * When the role ended. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  endedUtc?: number;
  /**
   * Job function.
   */
  functionCategory?: string;
  /**
   * Where the role is based.
   */
  location?: string;
  /**
   * Seniority level, e.g. CXO.
   */
  seniority?: string;
  /**
   * When the role started. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  startedUtc?: number;
  /**
   * Job title.
   */
  title?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentCrustdataV3Education {
  /**
   * Degree.
   */
  degree?: string;
  /**
   * Notes on the course of study.
   */
  description?: string;
  /**
   * Year finished.
   */
  endYear?: number;
  /**
   * Field of study.
   */
  fieldOfStudy?: string;
  /**
   * School name.
   */
  school?: string;
  /**
   * Year started.
   */
  startYear?: number;
  [extra: string]: unknown;
}

export interface PersonEnrichmentCrustdataV3GithubProfile {
  /**
   * Profile bio.
   */
  bio?: string;
  /**
   * Company as written on the profile.
   */
  company?: string;
  /**
   * Confidence from 0 to 1 that this account belongs to the person.
   */
  confidenceScore?: number;
  /**
   * Follower count.
   */
  followers?: number;
  /**
   * Accounts followed.
   */
  following?: number;
  /**
   * Location as written on the profile.
   */
  location?: string;
  /**
   * Display name.
   */
  name?: string;
  /**
   * GitHub profile URL.
   * Format: uri.
   */
  profileUrl?: string;
  /**
   * Public repository count.
   */
  publicRepoCount?: number;
  [extra: string]: unknown;
}

export interface PersonEnrichmentCrustdataV3PastPosition {
  /**
   * Employer website domain.
   */
  companyDomain?: string;
  /**
   * Employer Crustdata company id, usable as companyId in Company Identify - Crustdata v3.
   */
  companyId?: string;
  /**
   * Employer LinkedIn company page URL.
   * Format: uri.
   */
  companyLinkedinUrl?: string;
  /**
   * Employer name.
   */
  companyName?: string;
  /**
   * Role description.
   */
  description?: string;
  /**
   * Employment type, e.g. Full-time.
   */
  employmentType?: string;
  /**
   * When the role ended. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  endedUtc?: number;
  /**
   * Job function.
   */
  functionCategory?: string;
  /**
   * Where the role is based.
   */
  location?: string;
  /**
   * Seniority level, e.g. CXO.
   */
  seniority?: string;
  /**
   * When the role started. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  startedUtc?: number;
  /**
   * Job title.
   */
  title?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Person Enrichment - Crustdata v3 (person_enrichment.crustdata_v3).
 */
export interface PersonEnrichmentCrustdataV3Data {
  /**
   * LinkedIn connection count.
   */
  connections?: number | null;
  /**
   * Roles the person holds now.
   */
  currentPositions?: PersonEnrichmentCrustdataV3CurrentPosition[] | null;
  /**
   * Schools attended.
   */
  education?: PersonEnrichmentCrustdataV3Education[] | null;
  /**
   * First name.
   */
  firstName?: string | null;
  /**
   * LinkedIn follower count.
   */
  followers?: number | null;
  /**
   * GitHub accounts matched to the person, each with its own match confidence.
   */
  githubProfiles?: PersonEnrichmentCrustdataV3GithubProfile[] | null;
  /**
   * GitHub profile URL linked from the profile.
   * Format: uri.
   */
  githubUrl?: string | null;
  /**
   * LinkedIn headline.
   */
  headline?: string | null;
  /**
   * Profile photo URL.
   * Format: uri.
   */
  image?: string | null;
  /**
   * Current job title.
   */
  jobTitle?: string | null;
  /**
   * Languages the person lists.
   */
  languages?: string[] | null;
  /**
   * Last name.
   */
  lastName?: string | null;
  /**
   * LinkedIn profile URL.
   * Format: uri.
   */
  linkedinUrl?: string | null;
  /**
   * Where the person is based.
   */
  location?: {
    /**
     * City.
     */
    city?: string;
    /**
     * Continent.
     */
    continent?: string;
    /**
     * Country.
     */
    country?: string;
    /**
     * Location as written on the profile.
     */
    label?: string;
    /**
     * State or region.
     */
    state?: string;
  } | null;
  /**
   * Confidence from 0 to 1 that the returned person is the one asked for.
   */
  matchConfidence?: number | null;
  /**
   * Full name.
   */
  name?: string | null;
  /**
   * Roles the person held before.
   */
  pastPositions?: PersonEnrichmentCrustdataV3PastPosition[] | null;
  /**
   * Crustdata person id.
   */
  personId: string | null;
  /**
   * Skills the person lists on LinkedIn.
   */
  skills?: string[] | null;
  /**
   * Profile summary.
   */
  summary?: string | null;
  /**
   * X (Twitter) handle.
   */
  twitterHandle?: string | null;
  /**
   * Total years of work experience.
   */
  yearsOfExperience?: number | null;
  [extra: string]: unknown;
}

/**
 * Input for Person Enrichment - Data Legion (person_enrichment.datalegion).
 */
export interface PersonEnrichmentDatalegionInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Any email address the person uses, work or personal. Send exactly one of email, phone or socialUrl.
   * Format: email.
   */
  email?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Lowest match confidence that still counts as found. Omit it for Data Legion's default.
   * One of: high, moderate, low.
   */
  minConfidence?: "high" | "moderate" | "low";
  /**
   * Phone number with its country code, e.g. +1 415 555 0100.
   */
  phone?: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Fields a match must have, as a Data Legion expression over its snake_case field names combined with AND, OR and parentheses, e.g. work_email OR mobile_phone, or phones.type:mobile. A match without them counts as not found.
   */
  required?: string;
  /**
   * Social profile URL: LinkedIn (linkedin.com/in/...), GitHub, X and similar networks. A LinkedIn URL matches most reliably.
   * Format: uri.
   */
  socialUrl?: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface PersonEnrichmentDatalegionCertification {
  /**
   * Credential id the issuer assigned.
   */
  credentialId?: string;
  /**
   * Expiry month as YYYY-MM or year as YYYY.
   */
  expirationDate?: string;
  /**
   * Issuing institution, lowercase.
   */
  institution?: string;
  /**
   * Issue month as YYYY-MM or year as YYYY.
   */
  issueDate?: string;
  /**
   * Certification name, lowercase.
   */
  name?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentDatalegionEducation {
  /**
   * Degree earned, lowercase, e.g. master of science.
   */
  degree?: string;
  /**
   * Degree level, e.g. bachelors, masters.
   */
  degreeLevel?: string;
  /**
   * End as YYYY-MM or YYYY.
   */
  endDate?: string;
  /**
   * Field of study, lowercase.
   */
  fieldOfStudy?: string;
  /**
   * True while the person is still enrolled.
   */
  isCurrent?: boolean;
  /**
   * School LinkedIn page URL.
   * Format: uri.
   */
  schoolLinkedinUrl?: string;
  /**
   * School name, lowercase.
   */
  schoolName?: string;
  /**
   * School website domain.
   */
  schoolWebsite?: string;
  /**
   * Start as YYYY-MM or YYYY.
   */
  startDate?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentDatalegionEmail {
  /**
   * Email address.
   */
  address: string;
  /**
   * How sure Data Legion is the address belongs to the person: high, moderate or low.
   */
  confidence?: string;
  /**
   * True while the address is still in use.
   */
  isCurrent?: boolean;
  /**
   * UTC epoch timestamp in seconds (Unix time) the address was last seen. Multiply by 1000 for a JS Date in milliseconds.
   */
  lastSeenUtc?: number;
  /**
   * Number of sources the address was seen in.
   */
  numSources?: number;
  /**
   * Kind of address, e.g. professional or personal.
   */
  type?: string;
  /**
   * True when Data Legion has checked the address with the mail server.
   */
  validated?: boolean;
  /**
   * Result of that check, e.g. valid.
   */
  validationStatus?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentDatalegionExperience {
  /**
   * Data Legion persistent company id of the employer.
   */
  companyId?: string;
  /**
   * Employer industry.
   */
  companyIndustry?: string;
  /**
   * Employer LinkedIn numeric id.
   */
  companyLinkedinId?: string;
  /**
   * Employer LinkedIn page URL.
   * Format: uri.
   */
  companyLinkedinUrl?: string;
  /**
   * Employer name, lowercase.
   */
  companyName?: string;
  /**
   * Employer headcount band.
   */
  companySize?: string;
  /**
   * Employer website domain.
   */
  companyWebsite?: string;
  /**
   * Job description, as the person writes it.
   */
  description?: string;
  /**
   * End of the job as YYYY-MM or YYYY; absent for a current job.
   */
  endDate?: string;
  /**
   * Budget line of the job, e.g. research_and_development.
   */
  expenseCategory?: string;
  /**
   * True for a job the person still holds.
   */
  isCurrent?: boolean;
  /**
   * True when the job is a buying decision-maker role.
   */
  isDecisionMaker?: boolean;
  /**
   * True when the job is gig or platform work.
   */
  isPlatformWorker?: boolean;
  /**
   * Function of the job, e.g. engineering, sales.
   */
  jobFunction?: string;
  /**
   * Seniority of the job, e.g. owner, director, manager.
   */
  seniority?: string;
  /**
   * Start of the job as YYYY-MM or YYYY.
   */
  startDate?: string;
  /**
   * Months in the job.
   */
  tenureMonths?: number;
  /**
   * Job title, lowercase.
   */
  title?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentDatalegionLanguage {
  /**
   * Language, lowercase, e.g. english.
   */
  name: string;
  /**
   * Proficiency, e.g. native, professional.
   */
  proficiency?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentDatalegionLocation {
  /**
   * Second line of the address.
   */
  addressLine2?: string;
  /**
   * How sure Data Legion is of the place: high, moderate or low.
   */
  confidence?: string;
  /**
   * Continent.
   */
  continent?: string;
  /**
   * Country.
   */
  country?: string;
  /**
   * ISO 3166-1 alpha-2 country code, e.g. US.
   */
  countryCode?: string;
  /**
   * Coordinates as "lat,lon".
   */
  geo?: string;
  /**
   * True for where the person lives now.
   */
  isCurrent?: boolean;
  /**
   * UTC epoch timestamp in seconds (Unix time) the place was last seen. Multiply by 1000 for a JS Date in milliseconds.
   */
  lastSeenUtc?: number;
  /**
   * City.
   */
  locality?: string;
  /**
   * Postal code.
   */
  postalCode?: string;
  /**
   * State or region.
   */
  region?: string;
  /**
   * ISO 3166-2 region code, e.g. US-MA.
   */
  regionCode?: string;
  /**
   * Street address.
   */
  streetAddress?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentDatalegionPhone {
  /**
   * How sure Data Legion is the number belongs to the person: high, moderate or low.
   */
  confidence?: string;
  /**
   * True while the number is still in use.
   */
  isCurrent?: boolean;
  /**
   * UTC epoch timestamp in seconds (Unix time) the number was last seen. Multiply by 1000 for a JS Date in milliseconds.
   */
  lastSeenUtc?: number;
  /**
   * Number of sources the number was seen in.
   */
  numSources?: number;
  /**
   * Phone number in E.164 form.
   */
  number: string;
  /**
   * Kind of line, e.g. mobile or landline.
   */
  type?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentDatalegionProfile {
  /**
   * How sure Data Legion is the profile belongs to the person: high, moderate or low.
   */
  confidence?: string;
  /**
   * True while the profile is still active.
   */
  isCurrent?: boolean;
  /**
   * UTC epoch timestamp in seconds (Unix time) the profile was last seen. Multiply by 1000 for a JS Date in milliseconds.
   */
  lastSeenUtc?: number;
  /**
   * Network the profile is on, e.g. linkedin, github, x, facebook.
   */
  network: string;
  /**
   * Numeric or opaque id on that network.
   */
  profileId?: string;
  /**
   * Profile URL.
   * Format: uri.
   */
  url?: string;
  /**
   * Handle on that network.
   */
  username?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Person Enrichment - Data Legion (person_enrichment.datalegion).
 */
export interface PersonEnrichmentDatalegionData {
  /**
   * Age in years.
   */
  age?: number | null;
  /**
   * Average months the person stays in a job.
   */
  averageTenureMonths?: number | null;
  /**
   * Date of birth, as precise as Data Legion holds it.
   */
  birthDate?: string | null;
  /**
   * Day of the month of birth.
   */
  birthDay?: number | null;
  /**
   * Month of birth, 1 to 12.
   */
  birthMonth?: number | null;
  /**
   * Year of birth.
   */
  birthYear?: number | null;
  /**
   * Professional certifications.
   */
  certifications?: PersonEnrichmentDatalegionCertification[] | null;
  /**
   * Current employer.
   */
  company?: {
    /**
     * Data Legion persistent company id, the legionId company_enrichment.datalegion returns.
     */
    companyId?: string;
    /**
     * Employer industry.
     */
    industry?: string;
    /**
     * Employer LinkedIn numeric id.
     */
    linkedinId?: string;
    /**
     * Employer LinkedIn page URL.
     * Format: uri.
     */
    linkedinUrl?: string;
    /**
     * Employer name, lowercase.
     */
    name?: string;
    /**
     * Employer headcount band, e.g. 5001-10000.
     */
    size?: string;
    /**
     * Employer website domain.
     */
    website?: string;
  } | null;
  /**
   * Data Legion dataset build the record came from.
   */
  datasetVersion?: string | null;
  /**
   * Schools attended.
   */
  education?: PersonEnrichmentDatalegionEducation[] | null;
  /**
   * Every email address Data Legion holds for the person, work and personal.
   */
  emails?: PersonEnrichmentDatalegionEmail[] | null;
  /**
   * Budget line of the current job, e.g. research_and_development, sales_and_marketing.
   */
  expenseCategory?: string | null;
  /**
   * Work history, current jobs marked isCurrent.
   */
  experience?: PersonEnrichmentDatalegionExperience[] | null;
  /**
   * First name.
   */
  firstName?: string | null;
  /**
   * Full name, lowercase as Data Legion normalizes it.
   */
  fullName: string | null;
  /**
   * Profile headline, as the person writes it.
   */
  headline?: string | null;
  /**
   * Highest degree level, e.g. bachelors, masters, doctorate.
   */
  highestDegree?: string | null;
  /**
   * True when the current job is a buying decision-maker role.
   */
  isDecisionMaker?: boolean | null;
  /**
   * True when the current job is gig or platform work, such as ride-hailing or delivery.
   */
  isPlatformWorker?: boolean | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) the current job last changed. Multiply by 1000 for a JS Date in milliseconds.
   */
  jobChangedUtc?: number | null;
  /**
   * Function of the current job, e.g. engineering, sales, marketing.
   */
  jobFunction?: string | null;
  /**
   * Current job title, lowercase.
   */
  jobTitle?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) the current job was last confirmed. Multiply by 1000 for a JS Date in milliseconds.
   */
  jobVerifiedUtc?: number | null;
  /**
   * Languages the person speaks.
   */
  languages?: PersonEnrichmentDatalegionLanguage[] | null;
  /**
   * Last initial.
   */
  lastInitial?: string | null;
  /**
   * Last name.
   */
  lastName?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) Data Legion last saw the person. Multiply by 1000 for a JS Date in milliseconds.
   */
  lastSeenUtc?: number | null;
  /**
   * Data Legion persistent person id.
   */
  legionId?: string | null;
  /**
   * LinkedIn connection count; LinkedIn caps what it shows at 500.
   */
  linkedinConnections?: number | null;
  /**
   * LinkedIn follower count.
   */
  linkedinFollowers?: number | null;
  /**
   * LinkedIn numeric member id.
   */
  linkedinId?: string | null;
  /**
   * LinkedIn profile URL.
   * Format: uri.
   */
  linkedinUrl?: string | null;
  /**
   * Where the person lives now.
   */
  location?: {
    /**
     * Country.
     */
    country?: string;
    /**
     * ISO 3166-1 alpha-2 country code, e.g. US.
     */
    countryCode?: string;
    /**
     * City.
     */
    locality?: string;
    /**
     * State or region.
     */
    region?: string;
    /**
     * ISO 3166-2 region code, e.g. US-MA.
     */
    regionCode?: string;
  } | null;
  /**
   * Every place Data Legion holds for the person, current and past.
   */
  locations?: PersonEnrichmentDatalegionLocation[] | null;
  /**
   * How sure the match is: high, moderate or low.
   */
  matchConfidence?: string | null;
  /**
   * How the identifier matched, e.g. exact.
   */
  matchType?: string | null;
  /**
   * Identifiers the match was made on, e.g. linkedin_url or email.
   */
  matchedOn?: string[] | null;
  /**
   * Middle initial.
   */
  middleInitial?: string | null;
  /**
   * Middle name.
   */
  middleName?: string | null;
  /**
   * Best mobile phone number, in E.164 form.
   */
  mobilePhone?: string | null;
  /**
   * Number of sources Data Legion merged into this record.
   */
  numSources?: number | null;
  /**
   * Every phone number Data Legion holds for the person.
   */
  phones?: PersonEnrichmentDatalegionPhone[] | null;
  /**
   * Name prefix, e.g. dr.
   */
  prefix?: string | null;
  /**
   * Social profiles Data Legion links to the person.
   */
  profiles?: PersonEnrichmentDatalegionProfile[] | null;
  /**
   * Seniority of the current job, e.g. owner, c_level, director, manager, senior.
   */
  seniority?: string | null;
  /**
   * Sex, male or female.
   */
  sex?: string | null;
  /**
   * Skills listed on the profile, lowercase.
   */
  skills?: string[] | null;
  /**
   * Name suffix, e.g. jr.
   */
  suffix?: string | null;
  /**
   * Profile summary, as the person writes it.
   */
  summary?: string | null;
  /**
   * Current work email address.
   */
  workEmail?: string | null;
  /**
   * Years of work experience.
   */
  yearsOfExperience?: number | null;
  [extra: string]: unknown;
}

export interface PersonEnrichmentFullenrichBulkContact {
  /**
   * Employer name. Use this when you do not have the domain.
   */
  company_name?: string;
  /**
   * Your own tags for this entry, echoed back on the matching output row so you can join results to your records.
   */
  custom?: {};
  /**
   * Employer's website domain, e.g. stripe.com. The strongest employer signal.
   */
  domain?: string;
  /**
   * What to look for: contact.emails for work addresses, contact.personal_emails for personal ones. Required, and at least one entry. Mobile numbers are not offered here because they cost roughly ten times an email and this SKU is priced per resolved contact at the email rate.
   */
  enrich_fields: ("contact.emails" | "contact.personal_emails")[];
  /**
   * Person's first name. Pair it with last_name.
   */
  first_name?: string;
  /**
   * Person's last name. Pair it with first_name.
   */
  last_name?: string;
  /**
   * LinkedIn profile URL. On its own this is enough to identify the person.
   */
  linkedin_url?: string;
}

/**
 * Input for Bulk Person Enrichment - FullEnrich (person_enrichment.fullenrich_bulk).
 */
export interface PersonEnrichmentFullenrichBulkInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * People to enrich, up to 99 per call. You are charged only for the contacts the waterfall resolves, though the funds held cover every contact you submit until the call settles. Each entry is passed to FullEnrich exactly as you write it, which is why these keys are snake_case while the rest of the API is camelCase. Give a name plus an employer (company_name or domain), or a linkedin_url, or both - more identity means a better hit rate.
   */
  contacts: PersonEnrichmentFullenrichBulkContact[];
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface PersonEnrichmentFullenrichBulkContact2 {
  /**
   * Company domain as you supplied it.
   */
  companyDomain?: string | null;
  /**
   * Company name as you supplied it.
   */
  companyName?: string | null;
  /**
   * The tags you attached to this entry, echoed back so you can join rows to your own records.
   */
  custom?: {} | null;
  /**
   * Best work email FullEnrich found for this person.
   */
  email?: string | null;
  /**
   * Deliverability verdict for that address, e.g. DELIVERABLE or HIGH_PROBABILITY.
   */
  emailStatus?: string | null;
  /**
   * First name.
   */
  firstName?: string | null;
  /**
   * Full name.
   */
  fullName?: string | null;
  /**
   * Last name.
   */
  lastName?: string | null;
  /**
   * Personal addresses found, each with its own deliverability verdict.
   */
  personalEmails?: PersonEnrichmentFullenrichBulkPersonalEmail[] | null;
  /**
   * The person behind the match: identity, location, current role and employer, history, education, languages and skills. Absent when nothing matched.
   */
  profile?: {
    /**
     * City the person is in.
     */
    city?: string;
    /**
     * The person's current employer, with FullEnrich's full firmographic record.
     */
    company?: {
      /**
       * FullEnrich's own company identifier.
       */
      companyId?: string;
      /**
       * Ownership type, e.g. Public Company, Privately Held.
       */
      companyType?: string;
      /**
       * Profile summary text.
       */
      description?: string;
      /**
       * Primary company domain.
       */
      domain?: string;
      /**
       * Year the company was founded. Zero when FullEnrich holds none.
       */
      foundedYear?: number;
      /**
       * Employees FullEnrich currently counts.
       */
      headcount?: number;
      /**
       * Employee headcount band, e.g. 5001-10000.
       */
      headcountRange?: string;
      /**
       * Headquarters address.
       */
      headquarters?: {
        /**
         * City the person is in.
         */
        city?: string;
        /**
         * Country name.
         */
        country?: string;
        /**
         * ISO 3166-1 alpha-2 country code.
         */
        countryCode?: string;
        /**
         * First address line.
         */
        line1?: string;
        /**
         * Second address line, carrying city, region, postal code and country.
         */
        line2?: string;
        /**
         * State or region.
         */
        region?: string;
      };
      /**
       * Company logo URL.
       */
      image?: string;
      /**
       * Main industry.
       */
      industry?: string;
      /**
       * LinkedIn follower count.
       */
      linkedinFollowers?: number;
      /**
       * LinkedIn vanity handle.
       */
      linkedinHandle?: string;
      /**
       * LinkedIn numeric member id.
       */
      linkedinId?: string;
      /**
       * LinkedIn profile URL.
       */
      linkedinUrl?: string;
      /**
       * Company name.
       */
      name?: string;
      /**
       * Every other office FullEnrich holds for the company.
       */
      offices?: PersonEnrichmentFullenrichBulkOffice[] | null;
      /**
       * Specialties the company lists for itself.
       */
      specialties?: string[];
      /**
       * Company website URL.
       */
      website?: string;
    };
    /**
     * Country name.
     */
    country?: string;
    /**
     * ISO 3166-1 alpha-2 country code.
     */
    countryCode?: string;
    /**
     * Profile summary text.
     */
    description?: string;
    /**
     * Education history.
     */
    educations?: PersonEnrichmentFullenrichBulkEducation[] | null;
    /**
     * Every role on the record, current and past.
     */
    employmentHistory?:
      PersonEnrichmentFullenrichBulkEmploymentHistory[] | null;
    /**
     * First name.
     */
    firstName?: string;
    /**
     * Full name.
     */
    fullName?: string;
    /**
     * LinkedIn headline.
     */
    headline?: string;
    /**
     * True while the role is current.
     */
    isCurrent?: boolean;
    /**
     * UTC epoch timestamp in seconds (Unix time) the current role started. Multiply by 1000 for a JS Date in milliseconds.
     */
    jobStartUtc?: number;
    /**
     * Job title.
     */
    jobTitle?: string;
    /**
     * Languages the person speaks.
     */
    languages?: PersonEnrichmentFullenrichBulkLanguage[] | null;
    /**
     * Last name.
     */
    lastName?: string;
    /**
     * LinkedIn vanity handle.
     */
    linkedinHandle?: string;
    /**
     * LinkedIn numeric member id.
     */
    linkedinId?: string;
    /**
     * LinkedIn profile URL.
     */
    linkedinUrl?: string;
    /**
     * FullEnrich's own person identifier.
     */
    profileId?: string;
    /**
     * State or region.
     */
    region?: string;
    /**
     * Seniority band.
     */
    seniority?: string;
    /**
     * Skills the person lists.
     */
    skills?: string[];
  } | null;
  /**
   * Every work address found, best first, each with its own deliverability verdict.
   */
  workEmails?: PersonEnrichmentFullenrichBulkWorkEmail[] | null;
  [extra: string]: unknown;
}

export interface PersonEnrichmentFullenrichBulkPersonalEmail {
  /**
   * Best work email FullEnrich found for this person.
   */
  email?: string;
  /**
   * Deliverability verdict.
   */
  status?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentFullenrichBulkOffice {
  /**
   * First address line.
   */
  line1?: string;
  /**
   * Second address line, carrying city, region, postal code and country.
   */
  line2?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentFullenrichBulkEducation {
  /**
   * Degree earned.
   */
  degree?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) study ended. Multiply by 1000 for a JS Date in milliseconds.
   */
  endUtc?: number;
  /**
   * School name.
   */
  schoolName?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the role started. Multiply by 1000 for a JS Date in milliseconds.
   */
  startUtc?: number;
  [extra: string]: unknown;
}

export interface PersonEnrichmentFullenrichBulkEmploymentHistory {
  /**
   * Employer headquarters city.
   */
  companyCity?: string;
  /**
   * Employer headquarters country.
   */
  companyCountry?: string;
  /**
   * Employer description.
   */
  companyDescription?: string;
  /**
   * Company domain as you supplied it.
   */
  companyDomain?: string;
  /**
   * Year the employer was founded.
   */
  companyFoundedYear?: number;
  /**
   * Employer headcount.
   * Range: minimum 0.
   */
  companyHeadcount?: number;
  /**
   * Employer headcount range, e.g. 5001-10000.
   */
  companyHeadcountRange?: string;
  /**
   * FullEnrich identifier for the employer.
   */
  companyId?: string;
  /**
   * Employer logo URL.
   * Format: uri.
   */
  companyImage?: string;
  /**
   * Employer primary industry.
   */
  companyIndustry?: string;
  /**
   * Employer LinkedIn numeric id.
   */
  companyLinkedinId?: string;
  /**
   * Employer LinkedIn page URL.
   * Format: uri.
   */
  companyLinkedinUrl?: string;
  /**
   * Company name as you supplied it.
   */
  companyName?: string;
  /**
   * Employer headquarters region or state.
   */
  companyRegion?: string;
  /**
   * Employer headquarters street address.
   */
  companyStreet?: string;
  /**
   * Employer company type, e.g. Nonprofit.
   */
  companyType?: string;
  /**
   * Employer website URL.
   * Format: uri.
   */
  companyWebsite?: string;
  /**
   * True while the role is current.
   */
  isCurrent?: boolean;
  /**
   * Job title.
   */
  jobTitle?: string;
  /**
   * Seniority band.
   */
  seniority?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the role started. Multiply by 1000 for a JS Date in milliseconds.
   */
  startUtc?: number;
  [extra: string]: unknown;
}

export interface PersonEnrichmentFullenrichBulkLanguage {
  /**
   * Language name.
   */
  language?: string;
  /**
   * Proficiency band, e.g. FULL_PROFESSIONAL.
   */
  proficiency?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentFullenrichBulkWorkEmail {
  /**
   * Best work email FullEnrich found for this person.
   */
  email?: string;
  /**
   * Deliverability verdict.
   */
  status?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Bulk Person Enrichment - FullEnrich (person_enrichment.fullenrich_bulk).
 */
export interface PersonEnrichmentFullenrichBulkData {
  /**
   * One row per contact the waterfall resolved, in the order you sent them. Contacts it could not resolve are left out and are not billed, so match your rows back by the tags you set in custom, or by name and company.
   */
  contacts: PersonEnrichmentFullenrichBulkContact2[];
}

export interface PersonEnrichmentFullenrichReverseEmailContact {
  /**
   * Your own tags for this entry, echoed back on the matching output row so you can join results to your records.
   */
  custom?: {};
  /**
   * The address to look up.
   */
  email: string;
}

/**
 * Input for Reverse Email Lookup - FullEnrich (person_enrichment.fullenrich_reverse_email).
 */
export interface PersonEnrichmentFullenrichReverseEmailInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Addresses to look up, up to 99 per call. You are charged only for the addresses that resolve to a person, though the funds held cover every address you submit until the call settles. Each entry is an object so you can tag it; the address itself goes in email.
   */
  contacts: PersonEnrichmentFullenrichReverseEmailContact[];
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface PersonEnrichmentFullenrichReverseEmailContact2 {
  /**
   * The tags you attached to this entry, echoed back so you can join rows to your own records.
   */
  custom?: {} | null;
  /**
   * The person behind the match: identity, location, current role and employer, history, education, languages and skills. Absent when nothing matched.
   */
  profile?: {
    /**
     * City the person is in.
     */
    city?: string;
    /**
     * The person's current employer, with FullEnrich's full firmographic record.
     */
    company?: {
      /**
       * FullEnrich's own company identifier.
       */
      companyId?: string;
      /**
       * Ownership type, e.g. Public Company, Privately Held.
       */
      companyType?: string;
      /**
       * Profile summary text.
       */
      description?: string;
      /**
       * Primary company domain.
       */
      domain?: string;
      /**
       * Year the company was founded. Zero when FullEnrich holds none.
       */
      foundedYear?: number;
      /**
       * Employees FullEnrich currently counts.
       */
      headcount?: number;
      /**
       * Employee headcount band, e.g. 5001-10000.
       */
      headcountRange?: string;
      /**
       * Headquarters address.
       */
      headquarters?: {
        /**
         * City the person is in.
         */
        city?: string;
        /**
         * Country name.
         */
        country?: string;
        /**
         * ISO 3166-1 alpha-2 country code.
         */
        countryCode?: string;
        /**
         * First address line.
         */
        line1?: string;
        /**
         * Second address line, carrying city, region, postal code and country.
         */
        line2?: string;
        /**
         * State or region.
         */
        region?: string;
      };
      /**
       * Company logo URL.
       */
      image?: string;
      /**
       * Main industry.
       */
      industry?: string;
      /**
       * LinkedIn follower count.
       */
      linkedinFollowers?: number;
      /**
       * LinkedIn vanity handle.
       */
      linkedinHandle?: string;
      /**
       * LinkedIn numeric member id.
       */
      linkedinId?: string;
      /**
       * LinkedIn profile URL.
       */
      linkedinUrl?: string;
      /**
       * Company name.
       */
      name?: string;
      /**
       * Every other office FullEnrich holds for the company.
       */
      offices?: PersonEnrichmentFullenrichReverseEmailOffice[] | null;
      /**
       * Specialties the company lists for itself.
       */
      specialties?: string[];
      /**
       * Company website URL.
       */
      website?: string;
    };
    /**
     * Country name.
     */
    country?: string;
    /**
     * ISO 3166-1 alpha-2 country code.
     */
    countryCode?: string;
    /**
     * Profile summary text.
     */
    description?: string;
    /**
     * Education history.
     */
    educations?: PersonEnrichmentFullenrichReverseEmailEducation[] | null;
    /**
     * Every role on the record, current and past.
     */
    employmentHistory?:
      PersonEnrichmentFullenrichReverseEmailEmploymentHistory[] | null;
    /**
     * First name.
     */
    firstName?: string;
    /**
     * Full name.
     */
    fullName?: string;
    /**
     * LinkedIn headline.
     */
    headline?: string;
    /**
     * True while the role is current.
     */
    isCurrent?: boolean;
    /**
     * UTC epoch timestamp in seconds (Unix time) the current role started. Multiply by 1000 for a JS Date in milliseconds.
     */
    jobStartUtc?: number;
    /**
     * Job title.
     */
    jobTitle?: string;
    /**
     * Languages the person speaks.
     */
    languages?: PersonEnrichmentFullenrichReverseEmailLanguage[] | null;
    /**
     * Last name.
     */
    lastName?: string;
    /**
     * LinkedIn vanity handle.
     */
    linkedinHandle?: string;
    /**
     * LinkedIn numeric member id.
     */
    linkedinId?: string;
    /**
     * LinkedIn profile URL.
     */
    linkedinUrl?: string;
    /**
     * FullEnrich's own person identifier.
     */
    profileId?: string;
    /**
     * State or region.
     */
    region?: string;
    /**
     * Seniority band.
     */
    seniority?: string;
    /**
     * Skills the person lists.
     */
    skills?: string[];
  } | null;
  /**
   * The address you asked about, echoed back.
   */
  queriedEmail?: string | null;
  [extra: string]: unknown;
}

export interface PersonEnrichmentFullenrichReverseEmailOffice {
  /**
   * First address line.
   */
  line1?: string;
  /**
   * Second address line, carrying city, region, postal code and country.
   */
  line2?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentFullenrichReverseEmailEducation {
  /**
   * Degree earned.
   */
  degree?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) study ended. Multiply by 1000 for a JS Date in milliseconds.
   */
  endUtc?: number;
  /**
   * School name.
   */
  schoolName?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the role started. Multiply by 1000 for a JS Date in milliseconds.
   */
  startUtc?: number;
  [extra: string]: unknown;
}

export interface PersonEnrichmentFullenrichReverseEmailEmploymentHistory {
  /**
   * Employer headquarters city.
   */
  companyCity?: string;
  /**
   * Employer headquarters country.
   */
  companyCountry?: string;
  /**
   * Employer description.
   */
  companyDescription?: string;
  /**
   * Company domain as you supplied it.
   */
  companyDomain?: string;
  /**
   * Year the employer was founded.
   */
  companyFoundedYear?: number;
  /**
   * Employer headcount.
   * Range: minimum 0.
   */
  companyHeadcount?: number;
  /**
   * Employer headcount range, e.g. 5001-10000.
   */
  companyHeadcountRange?: string;
  /**
   * FullEnrich identifier for the employer.
   */
  companyId?: string;
  /**
   * Employer logo URL.
   * Format: uri.
   */
  companyImage?: string;
  /**
   * Employer primary industry.
   */
  companyIndustry?: string;
  /**
   * Employer LinkedIn numeric id.
   */
  companyLinkedinId?: string;
  /**
   * Employer LinkedIn page URL.
   * Format: uri.
   */
  companyLinkedinUrl?: string;
  /**
   * Company name as you supplied it.
   */
  companyName?: string;
  /**
   * Employer headquarters region or state.
   */
  companyRegion?: string;
  /**
   * Employer headquarters street address.
   */
  companyStreet?: string;
  /**
   * Employer company type, e.g. Nonprofit.
   */
  companyType?: string;
  /**
   * Employer website URL.
   * Format: uri.
   */
  companyWebsite?: string;
  /**
   * True while the role is current.
   */
  isCurrent?: boolean;
  /**
   * Job title.
   */
  jobTitle?: string;
  /**
   * Seniority band.
   */
  seniority?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the role started. Multiply by 1000 for a JS Date in milliseconds.
   */
  startUtc?: number;
  [extra: string]: unknown;
}

export interface PersonEnrichmentFullenrichReverseEmailLanguage {
  /**
   * Language name.
   */
  language?: string;
  /**
   * Proficiency band, e.g. FULL_PROFESSIONAL.
   */
  proficiency?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Reverse Email Lookup - FullEnrich (person_enrichment.fullenrich_reverse_email).
 */
export interface PersonEnrichmentFullenrichReverseEmailData {
  /**
   * One row per address resolved to a person, in the order you sent them. Addresses that resolved to nobody are left out and are not billed; queriedEmail on each row tells you which address it answers.
   */
  contacts: PersonEnrichmentFullenrichReverseEmailContact2[];
}

/**
 * Input for Person Enrichment - Lusha (person_enrichment.lusha).
 */
export interface PersonEnrichmentLushaInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Employer domain, e.g. apollo.io. Secondary identifier for a name-based lookup.
   */
  companyDomain?: string;
  /**
   * Employer name. Secondary identifier for a name-based lookup; companyDomain matches more reliably.
   */
  companyName?: string;
  /**
   * Known email address, used to resolve the person's identity.
   * Format: email.
   */
  email?: string;
  /**
   * First name. Send with lastName plus companyName or companyDomain.
   */
  firstName?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Last name. Send with firstName plus companyName or companyDomain.
   */
  lastName?: string;
  /**
   * LinkedIn profile URL (linkedin.com/in/...). Highest match rate.
   * Format: uri.
   */
  linkedinUrl?: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Force a fresh job title and employer lookup instead of the cached one.
   */
  refreshJobInfo?: boolean;
  /**
   * Reveal email addresses. Defaults to true upstream.
   */
  revealEmails?: boolean;
  /**
   * Reveal phone numbers. Defaults to true upstream.
   */
  revealPhones?: boolean;
  /**
   * Include buying-intent signals in the response.
   */
  signals?: boolean;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface PersonEnrichmentLushaNaicsCode {
  /**
   * NAICS code.
   */
  code: string | null;
  /**
   * What the NAICS code covers.
   */
  description?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentLushaSicCode {
  /**
   * SIC code.
   */
  code: string | null;
  /**
   * What the SIC code covers.
   */
  description?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentLushaEmail {
  /**
   * Lusha's confidence grade for the address, e.g. A+.
   */
  confidence?: string;
  /**
   * Email address.
   */
  email: string | null;
  /**
   * Address kind, e.g. work or personal.
   */
  type?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the address was last confirmed. Multiply by 1000 for a JS Date in milliseconds.
   */
  updatedUtc?: number;
  [extra: string]: unknown;
}

export interface PersonEnrichmentLushaPhone {
  /**
   * True when the number is on a do-not-call list.
   */
  doNotCall?: boolean;
  /**
   * Phone number in international format.
   */
  number: string | null;
  /**
   * Line kind, e.g. mobile or direct.
   */
  type?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Person Enrichment - Lusha (person_enrichment.lusha).
 */
export interface PersonEnrichmentLushaData {
  /**
   * The person's current employer.
   */
  company?: {
    /**
     * Headquarters city.
     */
    city?: string;
    /**
     * Lusha's own company identifier.
     */
    companyId?: string;
    /**
     * Headquarters continent.
     */
    continent?: string;
    /**
     * Headquarters country.
     */
    country?: string;
    /**
     * ISO 3166-1 alpha-2 code for the headquarters country.
     */
    countryCode?: string;
    /**
     * Company description.
     */
    description?: string;
    /**
     * Primary company domain.
     */
    domain?: string;
    /**
     * Domain the company's work email addresses use.
     */
    emailDomain?: string;
    /**
     * Employee headcount band as [min, max].
     */
    employeeRange?: number[] | null;
    /**
     * Company Facebook page URL.
     * Format: uri.
     */
    facebookUrl?: string;
    /**
     * Fully qualified host for the company website.
     */
    fqdn?: string;
    /**
     * Company logo URL.
     * Format: uri.
     */
    image?: string;
    /**
     * Company LinkedIn page URL.
     * Format: uri.
     */
    linkedinUrl?: string;
    /**
     * Top-level industry.
     */
    mainIndustry?: string;
    /**
     * NAICS classification codes for the company.
     */
    naicsCodes?: PersonEnrichmentLushaNaicsCode[] | null;
    /**
     * Company name.
     */
    name?: string;
    /**
     * Annual revenue band in USD as [min, max].
     */
    revenueRange?: number[] | null;
    /**
     * SIC classification codes for the company.
     */
    sicCodes?: PersonEnrichmentLushaSicCode[] | null;
    /**
     * Headquarters state or region.
     */
    state?: string;
    /**
     * Short code for the headquarters state or region.
     */
    stateCode?: string;
    /**
     * Sub-industry.
     */
    subIndustry?: string;
    /**
     * Technologies Lusha detects in the company's stack.
     */
    technologies?: string[];
    /**
     * Company website URL.
     * Format: uri.
     */
    website?: string;
    /**
     * Company X (Twitter) profile URL.
     * Format: uri.
     */
    xUrl?: string;
  } | null;
  /**
   * Tags Lusha attaches to the contact.
   */
  contactTags?: string[] | null;
  /**
   * Departments Lusha assigns the current role, e.g. General Management.
   */
  departments?: string[] | null;
  /**
   * Best email address Lusha holds, the first entry of emails.
   */
  email?: string | null;
  /**
   * Every email address Lusha holds for the person.
   */
  emails?: PersonEnrichmentLushaEmail[] | null;
  /**
   * Person's first name.
   */
  firstName?: string | null;
  /**
   * Person's full name.
   */
  fullName: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) the person started the current role. Multiply by 1000 for a JS Date in milliseconds.
   */
  jobStartUtc?: number | null;
  /**
   * Current job title.
   */
  jobTitle?: string | null;
  /**
   * Person's last name.
   */
  lastName?: string | null;
  /**
   * LinkedIn connection count.
   */
  linkedinConnections?: number | null;
  /**
   * LinkedIn follower count.
   */
  linkedinFollowers?: number | null;
  /**
   * LinkedIn profile URL.
   * Format: uri.
   */
  linkedinUrl?: string | null;
  /**
   * Where the person is located.
   */
  location?: {
    /**
     * City.
     */
    city?: string;
    /**
     * Continent name.
     */
    continent?: string;
    /**
     * Country name.
     */
    country?: string;
    /**
     * ISO 3166-1 alpha-2 country code.
     */
    countryCode?: string;
    /**
     * True when Lusha classifies the contact as EU-resident.
     */
    isEuContact?: boolean;
    /**
     * Contact location latitude in decimal degrees.
     */
    latitude?: number;
    /**
     * Contact location longitude in decimal degrees.
     */
    longitude?: number;
    /**
     * State or region.
     */
    state?: string;
    /**
     * State or region code.
     */
    stateCode?: string;
  } | null;
  /**
   * Lusha's own person identifier.
   */
  personId?: string | null;
  /**
   * Best phone number Lusha holds, the first entry of phones.
   */
  phone?: string | null;
  /**
   * Every phone number Lusha holds for the person.
   */
  phones?: PersonEnrichmentLushaPhone[] | null;
  /**
   * Job title of the previous role Lusha holds.
   */
  previousJobTitle?: string | null;
  /**
   * Seniority band for the current role, e.g. Founder.
   */
  seniority?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) the record was last refreshed. Multiply by 1000 for a JS Date in milliseconds.
   */
  updatedUtc?: number | null;
  [extra: string]: unknown;
}

/**
 * Input for Person Enrichment - People Data Labs (person_enrichment.peopledatalabs).
 */
export interface PersonEnrichmentPeopledatalabsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Known birth date, to disambiguate a name match.
   */
  birthDate?: string;
  /**
   * Company name, website or social URL where the person has worked.
   */
  company?: string;
  /**
   * Country to match on.
   */
  country?: string;
  /**
   * Comma-separated People Data Labs fields to include, or a leading - list to exclude. Projection changes the payload only; it does not reduce what the call costs.
   */
  dataInclude?: string;
  /**
   * Any email address the person has used.
   * Format: email.
   */
  email?: string;
  /**
   * SHA-256 or MD5 hash of an email address, for privacy-preserving matching.
   */
  emailHash?: string;
  /**
   * First name. Send with lastName plus company, school or location.
   */
  firstName?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Report which of the sent identifiers actually matched.
   */
  includeIfMatched?: boolean;
  /**
   * Last name. Send with firstName plus company, school or location.
   */
  lastName?: string;
  /**
   * LinkedIn numeric member id (PDL calls this lid).
   */
  linkedinId?: string;
  /**
   * City or locality to match on.
   */
  locality?: string;
  /**
   * Free-form location string, e.g. brookline, massachusetts, united states.
   */
  location?: string;
  /**
   * Middle name.
   */
  middleName?: string;
  /**
   * Minimum People Data Labs likelihood score a match must reach to count as found. Omitted, this SKU sends 6; the People Data Labs default is 2.
   * Range: minimum 1, maximum 10.
   */
  minLikelihood?: number;
  /**
   * Full name, as an alternative to firstName plus lastName.
   */
  name?: string;
  /**
   * People Data Labs persistent person id, as returned by this SKU's pdlId output.
   */
  pdlId?: string;
  /**
   * Phone number in international form, e.g. +16176695906.
   */
  phone?: string;
  /**
   * Postal or ZIP code to match on.
   */
  postalCode?: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Social profile URL the person has used, e.g. a LinkedIn, Twitter, Facebook or GitHub profile. The strongest single identifier.
   */
  profile?: string;
  /**
   * State or region to match on.
   */
  region?: string;
  /**
   * People Data Labs boolean expression over top-level fields that a match must satisfy, e.g. personal_emails or (emails and phone_numbers).
   */
  required?: string;
  /**
   * School the person attended, used to disambiguate a name match.
   */
  school?: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Street address to match on.
   */
  streetAddress?: string;
  /**
   * Return text in title case instead of People Data Labs' lowercase default.
   */
  titlecase?: boolean;
}

export interface PersonEnrichmentPeopledatalabsEducation {
  /**
   * Degrees earned.
   */
  degrees?: string[];
  /**
   * When study ended.
   */
  endDate?: string;
  /**
   * Grade point average, when the person published one.
   */
  gpa?: number;
  /**
   * Majors studied.
   */
  majors?: string[];
  /**
   * Minors studied.
   */
  minors?: string[];
  /**
   * People Data Labs school id.
   */
  schoolId?: string;
  /**
   * School LinkedIn page URL.
   * Format: uri.
   */
  schoolLinkedinUrl?: string;
  /**
   * School location as one display string.
   */
  schoolLocationName?: string;
  /**
   * School name.
   */
  schoolName?: string;
  /**
   * School type, e.g. post-secondary institution.
   */
  schoolType?: string;
  /**
   * School website domain.
   */
  schoolWebsite?: string;
  /**
   * When study started: YYYY, YYYY-MM or YYYY-MM-DD.
   */
  startDate?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentPeopledatalabsEmail {
  /**
   * Email address.
   */
  address: string | null;
  /**
   * Address kind, e.g. professional or personal.
   */
  type?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentPeopledatalabsExperience {
  /**
   * Employer headquarters continent.
   */
  companyContinent?: string;
  /**
   * Employer Facebook page URL.
   * Format: uri.
   */
  companyFacebookUrl?: string;
  /**
   * Year the employer was founded.
   */
  companyFounded?: number;
  /**
   * Employer headquarters coordinates as "lat,lon".
   */
  companyGeo?: string;
  /**
   * People Data Labs company id for the employer.
   */
  companyId?: string;
  /**
   * Employer industry.
   */
  companyIndustry?: string;
  /**
   * Employer industry on the newer PeopleDataLabs taxonomy.
   */
  companyIndustryV2?: string;
  /**
   * Employer LinkedIn numeric id.
   */
  companyLinkedinId?: string;
  /**
   * Employer LinkedIn page URL.
   * Format: uri.
   */
  companyLinkedinUrl?: string;
  /**
   * Employer headquarters locality.
   */
  companyLocality?: string;
  /**
   * Employer headquarters country.
   */
  companyLocationCountry?: string;
  /**
   * Employer headquarters as one display string.
   */
  companyLocationName?: string;
  /**
   * Employer headquarters metro area.
   */
  companyMetro?: string;
  /**
   * Employer name.
   */
  companyName?: string;
  /**
   * Employer headquarters postal code.
   */
  companyPostalCode?: string;
  /**
   * Employer headquarters region or state.
   */
  companyRegion?: string;
  /**
   * Employer headcount band.
   */
  companySize?: string;
  /**
   * Employer headquarters street address.
   */
  companyStreetAddress?: string;
  /**
   * Employer X or Twitter profile URL.
   * Format: uri.
   */
  companyTwitterUrl?: string;
  /**
   * Employer website domain.
   */
  companyWebsite?: string;
  /**
   * When the role ended, absent while the role is current.
   */
  endDate?: string;
  /**
   * True for the role People Data Labs treats as current.
   */
  isPrimary?: boolean;
  /**
   * Where the role was based.
   */
  locationNames?: string[];
  /**
   * When the role started: YYYY, YYYY-MM or YYYY-MM-DD.
   */
  startDate?: string;
  /**
   * Job title held.
   */
  title?: string;
  /**
   * Normalized title class.
   */
  titleClass?: string;
  /**
   * Seniority levels for the title.
   */
  titleLevels?: string[];
  /**
   * Normalized role for the title.
   */
  titleRole?: string;
  /**
   * Normalized sub-role for the title.
   */
  titleSubRole?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentPeopledatalabsProfile {
  /**
   * Network name, e.g. linkedin, github, twitter.
   */
  network: string | null;
  /**
   * Network's own id for the profile.
   */
  profileId?: string;
  /**
   * Profile URL.
   * Format: uri.
   */
  url?: string;
  /**
   * Handle on that network.
   */
  username?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentPeopledatalabsStreetAddresse {
  /**
   * Second line of the address.
   */
  addressLine2?: string;
  /**
   * Continent.
   */
  continent?: string;
  /**
   * Country.
   */
  country?: string;
  /**
   * Coordinates as "lat,lon".
   */
  geo?: string;
  /**
   * City.
   */
  locality?: string;
  /**
   * Metro area.
   */
  metro?: string;
  /**
   * Address location as one display string.
   */
  name?: string;
  /**
   * Postal code.
   */
  postalCode?: string;
  /**
   * State or region.
   */
  region?: string;
  /**
   * Street address.
   */
  streetAddress?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Person Enrichment - People Data Labs (person_enrichment.peopledatalabs).
 */
export interface PersonEnrichmentPeopledatalabsData {
  /**
   * People Data Labs' qualitative score for how recently the profile showed activity.
   */
  activityScore?: string | null;
  /**
   * Date of birth as People Data Labs reports it, YYYY-MM-DD.
   */
  birthDate?: string | null;
  /**
   * Year of birth.
   */
  birthYear?: number | null;
  /**
   * The person's current employer.
   */
  company?: {
    /**
     * Second line of the headquarters address.
     */
    addressLine2?: string;
    /**
     * People Data Labs company id.
     */
    companyId?: string;
    /**
     * Headquarters continent.
     */
    continent?: string;
    /**
     * Headquarters country.
     */
    country?: string;
    /**
     * Company Facebook page URL.
     * Format: uri.
     */
    facebookUrl?: string;
    /**
     * Year the company was founded.
     */
    founded?: number;
    /**
     * Headquarters coordinates as "lat,lon".
     */
    geo?: string;
    /**
     * Company industry.
     */
    industry?: string;
    /**
     * Company industry on People Data Labs' newer taxonomy.
     */
    industryV2?: string;
    /**
     * Company LinkedIn numeric id.
     */
    linkedinId?: string;
    /**
     * Company LinkedIn page URL.
     * Format: uri.
     */
    linkedinUrl?: string;
    /**
     * Headquarters city.
     */
    locality?: string;
    /**
     * Headquarters location as one display string.
     */
    locationName?: string;
    /**
     * Headquarters metro area.
     */
    metro?: string;
    /**
     * Company name.
     */
    name?: string;
    /**
     * Headquarters postal code.
     */
    postalCode?: string;
    /**
     * Headquarters state or region.
     */
    region?: string;
    /**
     * Employee headcount band, e.g. 5001-10000.
     */
    size?: string;
    /**
     * Headquarters street address.
     */
    streetAddress?: string;
    /**
     * Company X (Twitter) profile URL.
     * Format: uri.
     */
    twitterUrl?: string;
    /**
     * Company website domain.
     */
    website?: string;
  } | null;
  /**
   * Every country associated with the person.
   */
  countries?: string[] | null;
  /**
   * Version of the People Data Labs dataset this record came from.
   */
  datasetVersion?: string | null;
  /**
   * Education history.
   */
  education?: PersonEnrichmentPeopledatalabsEducation[] | null;
  /**
   * Every email address held for the person, with its kind.
   */
  emails?: PersonEnrichmentPeopledatalabsEmail[] | null;
  /**
   * Work history, most relevant first.
   */
  experience?: PersonEnrichmentPeopledatalabsExperience[] | null;
  /**
   * Facebook numeric id.
   */
  facebookId?: string | null;
  /**
   * Facebook profile URL.
   * Format: uri.
   */
  facebookUrl?: string | null;
  /**
   * Facebook handle.
   */
  facebookUsername?: string | null;
  /**
   * First name.
   */
  firstName?: string | null;
  /**
   * Person's full name.
   */
  fullName: string | null;
  /**
   * GitHub profile URL.
   * Format: uri.
   */
  githubUrl?: string | null;
  /**
   * GitHub handle.
   */
  githubUsername?: string | null;
  /**
   * Industry the person works in.
   */
  industry?: string | null;
  /**
   * Interests the person lists.
   */
  interests?: string[] | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) the person last changed jobs. Multiply by 1000 for a JS Date in milliseconds.
   */
  jobChangedUtc?: number | null;
  /**
   * When the current role started, as People Data Labs reports it: YYYY, YYYY-MM or YYYY-MM-DD.
   */
  jobStartDate?: string | null;
  /**
   * Current job title.
   */
  jobTitle?: string | null;
  /**
   * Normalized title class, e.g. research_and_development.
   */
  jobTitleClass?: string | null;
  /**
   * Seniority levels for the current title, e.g. cxo, owner.
   */
  jobTitleLevels?: string[] | null;
  /**
   * Normalized role for the current title, e.g. engineering.
   */
  jobTitleRole?: string | null;
  /**
   * Normalized sub-role for the current title.
   */
  jobTitleSubRole?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) the current role was last verified. Multiply by 1000 for a JS Date in milliseconds.
   */
  jobVerifiedUtc?: number | null;
  /**
   * Last initial.
   */
  lastInitial?: string | null;
  /**
   * Last name.
   */
  lastName?: string | null;
  /**
   * LinkedIn numeric member id.
   */
  linkedinId?: string | null;
  /**
   * LinkedIn profile URL.
   * Format: uri.
   */
  linkedinUrl?: string | null;
  /**
   * LinkedIn vanity handle.
   */
  linkedinUsername?: string | null;
  /**
   * Where the person lives.
   */
  location?: {
    /**
     * Second line of the address.
     */
    addressLine2?: string;
    /**
     * Continent.
     */
    continent?: string;
    /**
     * Country.
     */
    country?: string;
    /**
     * Coordinates as "lat,lon".
     */
    geo?: string;
    /**
     * City.
     */
    locality?: string;
    /**
     * Metro area.
     */
    metro?: string;
    /**
     * Location as one display string.
     */
    name?: string;
    /**
     * Postal code.
     */
    postalCode?: string;
    /**
     * State or region.
     */
    region?: string;
    /**
     * Street address.
     */
    streetAddress?: string;
    /**
     * UTC epoch timestamp in seconds (Unix time) the location was last updated. Multiply by 1000 for a JS Date in milliseconds.
     */
    updatedUtc?: number;
  } | null;
  /**
   * Every location People Data Labs has associated with the person.
   */
  locationNames?: string[] | null;
  /**
   * Middle initial.
   */
  middleInitial?: string | null;
  /**
   * Middle name.
   */
  middleName?: string | null;
  /**
   * Mobile phone number in international form.
   */
  mobilePhone?: string | null;
  /**
   * People Data Labs persistent person id. Send it back as this SKU's pdlId input.
   */
  pdlId?: string | null;
  /**
   * Personal email addresses.
   */
  personalEmails?: string[] | null;
  /**
   * Every phone number held for the person.
   */
  phoneNumbers?: string[] | null;
  /**
   * People Data Labs' qualitative score for how complete the profile is.
   */
  profileScore?: string | null;
  /**
   * Every social profile linked to the person.
   */
  profiles?: PersonEnrichmentPeopledatalabsProfile[] | null;
  /**
   * The personal address People Data Labs recommends reaching the person at.
   */
  recommendedPersonalEmail?: string | null;
  /**
   * Every region associated with the person.
   */
  regions?: string[] | null;
  /**
   * Sex recorded for the person.
   */
  sex?: string | null;
  /**
   * Skills the person lists.
   */
  skills?: string[] | null;
  /**
   * Every street address associated with the person.
   */
  streetAddresses?: PersonEnrichmentPeopledatalabsStreetAddresse[] | null;
  /**
   * X (Twitter) profile URL.
   * Format: uri.
   */
  twitterUrl?: string | null;
  /**
   * X (Twitter) handle.
   */
  twitterUsername?: string | null;
  /**
   * Best work email address.
   */
  workEmail?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for Person Enrichment - Prospeo (person_enrichment.prospeo).
 */
export interface PersonEnrichmentProspeoInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Employer LinkedIn page URL, for a more precise match.
   * Format: uri.
   */
  companyLinkedinUrl?: string;
  /**
   * Employer name. Avoid sending it alone; many companies share a name.
   */
  companyName?: string;
  /**
   * Employer domain, e.g. stripe.com. Preferred over companyName.
   */
  companyWebsite?: string;
  /**
   * Known email address, used as the sole identity seed for a reverse lookup.
   * Format: email.
   */
  email?: string;
  /**
   * Reveal the mobile number. Without it the number comes back masked. Adds an extra charge to the call, charged to your balance only when a mobile number is found; a call paid on its own with x402 pays it either way.
   */
  enrichMobile?: boolean;
  /**
   * First name. Send with lastName plus companyWebsite for the best hit rate.
   */
  firstName?: string;
  /**
   * Full name, as an alternative to firstName plus lastName.
   */
  fullName?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Last name.
   */
  lastName?: string;
  /**
   * LinkedIn profile URL. The most accurate identifier, alone or with a name.
   * Format: uri.
   */
  linkedinUrl?: string;
  /**
   * Return a match only when Prospeo has a verified email for it. Defaults to false.
   */
  onlyVerifiedEmail?: boolean;
  /**
   * Return a match only when Prospeo has a verified mobile for it.
   */
  onlyVerifiedMobile?: boolean;
  /**
   * Prospeo person id from an earlier People Search - Prospeo call.
   */
  personId?: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface PersonEnrichmentProspeoEvent {
  /**
   * Amount raised in USD.
   */
  amount?: number;
  /**
   * Amount raised as a display string.
   */
  amountPrinted?: string;
  /**
   * Source URL for the round.
   * Format: uri.
   */
  link?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the round closed. Multiply by 1000 for a JS Date in milliseconds.
   */
  raisedUtc?: number;
  /**
   * Round stage, e.g. Series E-J.
   */
  stage?: string;
  [extra: string]: unknown;
}

export interface PersonEnrichmentProspeoJobHistory {
  /**
   * Prospeo company id for the employer.
   */
  companyId?: string;
  /**
   * Employer name.
   */
  companyName?: string;
  /**
   * True while the role is current.
   */
  current?: boolean;
  /**
   * Departments Prospeo assigns the role.
   */
  departments?: string[];
  /**
   * How long the role has run, in months.
   */
  durationMonths?: number;
  /**
   * Month the role ended, absent while current.
   */
  endMonth?: number;
  /**
   * Year the role ended, absent while current.
   */
  endYear?: number;
  /**
   * Prospeo's identifier for this role.
   */
  jobKey?: string;
  /**
   * Seniority band, e.g. C-Suite, Manager, Entry.
   */
  seniority?: string;
  /**
   * Month the role started, 1 to 12.
   */
  startMonth?: number;
  /**
   * Year the role started.
   */
  startYear?: number;
  /**
   * Job title held.
   */
  title?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Person Enrichment - Prospeo (person_enrichment.prospeo).
 */
export interface PersonEnrichmentProspeoData {
  /**
   * The person's current employer, with Prospeo's full firmographic record.
   */
  company?: {
    /**
     * What Prospeo detects about how the company sells.
     */
    attributes?: {
      /**
       * The website offers a demo.
       */
      hasDemo?: boolean;
      /**
       * The website offers a download.
       */
      hasDownloadable?: boolean;
      /**
       * The website offers a free trial.
       */
      hasFreeTrial?: boolean;
      /**
       * The company publishes mobile apps.
       */
      hasMobileApps?: boolean;
      /**
       * The company has online reviews.
       */
      hasOnlineReviews?: boolean;
      /**
       * The website publishes pricing.
       */
      hasPricing?: boolean;
      /**
       * The company sells to businesses.
       */
      isB2b?: boolean;
    };
    /**
     * Prospeo's own company identifier. Send it back as this SKU's companyId input.
     */
    companyId?: string;
    /**
     * Company Crunchbase profile URL.
     * Format: uri.
     */
    crunchbaseUrl?: string;
    /**
     * Company description as the company writes it.
     */
    description?: string;
    /**
     * Prospeo's own AI-written company summary.
     */
    descriptionAi?: string;
    /**
     * Meta description from the company's website.
     */
    descriptionSeo?: string;
    /**
     * Primary company domain.
     */
    domain?: string;
    /**
     * How the company's email is hosted.
     */
    emailTech?: {
      /**
       * Domain the company's email addresses use.
       */
      domain?: string;
      /**
       * Mail provider behind the domain's MX records.
       */
      mxProvider?: string;
    };
    /**
     * Employees Prospeo currently counts.
     */
    employeeCount?: number;
    /**
     * Employees of this company that Prospeo holds a profile for.
     */
    employeeCountOnProspeo?: number;
    /**
     * Employee headcount band, e.g. 10000+.
     */
    employeeRange?: string;
    /**
     * Company Facebook page URL.
     * Format: uri.
     */
    facebookUrl?: string;
    /**
     * Year the company was founded.
     */
    founded?: number;
    /**
     * Funding history.
     */
    funding?: {
      /**
       * One entry per funding round.
       */
      events?: PersonEnrichmentProspeoEvent[] | null;
      /**
       * Most recent funding stage.
       */
      latestStage?: string;
      /**
       * UTC epoch timestamp in seconds (Unix time) of the most recent round. Multiply by 1000 for a JS Date in milliseconds.
       */
      latestUtc?: number;
      /**
       * Number of funding rounds raised.
       */
      rounds?: number;
      /**
       * Total capital raised, in USD.
       */
      totalRaised?: number;
      /**
       * Total capital raised as a display string.
       */
      totalRaisedPrinted?: string;
    };
    /**
     * Company logo URL.
     * Format: uri.
     */
    image?: string;
    /**
     * Company industry.
     */
    industry?: string;
    /**
     * Company Instagram profile URL.
     * Format: uri.
     */
    instagramUrl?: string;
    /**
     * Open roles Prospeo currently sees for the company.
     */
    jobPostings?: {
      /**
       * Open roles currently posted.
       */
      activeCount?: number;
      /**
       * Titles of the open roles.
       */
      activeTitles?: string[];
    };
    /**
     * Keywords Prospeo assigns the company.
     */
    keywords?: string[];
    /**
     * Company LinkedIn numeric id.
     */
    linkedinId?: string;
    /**
     * Company LinkedIn page URL.
     * Format: uri.
     */
    linkedinUrl?: string;
    /**
     * Company headquarters.
     */
    location?: {
      /**
       * City.
       */
      city?: string;
      /**
       * Country name.
       */
      country?: string;
      /**
       * ISO 3166-1 alpha-2 country code.
       */
      countryCode?: string;
      /**
       * Headquarters address as one display string.
       */
      rawAddress?: string;
      /**
       * State or region.
       */
      state?: string;
    };
    /**
     * NAICS classification codes for the company.
     */
    naicsCodes?: string[];
    /**
     * Company name.
     */
    name?: string;
    /**
     * Other domains the company owns.
     */
    otherWebsites?: string[];
    /**
     * Headquarters switchboard number.
     */
    phoneHq?: {
      /**
       * Country the number belongs to.
       */
      country?: string;
      /**
       * ISO 3166-1 alpha-2 code for that country.
       */
      countryCode?: string;
      /**
       * Number in international format.
       */
      international?: string;
      /**
       * Number in national format.
       */
      national?: string;
      /**
       * Phone number as Prospeo stores it.
       */
      phone?: string;
    };
    /**
     * Annual revenue band in USD.
     */
    revenueRange?: {
      /**
       * Upper bound in USD.
       */
      max?: number;
      /**
       * Lower bound in USD.
       */
      min?: number;
    };
    /**
     * Annual revenue band as a display string.
     */
    revenueRangePrinted?: string;
    /**
     * SIC classification codes for the company.
     */
    sicCodes?: string[];
    /**
     * Technologies Prospeo detects in the company's stack.
     */
    technologies?: string[];
    /**
     * Company X (Twitter) profile URL.
     * Format: uri.
     */
    twitterUrl?: string;
    /**
     * Ownership type, e.g. Private, Public, Non Profit.
     */
    type?: string;
    /**
     * Company website URL.
     * Format: uri.
     */
    website?: string;
    /**
     * Company YouTube channel URL.
     * Format: uri.
     */
    youtubeUrl?: string;
  } | null;
  /**
   * Work email address. Prospeo returns the address only once it is revealed; status says why it is absent otherwise.
   */
  email?: {
    /**
     * The email address, when Prospeo revealed one.
     */
    email?: string;
    /**
     * True when the address below is the full value rather than a masked preview.
     */
    revealed?: boolean;
    /**
     * Prospeo's verdict for the address, e.g. VERIFIED or UNAVAILABLE.
     */
    status?: string;
  } | null;
  /**
   * First name.
   */
  firstName?: string | null;
  /**
   * True when Prospeo served this record from cache and did not charge for it.
   */
  freeEnrichment?: boolean | null;
  /**
   * Person's full name.
   */
  fullName: string | null;
  /**
   * LinkedIn headline.
   */
  headline?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) Prospeo last detected a job change. Multiply by 1000 for a JS Date in milliseconds.
   */
  jobChangeDetectedUtc?: number | null;
  /**
   * Every role Prospeo holds for the person, most recent first.
   */
  jobHistory?: PersonEnrichmentProspeoJobHistory[] | null;
  /**
   * Prospeo's identifier for the current role.
   */
  jobKey?: string | null;
  /**
   * Current job title.
   */
  jobTitle?: string | null;
  /**
   * Last name.
   */
  lastName?: string | null;
  /**
   * LinkedIn numeric member id.
   */
  linkedinMemberId?: string | null;
  /**
   * LinkedIn profile URL.
   * Format: uri.
   */
  linkedinUrl?: string | null;
  /**
   * Where the person is located.
   */
  location?: {
    /**
     * City.
     */
    city?: string;
    /**
     * Country name.
     */
    country?: string;
    /**
     * ISO 3166-1 alpha-2 country code.
     */
    countryCode?: string;
    /**
     * State or region.
     */
    state?: string;
    /**
     * IANA time zone, e.g. America/New_York.
     */
    timeZone?: string;
    /**
     * Current offset from UTC in hours.
     */
    timeZoneOffset?: number;
  } | null;
  /**
   * Mobile phone number. Digits are masked until the number is revealed; send enrichMobile to reveal it.
   */
  mobile?: {
    /**
     * Country the number belongs to.
     */
    country?: string;
    /**
     * ISO 3166-1 alpha-2 code for that country.
     */
    countryCode?: string;
    /**
     * Number in international format.
     */
    international?: string;
    /**
     * The number as Prospeo stores it.
     */
    mobile?: string;
    /**
     * Number in national format.
     */
    national?: string;
    /**
     * True when the digits below are the full number rather than a masked preview.
     */
    revealed?: boolean;
    /**
     * Prospeo's verdict for the number, e.g. VERIFIED or UNAVAILABLE.
     */
    status?: string;
  } | null;
  /**
   * Prospeo's own person identifier. Send it back as this SKU's personId input.
   */
  personId?: string | null;
  /**
   * Skills the person lists.
   */
  skills?: string[] | null;
  [extra: string]: unknown;
}

/**
 * Input for Person Enrichment - QuickEnrich (person_enrichment.quickenrich).
 */
export interface PersonEnrichmentQuickenrichInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Exact work email address to look up.
   * Format: email.
   */
  email: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Choose `best_value` to prefer the source with the lowest price per quality-weighted benchmark score, or `best_quality` to prefer the source with the highest published benchmark score, which may choose a dearer source even for a small score difference. This can raise your price: when a dearer source scores better, you are quoted and charged its price. Sources without a current benchmark are tried last, and the request is never refused for lacking one. Cannot be combined with `preferLatencyUnderMs`. Has no effect on an API without a benchmark, and on a paginated walk applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * One of: best_value, best_quality.
   */
  preferQuality?: "best_value" | "best_quality";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * The `data` payload of Person Enrichment - QuickEnrich (person_enrichment.quickenrich).
 */
export interface PersonEnrichmentQuickenrichData {
  /**
   * Street address on the employer record.
   */
  address?: string | null;
  /**
   * City on the employer record.
   */
  city?: string | null;
  /**
   * Employer website domain.
   */
  companyDomain?: string | null;
  /**
   * Employer headcount band, e.g. "20 - 99". Upstream band vocabulary; "Not Available" means the band is unknown.
   */
  companyEmployeeCount?: string | null;
  /**
   * Employer industry label.
   */
  companyIndustry?: string | null;
  /**
   * Employer LinkedIn company URL.
   */
  companyLinkedinUrl?: string | null;
  /**
   * Employer name.
   */
  companyName?: string | null;
  /**
   * Employer main phone line.
   */
  companyPhone?: string | null;
  /**
   * Employer revenue band, e.g. "1 - 2.5 Million". Upstream band vocabulary; "Not Available" means the band is unknown.
   */
  companyRevenue?: string | null;
  /**
   * ISO 3166-1 alpha-2 country code on the employer record.
   */
  country?: string | null;
  /**
   * Work email address.
   */
  email?: string | null;
  /**
   * Domain the work email resolves to.
   */
  emailDomain?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  emailVerifiedUtc?: number | null;
  /**
   * Person's first name.
   */
  firstName: string | null;
  /**
   * Person's last name.
   */
  lastName?: string | null;
  /**
   * Person's LinkedIn profile URL.
   */
  linkedinUrl?: string | null;
  /**
   * Direct business phone line held for the person. Mostly desk lines; read phoneType before treating it as a mobile.
   */
  phone?: string | null;
  /**
   * Line type reported upstream, e.g. "mobile" or "landline".
   */
  phoneType?: string | null;
  /**
   * Postal code on the employer record.
   */
  postalCode?: string | null;
  /**
   * State or region code on the employer record.
   */
  region?: string | null;
  /**
   * Person's job title.
   */
  title?: string | null;
  [extra: string]: unknown;
}

/**
 * Typed methods for the person_enrichment platform. Attached to the AnyAPI client as
 * `client.personEnrichment`.
 */
export class PersonEnrichmentNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Person Enrichment - Aviato
   *
   * Enrich one person into work history with every position held, education, degrees, location, skills, social profiles, LinkedIn following and investor profile from a LinkedIn profile URL or an Aviato person id. Emails are not included; get them with Contact Enrichment - Aviato.
   *
   * @example
   * const res = await client.personEnrichment.aviato({ linkedinUrl: "https://www.linkedin.com/in/satyanadella" });
   */
  aviato(
    input: PersonEnrichmentAviatoInput,
    options?: RequestOptions,
  ): Promise<RunResult<PersonEnrichmentAviatoData>> {
    return this._core.run("person_enrichment.aviato", input, options);
  }

  /**
   * Person Enrichment - BetterContact
   *
   * Run one contact through BetterContact's email waterfall from a name plus company domain or a LinkedIn URL, and get the winning address with its deliverability verdict, the provider that found it, and the employer record. Only a matched contact is billable.
   *
   * @example
   * const res = await client.personEnrichment.bettercontact({ firstName: "Patrick", lastName: "Collison", companyDomain: "stripe.com", linkedinUrl: "https://www.linkedin.com/in/patrickcollison" });
   */
  bettercontact(
    input: PersonEnrichmentBettercontactInput,
    options?: RequestOptions,
  ): Promise<RunResult<PersonEnrichmentBettercontactData>> {
    return this._core.run("person_enrichment.bettercontact", input, options);
  }

  /**
   * Person Enrichment - Crustdata v3
   *
   * Enrich one person from a LinkedIn profile URL or a business email: profile, headline, location, skills, current and past roles with the employer's domain, education, social handles, and GitHub profiles. Contact details are sold separately by Contact Enrichment - Crustdata v3.
   *
   * @example
   * const res = await client.personEnrichment.crustdataV3({ linkedinUrl: "https://www.linkedin.com/in/satyanadella" });
   */
  crustdataV3(
    input: PersonEnrichmentCrustdataV3Input,
    options?: RequestOptions,
  ): Promise<RunResult<PersonEnrichmentCrustdataV3Data>> {
    return this._core.run("person_enrichment.crustdata_v3", input, options);
  }

  /**
   * Person Enrichment - Data Legion
   *
   * Enrich one person from an email, a phone number or a social profile URL into Data Legion's premium profile with contact data: emails, phone numbers, location, age and sex, plus current job and employer, seniority, job function, decision-maker flag, years of experience, work history, education, certifications, skills and social profiles.
   *
   * @example
   * const res = await client.personEnrichment.datalegion({ socialUrl: "https://www.linkedin.com/in/dharmesh" });
   */
  datalegion(
    input: PersonEnrichmentDatalegionInput,
    options?: RequestOptions,
  ): Promise<RunResult<PersonEnrichmentDatalegionData>> {
    return this._core.run("person_enrichment.datalegion", input, options);
  }

  /**
   * Bulk Person Enrichment - FullEnrich
   *
   * Run FullEnrich's waterfall on up to 99 people in one call and get back work emails, personal emails and mobile numbers, each with a deliverability status, alongside the full LinkedIn-grade profile and employer record for everyone matched. Only the contacts it matches are returned, and only those are billed.
   *
   * @example
   * const res = await client.personEnrichment.fullenrichBulk({ contacts: [{ custom: { row: "1" }, domain: "stripe.com", enrich_fields: ["contact.emails", "contact.personal_emails"], first_name: "Patrick", last_name: "Collison" }, { company_name: "Figma", custom: { row: "2" }, enrich_fields: ["contact.emails"], first_name: "Dylan", last_name: "Field", linkedin_url: "https://www.linkedin.com/in/dylanfield" }] });
   */
  fullenrichBulk(
    input: PersonEnrichmentFullenrichBulkInput,
    options?: RequestOptions,
  ): Promise<RunResult<PersonEnrichmentFullenrichBulkData>> {
    return this._core.run("person_enrichment.fullenrich_bulk", input, options);
  }

  /**
   * Reverse Email Lookup - FullEnrich
   *
   * Turn up to 99 email addresses into the people behind them: name, headline, location, LinkedIn profile, current title and seniority, full employment history, education, languages and skills, plus the employer record. Only the addresses it resolves are returned, and only those are billed.
   *
   * @example
   * const res = await client.personEnrichment.fullenrichReverseEmail({ contacts: [{ custom: { row: "1" }, email: "dfield@figma.com" }, { custom: { row: "2" }, email: "patrick@stripe.com" }] });
   */
  fullenrichReverseEmail(
    input: PersonEnrichmentFullenrichReverseEmailInput,
    options?: RequestOptions,
  ): Promise<RunResult<PersonEnrichmentFullenrichReverseEmailData>> {
    return this._core.run(
      "person_enrichment.fullenrich_reverse_email",
      input,
      options,
    );
  }

  /**
   * Person Enrichment - Lusha
   *
   * Enrich one person into work email, direct dial, job title and employer firmographics from a LinkedIn URL, an email, or a name plus company.
   *
   * @example
   * const res = await client.personEnrichment.lusha({ linkedinUrl: "https://www.linkedin.com/in/tim-zheng" });
   */
  lusha(
    input: PersonEnrichmentLushaInput,
    options?: RequestOptions,
  ): Promise<RunResult<PersonEnrichmentLushaData>> {
    return this._core.run("person_enrichment.lusha", input, options);
  }

  /**
   * Person Enrichment - People Data Labs
   *
   * Enrich one person into work email, personal emails, mobile phone, full work history, education and employer firmographics from any identifier People Data Labs can match on.
   *
   * @example
   * const res = await client.personEnrichment.peopledatalabs({ profile: "https://www.linkedin.com/in/dharmesh" });
   */
  peopledatalabs(
    input: PersonEnrichmentPeopledatalabsInput,
    options?: RequestOptions,
  ): Promise<RunResult<PersonEnrichmentPeopledatalabsData>> {
    return this._core.run("person_enrichment.peopledatalabs", input, options);
  }

  /**
   * Person Enrichment - Prospeo
   *
   * Enrich one person into work email, mobile phone, full job history and employer firmographics from a LinkedIn URL, an email, or a name plus company domain. Revealing the mobile number with enrichMobile costs extra, charged to your balance only when a mobile number is found. A call paid on its own with x402 pays the quoted price, mobile charge included, whether or not a number is found.
   *
   * @example
   * const res = await client.personEnrichment.prospeo({ linkedinUrl: "https://www.linkedin.com/in/dharmesh" });
   */
  prospeo(
    input: PersonEnrichmentProspeoInput,
    options?: RequestOptions,
  ): Promise<RunResult<PersonEnrichmentProspeoData>> {
    return this._core.run("person_enrichment.prospeo", input, options);
  }

  /**
   * Person Enrichment - QuickEnrich
   *
   * Turn a work email into the person behind it: name, title, LinkedIn, and their employer's firmographics. Coverage is strongest for small and local businesses.
   *
   * @example
   * const res = await client.personEnrichment.quickenrich({ email: "wprice@southmemphisfence.com" });
   */
  quickenrich(
    input: PersonEnrichmentQuickenrichInput,
    options?: RequestOptions,
  ): Promise<RunResult<PersonEnrichmentQuickenrichData>> {
    return this._core.run("person_enrichment.quickenrich", input, options);
  }
}
