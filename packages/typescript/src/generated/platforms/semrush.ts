// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for Semrush Keyword Research (semrush.keywords).
 */
export interface SemrushKeywordsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Two-letter Semrush regional database that scopes the metrics (e.g. us, uk, de).
   * Default: us.
   */
  database?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * The search term to research (e.g. "best running shoes").
   */
  keyword: string;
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

export interface SemrushKeywordsItem {
  /**
   * Paid-search competition density, 0 to 1, or null when Semrush has no data for the keyword.
   */
  competition?: number | null;
  /**
   * Average cost per click in USD, or null when Semrush has no data for the keyword.
   */
  cpcUsd?: number | null;
  /**
   * Two-letter Semrush regional database the metrics are scoped to.
   */
  database?: string;
  /**
   * Search-intent labels for the keyword (e.g. commercial, informational). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  intents?: string[];
  /**
   * The researched search term. Populated whenever the provider has data for the entity.
   */
  keyword: string;
  /**
   * Semrush Keyword Difficulty, 0 to 100, or null when Semrush has no data for the keyword.
   */
  keywordDifficulty?: number | null;
  /**
   * Number of organic results Google returns for the keyword, or null when Semrush has no data for the keyword.
   */
  organicResultsCount?: number | null;
  /**
   * Question-phrased keyword variations with their own volume and difficulty. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  questions?: SemrushKeywordsQuestion[];
  /**
   * Median number of referring domains across the ranking pages, or null when Semrush has no data for the keyword.
   */
  referringDomainsMedian?: number | null;
  /**
   * Related keyword suggestions with their own volume and difficulty. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  relatedKeywords?: SemrushKeywordsRelatedKeyword[];
  /**
   * Average monthly search volume in the selected database, or null when Semrush has no data for the keyword.
   */
  searchVolume?: number | null;
  [extra: string]: unknown;
}

export interface SemrushKeywordsQuestion {
  /**
   * The question keyword.
   */
  keyword: string;
  /**
   * Semrush Keyword Difficulty for the question keyword, 0 to 100, or null when Semrush has no data for the keyword.
   */
  keywordDifficulty?: number | null;
  /**
   * Average monthly search volume for the question keyword, or null when Semrush has no data for the keyword.
   */
  searchVolume?: number | null;
  [extra: string]: unknown;
}

