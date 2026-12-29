// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for Douyin Audience Demographics (douyin.audience_demographics).
 */
export interface DouyinAudienceDemographicsInput {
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
   * Douyin sec_user_id of the creator. Only creators registered on Douyin's creator marketplace have demographics; any other account returns found false.
   */
  secUserId: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface DouyinAudienceDemographicsAge {
  /**
   * Followers in this group. Populated whenever the provider has data for the entity.
   */
  count: number;
  /**
   * Group name as Douyin reports it. Populated whenever the provider has data for the entity.
   */
  key: string;
  [extra: string]: unknown;
}

export interface DouyinAudienceDemographicsAudienceGroup {
  /**
   * Followers in this group. Populated whenever the provider has data for the entity.
   */
  count: number;
  /**
   * Group name as Douyin reports it. Populated whenever the provider has data for the entity.
   */
  key: string;
  [extra: string]: unknown;
}

export interface DouyinAudienceDemographicsCitie {
  /**
   * Followers in this group. Populated whenever the provider has data for the entity.
   */
  count: number;
  /**
   * Group name as Douyin reports it. Populated whenever the provider has data for the entity.
   */
  key: string;
  [extra: string]: unknown;
}

export interface DouyinAudienceDemographicsCityTier {
  /**
   * Followers in this group. Populated whenever the provider has data for the entity.
   */
  count: number;
  /**
   * Group name as Douyin reports it. Populated whenever the provider has data for the entity.
   */
  key: string;
  [extra: string]: unknown;
}

export interface DouyinAudienceDemographicsDeviceBrand {
  /**
   * Followers in this group. Populated whenever the provider has data for the entity.
   */
  count: number;
  /**
   * Group name as Douyin reports it. Populated whenever the provider has data for the entity.
   */
  key: string;
  [extra: string]: unknown;
}

export interface DouyinAudienceDemographicsGender {
  /**
   * Followers in this group. Populated whenever the provider has data for the entity.
   */
  count: number;
  /**
   * Group name as Douyin reports it. Populated whenever the provider has data for the entity.
   */
  key: string;
  [extra: string]: unknown;
}

export interface DouyinAudienceDemographicsInterest {
  /**
   * Followers in this group. Populated whenever the provider has data for the entity.
   */
  count: number;
  /**
   * Group name as Douyin reports it. Populated whenever the provider has data for the entity.
   */
  key: string;
  [extra: string]: unknown;
}

export interface DouyinAudienceDemographicsProvince {
  /**
   * Followers in this group. Populated whenever the provider has data for the entity.
   */
  count: number;
  /**
   * Group name as Douyin reports it. Populated whenever the provider has data for the entity.
   */
  key: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Douyin Audience Demographics (douyin.audience_demographics).
 */
export interface DouyinAudienceDemographicsData {
  /**
   * Followers by age band: key is 18-23, 24-30, 31-40, 41-50 or 50+. count is the number of followers in that group; divide by the dimension's total for a share. Populated whenever the provider has data for the entity.
   */
  age: DouyinAudienceDemographicsAge[];
  /**
   * Followers by Douyin's eight consumer audience groups, keyed in Chinese: Z世代 (Gen Z), 小镇青年 (small-town youth), 新锐白领 (young white-collar), 都市蓝领 (urban blue-collar), 资深中产 (established middle class), 精致妈妈 (affluent mothers), 都市银发 (urban seniors), 小镇中老年 (small-town middle-aged and seniors). count is the number of followers in that group; divide by the dimension's total for a share. Populated whenever the provider has data for the entity.
   */
  audienceGroups: DouyinAudienceDemographicsAudienceGroup[];
  /**
   * Followers in the top cities, keyed by the city's Chinese name (广州 is Guangzhou). count is the number of followers in that group; divide by the dimension's total for a share. Populated whenever the provider has data for the entity.
   */
  cities: DouyinAudienceDemographicsCitie[];
  /**
   * Followers by Chinese city tier, keyed in Chinese: 一线 (tier 1), 二线 (tier 2), 三线 (tier 3), 四线 (tier 4), 五线 (tier 5). count is the number of followers in that group; divide by the dimension's total for a share. Populated whenever the provider has data for the entity.
   */
  cityTiers: DouyinAudienceDemographicsCityTier[];
  /**
   * Followers by phone brand, keyed as Douyin names it, partly in Chinese: iPhone, 华为 (Huawei), 小米 (Xiaomi), 红米 (Redmi), 荣耀 (Honor), oppo, vivo, 其他 (other). count is the number of followers in that group; divide by the dimension's total for a share. Populated whenever the provider has data for the entity.
   */
  deviceBrands: DouyinAudienceDemographicsDeviceBrand[];
  /**
   * Followers by gender: key is female or male. count is the number of followers in that group; divide by the dimension's total for a share. Populated whenever the provider has data for the entity.
   */
  gender: DouyinAudienceDemographicsGender[];
  /**
   * Followers by content interest, keyed by Douyin's Chinese interest name (随拍 is casual vlogs, 舞蹈 dance, 颜值 looks, 动物 animals, 游戏 gaming). count is the number of followers in that group; divide by the dimension's total for a share. Populated whenever the provider has data for the entity.
   */
  interests: DouyinAudienceDemographicsInterest[];
  /**
   * Followers by Chinese province or region, keyed by its Chinese name (广东 is Guangdong). count is the number of followers in that group; divide by the dimension's total for a share. Populated whenever the provider has data for the entity.
   */
  provinces: DouyinAudienceDemographicsProvince[];
}

/**
 * Input for Douyin Comment Replies (douyin.comment_replies).
 */
export interface DouyinCommentRepliesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Id of the comment whose replies to list: a comment's id from douyin.video_comments.
   */
  commentId: string;
  /**
   * Pagination cursor: pass the previous response's nextCursor; omit for the first page. A raw integer cursor is still accepted.
   */
  cursor?: unknown;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `authorImage`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("authorImage" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Douyin aweme_id of the video the comment is on.
   */
  videoId: string;
}

export interface DouyinCommentRepliesComment {
  /**
   * Author profile image URL, or null when the serving source does not return one.
   * Format: uri.
   */
  authorImage?: string | null;
  /**
   * Author display name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorNickname?: string;
  /**
   * Author sec_user_id. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorSecUserId?: string;
  /**
   * Author public handle.
   */
  authorUniqueId?: string;
  /**
   * Author user identifier. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorUserId?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Reply comment identifier. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Approximate location label shown by Douyin.
   */
  ipLabel?: string;
  /**
   * Reply like count.
   */
  likes?: number | null;
  /**
   * Reply text. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  text?: string;
  /**
   * Commented video identifier. Populated whenever the provider has data for the entity.
   */
  videoId: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Douyin Comment Replies (douyin.comment_replies).
 */
export interface DouyinCommentRepliesData {
  /**
   * Normalized replies to the comment. Populated whenever the provider has data for the entity.
   */
  comments: DouyinCommentRepliesComment[];
  /**
   * Whether another page is available.
   */
  hasMore: boolean;
  /**
   * Opaque cursor for the next page of replies, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Total reply count Douyin reports for the comment.
   */
  total: number;
}

/**
 * Input for Douyin Hashtag Videos (douyin.hashtag_videos).
 */
export interface DouyinHashtagVideosInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor: pass the previous response's nextCursor; omit for the first page. A raw integer cursor is still accepted.
   */
  cursor?: unknown;
  /**
   * Numeric Douyin hashtag id, the number in a douyin.com/hashtag/<id> link (1562727459956738 is #猫咪). A hashtag name is not accepted.
   */
  hashtagId: string;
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
   * Video order: relevance (Douyin's comprehensive ranking), most-liked, newest.
   * One of: relevance, most-liked, newest.
   * Default: relevance.
   */
  sort?: "relevance" | "most-liked" | "newest";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface DouyinHashtagVideosVideo {
  /**
   * Author's avatar image URL.
   */
  authorImage?: string;
  /**
   * Author display name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorNickname?: string;
  /**
   * Author sec_user_id. Pass it to douyin.profile or douyin.user_posts as secUserId. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorSecUserId?: string;
  /**
   * Author's Douyin handle (unique id).
   */
  authorUniqueId?: string;
  /**
   * Author user identifier. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorUserId?: string;
  /**
   * Whether the author's account is verified.
   */
  authorVerified?: boolean;
  /**
   * Video caption. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  caption?: string;
  /**
   * Comment count.
   */
  comments?: number | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Media duration in milliseconds.
   */
  durationMs?: number;
  /**
   * Pixel height of the media.
   */
  height?: number;
  /**
   * Video identifier (aweme_id). Pass it as videoId to douyin.video_comments or douyin.comment_replies. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Cover image URL.
   * Format: uri.
   */
  image?: string;
  /**
   * Like count.
   */
  likes?: number | null;
  /**
   * Two-letter region code the video was published from.
   */
  region?: string;
  /**
   * Save count.
   */
  saves?: number | null;
  /**
   * Share count.
   */
  shares?: number | null;
  /**
   * Canonical video share URL. Pass it as url to douyin.video for the full video record. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  /**
   * Playable video URL; for an image post, its soundtrack. Signed and short-lived, so the query string is load-bearing and kept intact.
   */
  videoUrl?: string;
  /**
   * Pixel width of the media.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Douyin Hashtag Videos (douyin.hashtag_videos).
 */
export interface DouyinHashtagVideosData {
  /**
   * Whether another page is available.
   */
  hasMore: boolean;
  /**
   * Opaque cursor for the next page of videos, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Normalized Douyin videos under the hashtag. Populated whenever the provider has data for the entity.
   */
  videos: DouyinHashtagVideosVideo[];
}

/**
 * Input for Douyin Profile (douyin.profile).
 */
export interface DouyinProfileInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `shortId`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("shortId" | (string & {}))[];
  /**
   * Douyin sec_user_id for the public account.
   */
  secUserId: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * The `data` payload of Douyin Profile (douyin.profile).
 */
export interface DouyinProfileData {
  /**
   * Profile biography.
   */
  bio?: string;
  /**
   * Follower count.
   */
  followers?: number;
  /**
   * Following count.
   */
  following?: number;
  /**
   * Profile image URL. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * Total likes received.
   */
  likes?: number;
  /**
   * Display name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  nickname?: string;
  /**
   * Published post count.
   */
  posts?: number;
  /**
   * Douyin sec_user_id. Populated whenever the provider has data for the entity.
   */
  secUserId: string;
  /**
   * Legacy numeric short ID.
   */
  shortId?: string;
  /**
   * Public Douyin handle when configured. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  uniqueId?: string;
  /**
   * Douyin user identifier. Populated whenever the provider has data for the entity.
   */
  userId: string;
  [extra: string]: unknown;
}

/**
 * Input for Douyin User Search (douyin.search_users).
 */
export interface DouyinSearchUsersInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor: pass the previous response's nextCursor; omit for the first page. A raw integer cursor is still accepted.
   */
  cursor?: unknown;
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
   * Keyword to search Douyin accounts for.
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface DouyinSearchUsersUser {
  /**
   * Follower count. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  followers?: number | null;
  /**
   * Avatar image URL.
   * Format: uri.
   */
  image?: string;
  /**
   * Total likes the account has received.
   */
  likes?: number | null;
  /**
   * Account display name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  nickname?: string;
  /**
   * Number of posts the account has published.
   */
  posts?: number | null;
  /**
   * Account sec_user_id. Pass it to douyin.profile, douyin.user_posts or douyin.audience_demographics as secUserId. Populated whenever the provider has data for the entity.
   */
  secUserId: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Douyin User Search (douyin.search_users).
 */
export interface DouyinSearchUsersData {
  /**
   * Whether another page is available.
   */
  hasMore: boolean;
  /**
   * Opaque cursor for the next page of users, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Matching Douyin accounts. Populated whenever the provider has data for the entity.
   */
  users: DouyinSearchUsersUser[];
}

/**
 * Input for Douyin Video Search (douyin.search_videos).
 */
export interface DouyinSearchVideosInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Backtrace token returned by the previous page.
   */
  backtrace?: string;
  /**
   * Pagination cursor: pass the previous response's nextCursor; omit for the first page. A raw integer cursor is still accepted.
   */
  cursor?: unknown;
  /**
   * Duration filter in minutes: any, under 1, 1 to 5, or over 5.
   * One of: 0, 0-1, 1-5, 5-10000.
   * Default: 0.
   */
  duration?: "0" | "0-1" | "1-5" | "5-10000";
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
   * Publication window in days. Use the canonical JSON integer 0 for any time, 1 for one day, 7 for seven days, or 180 for 180 days; legacy numeric strings remain accepted.
   */
  publishedWithin?: unknown;
  /**
   * Keyword to search for.
   */
  query: string;
  /**
   * Search ID returned by the previous page.
   */
  searchId?: string;
  /**
   * Sort order: relevance (Douyin's comprehensive ranking), most-liked, date-posted.
   * One of: relevance, most-liked, date-posted.
   * Default: relevance.
   */
  sort?: "relevance" | "most-liked" | "date-posted";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface DouyinSearchVideosVideo {
  /**
   * Author's avatar image URL.
   */
  authorImage?: string;
  /**
   * Author display name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorNickname?: string;
  /**
   * Author's Douyin handle (unique id).
   */
  authorUniqueId?: string;
  /**
   * Author user identifier. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorUserId?: string;
  /**
   * Whether the author's account is verified.
   */
  authorVerified?: boolean;
  /**
   * Video caption. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  caption?: string;
  /**
   * Comment count.
   */
  comments?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Video duration in milliseconds.
   */
  durationMs?: number;
  /**
   * Pixel height of the video.
   */
  height?: number;
  /**
   * Video identifier. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Cover image URL.
   * Format: uri.
   */
  image?: string;
  /**
   * Like count.
   */
  likes?: number;
  /**
   * Two-letter region code the video was published from.
   */
  region?: string;
  /**
   * Save count.
   */
  saves?: number;
  /**
   * Share count.
   */
  shares?: number;
  /**
   * Canonical video URL. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  /**
   * Playable video URL. The query string carries required access parameters, so keep it intact.
   */
  videoUrl?: string;
  /**
   * Play count. Absent when the source does not report it, which means unknown rather than 0.
   */
  views?: number;
  /**
   * Pixel width of the video.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Douyin Video Search (douyin.search_videos).
 */
export interface DouyinSearchVideosData {
  /**
   * Backtrace token required for the next page.
   */
  backtrace: string;
  /**
   * Whether another page is available.
   */
  hasMore: boolean;
  /**
   * Opaque cursor for the next page of videos, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Search ID required for the next page.
   */
  searchId: string;
  /**
   * Normalized matching videos. Populated whenever the provider has data for the entity.
   */
  videos: DouyinSearchVideosVideo[];
}

/**
 * Input for Douyin Trending Videos (douyin.trending_videos).
 */
export interface DouyinTrendingVideosInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Which chart to read: overall (Douyin's overall hot video chart), low-follower-hits (breakout videos from accounts with few followers), high-completion-rate (videos most often watched to the end), high-follower-growth (videos that brought their author the most new followers for their views), high-like-rate (videos with the highest likes per view).
   * One of: overall, low-follower-hits, high-completion-rate, high-follower-growth, high-like-rate.
   * Default: overall.
   */
  chart?:
    | "overall"
    | "low-follower-hits"
    | "high-completion-rate"
    | "high-follower-growth"
    | "high-like-rate";
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Optional keyword that filters the chart to videos matching it. Omit for the whole chart.
   */
  keyword?: string;
  /**
   * Requested page size, up to 200. A page often holds fewer videos than requested; page through with page, not by counting videos.
   * Range: minimum 1, maximum 200.
   * Default: 10.
   */
  limit?: number;
  /**
   * 1-based page number of the chart.
   * Range: minimum 1.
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
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Time window the chart ranks over: 1h (last hour), 24h (last day), 3d (last 3 days) or 7d (last 7 days).
   * One of: 1h, 24h, 3d, 7d.
   * Default: 24h.
   */
  window?: "1h" | "24h" | "3d" | "7d";
}

export interface DouyinTrendingVideosVideo {
  /**
   * Author's follower count.
   */
  authorFollowers?: number | null;
  /**
   * Author's avatar image URL.
   */
  authorImage?: string;
  /**
   * Author display name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorNickname?: string;
  /**
   * Video caption. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  caption?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Video duration in milliseconds; 0 for an image post.
   */
  durationMs?: number;
  /**
   * New followers per view, as a fraction.
   */
  followRate?: number | null;
  /**
   * New followers the video brought its author.
   */
  followsGained?: number | null;
  /**
   * Video identifier (aweme_id). Pass it as videoId to douyin.video_comments or douyin.comment_replies. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Cover image URL. Signed and short-lived, so the query string is load-bearing and kept intact.
   * Format: uri.
   */
  image?: string;
  /**
   * Likes per view, as a fraction (0.077 means 7.7%).
   */
  likeRate?: number | null;
  /**
   * Like count. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  likes?: number | null;
  /**
   * Douyin's heat score for the video. The chart is not sorted by it; the order of the videos array is the chart order.
   */
  score?: number | null;
  /**
   * Douyin web page of the video. Pass it as url to douyin.video for the full video record. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * Play count. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  views?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Douyin Trending Videos (douyin.trending_videos).
 */
export interface DouyinTrendingVideosData {
  /**
   * Number of videos on the whole chart for this window, chart and keyword.
   */
  total: number;
  /**
   * Videos on this page of the chart, in chart order (rank 1 first). Populated whenever the provider has data for the entity.
   */
  videos: DouyinTrendingVideosVideo[];
}

/**
 * Input for Douyin User Posts (douyin.user_posts).
 */
export interface DouyinUserPostsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor: pass the previous response's nextCursor; omit for the first page. A raw integer cursor is still accepted.
   */
  cursor?: unknown;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Requested page size. Values up to 20 are recommended.
   * Default: 20.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `isPinned`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "authorImage"
    | "authorUniqueId"
    | "authorVerified"
    | "durationMs"
    | "height"
    | "isPinned"
    | "region"
    | "width"
    | (string & {})
  )[];
  /**
   * Douyin sec_user_id for the public account.
   */
  secUserId: string;
  /**
   * Post order: newest, most-popular.
   * One of: newest, most-popular.
   * Default: newest.
   */
  sort?: "newest" | "most-popular";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface DouyinUserPostsPost {
  /**
   * Author's avatar image URL. Null when the serving source does not report it.
   */
  authorImage?: string | null;
  /**
   * Author display name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorNickname?: string;
  /**
   * Author sec_user_id. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorSecUserId?: string;
  /**
   * Author's Douyin handle (unique id). Null when the serving source does not report it.
   */
  authorUniqueId?: string | null;
  /**
   * Author user identifier. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorUserId?: string;
  /**
   * Whether the author's account is verified. Null when the serving source does not report it.
   */
  authorVerified?: boolean | null;
  /**
   * Post caption. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  caption?: string;
  /**
   * Comment count.
   */
  comments?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Media duration in milliseconds. One source knows it only to the whole second.
   */
  durationMs?: number;
  /**
   * Pixel height of the media. Null when the serving source does not report it.
   */
  height?: number | null;
  /**
   * Post identifier. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Cover image URL.
   * Format: uri.
   */
  image?: string;
  /**
   * Whether the account has pinned this video to its profile; pinned videos can appear before newer ones. Null when the serving source does not report it.
   */
  isPinned?: boolean | null;
  /**
   * Like count.
   */
  likes?: number;
  /**
   * Two-letter region code the post was published from. Null when the serving source does not report it.
   */
  region?: string | null;
  /**
   * Save count.
   */
  saves?: number;
  /**
   * Share count.
   */
  shares?: number;
  /**
   * Canonical post URL. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  /**
   * Play count. Absent when the source does not report it, which means unknown rather than 0.
   */
  views?: number;
  /**
   * Pixel width of the media. Null when the serving source does not report it.
   */
  width?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Douyin User Posts (douyin.user_posts).
 */
export interface DouyinUserPostsData {
  /**
   * Whether another page is available.
   */
  hasMore: boolean;
  /**
   * Opaque cursor for the next page of posts, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Normalized Douyin posts. Populated whenever the provider has data for the entity.
   */
  posts: DouyinUserPostsPost[];
}

/**
 * Input for Douyin Video (douyin.video).
 */
export interface DouyinVideoInput {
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
   * Public Douyin video share URL.
   * Format: uri.
   */
  url: string;
}

/**
 * The `data` payload of Douyin Video (douyin.video).
 */
export interface DouyinVideoData {
  /**
   * Author's avatar image URL.
   */
  authorImage?: string;
  /**
   * Author display name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorNickname?: string;
  /**
   * Author sec_user_id. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorSecUserId?: string;
  /**
   * Author's Douyin handle (unique id).
   */
  authorUniqueId?: string;
  /**
   * Author user identifier. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorUserId?: string;
  /**
   * Whether the author's account is verified.
   */
  authorVerified?: boolean;
  /**
   * Video caption. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  caption?: string;
  /**
   * Comment count.
   */
  comments?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Video duration in milliseconds.
   */
  durationMs?: number;
  /**
   * Pixel height of the video.
   */
  height?: number;
  /**
   * Video identifier. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Video cover image URL.
   * Format: uri.
   */
  image?: string;
  /**
   * Like count.
   */
  likes?: number;
  /**
   * Two-letter region code the video was published from.
   */
  region?: string;
  /**
   * Save count.
   */
  saves?: number;
  /**
   * Share count.
   */
  shares?: number;
  /**
   * Canonical Douyin video URL. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  /**
   * Playable video URL. The query string carries required access parameters, so keep it intact.
   */
  videoUrl?: string;
  /**
   * Play count. Absent when the source does not report it, which means unknown rather than 0.
   */
  views?: number;
  /**
   * Pixel width of the video.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * Input for Douyin Video Comments (douyin.video_comments).
 */
export interface DouyinVideoCommentsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor: pass the previous response's nextCursor; omit for the first page. A raw integer cursor is still accepted.
   */
  cursor?: unknown;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `authorImage`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("authorImage" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Douyin aweme_id for the video.
   */
  videoId: string;
}

export interface DouyinVideoCommentsComment {
  /**
   * Author profile image URL, or null when the serving source does not return one.
   * Format: uri.
   */
  authorImage?: string | null;
  /**
   * Author display name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorNickname?: string;
  /**
   * Author sec_user_id. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorSecUserId?: string;
  /**
   * Author public handle.
   */
  authorUniqueId?: string;
  /**
   * Author user identifier. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  authorUserId?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Comment identifier. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Approximate location label shown by Douyin.
   */
  ipLabel?: string;
  /**
   * Comment like count.
   */
  likes?: number;
  /**
   * Direct reply count.
   */
  replyCount?: number;
  /**
   * Comment text. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  text?: string;
  /**
   * Commented video identifier. Populated whenever the provider has data for the entity.
   */
  videoId: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Douyin Video Comments (douyin.video_comments).
 */
export interface DouyinVideoCommentsData {
  /**
   * Normalized video comments. Populated whenever the provider has data for the entity.
   */
  comments: DouyinVideoCommentsComment[];
  /**
   * Whether another page is available.
   */
  hasMore: boolean;
  /**
   * Opaque cursor for the next page of comments, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Total comment count reported by Douyin.
   */
  total: number;
}

/**
 * Typed methods for the douyin platform. Attached to the AnyAPI client as
 * `client.douyin`.
 */
export class DouyinNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Douyin Audience Demographics
   *
   * Follower demographics of a Douyin creator: gender, age, province, city, city tier, phone brand, interests and audience group.
   *
   * @example
   * const res = await client.douyin.audienceDemographics({ secUserId: "MS4wLjABAAAANXSltcLCzDGmdNFI2Q_QixVTr67NiYzjKOIP5s03CAE" });
   */
  audienceDemographics(
    input: DouyinAudienceDemographicsInput,
    options?: RequestOptions,
  ): Promise<RunResult<DouyinAudienceDemographicsData>> {
    return this._core.run("douyin.audience_demographics", input, options);
  }

  /**
   * Douyin Comment Replies
   *
   * List public replies to a comment on a Douyin video with author and engagement data.
   *
   * @example
   * const res = await client.douyin.commentReplies({ commentId: "7668997619310969609", videoId: "7668732355708451242" });
   */
  commentReplies(
    input: DouyinCommentRepliesInput,
    options?: RequestOptions,
  ): Promise<RunResult<DouyinCommentRepliesData>> {
    return this._core.run("douyin.comment_replies", input, options);
  }

  /**
   * Douyin Hashtag Videos
   *
   * List public Douyin videos under a hashtag with engagement data, author details and pagination.
   *
   * @example
   * const res = await client.douyin.hashtagVideos({ hashtagId: "1562727459956738", sort: "relevance" });
   */
  hashtagVideos(
    input: DouyinHashtagVideosInput,
    options?: RequestOptions,
  ): Promise<RunResult<DouyinHashtagVideosData>> {
    return this._core.run("douyin.hashtag_videos", input, options);
  }

  /**
   * Douyin Profile
   *
   * Look up a public Douyin profile by sec_user_id and return normalized profile statistics.
   *
   * @example
   * const res = await client.douyin.profile({ secUserId: "MS4wLjABAAAANXSltcLCzDGmdNFI2Q_QixVTr67NiYzjKOIP5s03CAE" });
   */
  profile(
    input: DouyinProfileInput,
    options?: RequestOptions,
  ): Promise<RunResult<DouyinProfileData>> {
    return this._core.run("douyin.profile", input, options);
  }

  /**
   * Douyin User Search
   *
   * Search Douyin accounts by keyword and return each account's sec_user_id, followers, likes and post count.
   *
   * @example
   * const res = await client.douyin.searchUsers({ query: "美食" });
   */
  searchUsers(
    input: DouyinSearchUsersInput,
    options?: RequestOptions,
  ): Promise<RunResult<DouyinSearchUsersData>> {
    return this._core.run("douyin.search_users", input, options);
  }

  /**
   * Douyin Video Search
   *
   * Search public Douyin videos by keyword with sorting, time, duration, and content filters.
   *
   * @example
   * const res = await client.douyin.searchVideos({ query: "机器人", duration: "0", publishedWithin: 0, sort: "relevance" });
   */
  searchVideos(
    input: DouyinSearchVideosInput,
    options?: RequestOptions,
  ): Promise<RunResult<DouyinSearchVideosData>> {
    return this._core.run("douyin.search_videos", input, options);
  }

  /**
   * Douyin Trending Videos
   *
   * List Douyin's trending video charts by time window and chart type, with views, likes and author reach.
   *
   * @example
   * const res = await client.douyin.trendingVideos({ chart: "overall", limit: 10, window: "24h" });
   */
  trendingVideos(
    input: DouyinTrendingVideosInput,
    options?: RequestOptions,
  ): Promise<RunResult<DouyinTrendingVideosData>> {
    return this._core.run("douyin.trending_videos", input, options);
  }

  /**
   * Douyin User Posts
   *
   * List public posts from a Douyin user with normalized engagement data and pagination.
   *
   * @example
   * const res = await client.douyin.userPosts({ secUserId: "MS4wLjABAAAANXSltcLCzDGmdNFI2Q_QixVTr67NiYzjKOIP5s03CAE", limit: 20, sort: "newest" });
   */
  userPosts(
    input: DouyinUserPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<DouyinUserPostsData>> {
    return this._core.run("douyin.user_posts", input, options);
  }

  /**
   * Douyin Video
   *
   * Fetch a public Douyin video by share URL with normalized author and engagement data.
   *
   * @example
   * const res = await client.douyin.video({ url: "https://www.douyin.com/video/7643786157655014031" });
   */
  video(
    input: DouyinVideoInput,
    options?: RequestOptions,
  ): Promise<RunResult<DouyinVideoData>> {
    return this._core.run("douyin.video", input, options);
  }

  /**
   * Douyin Video Comments
   *
   * List public comments on a Douyin video with author and engagement data.
   *
   * @example
   * const res = await client.douyin.videoComments({ videoId: "7448118827402972455" });
   */
  videoComments(
    input: DouyinVideoCommentsInput,
    options?: RequestOptions,
  ): Promise<RunResult<DouyinVideoCommentsData>> {
    return this._core.run("douyin.video_comments", input, options);
  }
}
