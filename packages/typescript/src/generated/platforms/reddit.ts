// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for Reddit Avatar (reddit.avatar).
 */
export interface RedditAvatarInput {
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
   * Reddit username, without the u/ prefix. Example: "spez".
   */
  username: string;
}

/**
 * The `data` payload of Reddit Avatar (reddit.avatar).
 */
export interface RedditAvatarData {
  /**
   * URL of the profile avatar image, with sizing and signing query params stripped. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  avatarUrl?: string;
  /**
   * Karma earned from comments. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  commentKarma?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Reddit account ID (base-36, without the t2_ prefix). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Total karma across the account, as Reddit reports it. The postKarma and commentKarma fields below are the split it is composed of. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  karma?: number;
  /**
   * Karma earned from posts. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  postKarma?: number;
  /**
   * Absolute reddit.com URL of the profile page. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  profileUrl?: string;
  /**
   * Account username, without the u/ prefix. Populated whenever the provider has data for the entity.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * Input for Reddit Comment (reddit.comment).
 */
export interface RedditCommentInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `parentId`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("parentId" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Reddit comment permalink, e.g. "https://www.reddit.com/r/pics/comments/1xwxo1e/comment/19sogasefdc5g/".
   */
  url: string;
}

/**
 * The `data` payload of Reddit Comment (reddit.comment).
 */
export interface RedditCommentData {
  /**
   * Commenter's username. Null or [deleted] when the account is gone. Populated whenever the provider has data for the entity.
   */
  author: string | null;
  /**
   * Comment text. Populated whenever the provider has data for the entity.
   */
  body: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number | null;
  /**
   * Comment ID (without the t1_ prefix). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * ID of the comment this one replies to; null for a top-level comment or when this source does not report it.
   */
  parentId?: string | null;
  /**
   * ID of the post the comment is on (without t3_). Null when this source does not report it.
   */
  postId?: string | null;
  /**
   * Title of the post the comment is on. Null when this source does not report it.
   */
  postTitle?: string | null;
  /**
   * Score (upvotes minus downvotes) as Reddit shows it.
   */
  score?: number | null;
  /**
   * Subreddit name, without r/.
   */
  subreddit?: string | null;
  /**
   * The comment's permalink. Null when this source does not report it.
   */
  url?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for Reddit Comment Replies (reddit.comment_replies).
 */
export interface RedditCommentRepliesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * nextCursor from a previous response, for the rest of the replies.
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
  /**
   * Reddit comment permalink, e.g. "https://www.reddit.com/r/IAmA/comments/z1c9z/comment/c60qyyu/". The classic form with the post's title slug (/comments/<post>/<slug>/<comment>/) works too.
   */
  url: string;
}

export interface RedditCommentRepliesReplie {
  /**
   * Commenter's username. Null or [deleted] when the account is gone. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  author?: string | null;
  /**
   * Comment text. Populated whenever the provider has data for the entity.
   */
  body: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number | null;
  /**
   * How deep the reply sits under the requested comment: 1 for a direct reply, 2 for a reply to one, and so on.
   */
  depth?: number | null;
  /**
   * Comment ID (without the t1_ prefix). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * ID of the comment this one replies to: the requested comment for a direct reply.
   */
  parentId?: string | null;
  /**
   * Score (upvotes minus downvotes) as Reddit shows it.
   */
  score?: number | null;
  /**
   * The comment's permalink. Null when this source does not report it.
   */
  url?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Reddit Comment Replies (reddit.comment_replies).
 */
export interface RedditCommentRepliesData {
  /**
   * Opaque cursor for the rest of the replies, or null when every reply under the comment has been returned. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
  /**
   * Every reply under the comment, breadth first: the comment's direct replies in Reddit's order, then their replies, and so on down. An empty list means the comment has no replies. Populated whenever the provider has data for the entity.
   */
  replies: RedditCommentRepliesReplie[];
}

/**
 * Input for Reddit Popular Feeds (reddit.popular_posts).
 */
export interface RedditPopularPostsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Which Reddit feed: popular (r/popular), the only one served.
   * One of: popular.
   * Default: popular.
   */
  feed?: "popular";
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
   * Sort order, as on Reddit: hot (the default), new, top, rising or controversial.
   * One of: hot, new, top, rising, controversial.
   * Default: hot.
   */
  sort?: "hot" | "new" | "top" | "rising" | "controversial";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Time window for top and controversial: hour, day, week, month, year or all.
   * One of: hour, day, week, month, year, all.
   */
  timeframe?: "hour" | "day" | "week" | "month" | "year" | "all";
}

export interface RedditPopularPostsPost {
  /**
   * Poster's username. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  author?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number | null;
  /**
   * Post ID (without the t3_ prefix). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Comment count.
   */
  numComments?: number | null;
  /**
   * Path of the post on reddit.com, e.g. /r/comics/comments/1yf88d5/not_like_this/. Populated whenever the provider has data for the entity.
   */
  permalink: string;
  /**
   * Score as Reddit shows it.
   */
  score?: number | null;
  /**
   * Text of a text post. Null or empty for a link, image or video post.
   */
  selftext?: string | null;
  /**
   * Subreddit name, without r/. Populated whenever the provider has data for the entity.
   */
  subreddit: string;
  /**
   * Post title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * The link the post points to: the external page, image or video, or the post itself for a text post.
   */
  url?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Reddit Popular Feeds (reddit.popular_posts).
 */
export interface RedditPopularPostsData {
  /**
   * Cursor for the next page; pass it back as cursor. Null when there are no more results.
   */
  nextCursor?: string | null;
  /**
   * One page of posts, about 25, in the feed's order. Populated whenever the provider has data for the entity.
   */
  posts: RedditPopularPostsPost[];
}

/**
 * Input for Reddit Post (reddit.post).
 */
export interface RedditPostInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Reddit post ID, as reddit.search_comments and reddit.search return it in postId or id, with or without the t3_ prefix, e.g. "z1c9z". Use it when you have the ID and no URL. Send url or id.
   */
  id?: string;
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
   * Subreddit the post is in, without r/, e.g. "IAmA". Optional, used only with id.
   */
  subreddit?: string;
  /**
   * Reddit post URL on reddit.com, e.g. "https://www.reddit.com/r/IAmA/comments/z1c9z/i_am_barack_obama_president_of_the_united_states/". The /r/<subreddit>/comments/<id>/, /user/<name>/comments/<id>/, /comments/<id>/ and /gallery/<id> forms are accepted. Any other link, such as a share link or a link to another site, is refused as invalid input, with no charge.
   */
  url?: string;
}

/**
 * The `data` payload of Reddit Post (reddit.post).
 */
export interface RedditPostData {
  /**
   * Author username, without the u/ prefix. Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * Reddit account ID of the author, without the t2_ prefix.
   */
  authorId?: string;
  /**
   * The post's own body text (selftext), as Markdown. Empty for link posts, which carry no body. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  body?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number;
  /**
   * Domain the post links to, for example "self.IAmA" for a text post.
   */
  domain?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) of the last edit. Multiply by 1000 for a JS Date in milliseconds.
   */
  editedUtc?: number;
  /**
   * Reddit post ID (base-36, without the t3_ prefix). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Preview image for the post, when Reddit generated one. Reddit signs this URL and it is time-limited, so fetch it promptly rather than storing it; the query string carries the signature and must be kept intact. Empty when the post has no preview image.
   */
  image?: string;
  /**
   * True when Reddit has archived the thread, which blocks new comments and votes. Archiving is a per-community setting, so an old thread is not necessarily archived. Absent when the source that served this request does not report it, which means unknown rather than false.
   */
  isArchived?: boolean;
  /**
   * True when a moderator has locked the thread, which blocks new comments. Absent when the source that served this request does not report it, which means unknown rather than false.
   */
  isLocked?: boolean;
  /**
   * True when the post is marked NSFW (over 18).
   */
  isNsfw?: boolean;
  /**
   * Total number of comments on the post.
   */
  numComments: number;
  /**
   * Canonical reddit.com thread path for the post (e.g. "/r/golang/comments/abc123/..."). Differs from url, which is the destination link. Empty if the upstream omits it. Populated whenever the provider has data for the entity.
   */
  permalink: string;
  /**
   * Net score (upvotes minus downvotes) at fetch time.
   */
  score: number;
  /**
   * Subreddit name, without the r/ prefix. Populated whenever the provider has data for the entity.
   */
  subreddit: string;
  /**
   * Post title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Fraction of votes that are upvotes, between 0 and 1. Zero when the upstream does not report it.
   */
  upvoteRatio?: number;
  /**
   * The post's destination link: the external URL for a link post, the media URL for an image, gallery or video post, or the thread URL for a text post. On a crosspost it is the thread of the original post or the crosspost's own. A text post that also carries an image may give either its thread URL or the image URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * Input for Reddit Post Comments (reddit.post_comments).
 */
export interface RedditPostCommentsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Cursor from a previous response for more comments.
   */
  cursor?: string;
  /**
   * Reddit post ID, as reddit.search_comments and reddit.search return it in postId or id, with or without the t3_ prefix, e.g. "z1c9z". Use it when you have the ID and no URL. Send url or id.
   */
  id?: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `media`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    | "authorAvatar"
    | "authorId"
    | "editedUtc"
    | "media"
    | "post"
    | "type"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Subreddit the post is in, without r/, e.g. "IAmA". Optional, used only with id.
   */
  subreddit?: string;
  /**
   * Full Reddit post URL on reddit.com. A gallery link (https://www.reddit.com/gallery/<id>) is read as the post it belongs to, and a relative permalink (/r/<subreddit>/comments/<id>/...) as the same path on https://www.reddit.com.
   */
  url?: string;
}

