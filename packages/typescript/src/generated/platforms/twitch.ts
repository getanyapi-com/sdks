// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for Twitch Channel Videos (twitch.channel_videos).
 */
export interface TwitchChannelVideosInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Public Twitch channel login, such as ninja. Use the name from the channel URL without an @ sign.
   */
  handle: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Videos per page, up to 100. The price is the same for every page size.
   * Range: minimum 1, maximum 100.
   * Default: 100.
   */
  limit?: number;
  /**
   * Page number, starting at 1. Pass the previous response's nextPage and keep limit the same. Only the newest 1,000 videos are available.
   * Range: minimum 1, maximum 1000.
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
}

export interface TwitchChannelVideosVideo {
  /**
   * URL of the image strip Twitch uses to preview the video.
   */
  animatedPreviewUrl: string;
  /**
   * Twitch video type, such as ARCHIVE for a past broadcast or HIGHLIGHT for a highlight.
   */
  broadcastType: string;
  /**
   * Display name of the broadcaster.
   */
  broadcasterDisplayName: string;
  /**
   * ID of the channel that hosts the video.
   */
  broadcasterId: string;
  /**
   * Profile image URL of the broadcaster.
   */
  broadcasterImage: string;
  /**
   * Login of the channel that hosts the video.
   */
  broadcasterLogin: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc: number;
  /**
   * Display name of the video creator.
   */
  creatorDisplayName: string;
  /**
   * ID of the account that created the video.
   */
  creatorId: string;
  /**
   * Login of the video creator, who may differ from the broadcaster on a highlight.
   */
  creatorLogin: string;
  /**
   * Video description, if available.
   */
  description?: string | null;
  /**
   * Video duration in seconds.
   */
  durationSeconds: number;
  /**
   * Twitch game or category ID, if assigned.
   */
  gameId?: string | null;
  /**
   * Game or category name, such as Just Chatting, if assigned.
   */
  gameName?: string | null;
  /**
   * Twitch video ID.
   */
  id: string;
  /**
   * Video thumbnail URL.
   */
  image: string;
  /**
   * Publication time as a UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  publishedUtc: number;
  /**
   * Video title.
   */
  title: string;
  /**
   * Twitch video permalink.
   */
  url: string;
  /**
   * Number of views of the video.
   */
  views: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Twitch Channel Videos (twitch.channel_videos).
 */
export interface TwitchChannelVideosData {
  /**
   * Pass this number as page with the same login and limit to continue. Null when no next page is reported.
   */
  nextPage: number | null;
  /**
   * Current page number, starting at 1.
   */
  page: number;
  /**
   * Channel videos, newest first. Populated whenever the provider has data for the entity.
   */
  videos: TwitchChannelVideosVideo[];
  /**
   * UTC epoch timestamp in seconds (Unix time) at midnight on the last day covered by this page. Multiply by 1000 for a JS Date in milliseconds.
   */
  windowEndUtc: number;
  /**
   * UTC epoch timestamp in seconds (Unix time) at midnight on the first day covered by this page. Multiply by 1000 for a JS Date in milliseconds.
   */
  windowStartUtc: number;
}

/**
 * Typed methods for the twitch platform. Attached to the AnyAPI client as
 * `client.twitch`.
 */
export class TwitchNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Twitch Channel Videos
   *
   * List a Twitch channel's past broadcasts, highlights and uploads by login, newest first. Get up to 100 videos per page with views, duration, game, broadcaster and video creator.
   *
   * @example
   * const res = await client.twitch.channelVideos({ handle: "ninja" });
   */
  channelVideos(
    input: TwitchChannelVideosInput,
    options?: RequestOptions,
  ): Promise<RunResult<TwitchChannelVideosData>> {
    return this._core.run("twitch.channel_videos", input, options);
  }
}
