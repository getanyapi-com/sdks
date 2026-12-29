// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for WeChat Account Articles (wechat.account_articles).
 */
export interface WechatAccountArticlesInput {
  /**
   * The Official Account: its original ID starting with gh_ (wechat.article returns it as accountId) or its WeChat ID, e.g. rmrbwx.
   */
  account: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `isOriginal`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on an article that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("digest" | "isOriginal" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface WechatAccountArticlesArticle {
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the article was published. On some sources this is when the post was drafted, which can be earlier than publication for scheduled posts. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Short summary the account wrote for the article; null when the serving source does not report it.
   */
  digest?: string | null;
  /**
   * Message id of the group send the article went out in. Articles sent together share it; position tells them apart. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  id?: string;
  /**
   * URL of the article cover image. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * True when the account marked the article as original content; null when the serving source does not report it.
   */
  isOriginal?: boolean | null;
  /**
   * Position of the article in its group send, 1 for the lead article. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  position?: number;
  /**
   * Article title. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  title?: string;
  /**
   * Link to the article (https, with tracking parameters removed). Pass it to wechat.article or wechat.article_stats.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of WeChat Account Articles (wechat.account_articles).
 */
export interface WechatAccountArticlesData {
  /**
   * One page of the account's articles, newest first. Populated whenever the provider has data for the entity.
   */
  articles: WechatAccountArticlesArticle[];
  /**
   * Opaque cursor for the next page of articles, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  [extra: string]: unknown;
}

/**
 * Input for WeChat Article (wechat.article).
 */
export interface WechatArticleInput {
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
   * Link to one WeChat Official Account article: the short https://mp.weixin.qq.com/s/... link, or the long link carrying __biz, mid, idx and sn. A temporary link copied from search results (with signature and timestamp) may not open.
   */
  url: string;
}

/**
 * The `data` payload of WeChat Article (wechat.article).
 */
export interface WechatArticleData {
  /**
   * Original ID of the publishing Official Account (starts with gh_). Pass it to wechat.account_articles. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  accountId?: string;
  /**
   * Display name of the Official Account that published the article. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  accountName?: string;
  /**
   * Author byline shown on the article, when it has one.
   */
  author?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the article was published. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Short summary the account wrote for the article.
   */
  digest?: string;
  /**
   * URL of the article cover image. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * IP region WeChat shows for the publisher, usually a Chinese province such as 北京.
   */
  ipRegion?: string;
  /**
   * True when the account marked the article as original content.
   */
  isOriginal?: boolean;
  /**
   * Full article text as plain text, without images or formatting. Line breaks may be kept or turned into spaces depending on the source. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  text?: string;
  /**
   * Article title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Link to the article as requested, with tracking parameters removed (the __biz, mid, idx and sn of a long link are kept).
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * Input for WeChat Article Stats (wechat.article_stats).
 */
export interface WechatArticleStatsInput {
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
   * Link to one WeChat Official Account article: the short https://mp.weixin.qq.com/s/... link, or the long link carrying __biz, mid, idx and sn. A temporary link copied from search results (with signature and timestamp) may not open.
   */
  url: string;
}

/**
 * The `data` payload of WeChat Article Stats (wechat.article_stats).
 */
export interface WechatArticleStatsData {
  /**
   * Number of comments. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  comments?: number;
  /**
   * Number of likes (赞). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  likes?: number;
  /**
   * Number of reads. WeChat caps the count it reports at 100001, which it shows as "100k+" (10万+); 100001 means at least that many.
   */
  reads: number;
  /**
   * Number of times the article was saved to favorites. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  saves?: number;
  /**
   * Number of shares. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  shares?: number;
  /**
   * Number of "Wow" / watching marks (在看), WeChat's separate recommend-to-friends button. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  watching?: number;
  [extra: string]: unknown;
}

/**
 * Input for WeChat Article Search (wechat.search).
 */
export interface WechatSearchInput {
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
   * Publication window in days: 0 for any time, 1 for the last day, 7 for the last week, or 180 for the last half year.
   * Default: 0.
   */
  publishedWithin?: number;
  /**
   * Keyword to search for, 1 to 100 characters.
   */
  query: string;
  /**
   * Sort order: relevance, latest (newest first) or hot (most liked first).
   * One of: relevance, latest, hot.
   * Default: relevance.
   */
  sort?: "relevance" | "latest" | "hot";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface WechatSearchArticle {
  /**
   * Display name of the Official Account that published the article. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  accountName?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the article was published. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Snippet of the article text around the match, often cut off; highlighting removed. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  description?: string;
  /**
   * URL of the article thumbnail.
   */
  image?: string;
  /**
   * Article title, with search-match highlighting removed. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  title?: string;
  /**
   * Link to the article (https, with tracking parameters removed). Pass it to wechat.article or wechat.article_stats.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of WeChat Article Search (wechat.search).
 */
export interface WechatSearchData {
  /**
   * One page of matching articles. Results that are not articles (such as account or video cards) are left out, so a page can hold fewer rows than WeChat's page size. Populated whenever the provider has data for the entity.
   */
  articles: WechatSearchArticle[];
  /**
   * Opaque cursor for the next page of results, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  [extra: string]: unknown;
}

/**
 * Typed methods for the wechat platform. Attached to the AnyAPI client as
 * `client.wechat`.
 */
export class WechatNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * WeChat Account Articles
   *
   * List the articles a WeChat Official Account has published, newest first, one page at a time, by its original ID (gh_...) or WeChat ID.
   *
   * @example
   * const res = await client.wechat.accountArticles({ account: "gh_363b924965e9" });
   */
  accountArticles(
    input: WechatAccountArticlesInput,
    options?: RequestOptions,
  ): Promise<RunResult<WechatAccountArticlesData>> {
    return this._core.run("wechat.account_articles", input, options);
  }

  /**
   * Iterate every result of WeChat Account Articles across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterAccountArticles(
    input: WechatAccountArticlesInput,
    options?: RequestOptions,
  ): Paginator<
    WechatAccountArticlesArticle,
    RunResult<WechatAccountArticlesData>
  > {
    return paginate<
      WechatAccountArticlesArticle,
      RunResult<WechatAccountArticlesData>
    >(
      this._core,
      "wechat.account_articles",
      input as unknown as Record<string, unknown>,
      "articles",
      false,
      options,
    );
  }

  /**
   * WeChat Article
   *
   * Read one WeChat Official Account article by its link: title, account, author, summary, cover image, publish time, full text, IP region and original-content flag.
   *
   * @example
   * const res = await client.wechat.article({ url: "https://mp.weixin.qq.com/s/TSNQKkRpN1qbKsT7BvzqIw" });
   */
  article(
    input: WechatArticleInput,
    options?: RequestOptions,
  ): Promise<RunResult<WechatArticleData>> {
    return this._core.run("wechat.article", input, options);
  }

  /**
   * WeChat Article Stats
   *
   * Get the engagement counts of one WeChat Official Account article by its link: reads, likes, watching, shares, saves and comments.
   *
   * @example
   * const res = await client.wechat.articleStats({ url: "https://mp.weixin.qq.com/s/TSNQKkRpN1qbKsT7BvzqIw" });
   */
  articleStats(
    input: WechatArticleStatsInput,
    options?: RequestOptions,
  ): Promise<RunResult<WechatArticleStatsData>> {
    return this._core.run("wechat.article_stats", input, options);
  }

  /**
   * WeChat Article Search
   *
   * Search WeChat Official Account articles by keyword, sorted by relevance, newest or most liked, optionally limited to a recent time window, one page at a time.
   *
   * @example
   * const res = await client.wechat.search({ query: "人民日报" });
   */
  search(
    input: WechatSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<WechatSearchData>> {
    return this._core.run("wechat.search", input, options);
  }

  /**
   * Iterate every result of WeChat Article Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearch(
    input: WechatSearchInput,
    options?: RequestOptions,
  ): Paginator<WechatSearchArticle, RunResult<WechatSearchData>> {
    return paginate<WechatSearchArticle, RunResult<WechatSearchData>>(
      this._core,
      "wechat.search",
      input as unknown as Record<string, unknown>,
      "articles",
      false,
      options,
    );
  }
}