export interface RedditPostCommentsComment {
  /**
   * Commenter username, without the u/ prefix. Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * Avatar image of the commenter. Absent when the source that served this request does not report it.
   * Format: uri.
   */
  authorAvatar?: string;
  /**
   * Reddit account ID of the commenter, without the t2_ prefix. Absent when the source that served this request does not report it.
   */
  authorId?: string;
  /**
   * Comment text, as Markdown. Populated whenever the provider has data for the entity.
   */
  body: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number;
  /**
   * UTC epoch timestamp in seconds (Unix time) of the comment's last edit. Multiply by 1000 for a JS Date in milliseconds. Absent when the comment was never edited or the source that served this request does not report it.
   */
  editedUtc?: number;
  /**
   * Reddit comment ID (base-36, without the t1_ prefix). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * ID of the comment this one replies to (base-36, without the t1_ prefix). Empty for a top-level comment that replies to the post itself.
   */
  parentId?: string;
  /**
   * Net score (upvotes minus downvotes) on the comment at fetch time.
   */
  score?: number;
  /**
   * Permalink to the comment on reddit.com. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

export interface RedditPostCommentsMedia {
  height?: number;
  /**
   * One of photo, video, or gif.
   */
  type: string;
  /**
   * Image URL. For a video or GIF this is the poster/thumbnail frame.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Reddit Post Comments (reddit.post_comments).
 */
export interface RedditPostCommentsData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  comments: RedditPostCommentsComment[];
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none; null when the serving source does not report attachments.
   */
  media?: RedditPostCommentsMedia[] | null;
  /**
   * Opaque cursor for the next page of comments, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * The post these comments belong to. Each member is absent when the source that served this request does not report it; null when the source reports none of the post.
   */
  post?: {
    /**
     * Author username, without the u/ prefix.
     */
    author?: string;
    /**
     * Reddit post ID (base-36, without the t3_ prefix).
     */
    id?: string;
    /**
     * Total number of comments on the post.
     */
    numComments?: number;
    /**
     * Net score (upvotes minus downvotes) at fetch time.
     */
    score?: number;
    /**
     * Post title.
     */
    title?: string;
    /**
     * The post's thread on reddit.com.
     * Format: uri.
     */
    url?: string;
  } | null;
}

/**
 * Input for Reddit Post Transcript (reddit.post_transcript).
 */
export interface RedditPostTranscriptInput {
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
   * Optional two-letter language code (defaults to en).
   */
  language?: string;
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
   * Reddit post URL or direct v.redd.it video URL to transcribe.
   */
  url: string;
}

/**
 * The `data` payload of Reddit Post Transcript (reddit.post_transcript).
 */
export interface RedditPostTranscriptData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  language: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  postId: string;
  transcript: string;
  transcriptNotAvailable: boolean;
  /**
   * Canonical URL of the post the transcript belongs to.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * Input for Reddit Profile (reddit.profile).
 */
export interface RedditProfileInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `verified`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("verified" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Reddit username, without the u/ prefix. Example: "spez".
   */
  username: string;
}

/**
 * The `data` payload of Reddit Profile (reddit.profile).
 */
export interface RedditProfileData {
  /**
   * URL of the profile avatar image, with sizing and signing query params stripped. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  avatarUrl?: string;
  /**
   * Public profile description text. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  bio?: string;
  /**
   * Karma earned from comments. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  commentKarma?: number;
  /**
   * Number of comments the account has contributed. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  comments?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Profile display title. Reddit defaults it to the username when the account has not set one. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  displayName?: string;
  /**
   * True when the account belongs to a Reddit employee.
   */
  employee?: boolean;
  /**
   * Number of profile subscribers. Reddit reports 0 for accounts that do not expose a follower count.
   */
  followers?: number;
  /**
   * Reddit account ID (base-36, without the t2_ prefix). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Total karma across the account, as Reddit reports it. The postKarma and commentKarma fields below are the split it is composed of. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  karma?: number;
  /**
   * True when the profile is marked NSFW (over 18).
   */
  nsfw?: boolean;
  /**
   * Karma earned from posts. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  postKarma?: number;
  /**
   * Number of posts the account has contributed. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  posts?: number;
  /**
   * Absolute reddit.com URL of the profile page. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  profileUrl?: string;
  /**
   * Number of trophies unlocked in the account's trophy case. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  trophies?: number;
  /**
   * Account username, without the u/ prefix. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * True when the account is verified by Reddit. Null when the serving source does not report it.
   */
  verified?: boolean | null;
  [extra: string]: unknown;
}

