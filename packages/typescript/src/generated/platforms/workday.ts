// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for Workday Job (workday.job).
 */
export interface WorkdayJobInput {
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
   * The job posting's link on a Workday careers site, as Workday Jobs returns it in url, for example https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite/job/US-MD-Remote/Senior-Account-Manager-Fed-Health_JR2031265. Links with a language segment such as /en-US/ also work; links on myworkdaysite.com are not supported.
   */
  url: string;
}

/**
 * The `data` payload of Workday Job (workday.job).
 */
export interface WorkdayJobData {
  /**
   * Hiring company or legal entity as the careers site names it, for example "Workday, Inc.", or null when not given.
   */
  company?: string | null;
  /**
   * Country of the primary location, for example "United States of America", or null when not given.
   */
  country?: string | null;
  /**
   * The full job description as plain text, or null when not given.
   */
  description?: string | null;
  /**
   * Employment type, for example full_time, or null when not given.
   */
  employmentType?: string | null;
  /**
   * The job's requisition id on the careers site, for example JR2031265, the same id Workday Jobs returns. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Primary location as the careers site lists it, for example "US, CA, Santa Clara", or null when not given.
   */
  location?: string | null;
  /**
   * Every location the job is open in, primary first, or null when not given.
   */
  locations?: string[] | null;
  /**
   * How long ago the job was posted, as the careers site words it, for example "Posted Today", or null when not given.
   */
  postedText?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) of the day the job was posted (midnight UTC; the careers site gives only the date), or null when not given. Multiply by 1000 for a JS Date in milliseconds.
   */
  postedUtc?: number | null;
  /**
   * Whether the job is remote, or null when the careers site does not say.
   */
  remote?: boolean | null;
  /**
   * Job title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Link to the job posting, where candidates apply. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Workplace arrangement as the careers site words it, for example "Flex", or null when not given.
   */
  workplaceType?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for Workday Jobs (workday.jobs).
 */
export interface WorkdayJobsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; pass it to fetch the next page of jobs.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Jobs per page (1-20, default 20).
   * Range: minimum 1, maximum 20.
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
   * Keep only jobs matching these keywords, for example software. Omit for every open job.
   */
  query?: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * The company's Workday careers site link, for example https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite or https://intel.wd1.myworkdayjobs.com/en-US/External. Links on myworkdaysite.com are not supported.
   */
  url: string;
}

export interface WorkdayJobsItem {
  /**
   * The job's requisition id on the careers site, for example JR2031265. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Location as the careers site lists it, for example "US, CA, Santa Clara", or a count such as "3 Locations" when the job has several.
   */
  location?: string | null;
  /**
   * How long ago the job was posted, as the careers site words it, for example "Posted Today" or "Posted Yesterday".
   */
  postedText?: string | null;
  /**
   * Job title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Link to the job posting, where candidates apply. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Workday Jobs (workday.jobs).
 */
export interface WorkdayJobsData {
  /**
   * Open job postings on the careers site. Populated whenever the provider has data for the entity.
   */
  items: WorkdayJobsItem[];
  /**
   * Opaque cursor for the next page of jobs, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
}

/**
 * Input for Workday Job Web Search (workday.web_search_jobs).
 */
export interface WorkdayWebSearchJobsInput {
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
   * Maximum number of results to return (1-10, default 10). You are billed per result returned, so a lower limit costs less.
   * Range: minimum 1, maximum 10.
   */
  limit?: number;
  /**
   * Optional place to narrow the search: a city, state or country, or 'remote' (e.g. 'Texas'). It is matched as words in the posting, not as a strict filter.
   */
  location?: string;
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
   * Job title or other words to look for in the posting (e.g. 'registered nurse').
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * One Workday job posting: title, company, locations, employment type, posting date and the full description.
 */
export interface WorkdayWebSearchJobsItem {
  /**
   * Hiring company or legal entity as the careers site names it, for example "Workday, Inc.", or null when not given.
   */
  company?: string | null;
  /**
   * Country of the primary location, for example "United States of America", or null when not given.
   */
  country?: string | null;
  /**
   * The full job description as plain text, or null when not given.
   */
  description?: string | null;
  /**
   * Employment type, for example full_time, or null when not given.
   */
  employmentType?: string | null;
  /**
   * The job's requisition id on the careers site, for example JR2031265, the same id Workday Jobs returns. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Primary location as the careers site lists it, for example "US, CA, Santa Clara", or null when not given.
   */
  location?: string | null;
  /**
   * Every location the job is open in, primary first, or null when not given.
   */
  locations?: string[] | null;
  /**
   * How long ago the job was posted, as the careers site words it, for example "Posted Today", or null when not given.
   */
  postedText?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) of the day the job was posted (midnight UTC; the careers site gives only the date), or null when not given. Multiply by 1000 for a JS Date in milliseconds.
   */
  postedUtc?: number | null;
  /**
   * Whether the job is remote, or null when the careers site does not say.
   */
  remote?: boolean | null;
  /**
   * Job title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Link to the job posting, where candidates apply. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Workplace arrangement as the careers site words it, for example "Flex", or null when not given.
   */
  workplaceType?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Workday Job Web Search (workday.web_search_jobs).
 */
export interface WorkdayWebSearchJobsData {
  /**
   * Open jobs that match, in the order the search engine ranks them. Populated whenever the provider has data for the entity.
   */
  items: WorkdayWebSearchJobsItem[];
}

/**
 * Typed methods for the workday platform. Attached to the AnyAPI client as
 * `client.workday`.
 */
export class WorkdayNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Workday Job
   *
   * Fetch one job posting from a company's Workday careers site by its link: title, company, every location, employment type, posting date and the full description.
   *
   * @example
   * const res = await client.workday.job({ url: "https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite/job/US-MD-Remote/Senior-Account-Manager-Fed-Health_JR2031265" });
   */
  job(
    input: WorkdayJobInput,
    options?: RequestOptions,
  ): Promise<RunResult<WorkdayJobData>> {
    return this._core.run("workday.job", input, options);
  }

  /**
   * Workday Jobs
   *
   * List the open job postings on one company's Workday careers site, with title, location, link and how long ago each was posted, up to 20 per page.
   *
   * @example
   * const res = await client.workday.jobs({ url: "https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite", limit: 5, query: "software" });
   */
  jobs(
    input: WorkdayJobsInput,
    options?: RequestOptions,
  ): Promise<RunResult<WorkdayJobsData>> {
    return this._core.run("workday.jobs", input, options);
  }

  /**
   * Iterate every result of Workday Jobs across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterJobs(
    input: WorkdayJobsInput,
    options?: RequestOptions,
  ): Paginator<WorkdayJobsItem, RunResult<WorkdayJobsData>> {
    return paginate<WorkdayJobsItem, RunResult<WorkdayJobsData>>(
      this._core,
      "workday.jobs",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * Workday Job Web Search
   *
   * Search open jobs across all companies that hire through Workday, by keyword and optional place; found through a web search, each job is then read on the company's careers site.
   *
   * @example
   * const res = await client.workday.webSearchJobs({ query: "warehouse supervisor", limit: 3 });
   */
  webSearchJobs(
    input: WorkdayWebSearchJobsInput,
    options?: RequestOptions,
  ): Promise<RunResult<WorkdayWebSearchJobsData>> {
    return this._core.run("workday.web_search_jobs", input, options);
  }
}
