// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Prefer sources whose typical response time (median over the trailing 30 days, as published on this endpoint's lane health) is under this many milliseconds; among those, the cheapest serves. This can raise your price: when the cheapest source misses the target, a faster and dearer one serves, and you are quoted and charged its price. If no source is that fast the request is still served, by whichever source offers the best speed for its price - it is never refused for being slow. Sources we have not timed are tried last. This is a preference, not a guarantee: the median describes past requests and is not a ceiling on this one, and it excludes any wait this request itself asks for. On a paginated walk it applies to the first page only: later pages stay with the source that page chose, at the price it was quoted.
   * Range: minimum 1.
   */
  preferLatencyUnderMs?: number;
  /**
   * Keep only jobs matching these keywords, for example software. Omit for every open job.
   */
  query?: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is refused with no charge, so omit `source` to be served by another. On a paginated walk, later pages must include the source that served page one, or omit `source`.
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
 * Typed methods for the workday platform. Attached to the AnyAPI client as
 * `client.workday`.
 */
export class WorkdayNamespace {
  constructor(private readonly _core: ClientCore) {}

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
}