/**
 * Input for Reddit Search (reddit.search).
 */
export interface RedditSearchInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; pass it to fetch the next page of results. Include `nextCursor` in requireFields on the first request to make sure a source that supports pagination serves it.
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
   * Free-text search across all of Reddit. The words are searched exactly as given: Reddit's default spelling correction is not applied. Reddit's field operators are supported inside the string: subreddit:<name> to scope to one subreddit, author:<user>, title:<text>, selftext:<text>, self:yes|no, nsfw:yes|no, and boolean AND/OR/NOT. To restrict to a single subreddit you can use subreddit:<name> here, or use the reddit.subreddit_posts SKU for a plain subreddit listing.
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `nextCursor` or `media`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Name `nextCursor` only if you will fetch more than the first page: when you leave it out, a cheaper source that cannot paginate may serve the request, and its nextCursor is null, so there is no next page to ask for. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    | "authorAvatar"
    | "editedUtc"
    | "flair"
    | "isArchived"
    | "isLocked"
    | "language"
    | "media"
    | "nextCursor"
    | "subredditSubscribers"
    | "upvoteRatio"
    | (string & {})
  )[];
  /**
   * Result sort order.
   * One of: relevance, hot, top, new, comments.
   */
  sort?: "relevance" | "hot" | "top" | "new" | "comments";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Time window for results.
   * One of: hour, day, week, month, year, all.
   */
  timeframe?: "hour" | "day" | "week" | "month" | "year" | "all";
}

