// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for Telegram Channel (telegram.channel).
 */
export interface TelegramChannelInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Public Telegram channel username, with or without the @ (e.g. "telegram"), or its t.me link.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `photoCount`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a channel that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "fileCount"
    | "linkCount"
    | "photoCount"
    | "previewEnabled"
    | "videoCount"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * The `data` payload of Telegram Channel (telegram.channel).
 */
export interface TelegramChannelData {
  /**
   * Channel photo URL. Temporary: Telegram's CDN link expires.
   */
  avatarUrl?: string | null;
  /**
   * Channel bio as plain text; null when the channel has none.
   */
  description?: string | null;
  /**
   * Files the channel has posted, rounded by Telegram. Null when not shown or when this source does not report it.
   */
  fileCount?: number | null;
  /**
   * Channel username, without the @. Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * Links the channel has posted, rounded by Telegram. Null when not shown or when this source does not report it.
   */
  linkCount?: number | null;
  /**
   * Photos the channel has posted. Telegram rounds this count ("1.2K" becomes 1200). Null when not shown or when this source does not report it.
   */
  photoCount?: number | null;
  /**
   * True when the channel's public web preview is on, which is what telegram.channel_posts and telegram.post read the channel's posts from. Null when this source does not report it.
   */
  previewEnabled?: boolean | null;
  /**
   * Exact subscriber count, read from the channel's public t.me page. Null when Telegram does not show it. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  subscribers?: number | null;
  /**
   * Channel name. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  title?: string;
  /**
   * The channel's t.me link.
   */
  url?: string;
  /**
   * True when the channel carries Telegram's verified badge. Null when this source does not report it.
   */
  verified?: boolean | null;
  /**
   * Videos the channel has posted, rounded by Telegram. Null when not shown or when this source does not report it.
   */
  videoCount?: number | null;
  [extra: string]: unknown;
}

/**
 * Input for Telegram Channel Posts (telegram.channel_posts).
 */
export interface TelegramChannelPostsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Opaque pagination cursor from a previous response's nextCursor, for older posts. Omit for the newest page; a page holds about 20 posts.
   */
  cursor?: string;
  /**
   * Public Telegram channel username, with or without the @ (e.g. "telegram"), or its t.me link.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `linkPreviewUrl` or `edited`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "edited"
    | "linkPreviewDescription"
    | "linkPreviewTitle"
    | "linkPreviewUrl"
    | "media"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TelegramChannelPostsPost {
  /**
   * Username of the channel that published the post.
   */
  channel?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number | null;
  /**
   * True when the post was edited after it was published. Null when this source does not report it.
   */
  edited?: boolean | null;
  /**
   * Post number, unique within the channel. Posts are numbered in order. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Thumbnail image URL for the post's photo, video or link preview; null when it has none. Temporary: Telegram's CDN link expires.
   */
  image?: string | null;
  /**
   * Description on the post's link preview card. Null when the post has no link preview, the card has no description, or this source does not report it.
   */
  linkPreviewDescription?: string | null;
  /**
   * Title on the post's link preview card. Null when the post has no link preview, the card has no title, or this source does not report it.
   */
  linkPreviewTitle?: string | null;
  /**
   * URL of the page the post's link preview card shows. Null when the post has no link preview or this source does not report it.
   */
  linkPreviewUrl?: string | null;
  /**
   * The post's attachments in order, each with its kind, file URL, preview image and length. Empty when the post has none; null when this source does not report them.
   */
  media?: TelegramChannelPostsMedia[] | null;
  /**
   * Direct URLs of the post's photos and videos. Temporary and signed: keep the query string. Empty when the post has no media or Telegram withholds a large video's file.
   */
  mediaUrls?: string[];
  /**
   * Reactions on the post and how many of each. Empty when the post has none or the channel hides them.
   */
  reactions?: TelegramChannelPostsReaction[];
  /**
   * Post text or media caption, plain. Empty when the post has none. Some sources collapse line breaks into spaces. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  text?: string;
  /**
   * The post's t.me link, e.g. https://t.me/telegram/441. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  /**
   * View count. Telegram rounds it ("1.2K" becomes 1200). Null when not shown.
   */
  views?: number | null;
  [extra: string]: unknown;
}

export interface TelegramChannelPostsMedia {
  /**
   * Video length in seconds; null for other attachments.
   */
  durationSeconds?: number | null;
  /**
   * Preview image URL (the photo itself for a photo). Temporary: Telegram's CDN link expires. Null when there is none.
   */
  image?: string | null;
  /**
   * Attachment kind as Telegram labels it, e.g. photo or video.
   */
  type?: string | null;
  /**
   * Direct file URL. Temporary and signed: keep the query string. Null when Telegram withholds the file, as for a large video.
   */
  url?: string | null;
  [extra: string]: unknown;
}

