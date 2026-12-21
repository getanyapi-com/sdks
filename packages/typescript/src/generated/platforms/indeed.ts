// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for Indeed Company (indeed.company).
 */
export interface IndeedCompanyInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Indeed company page name or URL (e.g. Starbucks or https://www.indeed.com/cmp/Starbucks). Use the name exactly as it appears in the company's indeed.com/cmp/ address.
   */
  company: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `ceoName`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be null on a company that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("ceoName" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * The `data` payload of Indeed Company (indeed.company).
 */
export interface IndeedCompanyData {
  /**
   * Percent of reviewers who approve of the CEO, or null when Indeed shows none.
   */
  ceoApprovalPercent?: number | null;
  /**
   * CEO name, or null when Indeed lists none or the source does not report it.
   */
  ceoName?: string | null;
  /**
   * The company's description on Indeed, or null when there is none.
   */
  description?: string | null;
  /**
   * Year founded, or null when Indeed lists none.
   */
  founded?: number | null;
  /**
   * Headquarters location, or null when Indeed lists none.
   */
  headquarters?: string | null;
  /**
   * Company logo URL, or null when there is none.
   */
  image?: string | null;
  /**
   * Industry, or null when Indeed lists none.
   */
  industry?: string | null;
  /**
   * Company name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Overall Indeed rating out of 5, or null when the company has none.
   */
  rating?: number | null;
  /**
   * Revenue band as Indeed words it, or null when Indeed lists none. Sources word the band differently.
   */
  revenue?: string | null;
  /**
   * Number of Indeed reviews, or null when the company has none.
   */
  reviewCount?: number | null;
  /**
   * Employee count band as Indeed words it, for example "10,000+", or null when Indeed lists none.
   */
  size?: string | null;
  /**
   * The company's Indeed page name, as in indeed.com/cmp/<slug>. Populated whenever the provider has data for the entity.
   */
  slug: string;
  /**
   * Indeed company page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Company website, or null when Indeed lists none.
   */
  website?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for Indeed Company Reviews (indeed.company_reviews).
 */
export interface IndeedCompanyReviewsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Indeed company page name or URL (e.g. Starbucks or https://www.indeed.com/cmp/Starbucks). Use the name exactly as it appears in the company's indeed.com/cmp/ address.
   */
  company: string;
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
 * One Indeed company review: headline, text, rating and the reviewer's role and location.
 */
export interface IndeedCompanyReviewsItem {
  /**
   * What the reviewer disliked, or null when not given or the source does not report it.
   */
  cons?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Helpful votes on the review, or null when not given.
   */
  helpfulCount?: number | null;
  /**
   * Indeed review id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Whether the reviewer still works there, or null when not given.
   */
  isCurrentEmployee?: boolean | null;
  /**
   * The reviewer's job title, or null when not given.
   */
  jobTitle?: string | null;
  /**
   * The reviewer's location, or null when not given.
   */
  location?: string | null;
  /**
   * What the reviewer liked, or null when not given or the source does not report it.
   */
  pros?: string | null;
  /**
   * Overall rating out of 5. Populated whenever the provider has data for the entity.
   */
  rating: number;
  /**
   * Review text. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Review headline. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Indeed review URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Indeed Company Reviews (indeed.company_reviews).
 */
export interface IndeedCompanyReviewsData {
  /**
   * Reviews on this page, newest first. Populated whenever the provider has data for the entity.
   */
  items: IndeedCompanyReviewsItem[];
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
}

/**
 * Input for Indeed Job (indeed.job).
 */
export interface IndeedJobInput {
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
  /**
   * Indeed job URL (e.g. https://www.indeed.com/viewjob?jk=bc4459db04a126de, or a search page URL carrying vjk=bc4459db04a126de) or the bare 16-character job key.
   */
  url: string;
}

/**
 * The `data` payload of Indeed Job (indeed.job).
 */
export interface IndeedJobData {
  /**
   * URL that starts the application, or null when not given.
   */
  applyUrl?: string | null;
  /**
   * Benefits listed on the posting, or null when none.
   */
  benefits?: string[] | null;
  /**
   * City, or null when not given.
   */
  city?: string | null;
  /**
   * Employer name, or null when the source does not report it.
   */
  company?: string | null;
  /**
   * Indeed company page URL for the employer, or null when the employer has none.
   */
  companyUrl?: string | null;
  /**
   * ISO 3166-1 alpha-2 country code, or null when not given.
   */
  country?: string | null;
  /**
   * When the job was posted. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Null when not given.
   */
  createdUtc?: number | null;
  /**
   * Plain-text job description, or null when not given.
   */
  description?: string | null;
  /**
   * Indeed job key. Populated whenever the provider has data for the entity.
   */
  jobId: string;
  /**
   * Employment types, for example Full-time or Part-time, or null when not given.
   */
  jobTypes?: string[] | null;
  /**
   * Job location as Indeed formats it, or null when not given.
   */
  location?: string | null;
  /**
   * Postal code, or null when not given.
   */
  postalCode?: string | null;
  /**
   * Whether the job is remote, or null when not given.
   */
  remote?: boolean | null;
  /**
   * ISO 4217 currency code of the pay, or null when the listing shows no pay.
   */
  salaryCurrency?: string | null;
  /**
   * Highest pay in the posted range, or null when the listing shows no pay.
   */
  salaryMax?: number | null;
  /**
   * Lowest pay in the posted range, or null when the listing shows no pay.
   */
  salaryMin?: number | null;
  /**
   * Pay period: YEAR, MONTH, WEEK, DAY or HOUR, or null when the listing shows no pay.
   */
  salaryUnit?: string | null;
  /**
   * State or region, or null when not given.
   */
  state?: string | null;
  /**
   * Job title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Indeed job posting URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * Input for Indeed Jobs (indeed.jobs).
 */
export interface IndeedJobsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Two-letter country site code (e.g. us, uk, de). Outside the US, salary may be null even when the Indeed listing shows pay.
   * Default: us.
   */
  country?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Maximum number of results to return (1-100, default 20).
   * Range: minimum 1, maximum 100.
   */
  limit?: number;
  /**
   * City, state, zip, or 'remote'.
   */
  location?: string;
  /**
   * Only return jobs posted within this window: 24h (past day) or week (past 7 days). Omit for all dates.
   * One of: 24h, week.
   */
  postedLimit?: "24h" | "week";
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
   * Job search keywords (e.g. software engineer).
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `rating` or `streetAddress`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a listing that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "admin2Code"
    | "companyDescription"
    | "companyRevenue"
    | "companySize"
    | "companyUrl"
    | "companyWebsite"
    | "discoveredUtc"
    | "expired"
    | "language"
    | "latitude"
    | "longitude"
    | "rating"
    | "reviewCount"
    | "streetAddress"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface IndeedJobsItem {
  /**
   * Second-level administrative division code (county) for the job location.
   */
  admin2Code?: string;
  /**
   * External URL that starts the application, usually the employer's own tracking system.
   */
  applyUrl?: string;
  city?: string;
  /**
   * Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  company?: string;
  /**
   * Short employer description as Indeed publishes it.
   */
  companyDescription?: string;
  /**
   * Employer revenue band as Indeed words it.
   */
  companyRevenue?: string;
  /**
   * Employer headcount band as Indeed words it (e.g. "501 to 1,000").
   */
  companySize?: string;
  /**
   * Indeed company page URL for the employer.
   */
  companyUrl?: string;
  /**
   * Employer's own website.
   */
  companyWebsite?: string;
  country?: string;
  /**
   * ISO 8601 publish date.
   */
  datePublished?: string;
  /**
   * Plain-text job description.
   */
  description?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) when the listing appeared on Indeed. Multiply by 1000 for a JS Date in milliseconds.
   */
  discoveredUtc?: number;
  expired?: boolean;
  /**
   * Indeed job key. Populated whenever the provider has data for the entity.
   */
  jobId: string;
  /**
   * Language code of the posting, e.g. en.
   */
  language?: string;
  /**
   * Latitude of the job location.
   */
  latitude?: number;
  /**
   * Employer logo image URL.
   */
  logoUrl?: string;
  /**
   * Longitude of the job location.
   */
  longitude?: number;
  postalCode?: string;
  /**
   * Employer star rating on Indeed.
   */
  rating?: number;
  /**
   * Number of employer reviews on Indeed.
   */
  reviewCount?: number;
  salaryCurrency?: string;
  /**
   * Outside the US, salary may be null even when the Indeed listing shows pay.
   */
  salaryMax?: number | null;
  /**
   * Outside the US, salary may be null even when the Indeed listing shows pay.
   */
  salaryMin?: number | null;
  /**
   * Salary period, e.g. YEAR or HOUR.
   */
  salaryUnit?: string;
  state?: string;
  /**
   * Street address of the job location.
   */
  streetAddress?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Indeed job posting URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Indeed Jobs (indeed.jobs).
 */
export interface IndeedJobsData {
  /**
   * Job listing records: title, employer, location, salary when available, job type, posting date, and description. Populated whenever the provider has data for the entity.
   */
  items: IndeedJobsItem[];
}

/**
 * Input for Indeed Salaries (indeed.salaries).
 */
export interface IndeedSalariesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Indeed company page name or URL (e.g. Starbucks or https://www.indeed.com/cmp/Starbucks). Use the name exactly as it appears in the company's indeed.com/cmp/ address.
   */
  company: string;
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
 * Indeed's average pay for one job title at the company.
 */
export interface IndeedSalariesItem {
  /**
   * Average pay Indeed reports for the title at this company. Populated whenever the provider has data for the entity.
   */
  averagePay: number;
  /**
   * ISO 4217 currency code of averagePay. Populated whenever the provider has data for the entity.
   */
  currency: string;
  /**
   * Job title. Populated whenever the provider has data for the entity.
   */
  jobTitle: string;
  /**
   * Pay period of averagePay: YEAR, MONTH, WEEK, DAY or HOUR. Populated whenever the provider has data for the entity.
   */
  payPeriod: string;
  /**
   * Number of salary reports behind the figure, or null when Indeed does not show it.
   */
  reportCount?: number | null;
  /**
   * Indeed salary page for the title at this company. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Indeed Salaries (indeed.salaries).
 */
export interface IndeedSalariesData {
  /**
   * Job titles with pay at the company, in Indeed's order. Populated whenever the provider has data for the entity.
   */
  items: IndeedSalariesItem[];
}

/**
 * Typed methods for the indeed platform. Attached to the AnyAPI client as
 * `client.indeed`.
 */
export class IndeedNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Indeed Company
   *
   * Fetch an Indeed company page by name or URL: rating and review count, CEO approval, size, revenue band, industry, headquarters, founding year and description.
   *
   * @example
   * const res = await client.indeed.company({ company: "Starbucks" });
   */
  company(
    input: IndeedCompanyInput,
    options?: RequestOptions,
  ): Promise<RunResult<IndeedCompanyData>> {
    return this._core.run("indeed.company", input, options);
  }

  /**
   * Indeed Company Reviews
   *
   * Fetch a page of Indeed employee reviews for a company by name or URL: headline, text, rating, date and the reviewer's role and location, newest first. Page with cursor.
   *
   * @example
   * const res = await client.indeed.companyReviews({ company: "Starbucks" });
   */
  companyReviews(
    input: IndeedCompanyReviewsInput,
    options?: RequestOptions,
  ): Promise<RunResult<IndeedCompanyReviewsData>> {
    return this._core.run("indeed.company_reviews", input, options);
  }

  /**
   * Iterate every result of Indeed Company Reviews across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterCompanyReviews(
    input: IndeedCompanyReviewsInput,
    options?: RequestOptions,
  ): Paginator<IndeedCompanyReviewsItem, RunResult<IndeedCompanyReviewsData>> {
    return paginate<
      IndeedCompanyReviewsItem,
      RunResult<IndeedCompanyReviewsData>
    >(
      this._core,
      "indeed.company_reviews",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * Indeed Job
   *
   * Fetch one Indeed job posting by URL or job key: title, employer, location, pay range, job types, benefits, apply link and the full description.
   *
   * @example
   * const res = await client.indeed.job({ url: "https://www.indeed.com/viewjob?jk=add966fffa952736" });
   */
  job(
    input: IndeedJobInput,
    options?: RequestOptions,
  ): Promise<RunResult<IndeedJobData>> {
    return this._core.run("indeed.job", input, options);
  }

  /**
   * Indeed Jobs
   *
   * Search job listings on Indeed by keyword, location, and country: title, company, salary, and description, up to 100 jobs per call.
   *
   * @example
   * const res = await client.indeed.jobs({ query: "data analyst", limit: 3, location: "Austin, TX" });
   */
  jobs(
    input: IndeedJobsInput,
    options?: RequestOptions,
  ): Promise<RunResult<IndeedJobsData>> {
    return this._core.run("indeed.jobs", input, options);
  }

  /**
   * Indeed Salaries
   *
   * Fetch the salaries Indeed reports at a company, by company name or URL: average pay per job title with its pay period, currency and number of reports.
   *
   * @example
   * const res = await client.indeed.salaries({ company: "Starbucks" });
   */
  salaries(
    input: IndeedSalariesInput,
    options?: RequestOptions,
  ): Promise<RunResult<IndeedSalariesData>> {
    return this._core.run("indeed.salaries", input, options);
  }
}