export interface RedditSearchPost {
  /**
   * Author username, without the u/ prefix. Empty when the upstream omits it.
   */
  author: string;
  /**
   * Avatar image of the post's author. Absent when the source that served this request does not report it.
   * Format: uri.
   */
  authorAvatar?: string;
  /**
   * Reddit account ID of the author, without the t2_ prefix.
   */
  authorId?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number;
  /**
   * UTC epoch timestamp in seconds (Unix time) of the post's last edit. Multiply by 1000 for a JS Date in milliseconds. Absent when the post was never edited or the source that served this request does not report it.
   */
  editedUtc?: number;
  /**
   * The post's flair label as the community shows it, for example "Discussion". A flair with an emoji carries the emoji's code, as in ":hardware: Need Help!". Absent when the post has no flair or the source that served this request does not report it.
   */
  flair?: string;
  /**
   * Reddit post ID (base-36, without the t3_ prefix). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * True when Reddit has archived the thread, which blocks new comments and votes. Archiving is a per-community setting, so an old thread is not necessarily archived. Absent when the source that served this request does not report it, which means unknown rather than false.
   */
  isArchived?: boolean;
  /**
   * True when a moderator has locked the thread, which blocks new comments. Absent when the source that served this request does not report it, which means unknown rather than false.
   */
  isLocked?: boolean;
  /**
   * Language code Reddit detected for the post, for example "en". Absent when the source that served this request does not report it.
   */
  language?: string;
  /**
   * Photo, video, and GIF attachments on the post: one photo per gallery image, at full size where the source gives it, and a video's playable file in videoUrl. Empty when the post has none.
   */
  media?: RedditSearchMedia[];
  /**
   * Whether the post is marked not-safe-for-work.
   */
  nsfw?: boolean;
  /**
   * Total number of comments on the post.
   */
  numComments: number;
  /**
   * Canonical reddit.com thread path for the post (e.g. "/r/golang/comments/abc123/..."). Differs from url, which is the destination link. Empty if the upstream omits it. Populated whenever the provider has data for the entity.
   */
  permalink: string;
  /**
   * Net score (upvotes minus downvotes) at fetch time.
   */
  score: number;
  /**
   * Body text the author wrote: Reddit Markdown, or plain text with the formatting lost, depending on the source. A link, image, video or gallery post can carry body text too. Empty when the post has none, and on a crosspost, which has no body of its own; some sources return it empty on every post that is not a text post, and some give a crosspost the original post's body.
   */
  selftext?: string;
  /**
   * Subreddit name, without the r/ prefix. Populated whenever the provider has data for the entity.
   */
  subreddit: string;
  /**
   * Number of members of the subreddit the post is in, at fetch time. Absent when the source that served this request does not report it.
   */
  subredditSubscribers?: number;
  /**
   * Post title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Share of votes on the post that are upvotes, between 0 and 1. Absent when the source that served this request does not report it.
   */
  upvoteRatio?: number;
  /**
   * The post's destination link: the external URL for a link post, the media URL for an image, gallery or video post, or the thread URL for a text post. On a crosspost a source may give the original post's destination, its thread, its media file or its gallery page. Some sources give a video post's thread URL instead of its v.redd.it link. A text post that also carries an image may give either its thread URL or the image URL. permalink always holds this post's own thread. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

export interface RedditSearchMedia {
  /**
   * Length of a video item in seconds. Absent on photos and GIFs, and when the source that served this request does not report it.
   */
  durationSeconds?: number;
  height?: number;
  /**
   * One of photo, video, or gif.
   */
  type: string;
  /**
   * Image URL. For a video or GIF this is the poster/thumbnail frame.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Reddit Search (reddit.search).
 */
export interface RedditSearchData {
  /**
   * Opaque cursor for the next page of posts. Pass it back as cursor to continue. Null when there are no more results, or when the serving source cannot page; add nextCursor to requireFields on the first request to be served by a source that can.
   */
  nextCursor: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  posts: RedditSearchPost[];
}

/**
 * Input for Reddit Comment Search (reddit.search_comments).
 */
export interface RedditSearchCommentsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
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
   * Words to search for in comments, e.g. "coffee".
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface RedditSearchCommentsComment {
  /**
   * Commenter's username. Null or [deleted] when the account is gone. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  author?: string | null;
  /**
   * Comment text: Reddit Markdown, or plain text with the formatting lost, depending on the source. Populated whenever the provider has data for the entity.
   */
  body: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number | null;
  /**
   * Comment ID (without the t1_ prefix). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * ID of the post the comment is on (without t3_). Null when this source does not report it.
   */
  postId?: string | null;
  /**
   * Title of the post the comment is on. Null when this source does not report it.
   */
  postTitle?: string | null;
  /**
   * Link to the post the comment is on, with its subreddit, ready to pass as url to reddit.post or reddit.post_comments. Null when this source does not report it.
   */
  postUrl?: string | null;
  /**
   * Score (upvotes minus downvotes) as Reddit shows it.
   */
  score?: number | null;
  /**
   * Subreddit name, without r/.
   */
  subreddit?: string | null;
  /**
   * The comment's permalink. Null when this source does not report it.
   */
  url?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Reddit Comment Search (reddit.search_comments).
 */
export interface RedditSearchCommentsData {
  /**
   * One page of matching comments, best match first. Populated whenever the provider has data for the entity.
   */
  comments: RedditSearchCommentsComment[];
  /**
   * Cursor for the next page; pass it back as cursor. Null when there are no more results.
   */
  nextCursor?: string | null;
}

/**
 * Input for Reddit User Search (reddit.search_users).
 */
export interface RedditSearchUsersInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page.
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
   * Words to match against usernames, e.g. "coffee".
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `description`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("description" | "karma" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface RedditSearchUsersUser {
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the account was created.
   */
  createdUtc?: number | null;
  /**
   * Profile description. Null when empty or the source does not report it.
   */
  description?: string | null;
  /**
   * Account ID (without the t2_ prefix). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Avatar image URL.
   */
  image?: string | null;
  /**
   * Total karma, as Reddit's profile API reports it. Null when the source does not report it.
   */
  karma?: number | null;
  /**
   * Profile URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Username, without u/. Populated whenever the provider has data for the entity.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Reddit User Search (reddit.search_users).
 */
export interface RedditSearchUsersData {
  /**
   * Cursor for the next page; pass it back as cursor. Null when there are no more results.
   */
  nextCursor?: string | null;
  /**
   * One page of matching accounts, best match first. Populated whenever the provider has data for the entity.
   */
  users: RedditSearchUsersUser[];
}

/**
 * Input for Reddit Subreddit Details (reddit.subreddit_details).
 */
export interface RedditSubredditDetailsInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `weeklyActiveUsers` or `advertiserCategory`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a subreddit that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    "advertiserCategory" | "weeklyActiveUsers" | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Subreddit name without the r/ prefix. Case-sensitive (e.g. "AskReddit", not "askreddit").
   */
  subreddit: string;
}

/**
 * The `data` payload of Reddit Subreddit Details (reddit.subreddit_details).
 */
export interface RedditSubredditDetailsData {
  /**
   * Reddit advertiser category for the subreddit, or null when the serving source does not publish it.
   */
  advertiserCategory: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Subreddit description text. Populated whenever the provider has data for the entity.
   */
  description: string;
  /**
   * URL of the subreddit icon. Populated whenever the provider has data for the entity.
   */
  iconUrl: string;
  /**
   * Reddit fullname, e.g. "t5_2qh1i". Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Subreddit name (without the r/ prefix). Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Number of users active in the past week, or null when the serving source does not publish it.
   */
  weeklyActiveUsers: number | null;
  [extra: string]: unknown;
}

/**
 * Input for Reddit Subreddit Posts (reddit.subreddit_posts).
 */
export interface RedditSubredditPostsInput {
  /**
   * Legacy pagination alias. Prefer `cursor`; omit both fields for the first page.
   */
  after?: string;
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's `nextCursor`; omit for the first page.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Page size to ask for (up to 100). Some sources honor it; others always return their whole page of about 25 posts. A page is never trimmed after the call, so pass nextCursor back as cursor to continue exactly where this response ended.
   * Range: minimum 1, maximum 100.
   * Default: 100.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `isArchived`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    | "authorAvatar"
    | "authorId"
    | "editedUtc"
    | "flair"
    | "isArchived"
    | "isLocked"
    | "language"
    | "media"
    | "nsfw"
    | "shareCount"
    | "subredditSubscribers"
    | "upvoteRatio"
    | (string & {})
  )[];
  /**
   * Listing sort order.
   * One of: hot, new, top.
   * Default: hot.
   */
  sort?: "hot" | "new" | "top";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Subreddit name without the leading r/ (e.g. "golang").
   */
  subreddit: string;
  /**
   * Time window, applied when sort is "top" (e.g. "year" for the year's top posts). Ignored for hot/new. Omit to default to the current day for top.
   * One of: all, year, month, week, day, hour.
   */
  timeframe?: "all" | "year" | "month" | "week" | "day" | "hour";
}

export interface RedditSubredditPostsPost {
  /**
   * Author username, without the u/ prefix. Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * Avatar image of the post's author. Absent when the source that served this request does not report it.
   * Format: uri.
   */
  authorAvatar?: string;
  /**
   * Reddit account ID of the author, without the t2_ prefix.
   */
  authorId?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * UTC epoch timestamp in seconds (Unix time) of the post's last edit. Multiply by 1000 for a JS Date in milliseconds. Absent when the post was never edited or the source that served this request does not report it.
   */
  editedUtc?: number;
  /**
   * The post's flair label as the community shows it, for example "Discussion". A flair with an emoji carries the emoji's code, as in ":hardware: Need Help!". Absent when the post has no flair or the source that served this request does not report it.
   */
  flair?: string;
  /**
   * Reddit post ID (base-36, without the t3_ prefix). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * True when Reddit has archived the thread, which blocks new comments and votes. Archiving is a per-community setting, so an old thread is not necessarily archived. Absent when the source that served this request does not report it, which means unknown rather than false.
   */
  isArchived?: boolean;
  /**
   * True when a moderator has locked the thread, which blocks new comments. Absent when the source that served this request does not report it, which means unknown rather than false.
   */
  isLocked?: boolean;
  /**
   * Language code Reddit detected for the post, for example "en". Absent when the source that served this request does not report it.
   */
  language?: string;
  /**
   * Photo, video, and GIF attachments on the post: one photo per gallery image, at full size where the source gives it, and a video's playable file in videoUrl. Empty when the post has none. Some sources give only an image post's image, with no gallery images or video files; name media in requireFields to be served by a source that gives them. Absent when the source that served this request does not report it.
   */
  media?: RedditSubredditPostsMedia[];
  /**
   * Whether the post is marked not-safe-for-work.
   */
  nsfw?: boolean;
  /**
   * Total number of comments on the post.
   */
  numComments: number;
  /**
   * Canonical reddit.com thread path for the post (e.g. "/r/golang/comments/abc123/..."). Differs from url, which is the destination link. Empty if the upstream omits it. Populated whenever the provider has data for the entity.
   */
  permalink: string;
  /**
   * Net score (upvotes minus downvotes) at fetch time.
   */
  score: number;
  /**
   * Body text the author wrote: Reddit Markdown, or plain text with the formatting lost, depending on the source. A link, image, video or gallery post can carry body text too. Empty when the post has none, and on a crosspost, which has no body of its own; some sources return it empty on every post that is not a text post, and some give a crosspost the original post's body.
   */
  selftext?: string;
  /**
   * Number of times the post was shared. Absent when the source that served this request does not report it.
   */
  shareCount?: number;
  /**
   * Subreddit name, without the r/ prefix. Populated whenever the provider has data for the entity.
   */
  subreddit: string;
  /**
   * Number of members of the subreddit the post is in, at fetch time. Absent when the source that served this request does not report it.
   */
  subredditSubscribers?: number;
  /**
   * Post title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Share of votes on the post that are upvotes, between 0 and 1.
   */
  upvoteRatio?: number;
  /**
   * The post's destination link: the external URL for a link post, the media URL for an image, gallery or video post, or the thread URL for a text post. On a crosspost a source may give the original post's destination, its thread, its media file or its gallery page. Some sources give a video post's thread URL instead of its v.redd.it link. A text post that also carries an image may give either its thread URL or the image URL. permalink always holds this post's own thread. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

export interface RedditSubredditPostsMedia {
  /**
   * Length of a video item in seconds. Absent on photos and GIFs, and when the source that served this request does not report it.
   */
  durationSeconds?: number;
  height?: number;
  /**
   * One of photo, video, or gif.
   */
  type: string;
  /**
   * Image URL. For a video or GIF this is the poster/thumbnail frame.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Reddit Subreddit Posts (reddit.subreddit_posts).
 */
export interface RedditSubredditPostsData {
  /**
   * Cursor for the next page of results; pass it back as the `cursor` input to fetch the following page. Null when there are no more results.
   */
  nextCursor: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  posts: RedditSubredditPostsPost[];
}

/**
 * Input for Reddit Subreddit Rules (reddit.subreddit_rules).
 */
export interface RedditSubredditRulesInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `kind`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("kind" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Subreddit name without r/ (e.g. "python"), or its reddit.com link.
   */
  subreddit: string;
}

export interface RedditSubredditRulesRule {
  /**
   * The rule's full explanation. Empty when the subreddit gives none. Populated whenever the provider has data for the entity.
   */
  description: string;
  /**
   * What the rule applies to as Reddit labels it: link (posts), comment or all. Null when the source does not report it.
   */
  kind?: string | null;
  /**
   * The rule's short title. Populated whenever the provider has data for the entity.
   */
  title: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Reddit Subreddit Rules (reddit.subreddit_rules).
 */
export interface RedditSubredditRulesData {
  /**
   * The subreddit's rules in the order it lists them. Populated whenever the provider has data for the entity.
   */
  rules: RedditSubredditRulesRule[];
}

/**
 * Input for Reddit Subreddit Search (reddit.subreddit_search).
 */
export interface RedditSubredditSearchInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Optional pagination token from a previous response. Include `nextCursor` in requireFields on the first request to make sure a source that supports pagination serves it.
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
   * Optional search query to match posts (e.g. 'push ups').
   */
  query?: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `nextCursor` or `selftext`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Name `nextCursor` only if you will fetch more than the first page: when you leave it out, a cheaper source that cannot paginate may serve the request, and its nextCursor is null, so there is no next page to ask for. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    "isArchived" | "isLocked" | "nextCursor" | "selftext" | (string & {})
  )[];
  /**
   * Optional sort order: relevance, hot, top, new, comments.
   * One of: relevance, hot, top, new, comments.
   */
  sort?: "relevance" | "hot" | "top" | "new" | "comments";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Subreddit name without the r/ prefix (e.g. 'Fitness').
   */
  subreddit: string;
  /**
   * Optional time filter: all, year, month, week, day, hour.
   * One of: all, year, month, week, day, hour.
   */
  timeframe?: "all" | "year" | "month" | "week" | "day" | "hour";
}

export interface RedditSubredditSearchPost {
  /**
   * Author username, without the u/ prefix. Empty when the upstream omits it.
   */
  author: string;
  /**
   * Reddit account ID of the author, without the t2_ prefix.
   */
  authorId?: string;
  /**
   * Post creation time as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number;
  /**
   * Reddit post ID (base-36, without the t3_ prefix). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * True when Reddit has archived the thread, which blocks new comments and votes. Archiving is a per-community setting, so an old thread is not necessarily archived. Absent when the source that served this request does not report it, which means unknown rather than false.
   */
  isArchived?: boolean;
  /**
   * True when a moderator has locked the thread, which blocks new comments. Absent when the source that served this request does not report it, which means unknown rather than false.
   */
  isLocked?: boolean;
  /**
   * Whether the post is marked NSFW (over 18).
   */
  nsfw: boolean;
  /**
   * Total number of comments on the post.
   */
  numComments: number;
  /**
   * Canonical reddit.com thread path for the post (e.g. "/r/golang/comments/abc123/..."). Differs from url, which is the destination link. Populated whenever the provider has data for the entity.
   */
  permalink: string;
  /**
   * Net score (upvotes minus downvotes) at fetch time.
   */
  score: number;
  /**
   * Body text the author wrote: Reddit Markdown, or plain text with the formatting lost, depending on the source. A link, image, video or gallery post can carry body text too. Empty when the post has none, and on a crosspost, which has no body of its own; some sources return it empty on every post that is not a text post, and some give a crosspost the original post's body.
   */
  selftext?: string;
  /**
   * Subreddit name, without the r/ prefix. Populated whenever the provider has data for the entity.
   */
  subreddit: string;
  /**
   * Post title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * The post's destination link: the external URL for a link post, the media URL for an image, gallery or video post, or the thread URL for a text post. On a crosspost a source may give the original post's destination, its thread, its media file or its gallery page. Some sources give a video post's thread URL instead of its v.redd.it link. A text post that also carries an image may give either its thread URL or the image URL. permalink always holds this post's own thread. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Reddit Subreddit Search (reddit.subreddit_search).
 */
export interface RedditSubredditSearchData {
  /**
   * Opaque cursor for the next page of posts, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  posts: RedditSubredditSearchPost[];
}

/**
 * Input for Reddit Trending Posts (reddit.trending_posts).
 */
export interface RedditTrendingPostsInput {
  /**
   * Pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  after?: string;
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
   * Maximum number of trending posts to return (1-100, default 100).
   * Range: minimum 1, maximum 100.
   * Default: 100.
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
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface RedditTrendingPostsPost {
  /**
   * Author username, without the u/ prefix. Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * Reddit account ID of the author, without the t2_ prefix.
   */
  authorId?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Domain the post links to, for example "self.IAmA" for a text post.
   */
  domain?: string;
  /**
   * Reddit post ID (base-36, without the t3_ prefix). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * True when Reddit has archived the thread, which blocks new comments and votes. Archiving is a per-community setting, so an old thread is not necessarily archived. Absent when the source that served this request does not report it, which means unknown rather than false.
   */
  isArchived?: boolean;
  /**
   * True when a moderator has locked the thread, which blocks new comments. Absent when the source that served this request does not report it, which means unknown rather than false.
   */
  isLocked?: boolean;
  /**
   * Whether the post is marked not-safe-for-work.
   */
  nsfw?: boolean;
  /**
   * Total number of comments on the post.
   */
  numComments: number;
  /**
   * Canonical reddit.com thread path for the post. Populated whenever the provider has data for the entity.
   */
  permalink: string;
  /**
   * Net score (upvotes minus downvotes) at fetch time.
   */
  score: number;
  /**
   * Body text of a self post, as Markdown. Empty on a link post, which has no body.
   */
  selftext?: string;
  /**
   * Subreddit name, without the r/ prefix. Populated whenever the provider has data for the entity.
   */
  subreddit: string;
  /**
   * Post title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Share of votes on the post that are upvotes, between 0 and 1.
   */
  upvoteRatio?: number;
  /**
   * The post's destination link: the external URL for a link post, the media URL for an image, gallery or video post, or the thread URL for a text post. A text post that also carries an image may give either its thread URL or the image URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Reddit Trending Posts (reddit.trending_posts).
 */
export interface RedditTrendingPostsData {
  /**
   * Cursor for the next page; pass it back as after. Null when no more results exist.
   */
  nextCursor: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  posts: RedditTrendingPostsPost[];
}

/**
 * Input for Reddit Trending Searches (reddit.trending_searches).
 */
export interface RedditTrendingSearchesInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `url`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("url" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface RedditTrendingSearchesSearche {
  /**
   * The trending search phrase. Populated whenever the provider has data for the entity.
   */
  query: string;
  /**
   * Link to Reddit's results for the phrase. Null when the source does not report it.
   */
  url?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Reddit Trending Searches (reddit.trending_searches).
 */
export interface RedditTrendingSearchesData {
  /**
   * Trending searches, top first. Populated whenever the provider has data for the entity.
   */
  searches: RedditTrendingSearchesSearche[];
}

/**
 * Input for Reddit User Comments (reddit.user_comments).
 */
export interface RedditUserCommentsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; pass it back to fetch the next page.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Page size to ask for (up to 100, default 100). Some sources honor it; others always return their whole page of about 25 comments. A page is never trimmed after the call, so pass nextCursor back as cursor to continue exactly where this response ended.
   * Range: minimum 1, maximum 100.
   * Default: 100.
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
   * Sort order for the user's comments. Defaults to new (most recent first).
   * One of: new, top, hot, controversial.
   */
  sort?: "new" | "top" | "hot" | "controversial";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Reddit username, without the u/ prefix. Example: "spez".
   */
  username: string;
}

export interface RedditUserCommentsComment {
  /**
   * Commenter username, without the u/ prefix. Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * The comment text. Depending on the source it is either the full comment body in Markdown or a plain-text preview truncated to roughly 300 characters, cut mid-word. It is empty on the occasional comment for which the upstream returns no text at all. For guaranteed full comment bodies and comment permalinks, use the reddit.post_comments SKU against the parent post.
   */
  bodyPreview?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number;
  /**
   * Reddit comment ID (base-36, without the t1_ prefix). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Reddit post ID of the thread the comment was made on (base-36, without the t3_ prefix). Pass it to reddit.post or reddit.post_comments for the full thread. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  postId?: string;
  /**
   * Title of the thread the comment was made on. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  postTitle?: string;
  /**
   * Net score (upvotes minus downvotes) on the comment at fetch time.
   */
  score?: number;
  /**
   * Subreddit name of the parent thread, without the r/ prefix. Empty when the comment is on a post hosted on a user's own profile (r/u_<name>), which has no subreddit.
   */
  subreddit?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Reddit User Comments (reddit.user_comments).
 */
export interface RedditUserCommentsData {
  /**
   * The user's comments in feed order (newest first by default). Each item carries the comment text, which may be truncated to a preview, plus the parent post it was made on; there is no per-comment permalink available from this endpoint. Populated whenever the provider has data for the entity.
   */
  comments: RedditUserCommentsComment[];
  /**
   * Opaque cursor for the next page of this user's comments; pass it back as the `cursor` input to fetch the following page. Null when there are no more pages.
   */
  nextCursor: string | null;
}

/**
 * Input for Reddit User Posts (reddit.user_posts).
 */
export interface RedditUserPostsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit for the first page; pass it back to fetch the next page.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `isArchived` or `isLocked`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: ("isArchived" | "isLocked" | (string & {}))[];
  /**
   * Sort order for the user's posts. Defaults to new (most recent first).
   * One of: new, top, hot, controversial.
   */
  sort?: "new" | "top" | "hot" | "controversial";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Reddit username without the leading u/ prefix (e.g. "spez").
   */
  username: string;
}

export interface RedditUserPostsPost {
  /**
   * Author username, without the u/ prefix. Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * Reddit account ID of the author, without the t2_ prefix.
   */
  authorId?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number;
  /**
   * Reddit post ID (base-36, without the t3_ prefix). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * True when Reddit has archived the thread, which blocks new comments and votes. Archiving is a per-community setting, so an old thread is not necessarily archived. Absent when the source that served this request does not report it, which means unknown rather than false.
   */
  isArchived?: boolean;
  /**
   * True when a moderator has locked the thread, which blocks new comments. Absent when the source that served this request does not report it, which means unknown rather than false.
   */
  isLocked?: boolean;
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none.
   */
  media?: RedditUserPostsMedia[];
  /**
   * Whether the post is marked not-safe-for-work.
   */
  nsfw?: boolean;
  /**
   * Total number of comments on the post.
   */
  numComments?: number;
  /**
   * Canonical reddit.com thread path for the post (e.g. "/r/golang/comments/abc123/..."). Differs from url, which is the destination link. Empty if the upstream omits it. Populated whenever the provider has data for the entity.
   */
  permalink: string;
  /**
   * Net score (upvotes minus downvotes) at fetch time.
   */
  score?: number;
  /**
   * Body text the author wrote: Reddit Markdown, or plain text with the formatting lost, depending on the source. A link, image, video or gallery post can carry body text too. Empty when the post has none, and on a crosspost, which has no body of its own; some sources return it empty on every post that is not a text post, and some give a crosspost the original post's body.
   */
  selftext?: string;
  /**
   * Subreddit name, without the r/ prefix. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  subreddit?: string;
  /**
   * Post title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Share of votes on the post that are upvotes, between 0 and 1.
   */
  upvoteRatio?: number;
  /**
   * The post's destination link: the external URL for a link post, the media URL for an image, gallery or video post, or the thread URL for a text post. On a crosspost a source may give the original post's destination, its thread, its media file or its gallery page. Some sources give a video post's thread URL instead of its v.redd.it link. A text post that also carries an image may give either its thread URL or the image URL. permalink always holds this post's own thread. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  [extra: string]: unknown;
}

export interface RedditUserPostsMedia {
  height?: number;
  /**
   * One of photo, video, or gif, or null when the serving source wraps a thumbnail it cannot classify.
   */
  type: string | null;
  /**
   * Image URL. For a video or GIF this is the poster/thumbnail frame.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video and gif items.
   * Format: uri.
   */
  videoUrl?: string;
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Reddit User Posts (reddit.user_posts).
 */
export interface RedditUserPostsData {
  /**
   * Opaque cursor for the next page of this user's posts; pass it back as the `cursor` input to fetch the following page. Null when there are no more pages.
   */
  nextCursor: string | null;
  /**
   * The user's posts in feed order. Posts hosted on the user's own profile (r/u_<name>) are included and carry an empty subreddit. Populated whenever the provider has data for the entity.
   */
  posts: RedditUserPostsPost[];
}

/**
 * Typed methods for the reddit platform. Attached to the AnyAPI client as
 * `client.reddit`.
 */
export class RedditNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Reddit Avatar
   *
   * Get a Reddit user's profile picture URL, karma, and account age by username. The cheapest Reddit user lookup; use reddit.profile for bio, trophies, and post and comment counts.
   *
   * @example
   * const res = await client.reddit.avatar({ username: "spez" });
   */
  avatar(
    input: RedditAvatarInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditAvatarData>> {
    return this._core.run("reddit.avatar", input, options);
  }

  /**
   * Reddit Comment
   *
   * Get one Reddit comment by its permalink: text, author, score, time, subreddit and the post it is on.
   *
   * @example
   * const res = await client.reddit.comment({ url: "https://www.reddit.com/r/pics/comments/1xwxo1e/comment/19sogasefdc5g/" });
   */
  comment(
    input: RedditCommentInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditCommentData>> {
    return this._core.run("reddit.comment", input, options);
  }

  /**
   * Reddit Comment Replies
   *
   * List the replies under one Reddit comment, by the comment's permalink: text, author, score, time and depth.
   *
   * @example
   * const res = await client.reddit.commentReplies({ url: "https://www.reddit.com/r/IAmA/comments/z1c9z/comment/c60qyyu/" });
   */
  commentReplies(
    input: RedditCommentRepliesInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditCommentRepliesData>> {
    return this._core.run("reddit.comment_replies", input, options);
  }

  /**
   * Iterate every result of Reddit Comment Replies across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterCommentReplies(
    input: RedditCommentRepliesInput,
    options?: RequestOptions,
  ): Paginator<
    RedditCommentRepliesReplie,
    RunResult<RedditCommentRepliesData>
  > {
    return paginate<
      RedditCommentRepliesReplie,
      RunResult<RedditCommentRepliesData>
    >(
      this._core,
      "reddit.comment_replies",
      input as unknown as Record<string, unknown>,
      "replies",
      false,
      options,
    );
  }

  /**
   * Reddit Popular Feeds
   *
   * List posts from r/popular, Reddit's own feed, sorted hot, new, top, rising or controversial.
   *
   * @example
   * const res = await client.reddit.popularPosts({ feed: "popular" });
   */
  popularPosts(
    input: RedditPopularPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditPopularPostsData>> {
    return this._core.run("reddit.popular_posts", input, options);
  }

  /**
   * Iterate every result of Reddit Popular Feeds across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterPopularPosts(
    input: RedditPopularPostsInput,
    options?: RequestOptions,
  ): Paginator<RedditPopularPostsPost, RunResult<RedditPopularPostsData>> {
    return paginate<RedditPopularPostsPost, RunResult<RedditPopularPostsData>>(
      this._core,
      "reddit.popular_posts",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }

  /**
   * Reddit Post
   *
   * Fetch a single Reddit post by URL, including its full body text, score, comment count, upvote ratio, and subreddit, as normalized JSON.
   *
   * @example
   * const res = await client.reddit.post({ url: "https://www.reddit.com/r/IAmA/comments/z1c9z/i_am_barack_obama_president_of_the_united_states/" });
   */
  post(
    input: RedditPostInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditPostData>> {
    return this._core.run("reddit.post", input, options);
  }

  /**
   * Reddit Post Comments
   *
   * List the comments on a Reddit post by URL (author, body, score, timestamp, parent comment), page by page. Pages go through the post's top-level comments, in the order Reddit shows for the post or by score, depending on the source, and nextCursor is null only once every top-level comment has been returned. Some replies may come inline, carrying the parentId of the comment they answer; for all replies under a comment, use reddit.comment_replies.
   *
   * @example
   * const res = await client.reddit.postComments({ url: "https://www.reddit.com/r/IAmA/comments/z1c9z/i_am_barack_obama_president_of_the_united_states/" });
   */
  postComments(
    input: RedditPostCommentsInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditPostCommentsData>> {
    return this._core.run("reddit.post_comments", input, options);
  }

  /**
   * Iterate every result of Reddit Post Comments across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterPostComments(
    input: RedditPostCommentsInput,
    options?: RequestOptions,
  ): Paginator<RedditPostCommentsComment, RunResult<RedditPostCommentsData>> {
    return paginate<
      RedditPostCommentsComment,
      RunResult<RedditPostCommentsData>
    >(
      this._core,
      "reddit.post_comments",
      input as unknown as Record<string, unknown>,
      "comments",
      false,
      options,
    );
  }

  /**
   * Reddit Post Transcript
   *
   * Extract the spoken transcript from a Reddit video post by URL.
   *
   * @example
   * const res = await client.reddit.postTranscript({ url: "https://www.reddit.com/r/youseeingthisshit/comments/1oiu9xm/" });
   */
  postTranscript(
    input: RedditPostTranscriptInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditPostTranscriptData>> {
    return this._core.run("reddit.post_transcript", input, options);
  }

  /**
   * Reddit Profile
   *
   * Fetch a Reddit user's public profile (karma split, post and comment counts, bio, avatar, account age) by username.
   *
   * @example
   * const res = await client.reddit.profile({ username: "spez" });
   */
  profile(
    input: RedditProfileInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditProfileData>> {
    return this._core.run("reddit.profile", input, options);
  }

  /**
   * Reddit Search
   *
   * Search Reddit posts across all subreddits by query. To page through results, add nextCursor to requireFields on the first request: without it the cheapest source serves, and it may return nextCursor null, which means there is no next page to ask for.
   *
   * @example
   * const res = await client.reddit.search({ query: "mechanical keyboard" });
   */
  search(
    input: RedditSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditSearchData>> {
    return this._core.run("reddit.search", input, options);
  }

  /**
   * Iterate every result of Reddit Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearch(
    input: RedditSearchInput,
    options?: RequestOptions,
  ): Paginator<RedditSearchPost, RunResult<RedditSearchData>> {
    return paginate<RedditSearchPost, RunResult<RedditSearchData>>(
      this._core,
      "reddit.search",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }

  /**
   * Reddit Comment Search
   *
   * Search Reddit comments across all subreddits by keyword: text, author, score, time, subreddit and the post each is on.
   *
   * @example
   * const res = await client.reddit.searchComments({ query: "coffee" });
   */
  searchComments(
    input: RedditSearchCommentsInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditSearchCommentsData>> {
    return this._core.run("reddit.search_comments", input, options);
  }

  /**
   * Iterate every result of Reddit Comment Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchComments(
    input: RedditSearchCommentsInput,
    options?: RequestOptions,
  ): Paginator<
    RedditSearchCommentsComment,
    RunResult<RedditSearchCommentsData>
  > {
    return paginate<
      RedditSearchCommentsComment,
      RunResult<RedditSearchCommentsData>
    >(
      this._core,
      "reddit.search_comments",
      input as unknown as Record<string, unknown>,
      "comments",
      false,
      options,
    );
  }

  /**
   * Reddit User Search
   *
   * Search Reddit accounts by keyword: username, profile link, karma, account age and avatar.
   *
   * @example
   * const res = await client.reddit.searchUsers({ query: "coffee" });
   */
  searchUsers(
    input: RedditSearchUsersInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditSearchUsersData>> {
    return this._core.run("reddit.search_users", input, options);
  }

  /**
   * Iterate every result of Reddit User Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchUsers(
    input: RedditSearchUsersInput,
    options?: RequestOptions,
  ): Paginator<RedditSearchUsersUser, RunResult<RedditSearchUsersData>> {
    return paginate<RedditSearchUsersUser, RunResult<RedditSearchUsersData>>(
      this._core,
      "reddit.search_users",
      input as unknown as Record<string, unknown>,
      "users",
      false,
      options,
    );
  }

  /**
   * Reddit Subreddit Details
   *
   * Fetch a subreddit's metadata (weekly active users, description, and category).
   *
   * @example
   * const res = await client.reddit.subredditDetails({ subreddit: "programming" });
   */
  subredditDetails(
    input: RedditSubredditDetailsInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditSubredditDetailsData>> {
    return this._core.run("reddit.subreddit_details", input, options);
  }

  /**
   * Reddit Subreddit Posts
   *
   * Fetch posts from a subreddit listing (hot, new, or top).
   *
   * @example
   * const res = await client.reddit.subredditPosts({ subreddit: "programming" });
   */
  subredditPosts(
    input: RedditSubredditPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditSubredditPostsData>> {
    return this._core.run("reddit.subreddit_posts", input, options);
  }

  /**
   * Iterate every result of Reddit Subreddit Posts across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSubredditPosts(
    input: RedditSubredditPostsInput,
    options?: RequestOptions,
  ): Paginator<RedditSubredditPostsPost, RunResult<RedditSubredditPostsData>> {
    return paginate<
      RedditSubredditPostsPost,
      RunResult<RedditSubredditPostsData>
    >(
      this._core,
      "reddit.subreddit_posts",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }

  /**
   * Reddit Subreddit Rules
   *
   * Get a subreddit's posting rules by name: each rule's title, full explanation and whether it covers posts or comments.
   *
   * @example
   * const res = await client.reddit.subredditRules({ subreddit: "python" });
   */
  subredditRules(
    input: RedditSubredditRulesInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditSubredditRulesData>> {
    return this._core.run("reddit.subreddit_rules", input, options);
  }

  /**
   * Reddit Subreddit Search
   *
   * Search posts within a single subreddit by query, sort, and timeframe.
   *
   * @example
   * const res = await client.reddit.subredditSearch({ subreddit: "Fitness", query: "push ups" });
   */
  subredditSearch(
    input: RedditSubredditSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditSubredditSearchData>> {
    return this._core.run("reddit.subreddit_search", input, options);
  }

  /**
   * Iterate every result of Reddit Subreddit Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSubredditSearch(
    input: RedditSubredditSearchInput,
    options?: RequestOptions,
  ): Paginator<
    RedditSubredditSearchPost,
    RunResult<RedditSubredditSearchData>
  > {
    return paginate<
      RedditSubredditSearchPost,
      RunResult<RedditSubredditSearchData>
    >(
      this._core,
      "reddit.subreddit_search",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }

  /**
   * Reddit Trending Posts
   *
   * Get currently trending Reddit posts across all subreddits with stable cursor pagination.
   *
   * @example
   * const res = await client.reddit.trendingPosts({});
   */
  trendingPosts(
    input: RedditTrendingPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditTrendingPostsData>> {
    return this._core.run("reddit.trending_posts", input, options);
  }

  /**
   * Reddit Trending Searches
   *
   * Get the searches trending on Reddit right now, as shown under Reddit's search box.
   *
   * @example
   * const res = await client.reddit.trendingSearches({});
   */
  trendingSearches(
    input: RedditTrendingSearchesInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditTrendingSearchesData>> {
    return this._core.run("reddit.trending_searches", input, options);
  }

  /**
   * Reddit User Comments
   *
   * List a Reddit user's comments by username, sorted by new, top, hot, or controversial, with the parent post title and subreddit on every item and cursor pagination. Comment text may be truncated to a roughly 300-character preview, and this endpoint carries no per-comment permalink; use reddit.post_comments for full comment bodies and comment URLs on a given post.
   *
   * @example
   * const res = await client.reddit.userComments({ username: "spez" });
   */
  userComments(
    input: RedditUserCommentsInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditUserCommentsData>> {
    return this._core.run("reddit.user_comments", input, options);
  }

  /**
   * Iterate every result of Reddit User Comments across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterUserComments(
    input: RedditUserCommentsInput,
    options?: RequestOptions,
  ): Paginator<RedditUserCommentsComment, RunResult<RedditUserCommentsData>> {
    return paginate<
      RedditUserCommentsComment,
      RunResult<RedditUserCommentsData>
    >(
      this._core,
      "reddit.user_comments",
      input as unknown as Record<string, unknown>,
      "comments",
      false,
      options,
    );
  }

  /**
   * Reddit User Posts
   *
   * List a Reddit user's posts by username, sorted by new, top, hot, or controversial, with cursor pagination.
   *
   * @example
   * const res = await client.reddit.userPosts({ username: "spez" });
   */
  userPosts(
    input: RedditUserPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<RedditUserPostsData>> {
    return this._core.run("reddit.user_posts", input, options);
  }

  /**
   * Iterate every result of Reddit User Posts across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterUserPosts(
    input: RedditUserPostsInput,
    options?: RequestOptions,
  ): Paginator<RedditUserPostsPost, RunResult<RedditUserPostsData>> {
    return paginate<RedditUserPostsPost, RunResult<RedditUserPostsData>>(
      this._core,
      "reddit.user_posts",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }
}
