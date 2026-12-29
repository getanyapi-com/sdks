// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for Naver Blog Search (naver.blog_search).
 */
export interface NaverBlogSearchInput {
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
   * Maximum number of title-enriched posts to return, from 1 to 5 (default 5).
   * Range: minimum 1, maximum 5.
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
   * Keyword phrase to search across Naver blogs.
   */
  query: string;
  /**
   * Order posts by Naver relevance or newest publication date (default relevance).
   * One of: relevance, recent.
   */
  sort?: "relevance" | "recent";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface NaverBlogSearchItem {
  /**
   * Blogger display name.
   */
  bloggerName: string;
  /**
   * Public root URL for the blog that published the post.
   * Format: uri.
   */
  bloggerUrl: string;
  /**
   * Publication date as a UTC epoch timestamp in seconds.
   */
  createdUtc: number;
  /**
   * Search-result excerpt from the post.
   */
  description: string;
  /**
   * Two-letter language code Naver detected for the post text.
   */
  language?: string;
  /**
   * One-based rank within this result page.
   * Range: minimum 1.
   */
  rank: number;
  /**
   * Blog post title.
   */
  title: string;
  /**
   * Public blog post URL.
   * Format: uri.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Naver Blog Search (naver.blog_search).
 */
export interface NaverBlogSearchData {
  /**
   * Blog posts in Naver's requested search order. Populated whenever the provider has data for the entity.
   */
  items: NaverBlogSearchItem[];
  /**
   * Opaque cursor for the next page, or an empty string when no next page is available.
   */
  nextCursor: string | null;
  /**
   * Naver's reported number of matching blog posts.
   * Range: minimum 0.
   */
  total: number;
}

/**
 * Input for Naver News (naver.news).
 */
export interface NaverNewsInput {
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
   * Which page of 10 articles to return, from 1 to 40. Each page is billed as one request.
   * Range: minimum 1, maximum 40.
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
   * The Naver News search query, usually in Korean, e.g. 삼성전자.
   */
  query: string;
  /**
   * Order of the articles: relevance, Naver's own ranking, the only one a source offers.
   * One of: relevance.
   * Default: relevance.
   */
  sort?: "relevance";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface NaverNewsItem {
  /**
   * Publication date at day precision (Naver shows the day, or an age such as 12시간 전), so the time of day is not known. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number | null;
  /**
   * Article thumbnail served from Naver's image proxy. The query string carries the image identity, so it is kept. null when the article has none.
   */
  image?: string | null;
  /**
   * 1-based rank of the article on this page. Populated whenever the provider has data for the entity.
   */
  position: number;
  /**
   * Article excerpt Naver shows, null when it shows none. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  snippet?: string | null;
  /**
   * Publisher name, e.g. 연합뉴스. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  source?: string | null;
  /**
   * Article headline. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Article URL on the publisher's site, with trailing utm_* tracking parameters removed. Query parameters a publisher needs to open the article are kept. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Naver News (naver.news).
 */
export interface NaverNewsData {
  /**
   * Articles in the requested order. Populated whenever the provider has data for the entity.
   */
  items: NaverNewsItem[];
  /**
   * The query Naver News searched.
   */
  query: string;
}

/**
 * Input for Naver Search (naver.search).
 */
export interface NaverSearchInput {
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
   * Which page of 15 web results to return, from 1 to 40. Each page is billed as one request.
   * Range: minimum 1, maximum 40.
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
   * The Naver search query, usually in Korean, e.g. 삼성전자.
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface NaverSearchItem {
  /**
   * The URL as Naver displays it under the title, e.g. www.samsung.com.
   */
  displayUrl?: string | null;
  /**
   * Host of the result URL without a leading www., e.g. samsung.com.
   */
  domain?: string | null;
  /**
   * Site icon or thumbnail Naver shows beside the result, served from Naver's image proxy. The query string carries the image identity, so it is kept. null when Naver shows none.
   */
  image?: string | null;
  /**
   * 1-based rank of the result on this page; every page starts again at 1. Populated whenever the provider has data for the entity.
   */
  position: number;
  /**
   * Site name Naver shows beside the result, e.g. 나무위키.
   */
  siteName?: string | null;
  /**
   * Text excerpt Naver shows under the result, null when it shows none. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  snippet?: string | null;
  /**
   * Result title as Naver shows it. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Destination URL of the result. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Naver Search (naver.search).
 */
export interface NaverSearchData {
  /**
   * Web results in Naver's ranked order. Populated whenever the provider has data for the entity.
   */
  items: NaverSearchItem[];
  /**
   * The query Naver searched.
   */
  query: string;
}

/**
 * Typed methods for the naver platform. Attached to the AnyAPI client as
 * `client.naver`.
 */
export class NaverNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Naver Blog Search
   *
   * Search up to five enriched Naver blog results by keyword with stable cursor pagination: result rank, title, excerpt, post and blogger URLs, blogger name, publish time, and Naver's total match count.
   *
   * @example
   * const res = await client.naver.blogSearch({ query: "제주도 맛집", limit: 5, sort: "relevance" });
   */
  blogSearch(
    input: NaverBlogSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<NaverBlogSearchData>> {
    return this._core.run("naver.blog_search", input, options);
  }

  /**
   * Iterate every result of Naver Blog Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterBlogSearch(
    input: NaverBlogSearchInput,
    options?: RequestOptions,
  ): Paginator<NaverBlogSearchItem, RunResult<NaverBlogSearchData>> {
    return paginate<NaverBlogSearchItem, RunResult<NaverBlogSearchData>>(
      this._core,
      "naver.blog_search",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * Naver News
   *
   * Search Naver News, Korea's leading news search, and get the matching articles (headline, article URL, snippet, publisher, publish date, thumbnail) as clean JSON, 10 per page, by relevance or newest first. Page through deeper results with page.
   *
   * @example
   * const res = await client.naver.news({ query: "삼성전자", page: 1 });
   */
  news(
    input: NaverNewsInput,
    options?: RequestOptions,
  ): Promise<RunResult<NaverNewsData>> {
    return this._core.run("naver.news", input, options);
  }

  /**
   * Naver Search
   *
   * Run a Naver web search, Korea's leading search engine, and get the ranked web results (position, title, URL, snippet, display URL, domain, site name, site icon) as clean JSON, 15 per page. Page through deeper results with page.
   *
   * @example
   * const res = await client.naver.search({ query: "삼성전자", page: 1 });
   */
  search(
    input: NaverSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<NaverSearchData>> {
    return this._core.run("naver.search", input, options);
  }
}
