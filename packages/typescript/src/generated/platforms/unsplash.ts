// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for Unsplash Photo Search (unsplash.search_photos).
 */
export interface UnsplashSearchPhotosInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Only return photos with this dominant color tone. Omit for any color.
   * One of: black_and_white, black, white, yellow, orange, red, purple, magenta, green, teal, blue.
   */
  color?:
    | "black_and_white"
    | "black"
    | "white"
    | "yellow"
    | "orange"
    | "red"
    | "purple"
    | "magenta"
    | "green"
    | "teal"
    | "blue";
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Maximum number of photos to return (1-20, default 20). You are billed per photo returned, so a lower limit costs less.
   * Range: minimum 1, maximum 20.
   */
  limit?: number;
  /**
   * Only return photos with this orientation. Omit for any orientation.
   * One of: landscape, portrait, square.
   */
  orientation?: "landscape" | "portrait" | "square";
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
   * Keyword or phrase to search Unsplash photos for, e.g. "coffee" or "minimal workspace".
   */
  query: string;
  /**
   * Order results by best match (relevant, the default) or newest first (recent).
   * One of: relevant, recent.
   * Default: relevant.
   */
  sortBy?: "relevant" | "recent";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface UnsplashSearchPhotosPhoto {
  /**
   * Alt text describing the photo. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  alt?: string;
  /**
   * BlurHash string for rendering a blurred placeholder while the image loads.
   */
  blurHash?: string;
  /**
   * Dominant color as a hex code, e.g. "#918c79".
   */
  color?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number | null;
  /**
   * Photographer's own description. Absent when they wrote none.
   */
  description?: string;
  /**
   * Unsplash download link for the photo.
   * Format: uri.
   */
  downloadUrl?: string;
  /**
   * Original height in pixels. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  height?: number;
  /**
   * Photo id on the source site. Populated whenever the provider has data for the entity.
   */
  id: string;
  /**
   * Display-size image URL, 1080 px wide. The query parameters set the size, so keep the URL intact. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  image: string;
  /**
   * Full-resolution JPEG URL.
   * Format: uri.
   */
  imageFull?: string;
  /**
   * Original image URL at full resolution, unprocessed. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  imageOriginal?: string;
  /**
   * Small image URL, 400 px wide.
   * Format: uri.
   */
  imageSmall?: string;
  /**
   * Number of likes on Unsplash.
   */
  likes?: number | null;
  /**
   * Photographer's display name, for attribution. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  photographer?: string;
  /**
   * Photographer's profile picture URL.
   * Format: uri.
   */
  photographerAvatarUrl?: string;
  /**
   * Photographer's Unsplash bio, when they wrote one.
   */
  photographerBio?: string;
  /**
   * True when the photographer marks themselves available for hire on Unsplash.
   */
  photographerForHire?: boolean | null;
  /**
   * Photographer's Instagram username, when they list one on Unsplash.
   */
  photographerInstagramUsername?: string;
  /**
   * Photographer's location as they state it on Unsplash, when they list one.
   */
  photographerLocation?: string;
  /**
   * Number of photos the photographer has liked on Unsplash.
   */
  photographerTotalLikes?: number | null;
  /**
   * Number of photos the photographer has published on Unsplash.
   */
  photographerTotalPhotos?: number | null;
  /**
   * Photographer's X (Twitter) username, when they list one on Unsplash.
   */
  photographerTwitterUsername?: string;
  /**
   * Photographer's Unsplash profile page, for attribution. Populated whenever the provider has data for the entity.
   * Format: uri.
   * Present whenever the upstream returns this record.
   */
  photographerUrl?: string;
  /**
   * Photographer's Unsplash username, without the leading @.
   */
  photographerUsername?: string;
  /**
   * Photographer's portfolio or personal website, when they list one.
   * Format: uri.
   */
  photographerWebsite?: string;
  /**
   * True when Unsplash placed this photo in the results as a sponsored listing.
   */
  sponsored?: boolean | null;
  /**
   * Thumbnail image URL, 200 px wide.
   * Format: uri.
   */
  thumbnail?: string;
  /**
   * When the photo's record last changed on Unsplash. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  updatedUtc?: number | null;
  /**
   * The photo's page on unsplash.com. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  /**
   * Original width in pixels. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  width?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Unsplash Photo Search (unsplash.search_photos).
 */
export interface UnsplashSearchPhotosData {
  /**
   * Free Unsplash photos matching the keyword. Unsplash+ premium photos are excluded, so every photo is under the Unsplash License. Unsplash places sponsored photos among the results, flagged by sponsored.
   */
  photos: UnsplashSearchPhotosPhoto[];
}

/**
 * Typed methods for the unsplash platform. Attached to the AnyAPI client as
 * `client.unsplash`.
 */
export class UnsplashNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Unsplash Photo Search
   *
   * Search Unsplash for free stock photos by keyword. Returns image URLs in several sizes, dimensions, alt text, the photographer's name and profile, and the photo's Unsplash page.
   *
   * @example
   * const res = await client.unsplash.searchPhotos({ query: "coffee", limit: 2 });
   */
  searchPhotos(
    input: UnsplashSearchPhotosInput,
    options?: RequestOptions,
  ): Promise<RunResult<UnsplashSearchPhotosData>> {
    return this._core.run("unsplash.search_photos", input, options);
  }
}
