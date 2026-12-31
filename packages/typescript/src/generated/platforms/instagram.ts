// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for Instagram About This Account (instagram.account_about).
 */
export interface InstagramAccountAboutInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Instagram username without the leading @.
   */
  handle: string;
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
 * The `data` payload of Instagram About This Account (instagram.account_about).
 */
export interface InstagramAccountAboutData {
  /**
   * Country the account is based in, as Instagram names it. Null when the account does not share it.
   */
  country?: string | null;
  /**
   * How many former usernames Instagram's About page lists for the account; 0 when it lists none. The former usernames themselves are not returned.
   */
  formerUsernamesCount?: number;
  /**
   * Month and year the account joined Instagram, as Instagram shows it, such as "January 2020". Instagram does not show the day. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  joined?: string;
  /**
   * The account's current username. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * True when the account carries a verified badge.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

/**
 * Input for Instagram Reels by Audio (instagram.audio_reels).
 */
export interface InstagramAudioReelsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Audio identifier from the Instagram audio page URL.
   */
  audioId: string;
  /**
   * Pagination cursor returned by a previous response.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `reshares`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a reel that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "facebookViews"
    | "locationId"
    | "locationLat"
    | "locationLng"
    | "locationName"
    | "paidPartnership"
    | "productType"
    | "reshares"
    | "taggedUsers"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface InstagramAudioReelsReel {
  /**
   * Profile picture URL of the reel's author.
   */
  avatarUrl?: string;
  /**
   * Reel caption text.
   */
  caption?: string;
  code: string;
  /**
   * Instagram comments on the reel, excluding the Facebook comments of a reel shared to Facebook.
   */
  comments: number;
  /**
   * When Instagram says the reel was published, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Instagram holds two dates for some reels, the day the reel first appeared and a later one, and a source can return either.
   */
  createdUtc?: number;
  /**
   * Display name of the reel's author.
   */
  displayName?: string;
  /**
   * Reel duration in seconds.
   */
  durationSeconds?: number;
  /**
   * Likes of the reel on Facebook when it is cross-posted there, as the serving source reports them; a large count may be capped rather than exact. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookLikes?: number | null;
  /**
   * Plays of the reel on Facebook when it is cross-posted there. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookViews?: number | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Hashtags carried in the caption, each including its leading #. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Thumbnail image URL for the reel.
   */
  image?: string;
  likes: number;
  /**
   * Instagram location id the post is tagged at. Null when the post is not tagged at a location or this source does not report it.
   */
  locationId?: string | null;
  /**
   * Latitude of the tagged location, in decimal degrees. Null when the post is not tagged at a location or this source does not report it.
   */
  locationLat?: number | null;
  /**
   * Longitude of the tagged location, in decimal degrees. Null when the post is not tagged at a location or this source does not report it.
   */
  locationLng?: number | null;
  /**
   * Name of the location the post is tagged at. Null when the post is not tagged at a location or this source does not report it.
   */
  locationName?: string | null;
  /**
   * Accounts @mentioned in the caption, each including its leading @. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  mentions?: string[];
  /**
   * Whether the post is tagged as a paid partnership. Null when this source does not report it.
   */
  paidPartnership?: boolean | null;
  /**
   * Instagram's own play count for the reel, without the Facebook plays of a cross-posted reel. This is not the view count Instagram's app shows, which can be much smaller; instagram.post returns that figure as displayedViews.
   */
  plays: number;
  /**
   * Instagram's own surface label for the post, such as feed, clips or carousel_container. Null when this source does not report it.
   */
  productType?: string | null;
  /**
   * Number of times the post has been reshared, when Instagram reports it. Null when this source does not report it.
   */
  reshares?: number | null;
  /**
   * Accounts tagged in the media. Null when this source does not report it.
   */
  taggedUsers?: InstagramAudioReelsTaggedUser[] | null;
  /**
   * True when the author's account carries a verified badge.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

export interface InstagramAudioReelsTaggedUser {
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Reels by Audio (instagram.audio_reels).
 */
export interface InstagramAudioReelsData {
  hasMore: boolean;
  /**
   * Opaque cursor for the next page of reels, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  reels: InstagramAudioReelsReel[];
}

/**
 * Input for Instagram Basic Profile (instagram.basic_profile).
 */
export interface InstagramBasicProfileInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `posts`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    "bioLinks" | "isBusiness" | "posts" | "title" | "url" | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Instagram numeric user id (the account's internal all-digits id, e.g. 314216), NOT the @handle or profile URL. Passing a handle here returns no profile.
   */
  userId: string;
}

export interface InstagramBasicProfileBioLink {
  /**
   * Display label for the link, empty when the account set none.
   */
  title?: string;
  /**
   * Destination URL, exactly as the account published it.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Basic Profile (instagram.basic_profile).
 */
export interface InstagramBasicProfileData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  avatarUrl: string;
  bio: string;
  /**
   * Every link the account publishes in its bio, in the order Instagram returns them. Null when this source does not report them.
   */
  bioLinks?: InstagramBasicProfileBioLink[] | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  displayName: string;
  externalUrl: string;
  followers: number;
  following: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Whether Instagram flags the account as a business account. Null when this source does not report it.
   */
  isBusiness?: boolean | null;
  /**
   * Total number of posts on the account. Null when this source does not report it.
   */
  posts?: number | null;
  private: boolean;
  /**
   * Populated whenever the provider has data for the entity.
   */
  userId: string;
  verified: boolean;
  [extra: string]: unknown;
}

/**
 * Input for Instagram Comment Likers (instagram.comment_likers).
 */
export interface InstagramCommentLikersInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Instagram's numeric comment id, as instagram.post_comments returns it in a comment's id. An id that is not a number is refused as invalid input, with no charge.
   */
  commentId: string;
  /**
   * Pagination cursor from a previous response's nextCursor.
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

export interface InstagramCommentLikersLiker {
  /**
   * Profile picture URL, as Instagram's CDN serves it.
   * Format: uri.
   */
  avatarUrl: string;
  /**
   * Account display name. Can be empty.
   */
  displayName: string;
  /**
   * Whether the account is private.
   */
  private: boolean;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId: string;
  /**
   * Instagram username without the leading @. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * Whether the account carries Instagram's verified badge.
   */
  verified: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Comment Likers (instagram.comment_likers).
 */
export interface InstagramCommentLikersData {
  /**
   * One page of accounts that liked the comment, up to 50 per call. Populated whenever the provider has data for the entity.
   */
  likers: InstagramCommentLikersLiker[];
  /**
   * Opaque cursor for the next page of likers, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
}

/**
 * Input for Instagram Comment Replies (instagram.comment_replies).
 */
export interface InstagramCommentRepliesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Instagram comment ID (a comment's id from the Instagram Post Comments endpoint).
   */
  commentId: string;
  /**
   * Pagination cursor from a previous response's nextCursor.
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
   * Full Instagram post or reel URL the comment belongs to, carrying the media shortcode: /p/, /reel/, /reels/, or /tv/. A profile URL such as https://www.instagram.com/username names no post, so it is refused as invalid input, with no charge.
   */
  url: string;
}

export interface InstagramCommentRepliesComment {
  /**
   * Username of the account that wrote the reply, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * URL of the replying account's profile avatar image.
   */
  avatarUrl?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * The reply's Instagram comment ID, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Number of likes on the reply. Omitted when no like count is reported for the reply.
   */
  likes?: number;
  /**
   * The reply's text content. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Instagram user id of the replying account.
   */
  userId?: string;
  /**
   * Whether the reply's author has a verified badge.
   */
  verified: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Comment Replies (instagram.comment_replies).
 */
export interface InstagramCommentRepliesData {
  /**
   * Replies to the requested comment, oldest first. Populated whenever the provider has data for the entity.
   */
  comments: InstagramCommentRepliesComment[];
  /**
   * Opaque cursor for the next page of replies, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
}

/**
 * Input for Instagram Profile Embed (instagram.embed).
 */
export interface InstagramEmbedInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Instagram username without the leading @.
   */
  handle: string;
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
 * The `data` payload of Instagram Profile Embed (instagram.embed).
 */
export interface InstagramEmbedData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  html: string;
  [extra: string]: unknown;
}

/**
 * Input for Instagram Hashtag Finder (instagram.find_hashtags).
 */
export interface InstagramFindHashtagsInput {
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
   * Keyword to find hashtags for, in any language, with or without a leading #. One call returns one page of results; there is no next page.
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface InstagramFindHashtagsHashtag {
  /**
   * Instagram hashtag id, as a string so every digit is exact. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Hashtag without the #. Pass it to instagram.search_hashtag or instagram.hashtag_analytics. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Number of posts using the hashtag. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  postsCount?: number | null;
  /**
   * Link to the hashtag's page on Instagram. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Hashtag Finder (instagram.find_hashtags).
 */
export interface InstagramFindHashtagsData {
  /**
   * Hashtags matching the keyword in Instagram's order, usually around 55 per search. Populated whenever the provider has data for the entity.
   */
  hashtags: InstagramFindHashtagsHashtag[];
}

/**
 * Input for Instagram Followers (instagram.followers).
 */
export interface InstagramFollowersInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit it for the first page. A page holds up to 200 followers, depending on the source. Verified accounts usually have only one page. With fullCoverage:true, send fullCoverage:true again with the cursor, or the page is refused as invalid input with no charge.
   */
  cursor?: string;
  /**
   * Ask for more followers of an account whose list stops after one page of about 50, as it usually does for verified accounts. In tests the first page returned about 80 to 100 followers instead, and nextCursor sometimes led to one more short page; this never returns the whole list. For other accounts, leave it off and page with nextCursor, which costs less and goes further. Each page is billed separately, at a higher price than a request without fullCoverage. Send it on every page of a walk, including cursor pages.
   * Default: false.
   */
  fullCoverage?: boolean;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `private`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: ("private" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now. On this endpoint, a source marked `byName` in `lanes` serves only requests that name it in `source`: a request that does not name it is never answered by it, even when every other source fails, except a next page continuing a cursor it issued. Its results can differ from the other sources', so name it after testing it.
   */
  source?: string[];
  /**
   * The Instagram username, user ID, or profile URL whose followers to list (e.g. natgeo).
   */
  username: string;
}

export interface InstagramFollowersItem {
  /**
   * The follower's username, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * The follower's numeric Instagram user ID, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * URL of the follower's profile picture, kept whole because its query carries the CDN signature. Empty when the upstream omits it.
   */
  image?: string;
  /**
   * The follower's display name. Empty when the account has none.
   */
  name?: string;
  /**
   * Whether the follower's account is private.
   */
  private?: boolean;
  /**
   * Canonical URL of the follower's profile, with tracking query params stripped. Empty when the lane does not return it.
   */
  url?: string;
  /**
   * Whether the follower's account is verified.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Followers (instagram.followers).
 */
export interface InstagramFollowersData {
  /**
   * One page of follower records for the target account, up to 200 depending on the source, in the order the source returns them. See nextCursor for the rest. Populated whenever the provider has data for the entity.
   */
  items: InstagramFollowersItem[];
  /**
   * Opaque cursor for the next page of followers; pass it back as cursor. Null or empty when the source has no more followers to give: usually after one page of about 50 for verified accounts, and sometimes before the count shown on the profile.
   */
  nextCursor?: string | null;
}

/**
 * Input for Instagram Following (instagram.following).
 */
export interface InstagramFollowingInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor. Omit it for the first page. A page holds up to 200 accounts, depending on the source.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `private`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: ("private" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now. On this endpoint, a source marked `byName` in `lanes` serves only requests that name it in `source`: a request that does not name it is never answered by it, even when every other source fails, except a next page continuing a cursor it issued. Its results can differ from the other sources', so name it after testing it.
   */
  source?: string[];
  /**
   * The Instagram username, user ID, or profile URL whose following list to fetch (e.g. natgeo).
   */
  username: string;
}

export interface InstagramFollowingItem {
  /**
   * The followed account's username, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * The followed account's numeric Instagram user ID, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * URL of the followed account's profile picture, kept whole because its query carries the CDN signature. Empty when the upstream omits it.
   */
  image?: string;
  /**
   * The followed account's display name. Empty when the account has none.
   */
  name?: string;
  /**
   * Whether the followed account is private.
   */
  private?: boolean;
  /**
   * Canonical URL of the followed account's profile, with tracking query params stripped. Empty when the lane does not return it.
   */
  url?: string;
  /**
   * Whether the followed account is verified.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Following (instagram.following).
 */
export interface InstagramFollowingData {
  /**
   * One page of the accounts the target user follows, up to 200 depending on the source, in the order the source returns them. See nextCursor for the rest. Populated whenever the provider has data for the entity.
   */
  items: InstagramFollowingItem[];
  /**
   * Opaque cursor for the next page of results; pass it back as cursor. Null or empty when the source has no more accounts to give, which can be before the count shown on the profile.
   */
  nextCursor?: string | null;
}

/**
 * Input for Instagram Hashtag Analytics (instagram.hashtag_analytics).
 */
export interface InstagramHashtagAnalyticsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * The Instagram hashtag to analyze, with or without the # symbol (e.g. streetphotography). Spaces are removed, since a hashtag cannot contain one.
   */
  hashtag: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Deprecated. Has no effect.
   * Range: minimum 1, maximum 20.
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

export interface InstagramHashtagAnalyticsItem {
  /**
   * Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  id?: string;
  /**
   * Hashtag (without #). Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Total posts using the hashtag.
   */
  postsCount?: number;
  /**
   * Human-formatted post count (e.g. 793.54 M). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  postsFormatted?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Hashtag Analytics (instagram.hashtag_analytics).
 */
export interface InstagramHashtagAnalyticsData {
  /**
   * Hashtag record: hashtag name and total post count. Populated whenever the provider has data for the entity.
   */
  items: InstagramHashtagAnalyticsItem[];
}

/**
 * Input for Instagram Hashtag Recent Posts (instagram.hashtag_recent_posts).
 */
export interface InstagramHashtagRecentPostsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor.
   */
  cursor?: string;
  /**
   * Hashtag to monitor, without the leading #. Spaces are removed, since a hashtag cannot contain one.
   */
  hashtag: string;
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

export interface InstagramHashtagRecentPostsPost {
  /**
   * Profile picture URL of the author.
   */
  avatarUrl?: string;
  /**
   * Post caption text, including its hashtags. Populated whenever the provider has data for the entity.
   */
  caption: string;
  /**
   * Number of items in the carousel. Absent on a single-image post.
   */
  carouselCount?: number;
  /**
   * Instagram comments on the post, excluding the Facebook comments of a post shared to Facebook, except from a source whose capabilities.fieldMeanings declares comments as includes_facebook: that source's count also includes them, because its data does not separate them. Usually zero on a post this new.
   */
  comments?: number;
  /**
   * Whether the author has hidden the like and view counts.
   */
  countsHidden?: boolean;
  /**
   * When Instagram says the post was published, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Instagram holds two dates for some reels, the day the reel first appeared and a later one, and a source can return either. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Display name of the author.
   */
  displayName?: string;
  /**
   * Hashtags carried in the caption, each including its leading #. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * Original pixel height of the media.
   */
  height?: number;
  /**
   * Instagram media id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Like count. Usually zero on a post this new.
   */
  likes?: number;
  /**
   * Instagram location id the post is tagged at.
   */
  locationId?: string;
  /**
   * Latitude of the tagged place.
   */
  locationLat?: number;
  /**
   * Longitude of the tagged place.
   */
  locationLng?: number;
  /**
   * Place name tagged on the post. Absent when the poster tagged none, which is most posts.
   */
  locationName?: string;
  /**
   * Cover media for the post. A carousel reports its full size in carouselCount.
   */
  media?: InstagramHashtagRecentPostsMedia[];
  /**
   * Accounts @mentioned in the caption, each including its leading @.
   */
  mentions?: string[];
  /**
   * True when the post is tagged as a paid partnership.
   */
  paidPartnership?: boolean;
  /**
   * True when the author's account is private.
   */
  private?: boolean;
  /**
   * Instagram product type of the media, for example feed, clips or igtv.
   */
  productType?: string;
  /**
   * Short code in the post permalink. Populated whenever the provider has data for the entity.
   */
  shortcode: string;
  /**
   * Credited artist of a licensed track, or the username of the account whose original audio it is. Absent when the post has no sound.
   */
  soundAuthor?: string;
  /**
   * Name of the sound. "Original audio" means the creator's own audio rather than a licensed track. Absent when the post has no sound.
   */
  soundTitle?: string;
  /**
   * Canonical permalink to the post. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Instagram user id of the author.
   */
  userId?: string;
  /**
   * Username of the account that posted. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * True when the author's account carries a verified badge.
   */
  verified?: boolean;
  /**
   * Original pixel width of the media.
   */
  width?: number;
  [extra: string]: unknown;
}

export interface InstagramHashtagRecentPostsMedia {
  /**
   * One of photo or video. Videos are rare in this feed; Instagram keeps reels on a separate tab.
   */
  type: string;
  /**
   * Image URL. For a video this is the cover frame.
   * Format: uri.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Hashtag Recent Posts (instagram.hashtag_recent_posts).
 */
export interface InstagramHashtagRecentPostsData {
  /**
   * Opaque cursor for the next page of posts, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Posts under the hashtag, newest first. Engagement counts are usually zero because the posts are minutes old. Populated whenever the provider has data for the entity.
   */
  posts: InstagramHashtagRecentPostsPost[];
}

/**
 * Input for Instagram Hashtag Top Posts (instagram.hashtag_top_posts).
 */
export interface InstagramHashtagTopPostsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor.
   */
  cursor?: string;
  /**
   * Hashtag to fetch, without the leading #. Spaces are removed, since a hashtag cannot contain one.
   */
  hashtag: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `soundTitle`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "audioId"
    | "coauthors"
    | "facebookLikes"
    | "facebookViews"
    | "locationId"
    | "locationLat"
    | "locationLng"
    | "locationName"
    | "paidPartnership"
    | "productType"
    | "reshares"
    | "soundAuthor"
    | "soundTitle"
    | "taggedUsers"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface InstagramHashtagTopPostsPost {
  /**
   * Instagram audio id of the sound; pass it to instagram.audio_reels as audioId to list reels that use it. Null when the post has no sound or this source does not report it.
   */
  audioId?: string | null;
  /**
   * Profile picture URL of the posting account. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  avatarUrl?: string;
  /**
   * Post caption text, including its hashtags. Populated whenever the provider has data for the entity.
   */
  caption: string;
  /**
   * Accounts listed as coauthors of the post. Null when this source does not report it.
   */
  coauthors?: InstagramHashtagTopPostsCoauthor[] | null;
  /**
   * Instagram comments on the post, excluding the Facebook comments of a post shared to Facebook, except from a source whose capabilities.fieldMeanings declares comments as includes_facebook: that source's count also includes them, because its data does not separate them.
   */
  comments?: number;
  /**
   * Whether the author has hidden the like and view counts. Absent or null when the serving source does not report it.
   */
  countsHidden?: boolean | null;
  /**
   * When Instagram says the post was published, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Instagram holds two dates for some reels, the day the reel first appeared and a later one, and a source can return either.
   */
  createdUtc?: number;
  /**
   * Display name of the posting account. Absent or null when the serving source does not report it.
   */
  displayName?: string | null;
  /**
   * Video duration in seconds. Absent on photo posts.
   */
  durationSeconds?: number;
  /**
   * Likes of the post on Facebook when it is cross-posted there, as the serving source reports them; a large count may be capped rather than exact. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookLikes?: number | null;
  /**
   * Plays of the post on Facebook when it is cross-posted there. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookViews?: number | null;
  /**
   * Hashtags carried in the caption, each including its leading #. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * Instagram media id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Instagram likes on the post, excluding the Facebook likes of a post shared to Facebook, except from a source whose capabilities.fieldMeanings declares likes as includes_facebook: that source's count also includes them, because its data does not separate them. Absent when the account hides it.
   */
  likes?: number;
  /**
   * Instagram location id the post is tagged at. Null when the post is not tagged at a location or this source does not report it.
   */
  locationId?: string | null;
  /**
   * Latitude of the tagged location, in decimal degrees. Null when the post is not tagged at a location or this source does not report it.
   */
  locationLat?: number | null;
  /**
   * Longitude of the tagged location, in decimal degrees. Null when the post is not tagged at a location or this source does not report it.
   */
  locationLng?: number | null;
  /**
   * Name of the location the post is tagged at. Null when the post is not tagged at a location or this source does not report it.
   */
  locationName?: string | null;
  /**
   * Photo and video attachments on the post.
   */
  media?: InstagramHashtagTopPostsMedia[];
  /**
   * Accounts @mentioned in the caption, each including its leading @. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  mentions?: string[];
  /**
   * Whether the post is tagged as a paid partnership. Null when this source does not report it.
   */
  paidPartnership?: boolean | null;
  /**
   * Instagram's own surface label for the post, such as feed, clips or carousel_container. Null when this source does not report it.
   */
  productType?: string | null;
  /**
   * Number of times the post has been reshared, when Instagram reports it. Null when this source does not report it.
   */
  reshares?: number | null;
  /**
   * Short code in the post permalink. Populated whenever the provider has data for the entity.
   */
  shortcode: string;
  /**
   * Credited artist of a licensed track, or the username of the account whose original audio it is. Null when the post has no sound or this source does not report it.
   */
  soundAuthor?: string | null;
  /**
   * Name of the sound. "Original audio" means the creator's own audio rather than a licensed track. Null when the post has no sound or this source does not report it.
   */
  soundTitle?: string | null;
  /**
   * Accounts tagged in the media. Null when this source does not report it.
   */
  taggedUsers?: InstagramHashtagTopPostsTaggedUser[] | null;
  /**
   * Canonical permalink to the post. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Instagram user id of the posting account. Absent or null when the serving source does not report it.
   */
  userId?: string | null;
  /**
   * Username of the account that posted. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * True when the posting account is verified.
   */
  verified?: boolean;
  /**
   * Instagram's own play count for the post, without the Facebook plays of a cross-posted reel. On a few reels it can be higher than Instagram's own count, because some sources give only a total here; instagram.post returns the exact count as plays. This is not the view count Instagram's app shows, which can be much smaller; instagram.post returns that figure as displayedViews. Present on video posts.
   */
  views?: number;
  [extra: string]: unknown;
}

export interface InstagramHashtagTopPostsCoauthor {
  /**
   * Coauthor's profile picture URL, as Instagram's CDN serves it.
   * Format: uri.
   */
  avatarUrl?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  [extra: string]: unknown;
}

export interface InstagramHashtagTopPostsMedia {
  /**
   * Video duration of this item in seconds. Absent or null on photos, or when the serving source does not report it.
   */
  durationSeconds?: number | null;
  /**
   * Pixel height of the media item. Absent or null when the serving source does not report it.
   */
  height?: number | null;
  /**
   * One of photo or video.
   */
  type: string;
  /**
   * Image URL. For a video this is the cover frame.
   * Format: uri.
   */
  url: string;
  /**
   * Playable video file URL. Present only for video items.
   * Format: uri.
   */
  videoUrl?: string;
  /**
   * Pixel width of the media item. Absent or null when the serving source does not report it.
   */
  width?: number | null;
  [extra: string]: unknown;
}

export interface InstagramHashtagTopPostsTaggedUser {
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Hashtag Top Posts (instagram.hashtag_top_posts).
 */
export interface InstagramHashtagTopPostsData {
  /**
   * Opaque cursor for the next page of posts, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Top-ranked posts for the hashtag, ordered by Instagram's engagement model rather than by time. Populated whenever the provider has data for the entity.
   */
  posts: InstagramHashtagTopPostsPost[];
}

/**
 * Input for Instagram Highlight Detail (instagram.highlight_detail).
 */
export interface InstagramHighlightDetailInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * The highlight to retrieve: its numeric id (e.g. 18201653992314974), the highlight:<id> form, or its highlight URL (https://www.instagram.com/stories/highlights/<id>/). instagram.user_highlights returns the id of each highlight.
   */
  id: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `createdUtc`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("createdUtc" | "locations" | "mentions" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface InstagramHighlightDetailItem {
  /**
   * Instagram media shortcode.
   */
  code?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * Video duration in seconds, when the item is a video.
   */
  durationSeconds?: number;
  /**
   * True when the media carries an audio track.
   */
  hasAudio?: boolean;
  /**
   * Media pixel height.
   */
  height?: number;
  /**
   * Media identifier.
   */
  id?: string;
  /**
   * Direct URL to the media image (highest resolution).
   */
  image?: string;
  /**
   * Web addresses the link stickers on the item open, without Instagram's redirect or click-tracking parameters. Empty when it carries none.
   */
  links: string[];
  /**
   * Places tagged with a location sticker on the item. Empty when it tags none; null when the source does not report locations.
   */
  locations?: InstagramHighlightDetailLocation[] | null;
  /**
   * Media type: 1 = image, 2 = video.
   */
  mediaType?: number;
  /**
   * Usernames of the accounts tagged with a mention sticker on the item, without the leading @. Empty when it tags none; null when the source does not report mentions.
   */
  mentions?: string[] | null;
  /**
   * True when the item is tagged as a paid partnership.
   */
  paidPartnership?: boolean;
  /**
   * Instagram product type of the media, for example story.
   */
  productType?: string;
  /**
   * Link stickers placed on the item. Empty when it carries none.
   */
  stickers: InstagramHighlightDetailSticker[];
  /**
   * Direct URL to the media video, when the item is a video.
   */
  videoUrl?: string;
  /**
   * Media pixel width.
   */
  width?: number;
  [extra: string]: unknown;
}

export interface InstagramHighlightDetailLocation {
  /**
   * Instagram location identifier.
   */
  id?: string;
  /**
   * Latitude in decimal degrees.
   */
  lat?: number;
  /**
   * Longitude in decimal degrees.
   */
  lng?: number;
  /**
   * Location name.
   */
  name?: string;
  [extra: string]: unknown;
}

export interface InstagramHighlightDetailSticker {
  /**
   * Sticker identifier.
   */
  id?: string;
  /**
   * Text shown on a link sticker.
   */
  linkTitle?: string;
  /**
   * Web address the link sticker opens, without Instagram's redirect or click-tracking parameters.
   */
  linkUrl?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Highlight Detail (instagram.highlight_detail).
 */
export interface InstagramHighlightDetailData {
  /**
   * Profile picture URL of the account that owns the highlight.
   */
  avatarUrl?: string;
  /**
   * URL of the highlight cover image. Populated whenever the provider has data for the entity.
   */
  coverUrl: string;
  /**
   * UTC epoch timestamp in seconds (Unix time) the highlight was created, or null when the source does not report it. Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number | null;
  /**
   * Highlight identifier. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * The media items inside the highlight, in the order the upstream returned them.
   */
  items?: InstagramHighlightDetailItem[];
  /**
   * Number of media items in the highlight.
   */
  mediaCount: number;
  /**
   * Handle of the account that owns the highlight. Populated whenever the provider has data for the entity.
   */
  ownerHandle: string;
  /**
   * Highlight title. Populated whenever the provider has data for the entity.
   */
  title: string;
  [extra: string]: unknown;
}

/**
 * Input for Instagram Location Details (instagram.location_details).
 */
export interface InstagramLocationDetailsInput {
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
   * Instagram's numeric location id, as instagram.search_locations returns it. An id that is not a number is refused as invalid input, with no charge.
   */
  locationId: string;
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
 * The `data` payload of Instagram Location Details (instagram.location_details).
 */
export interface InstagramLocationDetailsData {
  /**
   * Street address. Usually present for businesses and absent for cities and regions.
   */
  address?: string;
  /**
   * Username of the Instagram business account linked to the place, without the leading @.
   */
  businessUsername?: string;
  /**
   * Kind of place, such as City, Coffee shop or Monument.
   */
  category: string;
  /**
   * Instagram location id. Pass it to instagram.location_posts as locationId. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Latitude in decimal degrees.
   */
  latitude: number;
  /**
   * Longitude in decimal degrees.
   */
  longitude: number;
  /**
   * Place name as Instagram shows it. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Phone number listed for the place.
   */
  phone?: string;
  /**
   * Postal code. On a city or region page it can be a list or range of codes rather than one value.
   */
  postalCode?: string;
  /**
   * Number of posts tagged at the location.
   */
  postsCount: number;
  /**
   * URL slug of the location's Instagram page.
   */
  slug: string;
  [extra: string]: unknown;
}

/**
 * Input for Instagram Location Posts (instagram.location_posts).
 */
export interface InstagramLocationPostsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Instagram location id, as returned by instagram.search_locations.
   */
  locationId: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `carouselCount`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    "captionEdited" | "carouselCount" | "hasAudio" | (string & {})
  )[];
  /**
   * Order the posts by Instagram's top ranking or by newest first. Defaults to ranked.
   * One of: ranked, recent.
   */
  sort?: "ranked" | "recent";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface InstagramLocationPostsPost {
  /**
   * Instagram's generated accessibility description of the media.
   */
  altText?: string;
  /**
   * Instagram audio id of the sound; pass it to instagram.audio_reels as audioId to list reels that use it. Absent when the post has no sound.
   */
  audioId?: string;
  /**
   * Username of the account that posted it, without the leading @. Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * The author's numeric Instagram account id, as a string.
   */
  authorId?: string;
  /**
   * Whether the author's account is private.
   */
  authorPrivate?: boolean;
  /**
   * Whether the author carries Instagram's verified badge.
   */
  authorVerified?: boolean;
  /**
   * Author's profile picture URL, as Instagram's CDN serves it.
   * Format: uri.
   */
  avatarUrl?: string;
  /**
   * Post caption text.
   */
  caption: string;
  /**
   * Whether the caption has been edited since posting.
   */
  captionEdited?: boolean | null;
  /**
   * Number of slides, present on carousel posts only.
   */
  carouselCount?: number | null;
  /**
   * Accounts listed as coauthors of the post.
   */
  coauthors?: InstagramLocationPostsCoauthor[];
  /**
   * Instagram comments on the post, excluding the Facebook comments of a post shared to Facebook, except from a source whose capabilities.fieldMeanings declares comments as includes_facebook: that source's count also includes them, because its data does not separate them.
   */
  comments: number;
  /**
   * Whether the author has hidden the like and view counts.
   */
  countsHidden?: boolean;
  /**
   * When Instagram says the post was published, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Instagram holds two dates for some reels, the day the reel first appeared and a later one, and a source can return either.
   */
  createdUtc: number;
  /**
   * Whether the video carries an audio track.
   */
  hasAudio?: boolean | null;
  /**
   * Hashtags carried in the caption, each including its leading #. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * Media height in pixels.
   */
  height?: number;
  /**
   * The post's numeric Instagram media ID, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Post image or video thumbnail URL, as Instagram's CDN serves it. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * Instagram likes on the post, excluding the Facebook likes of a post shared to Facebook, except from a source whose capabilities.fieldMeanings declares likes as includes_facebook: that source's count also includes them, because its data does not separate them.
   */
  likes: number;
  /**
   * Instagram location id the post is tagged at.
   */
  locationId?: string;
  /**
   * Latitude of the tagged location, in decimal degrees.
   */
  locationLat?: number;
  /**
   * Longitude of the tagged location, in decimal degrees.
   */
  locationLng?: number;
  /**
   * Name of the location the post is tagged at.
   */
  locationName?: string;
  /**
   * What the post is: photo, video or carousel.
   */
  mediaType?: string;
  /**
   * Accounts @mentioned in the caption, each including its leading @.
   */
  mentions?: string[];
  /**
   * Whether the post is tagged as a paid partnership.
   */
  paidPartnership?: boolean;
  /**
   * Instagram's own surface label for the post, such as feed, clips or carousel_container.
   */
  productType?: string;
  /**
   * The post's short code, the segment Instagram puts in its URL.
   */
  shortcode?: string;
  /**
   * Credited artist of a licensed track, or the username of the account whose original audio it is. Absent when the post has no sound.
   */
  soundAuthor?: string;
  /**
   * Name of the sound. "Original audio" means the creator's own audio rather than a licensed track. Absent when the post has no sound.
   */
  soundTitle?: string;
  /**
   * Accounts tagged in the media.
   */
  taggedUsers?: InstagramLocationPostsTaggedUser[];
  /**
   * Canonical URL of the post. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * Direct video file URL, present on video posts and reels only.
   * Format: uri.
   */
  videoUrl?: string;
  /**
   * Media width in pixels.
   */
  width?: number;
  [extra: string]: unknown;
}

export interface InstagramLocationPostsCoauthor {
  /**
   * Coauthor's profile picture URL, as Instagram's CDN serves it.
   * Format: uri.
   */
  avatarUrl?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  [extra: string]: unknown;
}

export interface InstagramLocationPostsTaggedUser {
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Location Posts (instagram.location_posts).
 */
export interface InstagramLocationPostsData {
  /**
   * Opaque cursor for the next page of posts, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Public posts tagged at the location. Populated whenever the provider has data for the entity.
   */
  posts: InstagramLocationPostsPost[];
}

/**
 * Input for Instagram Media Transcript (instagram.media_transcript).
 */
export interface InstagramMediaTranscriptInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `durationSeconds`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a video that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("durationSeconds" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Instagram post or reel URL. A link to the video file itself (cdninstagram.com or fbcdn.net) names no post, so it is refused as invalid input, with no charge: send the post's link, or send the file link to instagram.reel_transcript, which reads it.
   */
  url: string;
}

export interface InstagramMediaTranscriptTranscript {
  /**
   * Length of the transcribed video in seconds, with fractional seconds. Null when this source does not report it.
   */
  durationSeconds?: number | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  shortcode: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  text: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Media Transcript (instagram.media_transcript).
 */
export interface InstagramMediaTranscriptData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  transcripts: InstagramMediaTranscriptTranscript[];
}

/**
 * Input for Instagram Post (instagram.post).
 */
export interface InstagramPostInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Set true to also get the post's video on a hosted MP4 link that plays without an Instagram session. The file is downloaded and stored for you, and the response adds `hostedUrl`, `expiresUtc` and `bytes`. It is charged as an extra on top of the price, the same on every source that offers it. Only some sources do, so asking for it can change which source serves you and the price of the call. A post with no video, or a post that does not exist, is refused with no charge rather than billed for a file that cannot exist. Omit it and nothing is downloaded, nothing is stored, and nothing extra is charged.
   * Default: false.
   */
  hostVideo?: boolean;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `plays`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "altText"
    | "audioId"
    | "carouselCount"
    | "coauthors"
    | "countsHidden"
    | "displayedViews"
    | "durationSeconds"
    | "facebookLikes"
    | "facebookViews"
    | "hasAudio"
    | "height"
    | "locationAddress"
    | "locationId"
    | "locationLat"
    | "locationLng"
    | "media"
    | "paidPartnership"
    | "plays"
    | "reposts"
    | "reshares"
    | "saves"
    | "soundAuthor"
    | "soundTitle"
    | "taggedUsers"
    | "username"
    | "width"
    | (string & {})
  )[];
  /**
   * Deprecated; send `requireFields: ["plays"]` instead, which does exactly the same thing. Set true to be served only by a source that reports a reel's play count. Omit it and routing is unchanged, with the cheapest source serving, which does not carry play counts, so `plays` is absent from its responses. This can raise your price: opting in routes to a source that reports the count, and you are quoted and charged its price. It stays accepted so callers that already send it keep working.
   */
  requirePlayCount?: boolean;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full Instagram post or reel URL, carrying the media shortcode: /p/, /reel/, /reels/, or /tv/. A profile URL such as https://www.instagram.com/username names no post, so it is rejected instead of charged for an empty result - send that account's handle to instagram.profile, or its posts to instagram.user_posts.
   */
  url: string;
}

export interface InstagramPostCoauthor {
  /**
   * Profile picture URL of the coauthor account. Absent when the serving source does not report it.
   */
  avatarUrl?: string;
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  /**
   * Whether the account carries Instagram's verified badge.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

export interface InstagramPostMedia {
  /**
   * Video duration of this item in seconds. Absent on photos, or when the serving source does not report it.
   */
  durationSeconds?: number;
  /**
   * Pixel height of the media item, when the lane reports it.
   */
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
  /**
   * Pixel width of the media item, when the lane reports it.
   */
  width?: number;
  [extra: string]: unknown;
}

export interface InstagramPostTaggedUser {
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Post (instagram.post).
 */
export interface InstagramPostData {
  /**
   * Instagram's generated accessibility description of the media. Null when this source does not report it.
   */
  altText?: string | null;
  /**
   * Instagram audio id of the sound; pass it to instagram.audio_reels as audioId to list other reels using it. Null when the media has no sound or this source does not report it.
   */
  audioId?: string | null;
  /**
   * Profile picture URL of the posting account.
   */
  avatarUrl?: string;
  /**
   * Size of the hosted MP4 in bytes. Present only when the request set `hostVideo` to true.
   */
  bytes?: number;
  /**
   * Caption text of the post, including its hashtags and @mentions. Empty when the post has no caption. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  caption?: string;
  /**
   * Number of slides, present on carousel posts only. Null when the serving source does not report it.
   */
  carouselCount?: number | null;
  /**
   * Accounts listed as coauthors of the post. Null when the serving source does not report it.
   */
  coauthors?: InstagramPostCoauthor[] | null;
  /**
   * Instagram comments on the post, excluding the Facebook comments of a post shared to Facebook.
   */
  comments?: number;
  /**
   * Whether the author has hidden the like and view counts. Null when this source does not report it.
   */
  countsHidden?: boolean | null;
  /**
   * When Instagram says the post was published, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Instagram holds two dates for some reels, the day the reel first appeared and a later one, and a source can return either.
   */
  createdUtc?: number;
  /**
   * Display name of the posting account.
   */
  displayName?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  displayUrl: string;
  /**
   * The view count Instagram's app shows on the reel or video, which can be much smaller than plays. Null on a photo, or when the serving source does not report it.
   */
  displayedViews?: number | null;
  /**
   * Video duration in seconds. Null on a photo, or when this source does not report it.
   */
  durationSeconds?: number | null;
  /**
   * When `hostedUrl` stops working, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Present only when the request set `hostVideo` to true.
   */
  expiresUtc?: number;
  /**
   * Comments on the reel on Facebook when it is cross-posted there. Absent or null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookComments?: number | null;
  /**
   * Likes of the reel on Facebook when it is cross-posted there, as the serving source reports them; a large count may be capped rather than exact. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookLikes?: number | null;
  /**
   * Plays of the reel on Facebook when it is cross-posted there. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookViews?: number | null;
  /**
   * True when the media carries an audio track.
   */
  hasAudio?: boolean;
  /**
   * Hashtags carried in the caption, each including its leading #. Empty when the caption uses none. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * AnyAPI-hosted MP4 of this post's video, playable without an Instagram session. Present only when the request set `hostVideo` to true.
   * Format: uri.
   */
  hostedUrl?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Instagram likes on the post, excluding the Facebook likes of a post shared to Facebook, except from a source whose capabilities.fieldMeanings declares likes as includes_facebook: that source's count also includes them, because its data does not separate them.
   */
  likes: number;
  /**
   * Street address of the place the post is tagged at, as Instagram lists it. Absent when the place lists none. Null when the serving source does not report it.
   */
  locationAddress?: string | null;
  /**
   * Instagram id of the tagged place, when the post tags one.
   */
  locationId?: string;
  /**
   * Latitude of the tagged location, in decimal degrees. Null when the post tags no place or this source does not report it.
   */
  locationLat?: number | null;
  /**
   * Longitude of the tagged location, in decimal degrees. Null when the post tags no place or this source does not report it.
   */
  locationLng?: number | null;
  /**
   * Name of the tagged place, when the post tags one.
   */
  locationName?: string;
  /**
   * Every photo and video in the post, one per carousel slide in order, or the single media item of a non-carousel post. Null when the serving source does not report it.
   */
  media?: InstagramPostMedia[] | null;
  /**
   * Accounts mentioned in the caption, each including its leading @, in caption order. Empty when the caption mentions none.
   */
  mentions?: string[];
  /**
   * Populated whenever the provider has data for the entity.
   */
  owner: string;
  /**
   * True when the post is tagged as a paid partnership. Null when this source does not report it.
   */
  paidPartnership?: boolean | null;
  /**
   * Instagram's own play count for the reel or video, without the Facebook plays of a cross-posted reel. This is not the view count Instagram's app shows, which can be much smaller and is displayedViews. Absent when Instagram does not expose a play count for this media. Null or absent when the serving source does not report it.
   */
  plays?: number | null;
  /**
   * Instagram product type of the media, for example feed, clips or igtv.
   */
  productType?: string;
  /**
   * Number of times the post has been reposted to other accounts' profiles. Null when the serving source does not report it.
   */
  reposts?: number | null;
  /**
   * Number of times the post has been reshared. Null when this source does not report it.
   */
  reshares?: number | null;
  /**
   * Number of times the post has been saved. Null when the serving source does not report it.
   */
  saves?: number | null;
  shortcode: string;
  /**
   * Credited author of the sound. Null when the media has no sound or this source does not report it.
   */
  soundAuthor?: string | null;
  /**
   * Name of the sound. "Original audio" means the creator's own audio rather than a licensed track. Null when the media has no sound or this source does not report it.
   */
  soundTitle?: string | null;
  /**
   * Accounts tagged in the media. Null when the serving source does not report it.
   */
  taggedUsers?: InstagramPostTaggedUser[] | null;
  type: string;
  /**
   * Canonical permalink to the post. Absent or null when the serving source does not report it.
   */
  url?: string | null;
  /**
   * Instagram user id of the posting account.
   */
  userId?: string;
  /**
   * True when the posting account carries a verified badge.
   */
  verified?: boolean;
  videoUrl: string;
  [extra: string]: unknown;
}

/**
 * Input for Instagram Post Comments (instagram.post_comments).
 */
export interface InstagramPostCommentsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `replies`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a comment that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("replies" | "userId" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Full Instagram post or reel URL, carrying the media shortcode: /p/, /reel/, /reels/, or /tv/. A profile URL such as https://www.instagram.com/username names no post, so it is rejected instead of charged for an empty result - send that account's handle to instagram.user_posts to list its posts.
   */
  url: string;
}

export interface InstagramPostCommentsComment {
  /**
   * Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * URL of the commenting account's profile avatar image.
   */
  avatarUrl?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   */
  createdUtc: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Number of likes on the comment. Null when the source does not report it.
   */
  likes: number | null;
  /**
   * Number of replies to the comment, which tells you whether instagram.comment_replies has anything to fetch. Null when this source does not report it.
   */
  replies?: number | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * Instagram user id of the commenting account. Null when this source does not report it.
   */
  userId?: string | null;
  verified: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Post Comments (instagram.post_comments).
 */
export interface InstagramPostCommentsData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  comments: InstagramPostCommentsComment[];
  /**
   * Opaque cursor for the next page of comments, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
}

/**
 * Input for Instagram Post Likers (instagram.post_likers).
 */
export interface InstagramPostLikersInput {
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
   * Canonical URL of a public Instagram post or reel, carrying the media shortcode: /p/, /reel/, /reels/, or /tv/. A profile URL such as https://www.instagram.com/username names no post, so it is refused as invalid input, with no charge - send that account's handle to instagram.user_posts to list its posts.
   * Format: uri.
   */
  url: string;
}

export interface InstagramPostLikersLiker {
  /**
   * Profile picture URL, as Instagram's CDN serves it.
   * Format: uri.
   */
  avatarUrl: string;
  /**
   * Account display name.
   */
  displayName: string;
  /**
   * Timestamp of the account's most recent story. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  latestStoryUtc?: number;
  /**
   * Whether the account is private.
   */
  private: boolean;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId: string;
  /**
   * Instagram username without the leading @. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * Whether the account carries Instagram's verified badge.
   */
  verified: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Post Likers (instagram.post_likers).
 */
export interface InstagramPostLikersData {
  /**
   * One page of accounts that liked the post. A single call returns one page; it does not walk the whole liker list. Populated whenever the provider has data for the entity.
   */
  likers: InstagramPostLikersLiker[];
  /**
   * Total number of likes on the post, which can exceed the number of likers returned in this page.
   */
  totalLikes: number;
}

/**
 * Input for Instagram Profile (instagram.profile).
 */
export interface InstagramProfileInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Instagram username without the leading @.
   */
  handle: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `contactMethod`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "caption"
    | "category"
    | "coauthors"
    | "comments"
    | "contactMethod"
    | "countsHidden"
    | "createdUtc"
    | "durationSeconds"
    | "hashtags"
    | "highlightsCount"
    | "id"
    | "isBusiness"
    | "isPinned"
    | "latestPosts"
    | "likes"
    | "media"
    | "mentions"
    | "paidPartnership"
    | "posts"
    | "productType"
    | "taggedUsers"
    | "username"
    | "views"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface InstagramProfileBioLink {
  /**
   * Display label for the link, empty when the account set none.
   */
  title?: string;
  /**
   * Destination URL, exactly as the account published it.
   */
  url: string;
  [extra: string]: unknown;
}

export interface InstagramProfileLatestPost {
  /**
   * Instagram's generated accessibility description of the media. Absent or null when the serving source does not report it.
   */
  altText?: string | null;
  /**
   * Instagram audio id of the post's sound, licensed track or original audio, the audioId instagram.audio_reels takes to list other reels using it. Absent when the post has no sound. Null when the serving source does not report it.
   */
  audioId?: string | null;
  /**
   * Profile picture URL of the posting account.
   */
  avatarUrl?: string;
  caption: string;
  /**
   * Number of slides, present on carousel posts only. Null when the serving source does not report it.
   */
  carouselCount?: number | null;
  /**
   * Accounts listed as coauthors of the post. Null when the serving source does not report it.
   */
  coauthors?: InstagramProfileCoauthor[] | null;
  /**
   * Instagram comments on the post, excluding the Facebook comments of a post shared to Facebook.
   */
  comments?: number;
  /**
   * Whether the author has hidden the like and view counts. Null when the serving source does not report it.
   */
  countsHidden?: boolean | null;
  /**
   * When Instagram says the post was published, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Instagram holds two dates for some reels, the day the reel first appeared and a later one, and a source can return either.
   */
  createdUtc?: number;
  /**
   * Display name of the posting account.
   */
  displayName?: string;
  /**
   * Video duration in seconds. Absent on photo posts.
   */
  durationSeconds?: number;
  /**
   * Likes of the post on Facebook when it is cross-posted there, as the serving source reports them; a large count may be capped rather than exact. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookLikes?: number | null;
  /**
   * Plays of the post on Facebook when it is cross-posted there. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookViews?: number | null;
  /**
   * Hashtags carried in the caption, each including its leading #.
   */
  hashtags?: string[];
  /**
   * Instagram media id.
   */
  id: string;
  /**
   * Whether the post is pinned to the top of a profile grid. On a collaboration post this can be true because a coauthor pinned it to their own profile. Null when the serving source does not report it.
   */
  isPinned?: boolean | null;
  likes?: number;
  /**
   * Street address of the place the post is tagged at, as Instagram lists it. Absent when the place lists none. Null when the serving source does not report it.
   */
  locationAddress?: string | null;
  /**
   * Instagram location id the post is tagged at. Absent when the post has no location. Null when the serving source does not report it.
   */
  locationId?: string | null;
  /**
   * Latitude of the tagged location, in decimal degrees. Null when the serving source does not report it.
   */
  locationLat?: number | null;
  /**
   * Longitude of the tagged location, in decimal degrees. Null when the serving source does not report it.
   */
  locationLng?: number | null;
  /**
   * Name of the location the post is tagged at. Null when the serving source does not report it.
   */
  locationName?: string | null;
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none.
   */
  media?: InstagramProfileMedia[];
  /**
   * Accounts @mentioned in the caption, each including its leading @.
   */
  mentions?: string[];
  /**
   * Whether the post is tagged as a paid partnership. Null when the serving source does not report it.
   */
  paidPartnership?: boolean | null;
  /**
   * Instagram's own surface label for the post, such as feed, clips or carousel_container. Null when the serving source does not report it.
   */
  productType?: string | null;
  /**
   * Number of times the post has been reshared, when Instagram reports it. Null when the serving source does not report it.
   */
  reshares?: number | null;
  /**
   * Instagram's short code of the post, the last part of its url. Absent or null when the serving source does not report it.
   */
  shortcode?: string | null;
  /**
   * Credited artist of a licensed track, or the username of the account whose original audio it is. Absent when the post has no sound. Null when the serving source does not report it.
   */
  soundAuthor?: string | null;
  /**
   * Name of the sound on a reel or a post with music. "Original audio" means the creator's own audio rather than a licensed track. Absent when the post has no sound. Null when the serving source does not report it.
   */
  soundTitle?: string | null;
  /**
   * Accounts tagged in the media. Null when the serving source does not report it.
   */
  taggedUsers?: InstagramProfileTaggedUser[] | null;
  url: string;
  /**
   * Instagram user id of the posting account. Null when the serving source does not report it.
   */
  userId?: string | null;
  /**
   * Username of the account that posted. A profile feed includes collaborator posts, so this is not always the requested handle.
   */
  username: string;
  /**
   * True when the posting account is verified.
   */
  verified?: boolean;
  /**
   * Instagram's own play count for the post, without the Facebook plays of a cross-posted reel. This is not the view count Instagram's app shows, which can be much smaller; instagram.post returns that figure as displayedViews. Present on video posts and reels only.
   */
  views?: number;
  [extra: string]: unknown;
}

export interface InstagramProfileCoauthor {
  /**
   * Profile picture URL of the coauthor account. Absent when the serving source does not report it.
   */
  avatarUrl?: string;
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  /**
   * Whether the account carries Instagram's verified badge.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

export interface InstagramProfileMedia {
  /**
   * Video duration of this item in seconds. Absent or null on photos, or when the serving source does not report it.
   */
  durationSeconds?: number | null;
  /**
   * Pixel height of the media item, when the lane reports it.
   */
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
  /**
   * Pixel width of the media item, when the lane reports it.
   */
  width?: number;
  [extra: string]: unknown;
}

export interface InstagramProfileTaggedUser {
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  /**
   * Whether the account carries Instagram's verified badge. Absent or null when the serving source does not report it.
   */
  verified?: boolean | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Profile (instagram.profile).
 */
export interface InstagramProfileData {
  /**
   * Profile picture URL. Often the highest resolution the account exposes, but it can be a 150 by 150 pixel version. Populated whenever the provider has data for the entity.
   */
  avatarUrl: string;
  /**
   * Profile biography text. Populated whenever the provider has data for the entity.
   */
  bio: string;
  /**
   * Every link the account publishes in its bio, in the order Instagram returns them. Business accounts often list several here while externalUrl carries only the first. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  bioLinks?: InstagramProfileBioLink[];
  /**
   * Instagram's category label for the account (for example "Government Agencies" or "Coffee shop"). Absent when the account publishes no category. Null when the serving source does not report it; name category in requireFields to get it.
   */
  category?: string | null;
  /**
   * The contact button Instagram shows on the profile, for example CALL, TEXT, EMAIL, or UNKNOWN. Absent when the account exposes no contact button. Instagram no longer publishes the underlying email or phone number to unauthenticated callers.
   */
  contactMethod?: string;
  /**
   * Account display name. Populated whenever the provider has data for the entity.
   */
  displayName: string;
  /**
   * The single website link on the profile. Absent when the account publishes no link. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  externalUrl?: string;
  /**
   * Follower count.
   */
  followers: number;
  /**
   * Number of accounts this account follows.
   */
  following: number;
  /**
   * Instagram username without the leading @. Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Number of story highlights pinned on the profile. Null when this source does not report it.
   */
  highlightsCount?: number | null;
  /**
   * Whether Instagram flags the account as a business account. Null when the serving source does not report it; name isBusiness in requireFields to get it.
   */
  isBusiness?: boolean | null;
  /**
   * The account's most recent posts, up to about 12. Best-effort: returned when you name latestPosts in requireFields, or whenever the serving source has them, and absent otherwise. Each post has the same fields as instagram.user_posts returns, except that verified, likes, comments and createdUtc are absent when the source does not report them. Empty when the account is private or has not posted.
   */
  latestPosts?: InstagramProfileLatestPost[];
  /**
   * Total number of posts on the account. On some responses this is rounded from the count Instagram displays (for example 1.2M), so it can be approximate; name posts in requireFields for an exact count. Null when the serving source does not report it.
   */
  posts: number | null;
  /**
   * Whether the account is private.
   */
  private: boolean;
  /**
   * Instagram's numeric account id, as a string. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  userId?: string;
  /**
   * Whether the account carries Instagram's verified badge.
   */
  verified: boolean;
  [extra: string]: unknown;
}

/**
 * Input for Instagram Profile Contact Info (instagram.profile_contact).
 */
export interface InstagramProfileContactInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Instagram username without the leading @.
   */
  handle: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `isBusiness`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "bioLinks"
    | "contactMethod"
    | "followers"
    | "following"
    | "isBusiness"
    | "posts"
    | "title"
    | "url"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface InstagramProfileContactBioLink {
  /**
   * Display label for the link, empty when the account set none.
   */
  title?: string;
  /**
   * Destination URL, exactly as the account published it.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Profile Contact Info (instagram.profile_contact).
 */
export interface InstagramProfileContactData {
  /**
   * Profile biography text.
   */
  bio?: string;
  /**
   * Every link the account publishes in its bio, in the order Instagram returns them. Null when this source does not report them.
   */
  bioLinks?: InstagramProfileContactBioLink[] | null;
  /**
   * The contact button Instagram shows on the profile, for example CALL, TEXT, EMAIL, or UNKNOWN. Absent when the account exposes no contact button. Null when the serving source does not report it.
   */
  contactMethod?: string | null;
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Every email address found for the account: the contact-button address plus any address written into the bio, deduplicated. Empty when the account publishes none. Populated whenever the provider has data for the entity.
   */
  emails: string[];
  /**
   * The website link on the profile. Absent when the account publishes no link.
   */
  externalUrl?: string;
  /**
   * Follower count. Null when this source does not report it.
   */
  followers?: number | null;
  /**
   * Number of accounts this account follows. Null when this source does not report it.
   */
  following?: number | null;
  /**
   * Instagram username without the leading @. Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Whether Instagram flags the account as a business account. Null when this source does not report it.
   */
  isBusiness?: boolean | null;
  /**
   * Phone numbers found for the account. A number read from the bio (written with + and a country code) is in E.164 form; a contact number a source supplies is as the source writes it, and a number found both ways appears once when the source writes it with its country code. Empty when none is found.
   */
  phones?: string[];
  /**
   * Total number of posts on the account. Null when this source does not report it.
   */
  posts?: number | null;
  /**
   * Whether the account is private.
   */
  private?: boolean;
  /**
   * The address behind the profile's Email contact button, as the account owner entered it. Absent when the account publishes no contact email. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  publicEmail?: string;
  /**
   * The number behind the profile's Call or Text contact button, as the account owner entered it. Absent when the account publishes no contact phone.
   */
  publicPhone?: string;
  /**
   * Whether the account carries Instagram's verified badge.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

/**
 * Input for Instagram Reel Transcript (instagram.reel_transcript).
 */
export interface InstagramReelTranscriptInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Set true to also get the reel's MP4 on a hosted link you can play without an Instagram session. Charged as an extra on top of the transcript (e.g. true). A photo post has no file to host, so a request that sets this on one is refused with no charge; send it without hostVideo to get the post record instead.
   * Default: false.
   */
  hostVideo?: boolean;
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
   * The URL of a public Instagram reel or video post (e.g. https://www.instagram.com/reel/C8yKXdRxKqK/), or an Instagram CDN media URL you already hold.
   */
  url: string;
  /**
   * Set true to include a precise timestamp for every word in the transcript (e.g. true).
   * Default: false.
   */
  wordTimestamps?: boolean;
}

export interface InstagramReelTranscriptItem {
  /**
   * Size of the hosted MP4 in bytes. Present only when hostVideo was true.
   */
  bytes?: number;
  /**
   * Video duration in seconds. Absent when there is no transcript, which is what measures it.
   */
  durationSeconds?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. After this moment the hosted MP4 is deleted. Present only when hostVideo was true.
   */
  expiresUtc?: number;
  /**
   * A direct link to the downloaded MP4, hosted by AnyAPI and playable without an Instagram session. Present only when hostVideo was true.
   * Format: uri.
   */
  hostedUrl?: string;
  /**
   * The reel's numeric Instagram media ID, as a string. Empty when the request supplied a CDN media URL, which carries no post record. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Detected spoken language (ISO 639-1 code, e.g. "en"). Absent when there is no transcript.
   */
  language?: string;
  /**
   * Number of likes on the reel. Absent when the lane that served the lookup does not carry a like count.
   */
  likeCount?: number;
  /**
   * What kind of media this is, as Instagram labels it (for example a video or an image post). On a photo post this is how you tell that the empty transcript is the answer rather than silence.
   */
  mediaType?: string;
  /**
   * Username of the reel's owner, without the @ prefix. Empty when the request supplied a CDN media URL.
   */
  ownerUsername?: string;
  /**
   * Time-aligned transcript segments in playback order, one per sentence, each with its text, speaker label, and start/end offsets in seconds. A segment starts when its first word is spoken and ends when its last one finishes. Empty when the reel has no detectable spoken audio.
   */
  segments?: InstagramReelTranscriptSegment[];
  /**
   * The reel's short code, the part of its instagram.com URL after /reel/. Empty when the request supplied a CDN media URL.
   */
  shortcode?: string;
  /**
   * Why the transcript reads the way it does. "audio_asr" means the words come from speech recognition over the reel's audio; a reel with only music in it transcribes to an empty text this way, and its audio time is charged. "no_audio" means there was nothing to listen to: the video has no audio track, or the post is a photo with no video. The transcript is empty because that is the answer, and only the request price is charged, with no audio time. "transcript_unavailable" means recognition did not complete for this reel, so the transcript is empty for that reason rather than because the reel has no speech in it; the rest of the record is still what we resolved, and no audio time is charged.
   * One of: audio_asr, no_audio, transcript_unavailable.
   */
  source?: "audio_asr" | "no_audio" | "transcript_unavailable" | (string & {});
  /**
   * The full speech transcript. Empty when the reel has no detectable spoken audio, or when the post is a photo with no video to transcribe. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * A link to the reel's cover image on Instagram. This link is signed by Instagram and stops working after a short time.
   */
  thumbnailUrl?: string;
  /**
   * The reel URL the request asked for, returned as sent. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

export interface InstagramReelTranscriptSegment {
  /**
   * Segment end offset in seconds from the start of the video.
   */
  end?: number;
  /**
   * Which speaker said this segment, as a stable label within this transcript (e.g. "0", "1").
   */
  speaker?: string;
  /**
   * Segment start offset in seconds from the start of the video.
   */
  start?: number;
  /**
   * The segment's transcribed text.
   */
  text?: string;
  /**
   * Every word in the segment with its own timing. Present only when wordTimestamps was true.
   */
  words?: InstagramReelTranscriptWord[];
  [extra: string]: unknown;
}

export interface InstagramReelTranscriptWord {
  /**
   * Word end offset in seconds from the start of the video.
   */
  end?: number;
  /**
   * Word start offset in seconds from the start of the video.
   */
  start?: number;
  /**
   * The word as spoken.
   */
  text?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Reel Transcript (instagram.reel_transcript).
 */
export interface InstagramReelTranscriptData {
  /**
   * Record for the requested reel (one item), with the full transcript text, timed segments, source video metadata, and the hosted video link when hostVideo was asked for. Populated whenever the provider has data for the entity.
   */
  items: InstagramReelTranscriptItem[];
}

/**
 * Input for Instagram Reels Search (instagram.reels_search).
 */
export interface InstagramReelsSearchInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor. Results are relevance-ranked, not chronological. Overlap with recent pages is removed, but older reels may reappear during a long search. nextCursor is null when a page contains only reels seen in recent pages.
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
   * Search keyword (e.g. "crossfit").
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `saves`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a reel that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: (
    | "captionLanguage"
    | "captionsUrl"
    | "facebookLikes"
    | "facebookViews"
    | "reposts"
    | "saves"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface InstagramReelsSearchReel {
  /**
   * Instagram audio id of the post's sound, licensed track or original audio, the audioId instagram.audio_reels takes to list other reels using it. Absent when the post has no sound. Null when the serving source does not report it.
   */
  audioId?: string | null;
  /**
   * Profile picture URL of the author.
   */
  avatarUrl?: string;
  /**
   * Reel caption text. Populated whenever the provider has data for the entity.
   */
  caption: string;
  /**
   * Language Instagram detected for the caption, as a code such as en. Absent when Instagram detected none. Null when the serving source does not report it.
   */
  captionLanguage?: string | null;
  /**
   * Signed link to the reel's auto-generated caption track (SRT). Null when the reel has no caption track, or when the serving source does not report it.
   * Format: uri.
   */
  captionsUrl?: string | null;
  /**
   * Instagram comments on the reel, excluding the Facebook comments of a reel shared to Facebook, except from a source whose capabilities.fieldMeanings declares comments as includes_facebook: that source's count also includes them, because its data does not separate them.
   */
  comments: number;
  /**
   * Whether the author has hidden the like and view counts.
   */
  countsHidden?: boolean;
  /**
   * When Instagram says the reel was published, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Instagram holds two dates for some reels, the day the reel first appeared and a later one, and a source can return either.
   */
  createdUtc: number;
  /**
   * Display name of the author.
   */
  displayName?: string;
  /**
   * Reel duration in seconds.
   */
  durationSeconds: number;
  /**
   * Likes of the reel on Facebook when it is cross-posted there, as the serving source reports them; a large count may be capped rather than exact. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookLikes?: number | null;
  /**
   * Plays of the reel on Facebook when it is cross-posted there. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookViews?: number | null;
  /**
   * True when the reel carries an audio track.
   */
  hasAudio?: boolean;
  /**
   * Hashtags carried in the caption, each including its leading #. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * Reel media identifier.
   */
  id?: string;
  /**
   * Instagram likes on the reel, excluding the Facebook likes of a reel shared to Facebook.
   */
  likes: number;
  /**
   * Instagram location id the post is tagged at. Absent when the post has no location. Null when the serving source does not report it.
   */
  locationId?: string | null;
  /**
   * Latitude of the tagged location, in decimal degrees. Null when the serving source does not report it.
   */
  locationLat?: number | null;
  /**
   * Longitude of the tagged location, in decimal degrees. Null when the serving source does not report it.
   */
  locationLng?: number | null;
  /**
   * Name of the location the post is tagged at. Null when the serving source does not report it.
   */
  locationName?: string | null;
  /**
   * Accounts @mentioned in the caption, each including its leading @. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  mentions?: string[];
  /**
   * True when the reel is a paid partnership.
   */
  paidPartnership: boolean;
  /**
   * Instagram product type of the media, for example clips.
   */
  productType?: string;
  /**
   * Number of times the post has been reposted to other accounts' profiles. Null when the serving source does not report it.
   */
  reposts?: number | null;
  /**
   * Number of times the post has been reshared, when Instagram reports it. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  reshares?: number;
  /**
   * Number of times the post has been saved. Null when the serving source does not report it.
   */
  saves?: number | null;
  /**
   * Instagram media shortcode. Populated whenever the provider has data for the entity.
   */
  shortcode: string;
  /**
   * Credited artist of a licensed track, or the username of the account whose original audio it is. Absent when the post has no sound. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundAuthor?: string;
  /**
   * Name of the sound on a reel or a post with music. "Original audio" means the creator's own audio rather than a licensed track. Absent when the post has no sound. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  soundTitle?: string;
  /**
   * URL of the reel thumbnail image. Populated whenever the provider has data for the entity.
   */
  thumbnail: string;
  /**
   * Canonical URL of the reel. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Instagram user id of the author.
   */
  userId?: string;
  /**
   * Username of the account that posted the reel. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * True when the posting account is verified.
   */
  verified: boolean;
  /**
   * Direct URL to the reel video.
   */
  videoUrl?: string;
  /**
   * Instagram's own play count for the reel, without the Facebook plays of a cross-posted reel. On a few reels it can be higher than Instagram's own count, because some sources give only a total here; instagram.post returns the exact count as plays. This is not the view count Instagram's app shows, which can be much smaller; instagram.post returns that figure as displayedViews.
   */
  views?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Reels Search (instagram.reels_search).
 */
export interface InstagramReelsSearchData {
  /**
   * Opaque cursor for the next page of reels, or null when this lane has no more. Pass it back as cursor to continue. Instagram relevance-ranks reels search, so a later page can repeat reels from an earlier one.
   */
  nextCursor: string | null;
  /**
   * Reels matching the search. Populated whenever the provider has data for the entity.
   */
  reels: InstagramReelsSearchReel[];
}

/**
 * Input for Instagram Search (instagram.search).
 */
export interface InstagramSearchInput {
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
   * Maximum number of results to return (1-20, default 20).
   * Range: minimum 1, maximum 20.
   * Default: 20.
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
   * Keyword to search Instagram for; one or more words without special punctuation (e.g. coffee roastery).
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `postsCount`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a profile that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    "bio" | "followers" | "following" | "postsCount" | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * What to search for. Only user (profiles) is served: search hashtags with instagram.find_hashtags and places with instagram.search_locations.
   * One of: user.
   * Default: user.
   */
  type?: "user";
}

export interface InstagramSearchItem {
  /**
   * The account's bio text. Empty when the account has none; null when the serving source does not report it.
   */
  bio?: string | null;
  /**
   * The account's follower count. May be 0 when the lane does not return it in search results; null when the serving source does not report it.
   */
  followers?: number | null;
  /**
   * The number of accounts the account follows. May be 0 when the lane does not return it in search results; null when the serving source does not report it.
   */
  following?: number | null;
  /**
   * The account's username, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * The account's numeric Instagram user ID, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * URL of the account's profile picture, kept whole because its query carries the CDN signature. Empty when the upstream omits it.
   */
  image?: string;
  /**
   * The account's display name. Empty when the account has none.
   */
  name?: string;
  /**
   * The account's post count. Null when the serving source does not report it.
   */
  postsCount?: number | null;
  /**
   * Canonical URL of the account's profile, with tracking query params stripped. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Whether the account is verified.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Search (instagram.search).
 */
export interface InstagramSearchData {
  /**
   * Matching Instagram profile records for the query. Populated whenever the provider has data for the entity.
   */
  items: InstagramSearchItem[];
}

/**
 * Input for Instagram Audio Search (instagram.search_audio).
 */
export interface InstagramSearchAudioInput {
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
   * Words to search Instagram's audio for, such as a song title, an artist, or a phrase. One call returns one page of up to about 13 results; there is no next page.
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface InstagramSearchAudioItem {
  /**
   * The track's artist as Instagram displays it, or the username of the creator who recorded an original sound. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  artist?: string;
  /**
   * Audio length in seconds.
   */
  durationSeconds?: number | null;
  /**
   * Audio id. Pass it as audioId to instagram.audio_reels to list the reels using this audio. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * "track" for licensed music, "original sound" for audio a creator recorded. Populated whenever the provider has data for the entity.
   * One of: track, original sound.
   */
  kind: "track" | "original sound" | (string & {});
  /**
   * Track title. An original sound is usually titled "Original audio". Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  title?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Audio Search (instagram.search_audio).
 */
export interface InstagramSearchAudioData {
  /**
   * Matching audio in Instagram's order: licensed tracks first, then creators' original sounds. Instagram returns some results even for a query that matches nothing well, so check the titles. Populated whenever the provider has data for the entity.
   */
  items: InstagramSearchAudioItem[];
}

/**
 * Input for Instagram Search Followers (instagram.search_followers).
 */
export interface InstagramSearchFollowersInput {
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
   * Name or username text to look for among this account's followers (e.g. museum). Instagram matches loosely, and on large accounts it does not search followers at all, so the most recent followers come back instead.
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * The Instagram username whose followers to search, without the leading @ (e.g. nysmuseums).
   */
  username: string;
}

export interface InstagramSearchFollowersItem {
  /**
   * The follower's username, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * The follower's numeric Instagram user ID, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * URL of the follower's profile picture. Instagram signs this URL in its query string, so use it as returned. Empty when the source omits it.
   */
  image?: string;
  /**
   * The follower's display name. Empty when the account has none.
   */
  name?: string;
  /**
   * Whether the follower's account is private.
   */
  private?: boolean;
  /**
   * Canonical URL of the follower's profile.
   */
  url?: string;
  /**
   * Whether the follower's account is verified.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Search Followers (instagram.search_followers).
 */
export interface InstagramSearchFollowersData {
  /**
   * Followers of the account that Instagram returned for the query, in Instagram's own order. On smaller accounts these are matches from the whole follower list, and Instagram's matching is loose, so some may not contain the exact query text. On large accounts Instagram does not search followers, so these are the account's most recent followers, whatever the query. Populated whenever the provider has data for the entity.
   */
  items: InstagramSearchFollowersItem[];
}

/**
 * Input for Instagram Search Following (instagram.search_following).
 */
export interface InstagramSearchFollowingInput {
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
   * Name or username text to look for among the accounts this user follows (e.g. skin). Instagram matches loosely, so close matches are returned too.
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * The Instagram username whose following list to search, without the leading @ (e.g. moogooskincare).
   */
  username: string;
}

export interface InstagramSearchFollowingItem {
  /**
   * The followed account's username, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * The followed account's numeric Instagram user ID, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * URL of the followed account's profile picture. Instagram signs this URL in its query string, so use it as returned. Empty when the source omits it.
   */
  image?: string;
  /**
   * The followed account's display name. Empty when the account has none.
   */
  name?: string;
  /**
   * Whether the followed account is private.
   */
  private?: boolean;
  /**
   * Canonical URL of the followed account's profile.
   */
  url?: string;
  /**
   * Whether the followed account is verified.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Search Following (instagram.search_following).
 */
export interface InstagramSearchFollowingData {
  /**
   * Accounts the user follows that Instagram matched to the query, in Instagram's own order. Instagram's matching is loose, so some results may not contain the exact query text. Populated whenever the provider has data for the entity.
   */
  items: InstagramSearchFollowingItem[];
}

/**
 * Input for Instagram Hashtag Search (instagram.search_hashtag).
 */
export interface InstagramSearchHashtagInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response.
   */
  cursor?: string;
  /**
   * Restrict results to posts published within this window.
   * One of: last-hour, last-day, last-week, last-month, last-year.
   */
  datePosted?:
    "last-hour" | "last-day" | "last-week" | "last-month" | "last-year";
  /**
   * Hashtag to search, without the leading #. Spaces are removed, since a hashtag cannot contain one.
   */
  hashtag: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Filter by media type. One of all, reel.
   * One of: all, reel.
   */
  mediaType?: "all" | "reel";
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `previewComments`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge. On a paginated walk it applies to the first page only; later pages stay with the source that page chose, at the price it was quoted.
   */
  requireFields?: ("previewComments" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface InstagramSearchHashtagPost {
  /**
   * Profile picture URL of the posting account.
   * Format: uri.
   */
  avatarUrl?: string;
  /**
   * Post caption text, including its hashtags.
   */
  caption: string;
  /**
   * Instagram comments on the post, excluding the Facebook comments of a post shared to Facebook.
   */
  comments?: number;
  /**
   * When Instagram says the post was published, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Instagram holds two dates for some reels, the day the reel first appeared and a later one, and a source can return either.
   */
  createdUtc?: number;
  /**
   * Display name of the posting account.
   */
  displayName?: string;
  /**
   * Poster image URL. For a video this is the cover frame. Populated whenever the provider has data for the entity.
   */
  displayUrl: string;
  /**
   * Video duration in seconds. Absent on photo posts.
   */
  durationSeconds?: number;
  /**
   * True when the media carries an audio track.
   */
  hasAudio?: boolean;
  /**
   * Hashtags carried in the caption, each including its leading #. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * Instagram media id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * True when the post is a paid advertisement.
   */
  isAd?: boolean;
  /**
   * Like count. Absent when the account hides it.
   */
  likes?: number;
  /**
   * Instagram location id the post is tagged at.
   */
  locationId?: string;
  /**
   * Latitude of the tagged location, in decimal degrees.
   */
  locationLat?: number;
  /**
   * Longitude of the tagged location, in decimal degrees.
   */
  locationLng?: number;
  /**
   * Name of the location the post is tagged at.
   */
  locationName?: string;
  /**
   * Accounts @mentioned in the caption, each including its leading @. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  mentions?: string[];
  /**
   * True when the post is tagged as a paid partnership. Null when this source does not report it.
   */
  paidPartnership?: boolean | null;
  /**
   * The few comments Instagram previews under the post, not the full thread (instagram.post_comments lists that). Null when the serving source does not report it.
   */
  previewComments?: InstagramSearchHashtagPreviewComment[] | null;
  /**
   * Instagram product type of the media, for example feed, clips or igtv.
   */
  productType?: string;
  /**
   * Short code in the post permalink. Populated whenever the provider has data for the entity.
   */
  shortcode: string;
  /**
   * Instagram media typename, for example XDTGraphVideo or XDTGraphImage.
   */
  type: string;
  /**
   * Canonical permalink to the post. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Instagram user id of the posting account.
   */
  userId?: string;
  /**
   * Username of the account that posted. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  username?: string;
  /**
   * True when the posting account is verified.
   */
  verified?: boolean;
  /**
   * Playable video file URL. Present only on video posts.
   * Format: uri.
   */
  videoUrl?: string;
  [extra: string]: unknown;
}

export interface InstagramSearchHashtagPreviewComment {
  /**
   * Username of the commenting account, without the leading @.
   */
  author: string;
  /**
   * Profile picture URL of the commenting account.
   */
  avatarUrl?: string;
  /**
   * When the comment was posted, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number;
  /**
   * Comment id.
   */
  id: string;
  /**
   * Number of likes on the comment.
   */
  likes?: number;
  /**
   * Comment text.
   */
  text: string;
  /**
   * Instagram user id of the commenting account.
   */
  userId?: string;
  /**
   * Whether the commenting account carries Instagram's verified badge.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Hashtag Search (instagram.search_hashtag).
 */
export interface InstagramSearchHashtagData {
  /**
   * Opaque cursor for the next page of posts, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  posts: InstagramSearchHashtagPost[];
}

/**
 * Input for Instagram Location Search (instagram.search_locations).
 */
export interface InstagramSearchLocationsInput {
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
   * Place name, address or city to search for.
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface InstagramSearchLocationsLocation {
  /**
   * Street address of the place.
   */
  address?: string;
  /**
   * City the place sits in.
   */
  city?: string;
  /**
   * Instagram location id. Pass it to instagram.location_posts as locationId. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Latitude in decimal degrees.
   */
  latitude: number;
  /**
   * Longitude in decimal degrees.
   */
  longitude: number;
  /**
   * Full place name, usually including city and country. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Place name without the city and country suffix.
   */
  shortName?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Location Search (instagram.search_locations).
 */
export interface InstagramSearchLocationsData {
  /**
   * Instagram locations matching the keyword, best match first. Populated whenever the provider has data for the entity.
   */
  locations: InstagramSearchLocationsLocation[];
}

/**
 * Input for Instagram Profile Search (instagram.search_profiles).
 */
export interface InstagramSearchProfilesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor returned by a previous response.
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
   * Bio or caption keyword/phrase to search for.
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface InstagramSearchProfilesProfile {
  /**
   * Profile picture URL. Null when the serving source does not report it. Populated whenever the provider has data for the entity.
   */
  avatarUrl: string | null;
  /**
   * The account's biography text. Null when the serving source does not report it. Populated whenever the provider has data for the entity.
   */
  bio: string | null;
  /**
   * Every link the account publishes in its bio, in the order Instagram returns them. Null when this source does not report them.
   */
  bioLinks?: InstagramSearchProfilesBioLink[] | null;
  /**
   * Instagram's category label for the account (for example "Coffee shop"). Null when the account publishes none or this source does not report it.
   */
  category?: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  displayName: string;
  /**
   * External link the account lists in its bio.
   */
  externalUrl?: string;
  /**
   * Follower count. Null when the serving source does not report it.
   */
  followers: number | null;
  /**
   * Number of accounts this account follows. Null when the serving source does not report it.
   */
  following: number | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Instagram's numeric account id. Null when the serving source does not report it. Populated whenever the provider has data for the entity.
   */
  id: string | null;
  /**
   * Whether Instagram flags the account as a business account. Null when this source does not report it.
   */
  isBusiness?: boolean | null;
  /**
   * Total number of posts on the account. Null when the serving source does not report it.
   */
  posts: number | null;
  /**
   * Whether the account is private. Null when the serving source does not report it.
   */
  private: boolean | null;
  /**
   * Canonical URL of the profile.
   */
  url?: string;
  /**
   * Whether the account is verified. Null when the serving source does not report it.
   */
  verified: boolean | null;
  [extra: string]: unknown;
}

export interface InstagramSearchProfilesBioLink {
  /**
   * Display label for the link, empty when the account set none.
   */
  title?: string;
  /**
   * Destination URL, exactly as the account published it.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Profile Search (instagram.search_profiles).
 */
export interface InstagramSearchProfilesData {
  /**
   * Opaque cursor for the next page of profiles, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  profiles: InstagramSearchProfilesProfile[];
}

/**
 * Input for Instagram Profile Search with Contact (instagram.search_profiles_contact).
 */
export interface InstagramSearchProfilesContactInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor returned by a previous response.
   */
  cursor?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Most profiles to return on this page, 1 to 12.
   * Range: minimum 1, maximum 12.
   * Default: 8.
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
   * Keyword or phrase, matched against usernames and display names.
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface InstagramSearchProfilesContactProfile {
  /**
   * Profile picture URL. Populated whenever the provider has data for the entity.
   */
  avatarUrl: string;
  /**
   * Profile bio text. Empty when the search did not return it, which is usual at present. Use instagram.profile with the handle.
   */
  bio: string;
  /**
   * Country the account is based in, from the account's About panel. Absent when Instagram does not show it. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  country?: string;
  /**
   * Display name on the profile. Populated whenever the provider has data for the entity.
   */
  displayName: string;
  /**
   * Public contact email the account lists. Absent when the account does not publish one. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  email?: string;
  /**
   * External link the account lists in its bio.
   */
  externalUrl?: string;
  /**
   * Follower count. 0 usually means the search did not report it, not that the account has no followers. Use instagram.profile with the handle.
   */
  followers: number;
  /**
   * Number of accounts this profile follows. 0 usually means the search did not report it.
   */
  following: number;
  /**
   * Instagram username, without the @. Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Instagram account id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Month and year the account joined Instagram, as shown on its About panel, for example "October 2013". Absent when not shown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  joined?: string;
  /**
   * Public contact phone number the account lists, in international format. Absent when the account does not publish one.
   */
  phone?: string;
  /**
   * Number of posts on the profile. Null when the serving source does not report it.
   */
  posts: number | null;
  /**
   * Canonical URL of the profile.
   */
  url?: string;
  /**
   * Whether the account has a verified badge.
   */
  verified: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Profile Search with Contact (instagram.search_profiles_contact).
 */
export interface InstagramSearchProfilesContactData {
  /**
   * Opaque cursor for the next page of profiles, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Matching public profiles with the contact details each account publishes. Populated whenever the provider has data for the entity.
   */
  profiles: InstagramSearchProfilesContactProfile[];
}

/**
 * Input for Instagram Shop About (instagram.shop_about).
 */
export interface InstagramShopAboutInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Instagram username of the shop, without the leading @.
   */
  handle: string;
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
 * The `data` payload of Instagram Shop About (instagram.shop_about).
 */
export interface InstagramShopAboutData {
  /**
   * The business address the shop lists.
   */
  businessAddress?: string | null;
  /**
   * The business email the shop lists.
   */
  email?: string | null;
  /**
   * The shop's logo image URL (a signed Instagram CDN link that expires).
   */
  image?: string | null;
  /**
   * The business name the shop lists.
   */
  name?: string | null;
  /**
   * The business phone number the shop lists, as written.
   */
  phone?: string | null;
  /**
   * The shop's privacy policy URL.
   */
  privacyPolicyUrl?: string | null;
  /**
   * The shop's website or checkout URL.
   */
  websiteUrl?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for Instagram Similar Profiles (instagram.similar_profiles).
 */
export interface InstagramSimilarProfilesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Instagram username without the leading @.
   */
  handle: string;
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

export interface InstagramSimilarProfilesProfile {
  /**
   * Profile picture URL, as Instagram's CDN serves it.
   * Format: uri.
   */
  avatarUrl: string;
  /**
   * Account display name.
   */
  displayName: string;
  /**
   * Whether the account is private. Null when the source does not report it.
   */
  private: boolean | null;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId: string;
  /**
   * Instagram username without the leading @. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * Whether the account carries Instagram's verified badge.
   */
  verified: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Similar Profiles (instagram.similar_profiles).
 */
export interface InstagramSimilarProfilesData {
  /**
   * Accounts Instagram's website lists as related to the requested profile. Populated whenever the provider has data for the entity.
   */
  profiles: InstagramSimilarProfilesProfile[];
}

/**
 * Input for Instagram Stories (full) (instagram.stories_full).
 */
export interface InstagramStoriesFullInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `soundTitle`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a story that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("audioId" | "soundAuthor" | "soundTitle" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Instagram username or handle without the @.
   */
  username: string;
}

export interface InstagramStoriesFullItem {
  /**
   * Instagram audio id of the sound; pass it to instagram.audio_reels as audioId to list reels using it. Null when the story has no music sticker or this source does not report it.
   */
  audioId?: string | null;
  /**
   * Profile picture URL of the story owner.
   */
  avatarUrl?: string;
  /**
   * Instagram media shortcode. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  code?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Display name of the story owner.
   */
  displayName?: string;
  /**
   * Video duration in seconds. Null on a photo story, or when this source does not report it.
   */
  durationSeconds?: number | null;
  /**
   * Expiry UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  expiresUtc?: number;
  /**
   * Media pixel height. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  height?: number;
  /**
   * Story identifier. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Direct URL to the story image (highest resolution). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * Media type: 1 = image, 2 = video. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  mediaType?: number;
  /**
   * True when the story is tagged as a paid partnership.
   */
  paidPartnership?: boolean;
  /**
   * True when the owner's account is private.
   */
  private?: boolean;
  /**
   * Instagram product type of the media, for example story.
   */
  productType?: string;
  /**
   * Credited author of the sound. Null when the story has no music sticker or this source does not report it.
   */
  soundAuthor?: string | null;
  /**
   * Name of the sound on the story's music sticker. "Original audio" means the creator's own audio rather than a licensed track. Null when the story has no music sticker or this source does not report it.
   */
  soundTitle?: string | null;
  /**
   * Instagram user id of the story owner.
   */
  userId?: string;
  /**
   * Owner username. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  username?: string;
  /**
   * True when the owner's account carries a verified badge.
   */
  verified?: boolean;
  /**
   * Direct URL to the story video, when the story is a video. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  videoUrl?: string;
  /**
   * Media pixel width. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Stories (full) (instagram.stories_full).
 */
export interface InstagramStoriesFullData {
  /**
   * Currently live story records for the requested account, with media, type, dimensions, posting time, and expiry. Populated whenever the provider has data for the entity.
   */
  items: InstagramStoriesFullItem[];
}

/**
 * Input for Instagram Stories (basic) (instagram.stories_thin).
 */
export interface InstagramStoriesThinInput {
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
   * Instagram username/handle to fetch currently live stories for (without the @).
   */
  username: string;
}

export interface InstagramStoriesThinItem {
  /**
   * Profile picture URL of the story owner.
   */
  avatarUrl?: string;
  /**
   * Posting time (Unix seconds).
   */
  createdUtc?: number;
  /**
   * Display name of the story owner.
   */
  displayName?: string;
  /**
   * Video duration in seconds. Null on a photo story, or when this source does not report it.
   */
  durationSeconds?: number | null;
  /**
   * Story identifier. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Direct URL to the story image or video. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  mediaUrl?: string;
  /**
   * Public link to the story. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  permalink?: string;
  /**
   * Owner username. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  username?: string;
  /**
   * True when the owner's account carries a verified badge.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Stories (basic) (instagram.stories_thin).
 */
export interface InstagramStoriesThinData {
  /**
   * The account's currently live stories, each with its media URL, owner, posting time, and permalink. Populated whenever the provider has data for the entity.
   */
  items: InstagramStoriesThinItem[];
}

/**
 * Input for Instagram Story (instagram.story).
 */
export interface InstagramStoryInput {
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
   * The story's link, such as https://www.instagram.com/stories/nasa/4029751009399397766/, or its numeric id alone. Short share links (instagram.com/s/...) are not accepted and are refused with no charge. A story stays available for 24 hours after it is posted.
   */
  url: string;
}

export interface InstagramStorySticker {
  /**
   * Sticker identifier.
   */
  id?: string;
  /**
   * Text shown on a link sticker.
   */
  linkTitle?: string;
  /**
   * Destination of a link sticker.
   */
  linkUrl?: string;
  /**
   * Sticker kind as Instagram names it.
   */
  type?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Story (instagram.story).
 */
export interface InstagramStoryData {
  /**
   * Profile picture URL of the account that posted the story.
   */
  avatarUrl?: string;
  /**
   * Instagram media shortcode of the story.
   */
  code?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number;
  /**
   * Display name of the account that posted the story.
   */
  displayName?: string;
  /**
   * Video length in seconds. Null on an image story.
   */
  durationSeconds?: number | null;
  /**
   * Story identifier. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * URL of the story image, or of the video's cover frame. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * Web links placed on the story. Empty when it carries none.
   */
  links?: string[];
  /**
   * Whether the story is an image or a video. Populated whenever the provider has data for the entity.
   * One of: image, video.
   * Present whenever the upstream returns this record.
   */
  mediaType?: "image" | "video" | (string & {});
  /**
   * Usernames of the accounts tagged with a mention sticker on the story, without the leading @. Empty when it tags none.
   */
  mentions?: string[];
  /**
   * True when the posting account is private.
   */
  private?: boolean;
  /**
   * Instagram's product type for the media, "story" for a story.
   */
  productType?: string;
  /**
   * Interactive stickers placed on the story. Empty when it carries none.
   */
  stickers?: InstagramStorySticker[];
  /**
   * Numeric id of the account that posted the story.
   */
  userId?: string;
  /**
   * Username of the account that posted the story. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  username?: string;
  /**
   * True when the posting account carries a verified badge.
   */
  verified?: boolean;
  /**
   * Direct URL to the story video. Null on an image story.
   */
  videoUrl?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for Instagram Suggested Profiles (instagram.suggested_profiles).
 */
export interface InstagramSuggestedProfilesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Instagram username without the leading @.
   */
  handle: string;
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

export interface InstagramSuggestedProfilesProfile {
  /**
   * Profile picture URL, as Instagram's CDN serves it.
   * Format: uri.
   */
  avatarUrl: string;
  /**
   * Account display name.
   */
  displayName: string;
  /**
   * Whether the account is private. Null when the source does not report it.
   */
  private: boolean | null;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId: string;
  /**
   * Instagram username without the leading @. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * Whether the account carries Instagram's verified badge.
   */
  verified: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Suggested Profiles (instagram.suggested_profiles).
 */
export interface InstagramSuggestedProfilesData {
  /**
   * Accounts Instagram suggests as similar to the requested profile. Populated whenever the provider has data for the entity.
   */
  profiles: InstagramSuggestedProfilesProfile[];
}

/**
 * Input for Instagram Tagged Posts (instagram.tagged_posts).
 */
export interface InstagramTaggedPostsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor.
   */
  cursor?: string;
  /**
   * Instagram username without the leading @.
   */
  handle: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `reshares`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "captionLanguage"
    | "carouselCount"
    | "countsHidden"
    | "displayName"
    | "facebookLikes"
    | "facebookViews"
    | "likes"
    | "locationAddress"
    | "locationCity"
    | "media"
    | "reposts"
    | "reshares"
    | "saves"
    | "sponsors"
    | "totalCount"
    | "views"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface InstagramTaggedPostsPost {
  /**
   * Instagram audio id of the post's sound, licensed track or original audio, the audioId instagram.audio_reels takes to list other reels using it. Absent when the post has no sound. Null when the serving source does not report it.
   */
  audioId?: string | null;
  /**
   * Username of the account that posted and applied the tag, without the @ prefix. Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * URL of the posting account's profile avatar image.
   */
  avatarUrl?: string;
  /**
   * The post's caption text. Empty when the post has none. Populated whenever the provider has data for the entity.
   */
  caption: string;
  /**
   * Language Instagram detected for the caption, as a code such as en. Absent when Instagram detected none. Null when the serving source does not report it.
   */
  captionLanguage?: string | null;
  /**
   * Number of slides, present on carousel posts only. Null when the serving source does not report it.
   */
  carouselCount?: number | null;
  /**
   * Instagram comments on the post, excluding the Facebook comments of a post shared to Facebook.
   */
  comments: number;
  /**
   * Whether the author has hidden the like and view counts. Null when the serving source does not report it.
   */
  countsHidden?: boolean | null;
  /**
   * When Instagram says the post was published, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Instagram holds two dates for some reels, the day the reel first appeared and a later one, and a source can return either.
   */
  createdUtc: number;
  /**
   * Display name of the posting account. Null when the serving source does not report it.
   */
  displayName?: string | null;
  /**
   * Video length in seconds, present on video posts and reels only.
   */
  durationSeconds?: number;
  /**
   * Likes of the post on Facebook when it is cross-posted there, as the serving source reports them; a large count may be capped rather than exact. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookLikes?: number | null;
  /**
   * Plays of the post on Facebook when it is cross-posted there. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookViews?: number | null;
  /**
   * Hashtags carried in the caption, each including its leading #. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * The post's numeric Instagram media ID, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Number of likes on the post. Null when the source does not report it, including when the owner hides like counts.
   */
  likes: number | null;
  /**
   * Street address of the place the post is tagged at, as Instagram lists it. Absent when the place lists none. Null when the serving source does not report it.
   */
  locationAddress?: string | null;
  /**
   * City of the place the post is tagged at, as Instagram lists it. Absent when the place lists none. Null when the serving source does not report it.
   */
  locationCity?: string | null;
  /**
   * Instagram location id the post is tagged at. Absent when the post has no location. Null when the serving source does not report it.
   */
  locationId?: string | null;
  /**
   * Latitude of the tagged location, in decimal degrees. Null when the serving source does not report it.
   */
  locationLat?: number | null;
  /**
   * Longitude of the tagged location, in decimal degrees. Null when the serving source does not report it.
   */
  locationLng?: number | null;
  /**
   * Name of the location the post is tagged at. Null when the serving source does not report it.
   */
  locationName?: string | null;
  /**
   * Photo, video, and GIF attachments on the post, one per carousel slide. Null when the serving source does not report it.
   */
  media?: InstagramTaggedPostsMedia[] | null;
  /**
   * Accounts @mentioned in the caption, each including its leading @. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  mentions?: string[];
  /**
   * Whether the post is tagged as a paid partnership. Null when the serving source does not report it.
   */
  paidPartnership?: boolean | null;
  /**
   * Instagram's own surface label for the post, such as feed, clips or carousel_container. Null when the serving source does not report it.
   */
  productType?: string | null;
  /**
   * Number of times the post has been reposted to other accounts' profiles. Null when the serving source does not report it.
   */
  reposts?: number | null;
  /**
   * Number of times the post has been reshared, when Instagram reports it. Null when the serving source does not report it.
   */
  reshares?: number | null;
  /**
   * Number of times the post has been saved. Null when the serving source does not report it.
   */
  saves?: number | null;
  /**
   * Credited artist of a licensed track, or the username of the account whose original audio it is. Absent when the post has no sound. Null when the serving source does not report it.
   */
  soundAuthor?: string | null;
  /**
   * Name of the sound on a reel or a post with music. "Original audio" means the creator's own audio rather than a licensed track. Absent when the post has no sound. Null when the serving source does not report it.
   */
  soundTitle?: string | null;
  /**
   * Brand accounts the post names as its paid-partnership sponsors. Empty when it names none. Null when the serving source does not report it.
   */
  sponsors?: InstagramTaggedPostsSponsor[] | null;
  /**
   * Accounts tagged in the media. Null when the serving source does not report it.
   */
  taggedUsers?: InstagramTaggedPostsTaggedUser[] | null;
  /**
   * Canonical URL of the post, with tracking query params stripped. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * True when the posting account carries a verified badge.
   */
  verified?: boolean;
  /**
   * Instagram's own play count for the post, without the Facebook plays of a cross-posted reel. This is not the view count Instagram's app shows, which can be much smaller; instagram.post returns that figure as displayedViews. Absent when the serving source does not report one.
   */
  views?: number;
  [extra: string]: unknown;
}

export interface InstagramTaggedPostsMedia {
  /**
   * Video duration of this item in seconds. Absent on photos, or when the serving source does not report it.
   */
  durationSeconds?: number;
  /**
   * Pixel height of the media item, when the lane reports it.
   */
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
  /**
   * Pixel width of the media item, when the lane reports it.
   */
  width?: number;
  [extra: string]: unknown;
}

export interface InstagramTaggedPostsSponsor {
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  [extra: string]: unknown;
}

export interface InstagramTaggedPostsTaggedUser {
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Tagged Posts (instagram.tagged_posts).
 */
export interface InstagramTaggedPostsData {
  /**
   * Opaque cursor for the next page of tagged posts, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Posts that tag the requested account, newest first. Populated whenever the provider has data for the entity.
   */
  posts: InstagramTaggedPostsPost[];
  /**
   * Total number of posts the account is tagged in, as Instagram counts them. Null when the serving source does not report it.
   */
  totalCount?: number | null;
}

/**
 * Input for Instagram Trending Reels (instagram.trending_reels).
 */
export interface InstagramTrendingReelsInput {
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
}

export interface InstagramTrendingReelsReel {
  /**
   * Profile picture URL of the author.
   */
  avatarUrl?: string;
  caption: string;
  /**
   * Instagram comments on the reel, excluding the Facebook comments of a reel shared to Facebook.
   */
  comments: number;
  /**
   * When Instagram says the reel was published, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Instagram holds two dates for some reels, the day the reel first appeared and a later one, and a source can return either.
   */
  createdUtc?: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * True when the reel carries an audio track.
   */
  hasAudio?: boolean;
  /**
   * Hashtags carried in the caption, each including its leading #. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * Original pixel height of the media.
   */
  height?: number;
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Thumbnail image URL for the reel.
   */
  image?: string;
  likes: number;
  /**
   * Accounts @mentioned in the caption, each including its leading @.
   */
  mentions?: string[];
  /**
   * True when the author's account is private.
   */
  private?: boolean;
  /**
   * Populated whenever the provider has data for the entity.
   */
  shortcode: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Instagram user id of the author.
   */
  userId?: string;
  /**
   * True when the author's account carries a verified badge.
   */
  verified?: boolean;
  /**
   * Direct URL to the reel video.
   */
  videoUrl?: string;
  /**
   * Original pixel width of the media.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Trending Reels (instagram.trending_reels).
 */
export interface InstagramTrendingReelsData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  reels: InstagramTrendingReelsReel[];
}

/**
 * Input for Instagram User Highlights (instagram.user_highlights).
 */
export interface InstagramUserHighlightsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Instagram username without the leading @.
   */
  handle: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `mediaCount`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a highlight that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("createdUtc" | "mediaCount" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Instagram numeric user id (optional, faster than handle).
   */
  userId?: string;
}

export interface InstagramUserHighlightsHighlight {
  /**
   * Profile picture URL of the account that owns the highlight.
   */
  avatarUrl?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  coverUrl: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Null when this source does not report it.
   */
  createdUtc?: number | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Number of media items in the highlight. Null when this source does not report it.
   */
  mediaCount?: number | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  ownerHandle: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Instagram user id of the account that owns the highlight.
   */
  userId?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram User Highlights (instagram.user_highlights).
 */
export interface InstagramUserHighlightsData {
  /**
   * Populated whenever the provider has data for the entity.
   */
  highlights: InstagramUserHighlightsHighlight[];
}

/**
 * Input for Instagram User Posts (instagram.user_posts).
 */
export interface InstagramUserPostsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor.
   */
  cursor?: string;
  /**
   * Instagram username without the leading @.
   */
  handle: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `locationName`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "audioId"
    | "carouselCount"
    | "coauthors"
    | "countsHidden"
    | "durationSeconds"
    | "facebookLikes"
    | "facebookViews"
    | "isPinned"
    | "locationAddress"
    | "locationId"
    | "locationLat"
    | "locationLng"
    | "locationName"
    | "paidPartnership"
    | "productType"
    | "reshares"
    | "soundAuthor"
    | "soundTitle"
    | "taggedUsers"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface InstagramUserPostsPost {
  /**
   * Instagram's generated accessibility description of the media. Absent or null when the serving source does not report it.
   */
  altText?: string | null;
  /**
   * Instagram audio id of the post's sound, licensed track or original audio, the audioId instagram.audio_reels takes to list other reels using it. Absent when the post has no sound. Null when the serving source does not report it.
   */
  audioId?: string | null;
  /**
   * Profile picture URL of the posting account.
   */
  avatarUrl?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  caption: string;
  /**
   * Number of slides, present on carousel posts only. Null when the serving source does not report it.
   */
  carouselCount?: number | null;
  /**
   * Accounts listed as coauthors of the post. Null when the serving source does not report it.
   */
  coauthors?: InstagramUserPostsCoauthor[] | null;
  /**
   * Instagram comments on the post, excluding the Facebook comments of a post shared to Facebook.
   */
  comments: number;
  /**
   * Whether the author has hidden the like and view counts. Null when the serving source does not report it.
   */
  countsHidden?: boolean | null;
  /**
   * When Instagram says the post was published, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Instagram holds two dates for some reels, the day the reel first appeared and a later one, and a source can return either.
   */
  createdUtc: number;
  /**
   * Display name of the posting account.
   */
  displayName?: string;
  /**
   * Video duration in seconds. Absent on photo posts.
   */
  durationSeconds?: number;
  /**
   * Likes of the post on Facebook when it is cross-posted there, as the serving source reports them; a large count may be capped rather than exact. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookLikes?: number | null;
  /**
   * Plays of the post on Facebook when it is cross-posted there. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookViews?: number | null;
  /**
   * Hashtags carried in the caption, each including its leading #. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * Instagram media id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Whether the post is pinned to the top of a profile grid. On a collaboration post this can be true because a coauthor pinned it to their own profile. Null when the serving source does not report it.
   */
  isPinned?: boolean | null;
  /**
   * Instagram likes on the post, excluding the Facebook likes of a post shared to Facebook, except from a source whose capabilities.fieldMeanings declares likes as includes_facebook: that source's count also includes them, because its data does not separate them.
   */
  likes: number;
  /**
   * Street address of the place the post is tagged at, as Instagram lists it. Absent when the place lists none. Null when the serving source does not report it.
   */
  locationAddress?: string | null;
  /**
   * Instagram location id the post is tagged at. Absent when the post has no location. Null when the serving source does not report it.
   */
  locationId?: string | null;
  /**
   * Latitude of the tagged location, in decimal degrees. Null when the serving source does not report it.
   */
  locationLat?: number | null;
  /**
   * Longitude of the tagged location, in decimal degrees. Null when the serving source does not report it.
   */
  locationLng?: number | null;
  /**
   * Name of the location the post is tagged at. Null when the serving source does not report it.
   */
  locationName?: string | null;
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none.
   */
  media?: InstagramUserPostsMedia[];
  /**
   * Accounts @mentioned in the caption, each including its leading @. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  mentions?: string[];
  /**
   * Whether the post is tagged as a paid partnership. Null when the serving source does not report it.
   */
  paidPartnership?: boolean | null;
  /**
   * Instagram's own surface label for the post, such as feed, clips or carousel_container. Null when the serving source does not report it.
   */
  productType?: string | null;
  /**
   * Number of times the post has been reshared, when Instagram reports it. Null when the serving source does not report it.
   */
  reshares?: number | null;
  /**
   * Instagram's short code of the post, the last part of its url. Absent or null when the serving source does not report it.
   */
  shortcode?: string | null;
  /**
   * Credited artist of a licensed track, or the username of the account whose original audio it is. Absent when the post has no sound. Null when the serving source does not report it.
   */
  soundAuthor?: string | null;
  /**
   * Name of the sound on a reel or a post with music. "Original audio" means the creator's own audio rather than a licensed track. Absent when the post has no sound. Null when the serving source does not report it.
   */
  soundTitle?: string | null;
  /**
   * Accounts tagged in the media. Null when the serving source does not report it.
   */
  taggedUsers?: InstagramUserPostsTaggedUser[] | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Instagram user id of the posting account. Null when the serving source does not report it.
   */
  userId?: string | null;
  /**
   * Username of the account that posted. A profile feed includes collaborator posts, so this is not always the requested handle. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * True when the posting account is verified.
   */
  verified: boolean;
  /**
   * Instagram's own play count for the post, without the Facebook plays of a cross-posted reel. This is not the view count Instagram's app shows, which can be much smaller; instagram.post returns that figure as displayedViews. Present on video posts and reels only.
   */
  views?: number;
  [extra: string]: unknown;
}

export interface InstagramUserPostsCoauthor {
  /**
   * Profile picture URL of the coauthor account. Absent when the serving source does not report it.
   */
  avatarUrl?: string;
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  /**
   * Whether the account carries Instagram's verified badge.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

export interface InstagramUserPostsMedia {
  /**
   * Video duration of this item in seconds. Absent or null on photos, or when the serving source does not report it.
   */
  durationSeconds?: number | null;
  /**
   * Pixel height of the media item, when the lane reports it.
   */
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
  /**
   * Pixel width of the media item, when the lane reports it.
   */
  width?: number;
  [extra: string]: unknown;
}

export interface InstagramUserPostsTaggedUser {
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  /**
   * Whether the account carries Instagram's verified badge. Absent or null when the serving source does not report it.
   */
  verified?: boolean | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram User Posts (instagram.user_posts).
 */
export interface InstagramUserPostsData {
  /**
   * Opaque cursor for the next page of posts, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  posts: InstagramUserPostsPost[];
}

/**
 * Input for Instagram User Reels (instagram.user_reels).
 */
export interface InstagramUserReelsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor (max_id) from a previous response's nextCursor.
   */
  cursor?: string;
  /**
   * Instagram handle.
   */
  handle?: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `soundTitle`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a reel that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "countsHidden"
    | "displayedViews"
    | "durationSeconds"
    | "facebookLikes"
    | "facebookViews"
    | "isPinned"
    | "locationAddress"
    | "locationId"
    | "locationLat"
    | "locationLng"
    | "locationName"
    | "paidPartnership"
    | "productType"
    | "reposts"
    | "reshares"
    | "saves"
    | "soundAuthor"
    | "soundTitle"
    | "taggedUsers"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Instagram user id (faster than handle when known).
   */
  userId?: string;
}

export interface InstagramUserReelsReel {
  /**
   * Instagram audio id of the reel's sound, licensed track or original audio, the audioId instagram.audio_reels takes to list other reels using it. Absent or null when the reel has no sound or the serving source does not report it.
   */
  audioId?: string | null;
  /**
   * Profile picture URL of the posting account.
   */
  avatarUrl?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  caption: string;
  /**
   * Accounts listed as coauthors of the post. Null when the serving source does not report it.
   */
  coauthors?: InstagramUserReelsCoauthor[] | null;
  /**
   * Instagram comments on the reel, excluding the Facebook comments of a reel shared to Facebook.
   */
  comments: number;
  /**
   * Whether the author has hidden the like and view counts. Null when the serving source does not report it.
   */
  countsHidden?: boolean | null;
  /**
   * When Instagram says the reel was published, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Instagram holds two dates for some reels, the day the reel first appeared and a later one, and a source can return either.
   */
  createdUtc: number;
  /**
   * Display name of the posting account.
   */
  displayName?: string;
  /**
   * The view count Instagram's app shows on the reels tab, which can be much smaller than views. Null when the serving source does not report it; none of AnyAPI's own sources do.
   */
  displayedViews?: number | null;
  /**
   * Reel duration in seconds. Null when the serving source does not report it.
   */
  durationSeconds?: number | null;
  /**
   * Likes of the reel on Facebook when it is cross-posted there, as the serving source reports them; a large count may be capped rather than exact. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookLikes?: number | null;
  /**
   * Plays of the reel on Facebook when it is cross-posted there. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookViews?: number | null;
  /**
   * Hashtags carried in the caption, each including its leading #. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * Instagram media id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Whether the post is pinned to the top of a profile grid. On a collaboration post this can be true because a coauthor pinned it to their own profile. Null when the serving source does not report it.
   */
  isPinned?: boolean | null;
  /**
   * Instagram likes on the reel, excluding the Facebook likes of a reel shared to Facebook, except from a source whose capabilities.fieldMeanings declares likes as includes_facebook: that source's count also includes them, because its data does not separate them.
   */
  likes: number;
  /**
   * Street address of the place the post is tagged at, as Instagram lists it. Absent when the place lists none. Null when the serving source does not report it.
   */
  locationAddress?: string | null;
  /**
   * Instagram location id the post is tagged at. Absent when the post has no location. Null when the serving source does not report it.
   */
  locationId?: string | null;
  /**
   * Latitude of the tagged location, in decimal degrees. Null when the serving source does not report it.
   */
  locationLat?: number | null;
  /**
   * Longitude of the tagged location, in decimal degrees. Null when the serving source does not report it.
   */
  locationLng?: number | null;
  /**
   * Name of the location the post is tagged at. Null when the serving source does not report it.
   */
  locationName?: string | null;
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none.
   */
  media?: InstagramUserReelsMedia[];
  /**
   * Accounts @mentioned in the caption, each including its leading @. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  mentions?: string[];
  /**
   * Whether the post is tagged as a paid partnership. Null when the serving source does not report it.
   */
  paidPartnership?: boolean | null;
  /**
   * Instagram's own surface label for the post, such as feed, clips or carousel_container. Null when the serving source does not report it.
   */
  productType?: string | null;
  /**
   * Number of times the post has been reposted to other accounts' profiles. Null when the serving source does not report it.
   */
  reposts?: number | null;
  /**
   * Number of times the post has been reshared, when Instagram reports it. Null when the serving source does not report it.
   */
  reshares?: number | null;
  /**
   * Number of times the post has been saved. Null when the serving source does not report it.
   */
  saves?: number | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  shortcode: string;
  /**
   * Credited artist of a licensed track, or the username of the account whose original audio it is. Absent when the post has no sound. Null when the serving source does not report it.
   */
  soundAuthor?: string | null;
  /**
   * Name of the sound on a reel or a post with music. "Original audio" means the creator's own audio rather than a licensed track. Absent when the post has no sound. Null when the serving source does not report it.
   */
  soundTitle?: string | null;
  /**
   * Accounts tagged in the media. Null when the serving source does not report it.
   */
  taggedUsers?: InstagramUserReelsTaggedUser[] | null;
  /**
   * Canonical permalink to the reel. Absent or null when the serving source does not report it.
   */
  url?: string | null;
  /**
   * Instagram user id of the posting account.
   */
  userId?: string;
  /**
   * Username of the account that posted the reel. A reels tab includes collaborator reels, so this is not always the requested handle. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * True when the posting account is verified.
   */
  verified: boolean;
  /**
   * Instagram's own play count for the reel, without the Facebook plays of a cross-posted reel. This is not the view count Instagram's app shows, which can be much smaller; displayedViews holds that figure when the serving source reports it.
   */
  views: number;
  [extra: string]: unknown;
}

export interface InstagramUserReelsCoauthor {
  /**
   * Profile picture URL of the coauthor account. Absent when the serving source does not report it.
   */
  avatarUrl?: string;
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  /**
   * Whether the account carries Instagram's verified badge.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

export interface InstagramUserReelsMedia {
  /**
   * Pixel height of the media item, when the lane reports it.
   */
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
  /**
   * Pixel width of the media item, when the lane reports it.
   */
  width?: number;
  [extra: string]: unknown;
}

export interface InstagramUserReelsTaggedUser {
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  /**
   * Whether the account carries Instagram's verified badge. Absent or null when the serving source does not report it.
   */
  verified?: boolean | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram User Reels (instagram.user_reels).
 */
export interface InstagramUserReelsData {
  /**
   * Opaque cursor for the next page of reels, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  reels: InstagramUserReelsReel[];
}

/**
 * Input for Instagram User Reels (Logged In) (instagram.user_reels_logged_in).
 */
export interface InstagramUserReelsLoggedInInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor (max_id) from a previous response's nextCursor.
   */
  cursor?: string;
  /**
   * Instagram handle.
   */
  handle?: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `facebookLikes`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a reel that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("facebookLikes" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Instagram user id (faster than handle when known).
   */
  userId?: string;
}

export interface InstagramUserReelsLoggedInReel {
  /**
   * Profile picture URL of the posting account.
   */
  avatarUrl?: string;
  /**
   * Populated whenever the provider has data for the entity.
   */
  caption: string;
  /**
   * Signed link to the reel's auto-generated caption track (SRT). Null when the reel has no caption track.
   * Format: uri.
   */
  captionsUrl?: string | null;
  /**
   * Accounts listed as coauthors of the post. Null when the serving source does not report it.
   */
  coauthors?: InstagramUserReelsLoggedInCoauthor[] | null;
  /**
   * Instagram comments, excluding Facebook comments of a cross-posted reel.
   */
  comments: number;
  /**
   * Whether the author has hidden the like and view counts. Null when the serving source does not report it.
   */
  countsHidden?: boolean | null;
  /**
   * When Instagram says the reel was published, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Instagram holds two dates for some reels, the day the reel first appeared and a later one, and a source can return either.
   */
  createdUtc: number;
  /**
   * Display name of the posting account.
   */
  displayName?: string;
  /**
   * Reel duration in seconds.
   */
  durationSeconds: number;
  /**
   * Comments on the reel on Facebook when it is cross-posted there. Null when the reel is not cross-posted to Facebook.
   */
  facebookComments?: number | null;
  /**
   * Likes of the reel on Facebook when it is cross-posted there, as the serving source reports them; a large count may be capped rather than exact. Null when the reel is not cross-posted to Facebook.
   */
  facebookLikes?: number | null;
  /**
   * Plays of the reel on Facebook when it is cross-posted there. Null when the reel is not cross-posted to Facebook.
   */
  facebookViews?: number | null;
  /**
   * Hashtags carried in the caption, each including its leading #. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * Instagram media id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Whether the post is pinned to the top of a profile grid. On a collaboration post this can be true because a coauthor pinned it to their own profile. Null when the serving source does not report it.
   */
  isPinned?: boolean | null;
  /**
   * Instagram likes, excluding Facebook likes of a cross-posted reel.
   */
  likes: number;
  /**
   * Instagram location id the post is tagged at. Absent when the post has no location. Null when the serving source does not report it.
   */
  locationId?: string | null;
  /**
   * Latitude of the tagged location, in decimal degrees. Null when the serving source does not report it.
   */
  locationLat?: number | null;
  /**
   * Longitude of the tagged location, in decimal degrees. Null when the serving source does not report it.
   */
  locationLng?: number | null;
  /**
   * Name of the location the post is tagged at. Null when the serving source does not report it.
   */
  locationName?: string | null;
  /**
   * Photo, video, and GIF attachments on the post. Empty when the post has none.
   */
  media?: InstagramUserReelsLoggedInMedia[];
  /**
   * Accounts @mentioned in the caption, each including its leading @. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  mentions?: string[];
  /**
   * Whether the post is tagged as a paid partnership. Null when the serving source does not report it.
   */
  paidPartnership?: boolean | null;
  /**
   * Instagram's own surface label for the post, such as feed, clips or carousel_container. Null when the serving source does not report it.
   */
  productType?: string | null;
  /**
   * Number of times the reel has been reposted to other accounts' profiles, as Instagram reports it to a logged-in viewer. Null when the serving source does not report it.
   */
  reposts?: number | null;
  /**
   * Number of times the post has been reshared, when Instagram reports it. Null when the serving source does not report it.
   */
  reshares?: number | null;
  /**
   * Number of times the reel has been saved, as Instagram reports it to a logged-in viewer. Null when the serving source does not report it.
   */
  saves?: number | null;
  /**
   * True when the reel is cross-posted to Facebook and Instagram reports its Facebook figures. Null when the serving source does not report it.
   */
  sharedToFacebook?: boolean | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  shortcode: string;
  /**
   * Credited artist of a licensed track, or the username of the account whose original audio it is. Absent when the post has no sound. Null when the serving source does not report it.
   */
  soundAuthor?: string | null;
  /**
   * Name of the sound on a reel or a post with music. "Original audio" means the creator's own audio rather than a licensed track. Absent when the post has no sound. Null when the serving source does not report it.
   */
  soundTitle?: string | null;
  /**
   * Accounts tagged in the media. Null when the serving source does not report it.
   */
  taggedUsers?: InstagramUserReelsLoggedInTaggedUser[] | null;
  /**
   * Instagram user id of the posting account.
   */
  userId?: string;
  /**
   * Username of the account that posted the reel. A reels tab includes collaborator reels, so this is not always the requested handle. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * True when the posting account is verified.
   */
  verified: boolean;
  /**
   * Instagram's own play count for the reel, without the Facebook plays of a cross-posted reel. This is not the view count Instagram's app shows, which can be much smaller; instagram.post returns that figure as displayedViews.
   */
  views: number;
  [extra: string]: unknown;
}

export interface InstagramUserReelsLoggedInCoauthor {
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  /**
   * Whether the account carries Instagram's verified badge.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

export interface InstagramUserReelsLoggedInMedia {
  /**
   * Pixel height of the media item, when the lane reports it.
   */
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
  /**
   * Pixel width of the media item, when the lane reports it.
   */
  width?: number;
  [extra: string]: unknown;
}

export interface InstagramUserReelsLoggedInTaggedUser {
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram User Reels (Logged In) (instagram.user_reels_logged_in).
 */
export interface InstagramUserReelsLoggedInData {
  /**
   * Opaque cursor for the next page of reels, or null when this lane has no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Populated whenever the provider has data for the entity.
   */
  reels: InstagramUserReelsLoggedInReel[];
}

/**
 * Input for Instagram User Reposts (instagram.user_reposts).
 */
export interface InstagramUserRepostsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Pagination cursor from a previous response's nextCursor.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `facebookLikes`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("facebookLikes" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Instagram's numeric account id, as returned by instagram.profile.
   */
  userId: string;
}

export interface InstagramUserRepostsPost {
  /**
   * Instagram's generated accessibility description of the media.
   */
  altText?: string;
  /**
   * Instagram audio id of the sound; pass it to instagram.audio_reels as audioId to list reels that use it. Absent when the post has no sound.
   */
  audioId?: string;
  /**
   * Username of the account that posted it, without the leading @. Populated whenever the provider has data for the entity.
   */
  author: string;
  /**
   * The author's numeric Instagram account id, as a string.
   */
  authorId?: string;
  /**
   * The author's display name.
   */
  authorName?: string;
  /**
   * Whether the author's account is private.
   */
  authorPrivate?: boolean;
  /**
   * Whether the author carries Instagram's verified badge.
   */
  authorVerified?: boolean;
  /**
   * Author's profile picture URL, as Instagram's CDN serves it.
   * Format: uri.
   */
  avatarUrl?: string;
  /**
   * Post caption text.
   */
  caption: string;
  /**
   * Whether the caption has been edited since posting.
   */
  captionEdited?: boolean;
  /**
   * Number of slides, present on carousel posts only.
   */
  carouselCount?: number;
  /**
   * Accounts listed as coauthors of the post.
   */
  coauthors?: InstagramUserRepostsCoauthor[];
  /**
   * Instagram comments on the post, excluding the Facebook comments of a post shared to Facebook.
   */
  comments: number;
  /**
   * Whether the author has hidden the like and view counts.
   */
  countsHidden?: boolean;
  /**
   * When Instagram says the post was published, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Instagram holds two dates for some reels, the day the reel first appeared and a later one, and a source can return either.
   */
  createdUtc: number;
  /**
   * Likes of the post on Facebook when it is cross-posted there, as the serving source reports them; a large count may be capped rather than exact. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookLikes?: number | null;
  /**
   * Plays of the post on Facebook when it is cross-posted there. Null when it is not cross-posted to Facebook or the serving source does not report it.
   */
  facebookViews?: number | null;
  /**
   * Whether the video carries an audio track.
   */
  hasAudio?: boolean;
  /**
   * Hashtags carried in the caption, each including its leading #. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * Media height in pixels.
   */
  height?: number;
  /**
   * The post's numeric Instagram media ID, as a string. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Post image or video thumbnail URL, as Instagram's CDN serves it. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  image?: string;
  /**
   * Instagram likes on the post, excluding the Facebook likes of a post shared to Facebook.
   */
  likes: number;
  /**
   * Instagram location id the post is tagged at.
   */
  locationId?: string;
  /**
   * Latitude of the tagged location, in decimal degrees.
   */
  locationLat?: number;
  /**
   * Longitude of the tagged location, in decimal degrees.
   */
  locationLng?: number;
  /**
   * Name of the location the post is tagged at.
   */
  locationName?: string;
  /**
   * What the post is: photo, video or carousel.
   */
  mediaType?: string;
  /**
   * Accounts @mentioned in the caption, each including its leading @. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  mentions?: string[];
  /**
   * Whether the post is tagged as a paid partnership.
   */
  paidPartnership?: boolean;
  /**
   * Instagram's own surface label for the post, such as feed, clips or carousel_container.
   */
  productType?: string;
  /**
   * Number of times the post has been reshared, when Instagram reports it.
   */
  reshares?: number;
  /**
   * The post's short code, the segment Instagram puts in its URL.
   */
  shortcode?: string;
  /**
   * Credited artist of a licensed track, or the username of the account whose original audio it is. Absent when the post has no sound.
   */
  soundAuthor?: string;
  /**
   * Name of the sound. "Original audio" means the creator's own audio rather than a licensed track. Absent when the post has no sound.
   */
  soundTitle?: string;
  /**
   * Accounts tagged in the media.
   */
  taggedUsers?: InstagramUserRepostsTaggedUser[];
  /**
   * Canonical URL of the post. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * Video length in seconds, present on video posts and reels only.
   */
  videoDurationSeconds?: number;
  /**
   * Direct video file URL, present on video posts and reels only.
   * Format: uri.
   */
  videoUrl?: string;
  /**
   * Instagram's own play count for the post, without the Facebook plays of a cross-posted reel. This is not the view count Instagram's app shows, which can be much smaller; instagram.post returns that figure as displayedViews. Present on video posts and reels only.
   */
  views?: number;
  /**
   * Media width in pixels.
   */
  width?: number;
  [extra: string]: unknown;
}

export interface InstagramUserRepostsCoauthor {
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  /**
   * Whether the account carries Instagram's verified badge.
   */
  verified?: boolean;
  [extra: string]: unknown;
}

export interface InstagramUserRepostsTaggedUser {
  /**
   * Account display name.
   */
  displayName?: string;
  /**
   * Instagram's numeric account id, as a string.
   */
  userId?: string;
  /**
   * Instagram username without the leading @.
   */
  username: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram User Reposts (instagram.user_reposts).
 */
export interface InstagramUserRepostsData {
  /**
   * Opaque cursor for the next page of reposts, or null when there are no more. Pass it back as cursor to continue.
   */
  nextCursor: string | null;
  /**
   * Posts the account has reposted to its feed, newest first. Populated whenever the provider has data for the entity.
   */
  posts: InstagramUserRepostsPost[];
}

/**
 * Input for Instagram Reels Web Search (instagram.web_reels_search).
 */
export interface InstagramWebReelsSearchInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Recency hint, not a hard filter. Reel discovery runs on top of Google search, so this window narrows Google's index by when it discovered or last crawled the reel, which is not the same as when the reel was published to Instagram. Returned reels can have a createdUtc outside the requested window, and the narrowest window, last-week, often returns older reels or no results. Check createdUtc yourself if you need exact publication-time precision.
   * One of: last-week, last-month, last-year.
   */
  datePosted?: "last-week" | "last-month" | "last-year";
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * 1-based results page of about 10 reels. Results are what a web search index has crawled, not Instagram's live ranking, and paging tops out around 110 reels per query (11 pages of 10).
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
   * Search keyword (e.g. "crossfit").
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface InstagramWebReelsSearchReel {
  /**
   * Reel caption text. Populated whenever the provider has data for the entity.
   */
  caption: string;
  /**
   * Instagram comments on the reel, excluding the Facebook comments of a reel shared to Facebook.
   */
  comments: number;
  /**
   * When Instagram says the reel was published, as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Instagram holds two dates for some reels, the day the reel first appeared and a later one, and a source can return either.
   */
  createdUtc: number;
  /**
   * Reel duration in seconds. Null when the source does not report it.
   */
  durationSeconds: number | null;
  /**
   * Hashtags carried in the caption, each including its leading #. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  hashtags?: string[];
  /**
   * Number of likes on the reel.
   */
  likes: number;
  /**
   * Instagram location id the post is tagged at.
   */
  locationId?: string;
  /**
   * Latitude of the tagged location, in decimal degrees.
   */
  locationLat?: number;
  /**
   * Longitude of the tagged location, in decimal degrees.
   */
  locationLng?: number;
  /**
   * Name of the location the post is tagged at.
   */
  locationName?: string;
  /**
   * Accounts @mentioned in the caption, each including its leading @. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  mentions?: string[];
  /**
   * True when the reel is a paid partnership. Null when this source does not report it.
   */
  paidPartnership: boolean | null;
  /**
   * Instagram's own surface label for the reel, such as clips.
   */
  productType?: string;
  /**
   * Instagram media shortcode. Populated whenever the provider has data for the entity.
   */
  shortcode: string;
  /**
   * URL of the reel thumbnail image. Populated whenever the provider has data for the entity.
   */
  thumbnail: string;
  /**
   * Canonical URL of the reel. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Username of the account that posted the reel. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * True when the posting account is verified.
   */
  verified: boolean;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Instagram Reels Web Search (instagram.web_reels_search).
 */
export interface InstagramWebReelsSearchData {
  /**
   * Reels matching the search. Populated whenever the provider has data for the entity.
   */
  reels: InstagramWebReelsSearchReel[];
}

/**
 * Typed methods for the instagram platform. Attached to the AnyAPI client as
 * `client.instagram`.
 */
export class InstagramNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Instagram About This Account
   *
   * Get what Instagram's About this account page shows for a handle: when the account joined, the country it is based in, how many times it changed its username, and whether it is verified.
   *
   * @example
   * const res = await client.instagram.accountAbout({ handle: "meta" });
   */
  accountAbout(
    input: InstagramAccountAboutInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramAccountAboutData>> {
    return this._core.run("instagram.account_about", input, options);
  }

  /**
   * Instagram Reels by Audio
   *
   * List Instagram reels that use a given audio track by audio id.
   *
   * @example
   * const res = await client.instagram.audioReels({ audioId: "1392969992841787" });
   */
  audioReels(
    input: InstagramAudioReelsInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramAudioReelsData>> {
    return this._core.run("instagram.audio_reels", input, options);
  }

  /**
   * Iterate every result of Instagram Reels by Audio across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterAudioReels(
    input: InstagramAudioReelsInput,
    options?: RequestOptions,
  ): Paginator<InstagramAudioReelsReel, RunResult<InstagramAudioReelsData>> {
    return paginate<
      InstagramAudioReelsReel,
      RunResult<InstagramAudioReelsData>
    >(
      this._core,
      "instagram.audio_reels",
      input as unknown as Record<string, unknown>,
      "reels",
      false,
      options,
    );
  }

  /**
   * Instagram Basic Profile
   *
   * Fetch an Instagram account's core public profile fields (followers, posts, bio, verification) by user id.
   *
   * @example
   * const res = await client.instagram.basicProfile({ userId: "314216" });
   */
  basicProfile(
    input: InstagramBasicProfileInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramBasicProfileData>> {
    return this._core.run("instagram.basic_profile", input, options);
  }

  /**
   * Instagram Comment Likers
   *
   * List the accounts that liked an Instagram comment, one page of up to 50 likers per call with cursor pagination, with each liker's handle, display name, verified and private flags and avatar.
   *
   * @example
   * const res = await client.instagram.commentLikers({ commentId: "18094024946698045" });
   */
  commentLikers(
    input: InstagramCommentLikersInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramCommentLikersData>> {
    return this._core.run("instagram.comment_likers", input, options);
  }

  /**
   * Iterate every result of Instagram Comment Likers across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterCommentLikers(
    input: InstagramCommentLikersInput,
    options?: RequestOptions,
  ): Paginator<
    InstagramCommentLikersLiker,
    RunResult<InstagramCommentLikersData>
  > {
    return paginate<
      InstagramCommentLikersLiker,
      RunResult<InstagramCommentLikersData>
    >(
      this._core,
      "instagram.comment_likers",
      input as unknown as Record<string, unknown>,
      "likers",
      false,
      options,
    );
  }

  /**
   * Instagram Comment Replies
   *
   * List the replies to an Instagram comment with cursor pagination (text, author, likes).
   *
   * @example
   * const res = await client.instagram.commentReplies({ commentId: "18126632131325044", url: "https://www.instagram.com/p/C8rKmYvsrck/" });
   */
  commentReplies(
    input: InstagramCommentRepliesInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramCommentRepliesData>> {
    return this._core.run("instagram.comment_replies", input, options);
  }

  /**
   * Iterate every result of Instagram Comment Replies across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterCommentReplies(
    input: InstagramCommentRepliesInput,
    options?: RequestOptions,
  ): Paginator<
    InstagramCommentRepliesComment,
    RunResult<InstagramCommentRepliesData>
  > {
    return paginate<
      InstagramCommentRepliesComment,
      RunResult<InstagramCommentRepliesData>
    >(
      this._core,
      "instagram.comment_replies",
      input as unknown as Record<string, unknown>,
      "comments",
      false,
      options,
    );
  }

  /**
   * Instagram Profile Embed
   *
   * Fetch the public embed HTML for an Instagram profile by handle.
   *
   * @example
   * const res = await client.instagram.embed({ handle: "nasa" });
   */
  embed(
    input: InstagramEmbedInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramEmbedData>> {
    return this._core.run("instagram.embed", input, options);
  }

  /**
   * Instagram Hashtag Finder
   *
   * Find Instagram hashtags by keyword: get the matching tags, usually around 55 per search, each with its name, link, post count, and tag id. To list the posts under a hashtag you already know, use instagram.search_hashtag.
   *
   * @example
   * const res = await client.instagram.findHashtags({ query: "coffee" });
   */
  findHashtags(
    input: InstagramFindHashtagsInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramFindHashtagsData>> {
    return this._core.run("instagram.find_hashtags", input, options);
  }

  /**
   * Instagram Followers
   *
   * List the followers of any public Instagram account by username: follower usernames, names, and profile details. Pass nextCursor back as cursor to page through the list. Verified accounts usually return only one page of about 50; set fullCoverage to get more of them (about 80 to 100 in tests), billed per page at a higher price. A long list can end before the count shown on the profile.
   *
   * @example
   * const res = await client.instagram.followers({ username: "nasa" });
   */
  followers(
    input: InstagramFollowersInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramFollowersData>> {
    return this._core.run("instagram.followers", input, options);
  }

  /**
   * Iterate every result of Instagram Followers across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterFollowers(
    input: InstagramFollowersInput,
    options?: RequestOptions,
  ): Paginator<InstagramFollowersItem, RunResult<InstagramFollowersData>> {
    return paginate<InstagramFollowersItem, RunResult<InstagramFollowersData>>(
      this._core,
      "instagram.followers",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * Instagram Following
   *
   * List the accounts a public Instagram user follows: usernames, names, and profile details. Pass nextCursor back as cursor to page through the list. A long list can end before the count shown on the profile.
   *
   * @example
   * const res = await client.instagram.following({ username: "nasa" });
   */
  following(
    input: InstagramFollowingInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramFollowingData>> {
    return this._core.run("instagram.following", input, options);
  }

  /**
   * Iterate every result of Instagram Following across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterFollowing(
    input: InstagramFollowingInput,
    options?: RequestOptions,
  ): Paginator<InstagramFollowingItem, RunResult<InstagramFollowingData>> {
    return paginate<InstagramFollowingItem, RunResult<InstagramFollowingData>>(
      this._core,
      "instagram.following",
      input as unknown as Record<string, unknown>,
      "items",
      false,
      options,
    );
  }

  /**
   * Instagram Hashtag Analytics
   *
   * Get the total post count for any Instagram hashtag.
   *
   * @example
   * const res = await client.instagram.hashtagAnalytics({ hashtag: "travel", limit: 5 });
   */
  hashtagAnalytics(
    input: InstagramHashtagAnalyticsInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramHashtagAnalyticsData>> {
    return this._core.run("instagram.hashtag_analytics", input, options);
  }

  /**
   * Instagram Hashtag Recent Posts
   *
   * Instagram posts published under a hashtag, newest first, read from its live chronological feed rather than a web search index. Built for monitoring: results arrive within a couple of minutes of posting, so engagement counts are usually still zero and reels do not appear (Instagram keeps those on a separate tab). For engagement-ranked results use instagram.hashtag_top_posts; for older relevance-ranked results use instagram.search_hashtag.
   *
   * @example
   * const res = await client.instagram.hashtagRecentPosts({ hashtag: "skincare" });
   */
  hashtagRecentPosts(
    input: InstagramHashtagRecentPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramHashtagRecentPostsData>> {
    return this._core.run("instagram.hashtag_recent_posts", input, options);
  }

  /**
   * Iterate every result of Instagram Hashtag Recent Posts across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterHashtagRecentPosts(
    input: InstagramHashtagRecentPostsInput,
    options?: RequestOptions,
  ): Paginator<
    InstagramHashtagRecentPostsPost,
    RunResult<InstagramHashtagRecentPostsData>
  > {
    return paginate<
      InstagramHashtagRecentPostsPost,
      RunResult<InstagramHashtagRecentPostsData>
    >(
      this._core,
      "instagram.hashtag_recent_posts",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }

  /**
   * Instagram Hashtag Top Posts
   *
   * Instagram's own top-ranked posts for a hashtag, read from its live hashtag feed rather than a web search index, with view, like, and comment counts. Reels-heavy and engagement-ranked, so it answers what is performing on a tag right now. For older relevance-ranked results with date and media-type filters use instagram.search_hashtag; for the chronological feed use instagram.hashtag_recent_posts.
   *
   * @example
   * const res = await client.instagram.hashtagTopPosts({ hashtag: "skincare" });
   */
  hashtagTopPosts(
    input: InstagramHashtagTopPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramHashtagTopPostsData>> {
    return this._core.run("instagram.hashtag_top_posts", input, options);
  }

  /**
   * Iterate every result of Instagram Hashtag Top Posts across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterHashtagTopPosts(
    input: InstagramHashtagTopPostsInput,
    options?: RequestOptions,
  ): Paginator<
    InstagramHashtagTopPostsPost,
    RunResult<InstagramHashtagTopPostsData>
  > {
    return paginate<
      InstagramHashtagTopPostsPost,
      RunResult<InstagramHashtagTopPostsData>
    >(
      this._core,
      "instagram.hashtag_top_posts",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }

  /**
   * Instagram Highlight Detail
   *
   * Fetch the details and media items of a single Instagram story highlight by id or highlight URL.
   *
   * @example
   * const res = await client.instagram.highlightDetail({ id: "18201653992314974" });
   */
  highlightDetail(
    input: InstagramHighlightDetailInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramHighlightDetailData>> {
    return this._core.run("instagram.highlight_detail", input, options);
  }

  /**
   * Instagram Location Details
   *
   * Look up one Instagram location by id: its name, category, coordinates, number of tagged posts and page slug, plus the street address, postal code, phone and linked business account when Instagram lists them.
   *
   * @example
   * const res = await client.instagram.locationDetails({ locationId: "407473226252797" });
   */
  locationDetails(
    input: InstagramLocationDetailsInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramLocationDetailsData>> {
    return this._core.run("instagram.location_details", input, options);
  }

  /**
   * Instagram Location Posts
   *
   * List public Instagram posts tagged at a location, ranked or most recent, with cursor pagination.
   *
   * @example
   * const res = await client.instagram.locationPosts({ locationId: "103912118089363", sort: "recent" });
   */
  locationPosts(
    input: InstagramLocationPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramLocationPostsData>> {
    return this._core.run("instagram.location_posts", input, options);
  }

  /**
   * Iterate every result of Instagram Location Posts across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterLocationPosts(
    input: InstagramLocationPostsInput,
    options?: RequestOptions,
  ): Paginator<
    InstagramLocationPostsPost,
    RunResult<InstagramLocationPostsData>
  > {
    return paginate<
      InstagramLocationPostsPost,
      RunResult<InstagramLocationPostsData>
    >(
      this._core,
      "instagram.location_posts",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }

  /**
   * Instagram Media Transcript
   *
   * Get the spoken-audio transcript text for an Instagram post or reel by URL, for videos of up to two minutes. For longer videos, use instagram.reel_transcript.
   *
   * @example
   * const res = await client.instagram.mediaTranscript({ url: "https://www.instagram.com/reel/DHsD6HGqJhp/" });
   */
  mediaTranscript(
    input: InstagramMediaTranscriptInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramMediaTranscriptData>> {
    return this._core.run("instagram.media_transcript", input, options);
  }

  /**
   * Instagram Post
   *
   * Fetch a single Instagram post or reel by URL (media URLs, like count, owner, type) as normalized JSON. Turn on hostVideo to also get the post's video on a hosted MP4 link that plays without an Instagram session, charged as an extra on top of the price. If you want the spoken words as well, instagram.reel_transcript transcribes the same reel.
   *
   * @example
   * const res = await client.instagram.post({ url: "https://www.instagram.com/reel/DWzrfE2kaY8/" });
   */
  post(
    input: InstagramPostInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramPostData>> {
    return this._core.run("instagram.post", input, options);
  }

  /**
   * Instagram Post Comments
   *
   * Get Instagram comments: list the comments on an Instagram post or reel by URL, with text, author, and likes.
   *
   * @example
   * const res = await client.instagram.postComments({ url: "https://www.instagram.com/reel/DWzrfE2kaY8/" });
   */
  postComments(
    input: InstagramPostCommentsInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramPostCommentsData>> {
    return this._core.run("instagram.post_comments", input, options);
  }

  /**
   * Iterate every result of Instagram Post Comments across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterPostComments(
    input: InstagramPostCommentsInput,
    options?: RequestOptions,
  ): Paginator<
    InstagramPostCommentsComment,
    RunResult<InstagramPostCommentsData>
  > {
    return paginate<
      InstagramPostCommentsComment,
      RunResult<InstagramPostCommentsData>
    >(
      this._core,
      "instagram.post_comments",
      input as unknown as Record<string, unknown>,
      "comments",
      false,
      options,
    );
  }

  /**
   * Instagram Post Likers
   *
   * List the accounts that liked a public Instagram post, one page of likers per call, with each liker's handle, display name, verified flag and avatar.
   *
   * @example
   * const res = await client.instagram.postLikers({ url: "https://www.instagram.com/reel/DWzrfE2kaY8/" });
   */
  postLikers(
    input: InstagramPostLikersInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramPostLikersData>> {
    return this._core.run("instagram.post_likers", input, options);
  }

  /**
   * Instagram Profile
   *
   * Get an Instagram profile and user info by username: followers, following, post count, bio, links, and verified status for any public account.
   *
   * @example
   * const res = await client.instagram.profile({ handle: "nasa" });
   */
  profile(
    input: InstagramProfileInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramProfileData>> {
    return this._core.run("instagram.profile", input, options);
  }

  /**
   * Instagram Profile Contact Info
   *
   * Look up the contact email and phone number an Instagram creator or business publishes on its profile, including the address behind the profile's Email button that public profile lookups do not return.
   *
   * @example
   * const res = await client.instagram.profileContact({ handle: "eminenceorganics" });
   */
  profileContact(
    input: InstagramProfileContactInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramProfileContactData>> {
    return this._core.run("instagram.profile_contact", input, options);
  }

  /**
   * Instagram Reel Transcript
   *
   * Transcribe any public Instagram reel or video post: the full speech transcript, speaker labels, and word-level timestamps, from a reel, /p/, or /tv/ URL or an Instagram CDN media URL you already hold. A video post is transcribed exactly like a reel. A photo post comes back found with its record and an empty transcript, charged the request price only. Transcription runs on MAI-Transcribe, chosen for its accuracy and its speaker labels. Turn on hostVideo to also get the MP4 on a hosted link that plays without an Instagram session. If you only want the text, instagram.media_transcript is the cheaper transcript-only option; if you only want the file, instagram.post is where you go.
   *
   * @example
   * const res = await client.instagram.reelTranscript({ url: "https://www.instagram.com/reel/CfY6jCIgH-P/", hostVideo: true, wordTimestamps: false });
   */
  reelTranscript(
    input: InstagramReelTranscriptInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramReelTranscriptData>> {
    return this._core.run("instagram.reel_transcript", input, options);
  }

  /**
   * Instagram Reels Search
   *
   * Search Instagram Reels by keyword: matching reels with view, like, and comment counts, caption, creator, and duration, ranked by relevance. To narrow by recency, use instagram.web_reels_search.
   *
   * @example
   * const res = await client.instagram.reelsSearch({ query: "travel" });
   */
  reelsSearch(
    input: InstagramReelsSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramReelsSearchData>> {
    return this._core.run("instagram.reels_search", input, options);
  }

  /**
   * Iterate every result of Instagram Reels Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterReelsSearch(
    input: InstagramReelsSearchInput,
    options?: RequestOptions,
  ): Paginator<InstagramReelsSearchReel, RunResult<InstagramReelsSearchData>> {
    return paginate<
      InstagramReelsSearchReel,
      RunResult<InstagramReelsSearchData>
    >(
      this._core,
      "instagram.reels_search",
      input as unknown as Record<string, unknown>,
      "reels",
      false,
      options,
    );
  }

  /**
   * Instagram Search
   *
   * Search Instagram for user profiles by keyword and get matching accounts with handles, names, and links.
   *
   * @example
   * const res = await client.instagram.search({ query: "nasa" });
   */
  search(
    input: InstagramSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramSearchData>> {
    return this._core.run("instagram.search", input, options);
  }

  /**
   * Instagram Audio Search
   *
   * Search Instagram's audio library by keyword and get licensed tracks and creators' original sounds, each with an audio id you can pass to instagram.audio_reels, its title, artist, and length.
   *
   * @example
   * const res = await client.instagram.searchAudio({ query: "despacito" });
   */
  searchAudio(
    input: InstagramSearchAudioInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramSearchAudioData>> {
    return this._core.run("instagram.search_audio", input, options);
  }

  /**
   * Instagram Search Followers
   *
   * Search the followers of a public Instagram account by name or username, using Instagram's own follower search. On smaller accounts it searches the whole follower list and returns close matches ranked by Instagram. On large accounts Instagram does not support searching followers, so the result is the account's most recent followers instead, whatever the query. Returns usernames, names, and profile details.
   *
   * @example
   * const res = await client.instagram.searchFollowers({ query: "museum", username: "nysmuseums" });
   */
  searchFollowers(
    input: InstagramSearchFollowersInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramSearchFollowersData>> {
    return this._core.run("instagram.search_followers", input, options);
  }

  /**
   * Instagram Search Following
   *
   * Search the accounts a public Instagram user follows by name or username. Matching is Instagram's own loose search, so results are close matches ranked by Instagram and some may not contain your exact word. Returns usernames, names, and profile details.
   *
   * @example
   * const res = await client.instagram.searchFollowing({ query: "skin", username: "moogooskincare" });
   */
  searchFollowing(
    input: InstagramSearchFollowingInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramSearchFollowingData>> {
    return this._core.run("instagram.search_following", input, options);
  }

  /**
   * Instagram Hashtag Search
   *
   * Search posts under an Instagram hashtag through a web search index rather than Instagram's own hashtag feed. That is what lets it filter by date and media type and return reels whose like counts have settled, and it is also why results skew older (median around three months) and stop at roughly 110 per hashtag. For Instagram's own live ranking of a tag use instagram.hashtag_top_posts, and for the chronological feed use instagram.hashtag_recent_posts.
   *
   * @example
   * const res = await client.instagram.searchHashtag({ hashtag: "skincare", datePosted: "last-month", mediaType: "reel" });
   */
  searchHashtag(
    input: InstagramSearchHashtagInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramSearchHashtagData>> {
    return this._core.run("instagram.search_hashtag", input, options);
  }

  /**
   * Iterate every result of Instagram Hashtag Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchHashtag(
    input: InstagramSearchHashtagInput,
    options?: RequestOptions,
  ): Paginator<
    InstagramSearchHashtagPost,
    RunResult<InstagramSearchHashtagData>
  > {
    return paginate<
      InstagramSearchHashtagPost,
      RunResult<InstagramSearchHashtagData>
    >(
      this._core,
      "instagram.search_hashtag",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }

  /**
   * Instagram Location Search
   *
   * Search Instagram locations by keyword and return each place's id, name, address and coordinates.
   *
   * @example
   * const res = await client.instagram.searchLocations({ query: "Eiffel Tower" });
   */
  searchLocations(
    input: InstagramSearchLocationsInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramSearchLocationsData>> {
    return this._core.run("instagram.search_locations", input, options);
  }

  /**
   * Instagram Profile Search
   *
   * Search public Instagram profiles by a bio or caption keyword through a web search index rather than Instagram's own user search. Results are the profiles that index has found for the keyword, so coverage skews to accounts it has indexed. For Instagram's own user search use instagram.search.
   *
   * @example
   * const res = await client.instagram.searchProfiles({ query: "coffee roaster" });
   */
  searchProfiles(
    input: InstagramSearchProfilesInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramSearchProfilesData>> {
    return this._core.run("instagram.search_profiles", input, options);
  }

  /**
   * Iterate every result of Instagram Profile Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchProfiles(
    input: InstagramSearchProfilesInput,
    options?: RequestOptions,
  ): Paginator<
    InstagramSearchProfilesProfile,
    RunResult<InstagramSearchProfilesData>
  > {
    return paginate<
      InstagramSearchProfilesProfile,
      RunResult<InstagramSearchProfilesData>
    >(
      this._core,
      "instagram.search_profiles",
      input as unknown as Record<string, unknown>,
      "profiles",
      false,
      options,
    );
  }

  /**
   * Instagram Profile Search with Contact
   *
   * Search public Instagram profiles by a word in their username or display name and get each account's country, the month it joined, and the public email and phone number it lists. Charged per profile that comes back with those details.
   *
   * @example
   * const res = await client.instagram.searchProfilesContact({ query: "skincare" });
   */
  searchProfilesContact(
    input: InstagramSearchProfilesContactInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramSearchProfilesContactData>> {
    return this._core.run("instagram.search_profiles_contact", input, options);
  }

  /**
   * Iterate every result of Instagram Profile Search with Contact across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearchProfilesContact(
    input: InstagramSearchProfilesContactInput,
    options?: RequestOptions,
  ): Paginator<
    InstagramSearchProfilesContactProfile,
    RunResult<InstagramSearchProfilesContactData>
  > {
    return paginate<
      InstagramSearchProfilesContactProfile,
      RunResult<InstagramSearchProfilesContactData>
    >(
      this._core,
      "instagram.search_profiles_contact",
      input as unknown as Record<string, unknown>,
      "profiles",
      false,
      options,
    );
  }

  /**
   * Instagram Shop About
   *
   * Get what an Instagram shop's About page shows for a handle: the shop's business name, address, email, phone, website and privacy policy link, and its logo.
   *
   * @example
   * const res = await client.instagram.shopAbout({ handle: "nike" });
   */
  shopAbout(
    input: InstagramShopAboutInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramShopAboutData>> {
    return this._core.run("instagram.shop_about", input, options);
  }

  /**
   * Instagram Similar Profiles
   *
   * List the related profiles Instagram's website shows for a public profile, with each account's handle, display name, verified flag and avatar. This is Instagram's shorter web list: it often holds only a few accounts and can be empty even for a large profile. For the full list of accounts Instagram suggests as similar, use instagram.suggested_profiles.
   *
   * @example
   * const res = await client.instagram.similarProfiles({ handle: "nasa" });
   */
  similarProfiles(
    input: InstagramSimilarProfilesInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramSimilarProfilesData>> {
    return this._core.run("instagram.similar_profiles", input, options);
  }

  /**
   * Instagram Stories (full)
   *
   * Fetch a public Instagram account's currently live stories with media, type, dimensions, posting time, and 24-hour expiry by username.
   *
   * @example
   * const res = await client.instagram.storiesFull({ username: "nba" });
   */
  storiesFull(
    input: InstagramStoriesFullInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramStoriesFullData>> {
    return this._core.run("instagram.stories_full", input, options);
  }

  /**
   * Instagram Stories (basic)
   *
   * Fetch a public Instagram account's currently live stories - media URL, owner, and posting time - by username. Lightweight projection; for media type, dimensions, and the 24h expiry time use instagram.stories_full.
   *
   * @example
   * const res = await client.instagram.storiesThin({ username: "nba" });
   */
  storiesThin(
    input: InstagramStoriesThinInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramStoriesThinData>> {
    return this._core.run("instagram.stories_thin", input, options);
  }

  /**
   * Instagram Story
   *
   * Fetch one live Instagram story by its link or id, with its image or video, posting time, author, and the accounts, links and stickers placed on it.
   *
   * @example
   * const res = await client.instagram.story({ url: "https://www.instagram.com/stories/nasa/4029751009399397766/" });
   */
  story(
    input: InstagramStoryInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramStoryData>> {
    return this._core.run("instagram.story", input, options);
  }

  /**
   * Instagram Suggested Profiles
   *
   * List the full set of accounts Instagram suggests as similar to a public profile, the list its app shows, with each account's handle, display name, verified flag, private flag and avatar. For the shorter related-profiles list Instagram's website shows, at a lower price, use instagram.similar_profiles.
   *
   * @example
   * const res = await client.instagram.suggestedProfiles({ handle: "nasa" });
   */
  suggestedProfiles(
    input: InstagramSuggestedProfilesInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramSuggestedProfilesData>> {
    return this._core.run("instagram.suggested_profiles", input, options);
  }

  /**
   * Instagram Tagged Posts
   *
   * List the posts an Instagram user is tagged in, with cursor pagination (author, caption, likes, comments).
   *
   * @example
   * const res = await client.instagram.taggedPosts({ handle: "nasa" });
   */
  taggedPosts(
    input: InstagramTaggedPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramTaggedPostsData>> {
    return this._core.run("instagram.tagged_posts", input, options);
  }

  /**
   * Iterate every result of Instagram Tagged Posts across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterTaggedPosts(
    input: InstagramTaggedPostsInput,
    options?: RequestOptions,
  ): Paginator<InstagramTaggedPostsPost, RunResult<InstagramTaggedPostsData>> {
    return paginate<
      InstagramTaggedPostsPost,
      RunResult<InstagramTaggedPostsData>
    >(
      this._core,
      "instagram.tagged_posts",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }

  /**
   * Instagram Trending Reels
   *
   * List currently trending Instagram reels. Instagram does not return play counts on this feed.
   *
   * @example
   * const res = await client.instagram.trendingReels({});
   */
  trendingReels(
    input: InstagramTrendingReelsInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramTrendingReelsData>> {
    return this._core.run("instagram.trending_reels", input, options);
  }

  /**
   * Instagram User Highlights
   *
   * List an Instagram account's story highlight reels by handle.
   *
   * @example
   * const res = await client.instagram.userHighlights({ handle: "nasa" });
   */
  userHighlights(
    input: InstagramUserHighlightsInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramUserHighlightsData>> {
    return this._core.run("instagram.user_highlights", input, options);
  }

  /**
   * Instagram User Posts
   *
   * Get an Instagram user's posts by username: recent posts and reels with captions, like counts, and comment counts.
   *
   * @example
   * const res = await client.instagram.userPosts({ handle: "nasa" });
   */
  userPosts(
    input: InstagramUserPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramUserPostsData>> {
    return this._core.run("instagram.user_posts", input, options);
  }

  /**
   * Iterate every result of Instagram User Posts across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterUserPosts(
    input: InstagramUserPostsInput,
    options?: RequestOptions,
  ): Paginator<InstagramUserPostsPost, RunResult<InstagramUserPostsData>> {
    return paginate<InstagramUserPostsPost, RunResult<InstagramUserPostsData>>(
      this._core,
      "instagram.user_posts",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }

  /**
   * Instagram User Reels
   *
   * List an Instagram account's reels by handle with cursor pagination (caption, plays, likes, comments).
   *
   * @example
   * const res = await client.instagram.userReels({ handle: "nasa" });
   */
  userReels(
    input: InstagramUserReelsInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramUserReelsData>> {
    return this._core.run("instagram.user_reels", input, options);
  }

  /**
   * Iterate every result of Instagram User Reels across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterUserReels(
    input: InstagramUserReelsInput,
    options?: RequestOptions,
  ): Paginator<InstagramUserReelsReel, RunResult<InstagramUserReelsData>> {
    return paginate<InstagramUserReelsReel, RunResult<InstagramUserReelsData>>(
      this._core,
      "instagram.user_reels",
      input as unknown as Record<string, unknown>,
      "reels",
      false,
      options,
    );
  }

  /**
   * Instagram User Reels (Logged In)
   *
   * List an Instagram account's reels by handle as a logged-in Instagram viewer sees them, with cursor pagination: everything instagram.user_reels returns plus saves, reposts, the caption-track URL and, for reels cross-posted to Facebook, the Facebook views, likes and comments. Views, likes and comments are Instagram-only; the Facebook figures are reported separately.
   *
   * @example
   * const res = await client.instagram.userReelsLoggedIn({ handle: "nasa" });
   */
  userReelsLoggedIn(
    input: InstagramUserReelsLoggedInInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramUserReelsLoggedInData>> {
    return this._core.run("instagram.user_reels_logged_in", input, options);
  }

  /**
   * Iterate every result of Instagram User Reels (Logged In) across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterUserReelsLoggedIn(
    input: InstagramUserReelsLoggedInInput,
    options?: RequestOptions,
  ): Paginator<
    InstagramUserReelsLoggedInReel,
    RunResult<InstagramUserReelsLoggedInData>
  > {
    return paginate<
      InstagramUserReelsLoggedInReel,
      RunResult<InstagramUserReelsLoggedInData>
    >(
      this._core,
      "instagram.user_reels_logged_in",
      input as unknown as Record<string, unknown>,
      "reels",
      false,
      options,
    );
  }

  /**
   * Instagram User Reposts
   *
   * List the posts a public Instagram account has reposted to its feed, with cursor pagination.
   *
   * @example
   * const res = await client.instagram.userReposts({ userId: "787132" });
   */
  userReposts(
    input: InstagramUserRepostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramUserRepostsData>> {
    return this._core.run("instagram.user_reposts", input, options);
  }

  /**
   * Iterate every result of Instagram User Reposts across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterUserReposts(
    input: InstagramUserRepostsInput,
    options?: RequestOptions,
  ): Paginator<InstagramUserRepostsPost, RunResult<InstagramUserRepostsData>> {
    return paginate<
      InstagramUserRepostsPost,
      RunResult<InstagramUserRepostsData>
    >(
      this._core,
      "instagram.user_reposts",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }

  /**
   * Instagram Reels Web Search
   *
   * Search Instagram Reels by keyword, optionally narrowed by recency: matching reels with like and comment counts, caption, creator, and duration. No view counts; for those, use instagram.reels_search.
   *
   * @example
   * const res = await client.instagram.webReelsSearch({ query: "travel" });
   */
  webReelsSearch(
    input: InstagramWebReelsSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<InstagramWebReelsSearchData>> {
    return this._core.run("instagram.web_reels_search", input, options);
  }
}