export interface SemrushKeywordsRelatedKeyword {
  /**
   * The related keyword.
   */
  keyword: string;
  /**
   * Semrush Keyword Difficulty for the related keyword, 0 to 100, or null when Semrush has no data for the keyword.
   */
  keywordDifficulty?: number | null;
  /**
   * Average monthly search volume for the related keyword, or null when Semrush has no data for the keyword.
   */
  searchVolume?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Semrush Keyword Research (semrush.keywords).
 */
export interface SemrushKeywordsData {
  /**
   * Keyword-research records: search volume, CPC, competition, keyword difficulty, plus related keywords and question keywords for the researched term. Populated whenever the provider has data for the entity.
   */
  items: SemrushKeywordsItem[];
}

/**
 * Input for Semrush Domain Overview (semrush.overview).
 */
export interface SemrushOverviewInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Two-letter Semrush regional database that scopes the metrics (e.g. us, uk, de).
   * Default: us.
   */
  database?: string;
  /**
   * The domain to analyze (e.g. ahrefs.com).
   */
  domain: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Add Moz Domain Authority and Spam Score to the response.
   * Default: false.
   */
  includeMoz?: boolean;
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

export interface SemrushOverviewItem {
  /**
   * Semrush AI visibility metric for the domain.
   */
  aiVisibility?: number;
  /**
   * Semrush Authority Score, 0-100.
   */
  authorityScore?: number;
  /**
   * Total number of backlinks pointing at the domain.
   */
  backlinks?: number;
  /**
   * Two-letter Semrush regional database the metrics are scoped to.
   */
  database?: string;
  /**
   * The analyzed domain. Populated whenever the provider has data for the entity.
   */
  domain: string;
  /**
   * Number of dofollow backlinks.
   */
  followBacklinks?: number;
  /**
   * Moz Domain Authority, 0-100, or null when includeMoz is false or Moz has no data for the domain.
   */
  mozDomainAuthority?: number | null;
  /**
   * Moz Spam Score as a percentage string, or null when includeMoz is false or Moz has no data for the domain.
   */
  mozSpamScore?: string | null;
  /**
   * Number of nofollow backlinks.
   */
  nofollowBacklinks?: number;
  /**
   * Number of keywords the domain ranks for organically.
   */
  organicKeywords?: number;
  /**
   * Estimated monthly organic search traffic.
   */
  organicTraffic?: number;
  /**
   * Estimated USD value of the organic traffic.
   */
  organicTrafficCostUsd?: number;
  /**
   * Number of keywords the domain bids on.
   */
  paidKeywords?: number;
  /**
   * Estimated monthly paid search traffic.
   */
  paidTraffic?: number;
  /**
   * Estimated USD value of the paid traffic.
   */
  paidTrafficCostUsd?: number;
  /**
   * Number of unique domains linking to the domain.
   */
  referringDomains?: number;
  /**
   * Two-letter code of the country sending the most traffic.
   */
  topCountry?: string;
  /**
   * Estimated monthly traffic from the top country.
   */
  topCountryTraffic?: number;
  /**
   * The domain's top organic keywords with position, volume, and value. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  topKeywords?: SemrushOverviewTopKeyword[];
  /**
   * Estimated total monthly traffic across organic and paid.
   */
  totalTraffic?: number;
  [extra: string]: unknown;
}

export interface SemrushOverviewTopKeyword {
  /**
   * Average cost per click in USD.
   */
  cpcUsd?: number;
  /**
   * Search intents associated with the keyword.
   */
  intents?: string[];
  /**
   * The organic keyword.
   */
  keyword: string;
  /**
   * Semrush Keyword Difficulty, 0-100.
   */
  keywordDifficulty?: number;
  /**
   * Current SERP position for this keyword.
   */
  position?: number;
  /**
   * Monthly search volume for this keyword.
   */
  searchVolume?: number;
  /**
   * Estimated monthly traffic this keyword drives to the domain.
   */
  traffic?: number;
  /**
   * The ranking URL on the domain.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Semrush Domain Overview (semrush.overview).
 */
export interface SemrushOverviewData {
  /**
   * Domain overview records: Authority Score, organic and paid traffic, keyword and backlink counts, top country, and the domain's top organic keywords. Populated whenever the provider has data for the entity.
   */
  items: SemrushOverviewItem[];
}

/**
 * Typed methods for the semrush platform. Attached to the AnyAPI client as
 * `client.semrush`.
 */
export class SemrushNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Semrush Keyword Research
   *
   * Semrush keyword research for any term: monthly search volume, CPC, competition, keyword difficulty, plus related keywords and question keywords.
   *
   * @example
   * const res = await client.semrush.keywords({ keyword: "best running shoes", database: "us" });
   */
  keywords(
    input: SemrushKeywordsInput,
    options?: RequestOptions,
  ): Promise<RunResult<SemrushKeywordsData>> {
    return this._core.run("semrush.keywords", input, options);
  }

  /**
   * Semrush Domain Overview
   *
   * a Semrush SEO overview for any domain: Authority Score, organic and paid traffic, keyword and backlink counts, top country, and the domain's top organic keywords.
   *
   * @example
   * const res = await client.semrush.overview({ domain: "ahrefs.com", database: "us" });
   */
  overview(
    input: SemrushOverviewInput,
    options?: RequestOptions,
  ): Promise<RunResult<SemrushOverviewData>> {
    return this._core.run("semrush.overview", input, options);
  }
}