export interface TelegramChannelPostsReaction {
  /**
   * How many times it was given. Telegram rounds large counts.
   */
  count?: number | null;
  /**
   * The reaction's emoji; null for a custom emoji, and on some sources for a paid star reaction.
   */
  emoji?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Telegram Channel Posts (telegram.channel_posts).
 */
export interface TelegramChannelPostsData {
  /**
   * Opaque cursor for the next, older page of posts, or null/empty when there are no more. Pass it back as cursor to continue.
   */
  nextCursor?: string | null;
  /**
   * One page of the channel's posts, about 20, from the newest page back. Populated whenever the provider has data for the entity.
   */
  posts: TelegramChannelPostsPost[];
}

/**
 * Input for Telegram Channel Search (telegram.channel_search).
 */
export interface TelegramChannelSearchInput {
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
   * Public Telegram username, with or without the @ (e.g. "durov"), or its t.me link.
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
   * Words to search for in the channel's posts, e.g. "TON".
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TelegramChannelSearchPost {
  /**
   * Username of the channel that published the post. Populated whenever the provider has data for the entity.
   */
  channel: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number | null;
  /**
   * Post number, unique within its channel. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Post text or media caption, plain. Empty when the post has none. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * The post's t.me link, e.g. https://t.me/durov/562. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * View count. Telegram rounds it ("1.2K" becomes 1200). Null when not shown.
   */
  views?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Telegram Channel Search (telegram.channel_search).
 */
export interface TelegramChannelSearchData {
  /**
   * Cursor for the next page; pass it back as cursor. Null when there are no more results.
   */
  nextCursor?: string | null;
  /**
   * One page of the channel's posts that match, about 20, newest first. Populated whenever the provider has data for the entity.
   */
  posts: TelegramChannelSearchPost[];
}

/**
 * Input for Telegram Group (telegram.group).
 */
export interface TelegramGroupInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Public Telegram group username, with or without the @ (e.g. "DatascienceChats"), or its t.me link.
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `createdUtc` or `id`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "createdUtc"
    | "id"
    | "image"
    | "isForum"
    | "online"
    | "verified"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

/**
 * The `data` payload of Telegram Group (telegram.group).
 */
export interface TelegramGroupData {
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. When the group was created. Null when this source does not report it.
   */
  createdUtc?: number | null;
  /**
   * The group's description. Empty when it has none. Populated whenever the provider has data for the entity.
   */
  description: string;
  /**
   * Telegram's numeric id for the group. Null when this source does not report it.
   */
  id?: string | null;
  /**
   * The group's photo URL; null when it has none. Temporary: Telegram's CDN link expires.
   */
  image?: string | null;
  /**
   * True when the group is organised into topics. Null when this source does not report it.
   */
  isForum?: boolean | null;
  /**
   * Member count. Populated whenever the provider has data for the entity.
   */
  members: number | null;
  /**
   * Members online now. Null when this source does not report it.
   */
  online?: number | null;
  /**
   * The group's display name. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Telegram's kind of group: group or supergroup (a supergroup is a large group, possibly a forum). Some sources report every group as group. Populated whenever the provider has data for the entity.
   */
  type: string;
  /**
   * The group's t.me link. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * The group's public username. Populated whenever the provider has data for the entity.
   */
  username: string;
  /**
   * True when Telegram shows the verified badge. Null when this source does not report it.
   */
  verified?: boolean | null;
  [extra: string]: unknown;
}

/**
 * Input for Telegram Post (telegram.post).
 */
export interface TelegramPostInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `linkPreviewUrl` or `edited`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a post that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "durationSeconds"
    | "edited"
    | "linkPreviewDescription"
    | "linkPreviewTitle"
    | "linkPreviewUrl"
    | "media"
    | "type"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Link to one public channel post, e.g. https://t.me/telegram/460 (t.me/s/ links work too).
   */
  url: string;
}

export interface TelegramPostMedia {
  /**
   * Video length in seconds; null for other attachments.
   */
  durationSeconds?: number | null;
  /**
   * Preview image URL (the photo itself for a photo). Temporary: Telegram's CDN link expires. Null when there is none.
   */
  image?: string | null;
  /**
   * Attachment kind as Telegram labels it, e.g. photo or video.
   */
  type?: string | null;
  /**
   * Direct file URL. Temporary and signed: keep the query string. Null when Telegram withholds the file, as for a large video.
   */
  url?: string | null;
  [extra: string]: unknown;
}

export interface TelegramPostReaction {
  /**
   * How many times it was given. Telegram rounds large counts.
   */
  count?: number | null;
  /**
   * The reaction's emoji; null for a custom emoji, and on some sources for a paid star reaction.
   */
  emoji?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Telegram Post (telegram.post).
 */
export interface TelegramPostData {
  /**
   * Username of the channel that published the post. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  channel?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number | null;
  /**
   * True when the post was edited after it was published. Null when this source does not report it.
   */
  edited?: boolean | null;
  /**
   * Post number, unique within the channel. Posts are numbered in order. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Thumbnail image URL for the post's photo, video or link preview; null when it has none. Temporary: Telegram's CDN link expires.
   */
  image?: string | null;
  /**
   * Description on the post's link preview card. Null when the post has no link preview, the card has no description, or this source does not report it.
   */
  linkPreviewDescription?: string | null;
  /**
   * Title on the post's link preview card. Null when the post has no link preview, the card has no title, or this source does not report it.
   */
  linkPreviewTitle?: string | null;
  /**
   * URL of the page the post's link preview card shows. Null when the post has no link preview or this source does not report it.
   */
  linkPreviewUrl?: string | null;
  /**
   * The post's attachments in order, each with its kind, file URL, preview image and length. Empty when the post has none; null when this source does not report them.
   */
  media?: TelegramPostMedia[] | null;
  /**
   * Direct URLs of the post's photos and videos. Temporary and signed: keep the query string. Empty when the post has no media or Telegram withholds a large video's file.
   */
  mediaUrls?: string[];
  /**
   * Reactions on the post and how many of each. Empty when the post has none or the channel hides them.
   */
  reactions?: TelegramPostReaction[];
  /**
   * Post text or media caption, plain. Empty when the post has none. Some sources collapse line breaks into spaces. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  text?: string;
  /**
   * The post's t.me link. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  url?: string;
  /**
   * View count. Telegram rounds it ("1.2K" becomes 1200). Null when not shown.
   */
  views?: number | null;
  [extra: string]: unknown;
}

/**
 * Input for Telegram Post Comments (telegram.post_comments).
 */
export interface TelegramPostCommentsInput {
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
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * The channel post's t.me link, e.g. "https://t.me/contest/198".
   */
  url: string;
}

export interface TelegramPostCommentsComment {
  /**
   * Commenter's display name. Populated whenever the provider has data for the entity.
   */
  authorName: string;
  /**
   * Commenter's t.me link. Null when they have no username.
   */
  authorUrl?: string | null;
  /**
   * Commenter's username. Null when they have none.
   */
  authorUsername?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number | null;
  /**
   * Comment id, unique within the channel's discussion group. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Total reactions on the comment.
   */
  reactionCount?: number | null;
  /**
   * Comment text, plain. Empty when the comment is only media. Populated whenever the provider has data for the entity.
   */
  text: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Telegram Post Comments (telegram.post_comments).
 */
export interface TelegramPostCommentsData {
  /**
   * One page of comments, newest first. Populated whenever the provider has data for the entity.
   */
  comments: TelegramPostCommentsComment[];
  /**
   * Cursor for the next page; pass it back as cursor. Null when there are no more results.
   */
  nextCursor?: string | null;
}

/**
 * Input for Telegram Search (telegram.search).
 */
export interface TelegramSearchInput {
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
   * Words to search for in public channel posts, e.g. "bitcoin".
   */
  query: string;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface TelegramSearchPost {
  /**
   * Username of the channel that published the post. Populated whenever the provider has data for the entity.
   */
  channel: string;
  /**
   * The channel's subscriber count, rounded by Telegram. Null when not shown.
   */
  channelSubscribers?: number | null;
  /**
   * Display name of the channel.
   */
  channelTitle?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  createdUtc?: number | null;
  /**
   * Post number, unique within its channel. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * URL of the post's photo or video preview; null when it has none. Temporary: Telegram's CDN link expires.
   */
  image?: string | null;
  /**
   * Post text or media caption, plain. Empty when the post has none. Populated whenever the provider has data for the entity.
   */
  text: string;
  /**
   * The post's t.me link, e.g. https://t.me/durov/562. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * View count. Telegram rounds it ("1.2K" becomes 1200). Null when not shown.
   */
  views?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Telegram Search (telegram.search).
 */
export interface TelegramSearchData {
  /**
   * Cursor for the next page; pass it back as cursor. Null when there are no more results.
   */
  nextCursor?: string | null;
  /**
   * One page of matching posts, about 20, newest first. Populated whenever the provider has data for the entity.
   */
  posts: TelegramSearchPost[];
}

/**
 * Typed methods for the telegram platform. Attached to the AnyAPI client as
 * `client.telegram`.
 */
export class TelegramNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Telegram Channel
   *
   * Get a public Telegram channel by username: name, bio, photo, verified badge, exact subscriber count, and how many photos, videos, files and links it has posted.
   *
   * @example
   * const res = await client.telegram.channel({ handle: "telegram" });
   */
  channel(
    input: TelegramChannelInput,
    options?: RequestOptions,
  ): Promise<RunResult<TelegramChannelData>> {
    return this._core.run("telegram.channel", input, options);
  }

  /**
   * Telegram Channel Posts
   *
   * Get a public Telegram channel's posts by username, about 20 per page with a cursor for older pages: text, posting time, views, photo and video links, and reactions.
   *
   * @example
   * const res = await client.telegram.channelPosts({ handle: "telegram" });
   */
  channelPosts(
    input: TelegramChannelPostsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TelegramChannelPostsData>> {
    return this._core.run("telegram.channel_posts", input, options);
  }

  /**
   * Iterate every result of Telegram Channel Posts across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterChannelPosts(
    input: TelegramChannelPostsInput,
    options?: RequestOptions,
  ): Paginator<TelegramChannelPostsPost, RunResult<TelegramChannelPostsData>> {
    return paginate<
      TelegramChannelPostsPost,
      RunResult<TelegramChannelPostsData>
    >(
      this._core,
      "telegram.channel_posts",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }

  /**
   * Telegram Channel Search
   *
   * Search one public Telegram channel's posts by keyword across its whole history: post link, text, time and views.
   *
   * @example
   * const res = await client.telegram.channelSearch({ handle: "durov", query: "TON" });
   */
  channelSearch(
    input: TelegramChannelSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<TelegramChannelSearchData>> {
    return this._core.run("telegram.channel_search", input, options);
  }

  /**
   * Iterate every result of Telegram Channel Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterChannelSearch(
    input: TelegramChannelSearchInput,
    options?: RequestOptions,
  ): Paginator<
    TelegramChannelSearchPost,
    RunResult<TelegramChannelSearchData>
  > {
    return paginate<
      TelegramChannelSearchPost,
      RunResult<TelegramChannelSearchData>
    >(
      this._core,
      "telegram.channel_search",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }

  /**
   * Telegram Group
   *
   * Get a public Telegram group by username: title, description, member count, members online, photo and when it was created.
   *
   * @example
   * const res = await client.telegram.group({ handle: "DatascienceChats" });
   */
  group(
    input: TelegramGroupInput,
    options?: RequestOptions,
  ): Promise<RunResult<TelegramGroupData>> {
    return this._core.run("telegram.group", input, options);
  }

  /**
   * Telegram Post
   *
   * Get one public Telegram channel post by its t.me link: text, posting time, views, photo and video links, and reactions.
   *
   * @example
   * const res = await client.telegram.post({ url: "https://t.me/telegram/460" });
   */
  post(
    input: TelegramPostInput,
    options?: RequestOptions,
  ): Promise<RunResult<TelegramPostData>> {
    return this._core.run("telegram.post", input, options);
  }

  /**
   * Telegram Post Comments
   *
   * List the comments under a public Telegram channel post by its t.me link: text, time, commenter and reactions, newest first.
   *
   * @example
   * const res = await client.telegram.postComments({ url: "https://t.me/contest/198" });
   */
  postComments(
    input: TelegramPostCommentsInput,
    options?: RequestOptions,
  ): Promise<RunResult<TelegramPostCommentsData>> {
    return this._core.run("telegram.post_comments", input, options);
  }

  /**
   * Iterate every result of Telegram Post Comments across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterPostComments(
    input: TelegramPostCommentsInput,
    options?: RequestOptions,
  ): Paginator<
    TelegramPostCommentsComment,
    RunResult<TelegramPostCommentsData>
  > {
    return paginate<
      TelegramPostCommentsComment,
      RunResult<TelegramPostCommentsData>
    >(
      this._core,
      "telegram.post_comments",
      input as unknown as Record<string, unknown>,
      "comments",
      false,
      options,
    );
  }

  /**
   * Telegram Search
   *
   * Search public Telegram channel posts by keyword across all channels Telegram indexes: post link, text, time, views and the channel that posted it.
   *
   * @example
   * const res = await client.telegram.search({ query: "bitcoin" });
   */
  search(
    input: TelegramSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<TelegramSearchData>> {
    return this._core.run("telegram.search", input, options);
  }

  /**
   * Iterate every result of Telegram Search across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterSearch(
    input: TelegramSearchInput,
    options?: RequestOptions,
  ): Paginator<TelegramSearchPost, RunResult<TelegramSearchData>> {
    return paginate<TelegramSearchPost, RunResult<TelegramSearchData>>(
      this._core,
      "telegram.search",
      input as unknown as Record<string, unknown>,
      "posts",
      false,
      options,
    );
  }
}
