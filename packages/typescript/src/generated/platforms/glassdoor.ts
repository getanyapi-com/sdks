// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for Glassdoor Company (glassdoor.company).
 */
export interface GlassdoorCompanyInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Glassdoor employer id (e.g. 9079) or any Glassdoor company page URL that carries it (e.g. https://www.glassdoor.com/Overview/Working-at-Google-EI_IE9079.11,17.htm or https://www.glassdoor.com/Reviews/Google-Reviews-E9079.htm).
   */
  company: string;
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
}

/**
 * The `data` payload of Glassdoor Company (glassdoor.company).
 */
export interface GlassdoorCompanyData {
  /**
   * Share of reviewers with a positive business outlook, from 0 to 1, or null when Glassdoor shows none.
   */
  businessOutlook?: number | null;
  /**
   * Share of reviewers who approve of the CEO, from 0 to 1, or null when Glassdoor shows none.
   */
  ceoApproval?: number | null;
  /**
   * CEO name, or null when Glassdoor lists none.
   */
  ceoName?: string | null;
  /**
   * Ownership type, for example "Company - Public", or null when Glassdoor lists none.
   */
  companyType?: string | null;
  /**
   * The company's description on Glassdoor, or null when there is none.
   */
  description?: string | null;
  /**
   * Year founded, or null when Glassdoor lists none.
   */
  founded?: number | null;
  /**
   * Headquarters location, or null when Glassdoor lists none.
   */
  headquarters?: string | null;
  /**
   * Glassdoor employer id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Company logo URL, or null when there is none.
   */
  image?: string | null;
  /**
   * Industry, or null when Glassdoor lists none.
   */
  industry?: string | null;
  /**
   * Number of interview reports, or null when the source does not report it.
   */
  interviewCount?: number | null;
  /**
   * Number of open jobs, or null when the source does not report it.
   */
  jobCount?: number | null;
  /**
   * The company's mission statement, or null when there is none.
   */
  mission?: string | null;
  /**
   * Company name as Glassdoor lists it. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Overall Glassdoor rating out of 5, or null when the company has none.
   */
  rating?: number | null;
  /**
   * Glassdoor's category ratings out of 5, or null when the source does not report them.
   */
  ratings?: {
    /**
     * Career opportunities rating.
     */
    careerOpportunities?: number | null;
    /**
     * Compensation and benefits rating.
     */
    compensationBenefits?: number | null;
    /**
     * Culture and values rating.
     */
    cultureValues?: number | null;
    /**
     * Diversity and inclusion rating.
     */
    diversityInclusion?: number | null;
    /**
     * Senior management rating.
     */
    seniorManagement?: number | null;
    /**
     * Work/life balance rating.
     */
    workLifeBalance?: number | null;
  } | null;
  /**
   * Share of reviewers who would recommend the company to a friend, from 0 to 1, or null when Glassdoor shows none.
   */
  recommendToFriend?: number | null;
  /**
   * Revenue band, for example "$10+ billion (USD)", or null when Glassdoor lists none.
   */
  revenue?: string | null;
  /**
   * Number of reviews Glassdoor counts for the company, in every language, or null when Glassdoor shows none.
   */
  reviewCount?: number | null;
  /**
   * Number of salary reports, or null when the source does not report it.
   */
  salaryCount?: number | null;
  /**
   * Short company name, or null when the source does not report it.
   */
  shortName?: string | null;
  /**
   * Employee count band, for example "10000+ Employees", or null when Glassdoor lists none.
   */
  size?: string | null;
  /**
   * Glassdoor company overview URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Company website, or null when Glassdoor lists none.
   */
  website?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for Glassdoor Interviews (glassdoor.interviews).
 */
export interface GlassdoorInterviewsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Glassdoor employer id (e.g. 9079) or any Glassdoor company page URL that carries it (e.g. https://www.glassdoor.com/Overview/Working-at-Google-EI_IE9079.11,17.htm or https://www.glassdoor.com/Reviews/Google-Reviews-E9079.htm).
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
 * One Glassdoor interview report: role, difficulty, experience, outcome, process and questions.
 */
export interface GlassdoorInterviewsItem {
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Difficulty: VERY_EASY, EASY, AVERAGE, DIFFICULT or VERY_DIFFICULT, or null when not given.
   */
  difficulty?: string | null;
  /**
   * Days the process took, or null when not given.
   */
  durationDays?: number | null;
  /**
   * Experience: POSITIVE, NEUTRAL or NEGATIVE, or null when not given.
   */
  experience?: string | null;
  /**
   * Helpful votes on the report, or null when the source does not report it.
   */
  helpfulCount?: number | null;
  /**
   * Glassdoor interview report id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * When the interview happened. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Null when not given or the source does not report it.
   */
  interviewUtc?: number | null;
  /**
   * The role interviewed for. Populated whenever the provider has data for the entity.
   */
  jobTitle: string;
  /**
   * Where the interview took place, or null when not given.
   */
  location?: string | null;
  /**
   * Outcome, for example ACCEPT_OFFER, DECLINED_OFFER or NO_OFFER, or null when not given.
   */
  outcome?: string | null;
  /**
   * The candidate's description of the process, or null when not given.
   */
  processDescription?: string | null;
  /**
   * Interview questions the candidate reported, or null when none or the source does not report them.
   */
  questions?: string[] | null;
  /**
   * How the candidate applied, for example APPLIED_ONLINE or EMPLOYEE_REFERRAL, or null when not given.
   */
  source?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Glassdoor Interviews (glassdoor.interviews).
 */
export interface GlassdoorInterviewsData {
  /**
   * Interview reports on this page, in the order Glassdoor serves them (mostly recent, not strictly by date). Populated whenever the provider has data for the entity.
   */
  items: GlassdoorInterviewsItem[];
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
}

/**
 * Input for Glassdoor Jobs (glassdoor.jobs).
 */
export interface GlassdoorJobsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * When true, only return jobs offering Easy Apply. Keyword mode only.
   */
  easyApply?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Maximum number of results to return (1-20, default 20).
   * Range: minimum 1, maximum 20.
   */
  limit?: number;
  /**
   * City, region, or country to search within (keyword mode; e.g. United States, New York).
   */
  location?: string;
  /**
   * Only jobs posted within this window (past 24 hours, week, or month). Keyword mode only.
   * One of: 24h, week, month.
   */
  postedLimit?: "24h" | "week" | "month";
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
   * Job title or keywords to search (keyword mode). Provide this or a url.
   */
  query?: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `companyIndustry` or `logoUrl`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a job listing that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "companyIndustry"
    | "companyRevenue"
    | "companySize"
    | "companyType"
    | "expired"
    | "logoUrl"
    | "normalizedTitle"
    | "sector"
    | (string & {})
  )[];
  /**
   * Sort order: best match (relevance), the only one a source offers. For recent jobs, set postedLimit.
   * One of: relevance.
   */
  sortBy?: "relevance";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Alternatively, a Glassdoor company or job search page URL to scrape (e.g. https://www.glassdoor.com/Jobs/Google-Jobs-E9079.htm). The filters below apply in keyword (query) mode.
   */
  url?: string;
  /**
   * Filter by workplace type (remote, hybrid, or onsite). Keyword mode only.
   * One of: remote, hybrid, onsite.
   */
  workplaceType?: "remote" | "hybrid" | "onsite";
}

/**
 * A Glassdoor job listing: title, employer, location, salary estimate, rating, and the listing URL.
 */
export interface GlassdoorJobsItem {
  /**
   * Days since the listing was posted.
   */
  ageInDays?: number;
  /**
   * Absolute Glassdoor URL that starts the application.
   */
  applyUrl?: string;
  /**
   * Hiring employer name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  company?: string;
  /**
   * Glassdoor's numeric employer id, as a string.
   */
  companyId?: string;
  /**
   * Primary industry of the hiring employer.
   */
  companyIndustry?: string | null;
  /**
   * Employer revenue band as Glassdoor words it.
   */
  companyRevenue?: string | null;
  /**
   * Employer headcount band as Glassdoor words it (e.g. "1001 to 5000 Employees").
   */
  companySize?: string | null;
  /**
   * Employer ownership type (e.g. "Company - Private").
   */
  companyType?: string | null;
  /**
   * Full job description (may contain HTML).
   */
  description?: string;
  /**
   * Whether the listing supports Glassdoor Easy Apply.
   */
  easyApply?: boolean;
  /**
   * Whether Glassdoor reports the listing as expired.
   */
  expired?: boolean | null;
  /**
   * Glassdoor job listing id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Whether the listing is a paid placement.
   */
  isSponsored?: boolean;
  /**
   * Job location (city, region).
   */
  location?: string;
  /**
   * Employer square logo image URL.
   */
  logoUrl?: string | null;
  /**
   * Glassdoor's normalized occupation title for the listing.
   */
  normalizedTitle?: string | null;
  /**
   * Employer Glassdoor star rating (0 when not rated).
   */
  rating?: number;
  /**
   * Estimated salary range for the listing.
   */
  salary?: {
    /**
     * ISO currency code for the salary figures.
     */
    currency?: string;
    /**
     * High end of the estimated salary range.
     */
    max?: number;
    /**
     * Median of the estimated salary range.
     */
    median?: number;
    /**
     * Low end of the estimated salary range.
     */
    min?: number;
    /**
     * Pay period the figures cover (e.g. ANNUAL, HOURLY).
     */
    period?: string;
  };
  /**
   * Sector of the hiring employer.
   */
  sector?: string | null;
  /**
   * Job title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Absolute Glassdoor job listing URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Glassdoor Jobs (glassdoor.jobs).
 */
export interface GlassdoorJobsData {
  /**
   * Job listing records for the search or company page. Populated whenever the provider has data for the entity.
   */
  items: GlassdoorJobsItem[];
}

/**
 * Input for Glassdoor Reviews (glassdoor.reviews).
 */
export interface GlassdoorReviewsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Glassdoor employer id (e.g. 9079) or any Glassdoor company page URL that carries it (e.g. https://www.glassdoor.com/Overview/Working-at-Google-EI_IE9079.11,17.htm or https://www.glassdoor.com/Reviews/Google-Reviews-E9079.htm).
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
 * One Glassdoor employee review: headline, pros and cons, ratings and the reviewer's role.
 */
export interface GlassdoorReviewsItem {
  /**
   * What the reviewer disliked. Populated whenever the provider has data for the entity.
   */
  cons: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * The employer's public reply, or null when there is none or the source does not report it.
   */
  employerResponse?: string | null;
  /**
   * Glassdoor review id. Populated whenever the provider has data for the entity.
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
   * The reviewer's location, or null when not given or the source does not report it.
   */
  location?: string | null;
  /**
   * What the reviewer liked. Populated whenever the provider has data for the entity.
   */
  pros: string;
  /**
   * Overall rating out of 5. Populated whenever the provider has data for the entity.
   */
  rating: number;
  /**
   * The reviewer's category ratings out of 5; a category the reviewer skipped is null.
   */
  ratings?: {
    /**
     * Career opportunities rating.
     */
    careerOpportunities?: number | null;
    /**
     * Compensation and benefits rating.
     */
    compensationBenefits?: number | null;
    /**
     * Culture and values rating.
     */
    cultureValues?: number | null;
    /**
     * Diversity and inclusion rating.
     */
    diversityInclusion?: number | null;
    /**
     * Senior management rating.
     */
    seniorManagement?: number | null;
    /**
     * Work/life balance rating.
     */
    workLifeBalance?: number | null;
  } | null;
  /**
   * Review headline. Populated whenever the provider has data for the entity.
   */
  title: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Glassdoor Reviews (glassdoor.reviews).
 */
export interface GlassdoorReviewsData {
  /**
   * Reviews on this page, newest first. Populated whenever the provider has data for the entity.
   */
  items: GlassdoorReviewsItem[];
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
}

/**
 * Input for Glassdoor Salaries (glassdoor.salaries).
 */
export interface GlassdoorSalariesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Glassdoor employer id (e.g. 9079) or any Glassdoor company page URL that carries it (e.g. https://www.glassdoor.com/Overview/Working-at-Google-EI_IE9079.11,17.htm or https://www.glassdoor.com/Reviews/Google-Reviews-E9079.htm).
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
 * Glassdoor's pay figures for one job title at the company.
 */
export interface GlassdoorSalariesItem {
  /**
   * Mean base pay, or null when not given.
   */
  basePayMean?: number | null;
  /**
   * Median base pay, or null when not given.
   */
  basePayMedian?: number | null;
  /**
   * 10th percentile base pay, or null when not given.
   */
  basePayP10?: number | null;
  /**
   * 90th percentile base pay, or null when not given.
   */
  basePayP90?: number | null;
  /**
   * Mean cash bonus, or null when not given.
   */
  cashBonusMean?: number | null;
  /**
   * ISO 4217 currency code of the amounts. Populated whenever the provider has data for the entity.
   */
  currency: string;
  /**
   * Job title. Populated whenever the provider has data for the entity.
   */
  jobTitle: string;
  /**
   * Pay period the amounts are in, for example ANNUAL, MONTHLY or HOURLY. Populated whenever the provider has data for the entity.
   */
  payPeriod: string;
  /**
   * Number of salary reports behind the figures, or null when not given.
   */
  salaryCount?: number | null;
  /**
   * Mean total pay (base plus additional pay), or null when not given.
   */
  totalPayMean?: number | null;
  /**
   * Median total pay, or null when not given.
   */
  totalPayMedian?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Glassdoor Salaries (glassdoor.salaries).
 */
export interface GlassdoorSalariesData {
  /**
   * Job titles on this page, most-reported first. Populated whenever the provider has data for the entity.
   */
  items: GlassdoorSalariesItem[];
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
}

/**
 * Input for Glassdoor Search Companies (glassdoor.search_companies).
 */
export interface GlassdoorSearchCompaniesInput {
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
   * Company name to search for (e.g. starbucks).
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * One Glassdoor company that matches the search.
 */
export interface GlassdoorSearchCompaniesItem {
  /**
   * Glassdoor employer id; pass it as company to the other Glassdoor APIs. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Company logo URL, or null when there is none or the source does not report it.
   */
  image?: string | null;
  /**
   * Number of open jobs, or null when not given.
   */
  jobCount?: number | null;
  /**
   * Company name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Overall Glassdoor rating out of 5, or null when the company has none.
   */
  rating?: number | null;
  /**
   * Number of reviews, or null when not given.
   */
  reviewCount?: number | null;
  /**
   * Number of salary reports, or null when not given.
   */
  salaryCount?: number | null;
  /**
   * Glassdoor company overview URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Glassdoor Search Companies (glassdoor.search_companies).
 */
export interface GlassdoorSearchCompaniesData {
  /**
   * Matching companies on this page, in Glassdoor's order. Populated whenever the provider has data for the entity.
   */
  items: GlassdoorSearchCompaniesItem[];
  /**
   * Opaque cursor for the next page, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
}

/**
 * Typed methods for the glassdoor platform. Attached to the AnyAPI client as
 * `client.glassdoor`.
 */
export class GlassdoorNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Glassdoor Company
   *
   * Fetch a Glassdoor company profile by employer id or company URL: overall and category ratings, review, salary and interview counts, CEO approval, size, revenue, industry and headquarters.
   *
   * @example
   * const res = await client.glassdoor.company({ company: "https://www.glassdoor.com/Overview/Working-at-Google-EI_IE9079.11,17.htm" });
   */
  company(
    input: GlassdoorCompanyInput,
    options?: RequestOptions,
  ): Promise<RunResult<GlassdoorCompanyData>> {
    return this._core.run("glassdoor.company", input, options);
  }

  /**
   * Glassdoor Interviews
   *
   * Fetch a page of Glassdoor interview reports for a company by employer id or company URL: role, difficulty, experience, outcome, how the candidate applied, the process and the questions asked. Page with cursor.
   *
   * @example
   * const res = await client.glassdoor.interviews({ company: "https://www.glassdoor.com/Interview/Google-Interview-Questions-E9079.htm" });
   */
  interviews(
    input: GlassdoorInterviewsInput,
    options?: RequestOptions,
  ): Promise<RunResult<GlassdoorInterviewsData>> {
    return this._core.run("glassdoor.interviews", input, options);
  }

  /**
   * Iterate every result of Glassdoor Interviews across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterInterviews(
    input: GlassdoorInterviewsInput,
    options?: RequestOptions,
  ): Paginator<GlassdoorInterviewsItem, RunResult<GlassdoorInterviewsData>> {
    return paginate<
      GlassdoorInterviewsItem,
      RunResult<GlassdoorInterviewsData>
    >(
      this._core,
      "glassdoor.interviews",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * Glassdoor Jobs
   *
   * Search Glassdoor job listings by keyword and location, or scrape any Glassdoor company or job search page URL - up to 20 normalized job records per request.
   *
   * @example
   * const res = await client.glassdoor.jobs({ limit: 3, url: "https://www.glassdoor.com/Jobs/Google-Jobs-E9079.htm" });
   */
  jobs(
    input: GlassdoorJobsInput,
    options?: RequestOptions,
  ): Promise<RunResult<GlassdoorJobsData>> {
    return this._core.run("glassdoor.jobs", input, options);
  }

  /**
   * Glassdoor Reviews
   *
   * Fetch a page of Glassdoor employee reviews for a company by employer id or company URL: headline, pros, cons, overall and category ratings, the reviewer's role and date. Page with cursor.
   *
   * @example
   * const res = await client.glassdoor.reviews({ company: "https://www.glassdoor.com/Reviews/Google-Reviews-E9079.htm" });
   */
  reviews(
    input: GlassdoorReviewsInput,
    options?: RequestOptions,
  ): Promise<RunResult<GlassdoorReviewsData>> {
    return this._core.run("glassdoor.reviews", input, options);
  }

  /**
   * Iterate every result of Glassdoor Reviews across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterReviews(
    input: GlassdoorReviewsInput,
    options?: RequestOptions,
  ): Paginator<GlassdoorReviewsItem, RunResult<GlassdoorReviewsData>> {
    return paginate<GlassdoorReviewsItem, RunResult<GlassdoorReviewsData>>(
      this._core,
      "glassdoor.reviews",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * Glassdoor Salaries
   *
   * Fetch a page of Glassdoor salary figures for a company by employer id or company URL: per job title, the number of reports and the mean, median and 10th to 90th percentile base pay, total pay and cash bonus. Page with cursor.
   *
   * @example
   * const res = await client.glassdoor.salaries({ company: "https://www.glassdoor.com/Salary/Google-Salaries-E9079.htm" });
   */
  salaries(
    input: GlassdoorSalariesInput,
    options?: RequestOptions,
  ): Promise<RunResult<GlassdoorSalariesData>> {
    return this._core.run("glassdoor.salaries", input, options);
  }

  /**
   * Iterate every result of Glassdoor Salaries across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSalaries(
    input: GlassdoorSalariesInput,
    options?: RequestOptions,
  ): Paginator<GlassdoorSalariesItem, RunResult<GlassdoorSalariesData>> {
    return paginate<GlassdoorSalariesItem, RunResult<GlassdoorSalariesData>>(
      this._core,
      "glassdoor.salaries",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * Glassdoor Search Companies
   *
   * Search Glassdoor companies by name and get each match's employer id, rating and review, salary and job counts. Pass an id to the other Glassdoor APIs. Page with cursor.
   *
   * @example
   * const res = await client.glassdoor.searchCompanies({ query: "starbucks" });
   */
  searchCompanies(
    input: GlassdoorSearchCompaniesInput,
    options?: RequestOptions,
  ): Promise<RunResult<GlassdoorSearchCompaniesData>> {
    return this._core.run("glassdoor.search_companies", input, options);
  }

  /**
   * Iterate every result of Glassdoor Search Companies across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchCompanies(
    input: GlassdoorSearchCompaniesInput,
    options?: RequestOptions,
  ): Paginator<
    GlassdoorSearchCompaniesItem,
    RunResult<GlassdoorSearchCompaniesData>
  > {
    return paginate<
      GlassdoorSearchCompaniesItem,
      RunResult<GlassdoorSearchCompaniesData>
    >(
      this._core,
      "glassdoor.search_companies",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }
}
