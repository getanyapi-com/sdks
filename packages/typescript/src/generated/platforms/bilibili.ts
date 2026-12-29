// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for Bilibili Profile (bilibili.profile).
 */
export interface BilibiliProfileInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `likes`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("likes" | "videos" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Bilibili user id (mid), the number in https://space.bilibili.com/<mid>.
   */
  userId: string;
}

/**
 * The `data` payload of Bilibili Profile (bilibili.profile).
 */
export interface BilibiliProfileData {
  /**
   * Profile signature (bio).
   */
  bio?: string;
  /**
   * Follower count. Populated whenever the provider has data for the entity.
   */
  followers: number;
  /**
   * Following count.
   */
  following: number;
  /**
   * Avatar image URL. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  image: string;
  /**
   * Bilibili account level, 0 to 6.
   */
  level: number;
  /**
   * Total likes received across videos, posts and articles, or null when the serving source does not report it.
   */
  likes?: number | null;
  /**
   * Display name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Canonical URL of the Bilibili profile. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  profileUrl: string;
  /**
   * Bilibili user id (mid). Populated whenever the provider has data for the entity.
   */
  userId: string;
  /**
   * Whether the account carries Bilibili's personal or organization verification.
   */
  verified: boolean;
  /**
   * Verification title shown on the profile.
   */
  verifiedReason?: string;
  /**
   * Number of published videos, or null when the serving source does not report it.
   */
  videos?: number | null;
  [extra: string]: unknown;
}

/**
 * Input for Bilibili Search (bilibili.search).
 */
export interface BilibiliSearchInput {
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
   * Video length filter: any, under 10 minutes, 10 to 30, 30 to 60, or over 60 minutes.
   * One of: any, under-10m, 10-30m, 30-60m, over-60m.
   * Default: any.
   */
  duration?: "any" | "under-10m" | "10-30m" | "30-60m" | "over-60m";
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
   * Keyword to search Bilibili videos for, in Chinese or any other language.
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `aid`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a video that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    "aid" | "authorImage" | "category" | "description" | "likes" | (string & {})
  )[];
  /**
   * Result order: relevance (Bilibili's default ranking), newest, most-viewed, most-commented, or most-saved (most favorited).
   * One of: relevance, newest, most-viewed, most-commented, most-saved.
   * Default: relevance.
   */
  sort?:
    "relevance" | "newest" | "most-viewed" | "most-commented" | "most-saved";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface BilibiliSearchVideo {
  /**
   * Numeric av id of the video, or null when the serving source does not report it.
   */
  aid?: string | null;
  /**
   * Uploader avatar image URL, or null when the serving source does not report it.
   */
  authorImage?: string | null;
  /**
   * Uploader display name. Populated whenever the provider has data for the entity.
   */
  authorName: string;
  /**
   * Uploader user id (mid). Populated whenever the provider has data for the entity.
   */
  authorUserId: string;
  /**
   * Bilibili category name, or null when the serving source does not report it.
   */
  category?: string | null;
  /**
   * Comment count. Populated whenever the provider has data for the entity.
   */
  comments: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Danmaku (on-screen bullet comment) count. Populated whenever the provider has data for the entity.
   */
  danmaku: number;
  /**
   * Video description, or null when the serving source does not report it.
   */
  description?: string | null;
  /**
   * Video duration in seconds. Populated whenever the provider has data for the entity.
   */
  durationSeconds: number;
  /**
   * BV id of the video. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Video cover image URL. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  image: string;
  /**
   * Like count, or null when the serving source does not report it.
   */
  likes?: number | null;
  /**
   * Favorite (saved) count. Populated whenever the provider has data for the entity.
   */
  saves: number;
  /**
   * Tags on the video.
   */
  tags?: string[];
  /**
   * Video title as plain text. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Canonical Bilibili video URL. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * Play count. Populated whenever the provider has data for the entity.
   */
  views: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Bilibili Search (bilibili.search).
 */
export interface BilibiliSearchData {
  /**
   * Opaque cursor for the next page of videos, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Matching Bilibili videos. Populated whenever the provider has data for the entity.
   */
  videos: BilibiliSearchVideo[];
}

/**
 * Input for Bilibili User Videos (bilibili.user_videos).
 */
export interface BilibiliUserVideosInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `aid`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a video that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "aid"
    | "authorUserId"
    | "category"
    | "comments"
    | "description"
    | "likes"
    | "nextCursor"
    | "saves"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Bilibili user id (mid), the number in https://space.bilibili.com/<mid>.
   */
  userId: string;
}

