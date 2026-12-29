// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for Snapchat Profile (snapchat.profile).
 */
export interface SnapchatProfileInput {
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
   * The Snapchat username or profile URL to look up (e.g. fcbarcelona or https://www.snapchat.com/add/fcbarcelona).
   */
  username: string;
}

export interface SnapchatProfileItem {
  /**
   * The profile's public bio / description text. Empty when the profile has none.
   */
  bio?: string;
  /**
   * The profile's category (e.g. "Government Org"). Empty when the upstream omits it.
   */
  category?: string;
  /**
   * The profile's public display name. Populated whenever the provider has data for the entity.
   */
  displayName: string;
  /**
   * The profile's Snapchat username (add-me handle). Populated whenever the provider has data for the entity.
   */
  handle: string;
  /**
   * URL of the profile avatar image, with tracking query params stripped. Empty when the upstream omits it.
   */
  image?: string;
  /**
   * Recent public stories on the profile.
   */
  stories?: SnapchatProfileStorie[];
  /**
   * Public subscriber count.
   */
  subscribers?: number;
  /**
   * Canonical public profile URL, with tracking query params stripped. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * The profile's linked website URL. Empty when the profile has none.
   */
  website?: string;
  [extra: string]: unknown;
}

export interface SnapchatProfileStorie {
  /**
   * Story identifier.
   */
  id?: string;
  /**
   * Story title. Empty when the story has no title.
   */
  storyTitle?: string;
  /**
   * Story thumbnail image URL, preserving signed delivery parameters required to load the preview.
   */
  thumbnailUrl?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Snapchat Profile (snapchat.profile).
 */
export interface SnapchatProfileData {
  /**
   * Profile record for the requested Snapchat username (one item). Populated whenever the provider has data for the entity.
   */
  items: SnapchatProfileItem[];
}

/**
 * Input for Snapchat Spotlight (snapchat.spotlight).
 */
export interface SnapchatSpotlightInput {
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `durationMs`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: ("durationMs" | (string & {}))[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Snapchat Spotlight URL, e.g. https://www.snapchat.com/spotlight/<id> or https://www.snapchat.com/@<user>/spotlight/<id>. The bare Spotlight id also works.
   */
  url: string;
}

export interface SnapchatSpotlightItem {
  /**
   * Creator's Snapchat username.
   */
  author?: string;
  /**
   * Creator's display name.
   */
  authorName?: string;
  /**
   * Creator's Snapchat profile URL.
   */
  authorUrl?: string | null;
  /**
   * Comment count.
   */
  comments?: number | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number | null;
  /**
   * Description Snapchat generates for the video.
   */
  description?: string;
  /**
   * Video length in milliseconds. Some sources round it to whole seconds; name durationMs in requireFields for the exact value.
   */
  durationMs?: number | null;
  /**
   * Video height in pixels.
   */
  height?: number | null;
  /**
   * Spotlight story id. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Thumbnail image URL.
   */
  image?: string | null;
  /**
   * Like count.
   */
  likes?: number | null;
  /**
   * Share count.
   */
  shares?: number | null;
  /**
   * Title Snapchat generates for the video.
   */
  title?: string;
  /**
   * Canonical Spotlight URL.
   */
  url?: string | null;
  /**
   * Video file URL.
   */
  videoUrl?: string | null;
  /**
   * View count.
   */
  views?: number | null;
  /**
   * Video width in pixels.
   */
  width?: number | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Snapchat Spotlight (snapchat.spotlight).
 */
export interface SnapchatSpotlightData {
  /**
   * The Spotlight, as a single-item list. Populated whenever the provider has data for the entity.
   */
  items: SnapchatSpotlightItem[];
}

/**
 * Typed methods for the snapchat platform. Attached to the AnyAPI client as
 * `client.snapchat`.
 */
export class SnapchatNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Snapchat Profile
   *
   * Fetch a Snapchat user's public profile by username: display name, bio, subscriber count, and recent public content.
   *
   * @example
   * const res = await client.snapchat.profile({ username: "nasa" });
   */
  profile(
    input: SnapchatProfileInput,
    options?: RequestOptions,
  ): Promise<RunResult<SnapchatProfileData>> {
    return this._core.run("snapchat.profile", input, options);
  }

  /**
   * Snapchat Spotlight
   *
   * Fetch a public Snapchat Spotlight video by URL: title, description, views, shares, comments, likes, upload date, duration, creator, thumbnail and video URL.
   *
   * @example
   * const res = await client.snapchat.spotlight({ url: "https://www.snapchat.com/@nba/spotlight/W7_EDlXWTBiXAEEniNoMPwAAYY3VxcnZ3eGVsAaKcFpVUAaKcFho4AAAAAA" });
   */
  spotlight(
    input: SnapchatSpotlightInput,
    options?: RequestOptions,
  ): Promise<RunResult<SnapchatSpotlightData>> {
    return this._core.run("snapchat.spotlight", input, options);
  }
}