export interface BilibiliUserVideosVideo {
  /**
   * Numeric av id of the video, or null when the serving source does not report it.
   */
  aid?: string | null;
  /**
   * Uploader display name. Populated whenever the provider has data for the entity.
   */
  authorName: string;
  /**
   * Uploader user id (mid), or null when the serving source does not report it.
   */
  authorUserId?: string | null;
  /**
   * Bilibili category name, or null when the serving source does not report it.
   */
  category?: string | null;
  /**
   * Comment count, or null when the serving source does not report it.
   */
  comments?: number | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Danmaku (on-screen bullet comment) count. Populated whenever the provider has data for the entity.
   */
  danmaku: number;
  /**
   * Video description, or null when the serving source does not report it.
   */
  description?: string | null;
  /**
   * Video duration in seconds. Populated whenever the provider has data for the entity.
   */
  durationSeconds: number;
  /**
   * BV id of the video. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Video cover image URL. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  image: string;
  /**
   * Like count, or null when the serving source does not report it.
   */
  likes?: number | null;
  /**
   * Favorite (saved) count, or null when the serving source does not report it.
   */
  saves?: number | null;
  /**
   * Video title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Canonical Bilibili video URL. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * Play count. Populated whenever the provider has data for the entity.
   */
  views: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Bilibili User Videos (bilibili.user_videos).
 */
export interface BilibiliUserVideosData {
  /**
   * Opaque cursor for the next page of videos, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * The creator's uploaded videos, newest first. Populated whenever the provider has data for the entity.
   */
  videos: BilibiliUserVideosVideo[];
}

/**
 * Input for Bilibili Video (bilibili.video).
 */
export interface BilibiliVideoInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `aid`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a video that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    "aid" | "authorImage" | "height" | "tags" | "width" | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Bilibili video URL carrying its BV id (https://www.bilibili.com/video/BV1...), or the bare BV id. A b23.tv short link or an av-number URL is refused as invalid input.
   */
  url: string;
}

/**
 * The `data` payload of Bilibili Video (bilibili.video).
 */
export interface BilibiliVideoData {
  /**
   * Numeric av id of the video, or null when the serving source does not report it.
   */
  aid?: string | null;
  /**
   * Uploader avatar image URL, or null when the serving source does not report it.
   */
  authorImage?: string | null;
  /**
   * Uploader display name. Populated whenever the provider has data for the entity.
   */
  authorName: string;
  /**
   * Uploader user id (mid). Populated whenever the provider has data for the entity.
   */
  authorUserId: string;
  /**
   * Coins given to the video. Populated whenever the provider has data for the entity.
   */
  coins: number;
  /**
   * Comment count. Populated whenever the provider has data for the entity.
   */
  comments: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Danmaku (on-screen bullet comment) count. Populated whenever the provider has data for the entity.
   */
  danmaku: number;
  /**
   * Video description.
   */
  description?: string;
  /**
   * Video duration in seconds, all parts together for a multi-part video. Populated whenever the provider has data for the entity.
   */
  durationSeconds: number;
  /**
   * Pixel height of the video, or null when the serving source does not report it.
   */
  height?: number | null;
  /**
   * BV id of the video. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Video cover image URL. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  image: string;
  /**
   * Like count. Populated whenever the provider has data for the entity.
   */
  likes: number;
  /**
   * Favorite (saved) count. Populated whenever the provider has data for the entity.
   */
  saves: number;
  /**
   * Share count. Populated whenever the provider has data for the entity.
   */
  shares: number;
  /**
   * Tags the uploader set on the video, or null when the serving source does not report them.
   */
  tags?: string[] | null;
  /**
   * Video title. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Canonical Bilibili video URL. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * Play count. Populated whenever the provider has data for the entity.
   */
  views: number;
  /**
   * Pixel width of the video, or null when the serving source does not report it.
   */
  width?: number | null;
  [extra: string]: unknown;
}

/**
 * Input for Bilibili Video Comments (bilibili.video_comments).
 */
export interface BilibiliVideoCommentsInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `authorImage`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a comment that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("authorImage" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Bilibili video URL carrying its BV id (https://www.bilibili.com/video/BV1...), or the bare BV id. A b23.tv short link or an av-number URL is refused as invalid input.
   */
  url: string;
}

export interface BilibiliVideoCommentsComment {
  /**
   * Comment author avatar image URL, or null when the serving source does not report it.
   */
  authorImage?: string | null;
  /**
   * Comment author display name. Populated whenever the provider has data for the entity.
   */
  authorName: string;
  /**
   * Comment author user id (mid). Populated whenever the provider has data for the entity.
   */
  authorUserId: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Comment identifier (rpid). Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Comment like count. Populated whenever the provider has data for the entity.
   */
  likes: number;
  /**
   * Number of replies to the comment. Populated whenever the provider has data for the entity.
   */
  replyCount: number;
  /**
   * Comment text. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * BV id of the commented video. Populated whenever the provider has data for the entity.
   */
  videoId: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Bilibili Video Comments (bilibili.video_comments).
 */
export interface BilibiliVideoCommentsData {
  /**
   * Top-level comments on the video, hottest first. Populated whenever the provider has data for the entity.
   */
  comments: BilibiliVideoCommentsComment[];
  /**
   * Opaque cursor for the next page of comments, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
}

/**
 * Typed methods for the bilibili platform. Attached to the AnyAPI client as
 * `client.bilibili`.
 */
export class BilibiliNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Bilibili Profile
   *
   * Fetch a public Bilibili creator profile by user id with follower, following, video and like counts.
   *
   * @example
   * const res = await client.bilibili.profile({ userId: "546195" });
   */
  profile(
    input: BilibiliProfileInput,
    options?: RequestOptions,
  ): Promise<RunResult<BilibiliProfileData>> {
    return this._core.run("bilibili.profile", input, options);
  }

  /**
   * Bilibili Search
   *
   * Search public Bilibili videos by keyword with sort and duration filters, returning title, uploader, duration, cover, publish time and view, comment, danmaku and favorite counts, one page of up to 20 per call.
   *
   * @example
   * const res = await client.bilibili.search({ query: "原神", duration: "any", sort: "relevance" });
   */
  search(
    input: BilibiliSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<BilibiliSearchData>> {
    return this._core.run("bilibili.search", input, options);
  }

  /**
   * Iterate every result of Bilibili Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearch(
    input: BilibiliSearchInput,
    options?: RequestOptions,
  ): Paginator<BilibiliSearchVideo, RunResult<BilibiliSearchData>> {
    return paginate<BilibiliSearchVideo, RunResult<BilibiliSearchData>>(
      this._core,
      "bilibili.search",
      input as unknown as Record<string, unknown>,
      "videos",
      false,
      options,
    );
  }

  /**
   * Bilibili User Videos
   *
   * List a Bilibili creator's uploaded videos, newest first, with title, duration, cover, publish time and view and danmaku counts, one page of 20 per call.
   *
   * @example
   * const res = await client.bilibili.userVideos({ userId: "546195" });
   */
  userVideos(
    input: BilibiliUserVideosInput,
    options?: RequestOptions,
  ): Promise<RunResult<BilibiliUserVideosData>> {
    return this._core.run("bilibili.user_videos", input, options);
  }

  /**
   * Iterate every result of Bilibili User Videos across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterUserVideos(
    input: BilibiliUserVideosInput,
    options?: RequestOptions,
  ): Paginator<BilibiliUserVideosVideo, RunResult<BilibiliUserVideosData>> {
    return paginate<BilibiliUserVideosVideo, RunResult<BilibiliUserVideosData>>(
      this._core,
      "bilibili.user_videos",
      input as unknown as Record<string, unknown>,
      "videos",
      false,
      options,
    );
  }

  /**
   * Bilibili Video
   *
   * Fetch one public Bilibili video by URL or BV id with title, description, uploader, duration, cover and view, like, comment, danmaku, favorite, coin and share counts.
   *
   * @example
   * const res = await client.bilibili.video({ url: "https://www.bilibili.com/video/BV1gLkWzzETx" });
   */
  video(
    input: BilibiliVideoInput,
    options?: RequestOptions,
  ): Promise<RunResult<BilibiliVideoData>> {
    return this._core.run("bilibili.video", input, options);
  }

  /**
   * Bilibili Video Comments
   *
   * List the top-level comments on a public Bilibili video, hottest first, with text, author, publish time, likes and reply count, one page of up to 20 per call.
   *
   * @example
   * const res = await client.bilibili.videoComments({ url: "https://www.bilibili.com/video/BV1gLkWzzETx" });
   */
  videoComments(
    input: BilibiliVideoCommentsInput,
    options?: RequestOptions,
  ): Promise<RunResult<BilibiliVideoCommentsData>> {
    return this._core.run("bilibili.video_comments", input, options);
  }

  /**
   * Iterate every result of Bilibili Video Comments across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterVideoComments(
    input: BilibiliVideoCommentsInput,
    options?: RequestOptions,
  ): Paginator<
    BilibiliVideoCommentsComment,
    RunResult<BilibiliVideoCommentsData>
  > {
    return paginate<
      BilibiliVideoCommentsComment,
      RunResult<BilibiliVideoCommentsData>
    >(
      this._core,
      "bilibili.video_comments",
      input as unknown as Record<string, unknown>,
      "comments",
      false,
      options,
    );
  }
}
