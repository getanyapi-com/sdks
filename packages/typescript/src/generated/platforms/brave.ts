// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for Brave Search (brave.search).
 */
export interface BraveSearchInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * ISO-3166 alpha-2 country Brave searches from, e.g. US, GB, DE. Brave ranks and localizes results for that country. Only the countries Brave offers are accepted; US is served by every source and the others by the sources that can target them.
   * One of: AR, AU, AT, BE, BR, CA, CL, CN, DK, FI, FR, DE, GR, HK, IN, ID, IT, JP, KR, MY, MX, NL, NZ, NO, PL, PT, PH, RU, SA, SG, ZA, ES, SE, CH, TW, TR, GB, US.
   * Default: US.
   */
  country?:
    | "AR"
    | "AU"
    | "AT"
    | "BE"
    | "BR"
    | "CA"
    | "CL"
    | "CN"
    | "DK"
    | "FI"
    | "FR"
    | "DE"
    | "GR"
    | "HK"
    | "IN"
    | "ID"
    | "IT"
    | "JP"
    | "KR"
    | "MY"
    | "MX"
    | "NL"
    | "NZ"
    | "NO"
    | "PL"
    | "PT"
    | "PH"
    | "RU"
    | "SA"
    | "SG"
    | "ZA"
    | "ES"
    | "SE"
    | "CH"
    | "TW"
    | "TR"
    | "GB"
    | "US";
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Maximum number of organic results to return (1-20, default 20). Brave serves about 20 organic results per page, and some queries carry fewer.
   * Range: minimum 1, maximum 20.
   * Default: 20.
   */
  limit?: number;
  /**
   * Which page of Brave results to return, starting at 1 (up to 10); a page holds about 20 results. Each page is billed as one request. Pages after the first are served only for country US, by the one source that continues each page exactly where the last ended. A limit below the page size drops the rest of that page, so keep the default limit to walk every result.
   * Range: minimum 1, maximum 10.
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
   * The Brave search query.
   */
  query: string;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `relatedSearches` or `publishedUtc`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a record that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "durationSeconds"
    | "image"
    | "publishedUtc"
    | "relatedSearches"
    | "source"
    | "videos"
    | (string & {})
  )[];
  /**
   * How strictly adult content is filtered out of the results: off applies no filter, moderate (the default) applies the search engine's standard filter, and strict filters the most. A stricter level can return fewer results. A source that cannot apply the level you ask for is skipped.
   * One of: off, moderate, strict.
   * Default: moderate.
   */
  safeSearch?: "off" | "moderate" | "strict";
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now. On this endpoint, a source marked `byName` in `lanes` serves only requests that name it in `source`: a request that does not name it is never answered by it, even when every other source fails, except a next page continuing a cursor it issued. Its results can differ from the other sources', so name it after testing it.
   */
  source?: string[];
}

export interface BraveSearchItem {
  /**
   * The URL as Brave displays it under the title, e.g. a host or a breadcrumb path. Its format differs by source. null when the source did not send one.
   */
  displayUrl: string | null;
  /**
   * Host of the result URL without a leading www., e.g. runnersworld.com.
   */
  domain: string | null;
  /**
   * 1-based rank of the result. On page 2 and later, some sources count from the top of page 1 and others from the top of the page returned. Populated whenever the provider has data for the entity.
   */
  position: number;
  /**
   * Page date Brave shows for the result. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. null when Brave shows no date or the source that answered cannot report it.
   */
  publishedUtc?: number | null;
  /**
   * Text excerpt Brave shows under the result, often led by the page date. Absent on the results where Brave shows none. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  snippet?: string;
  /**
   * Result title as Brave shows it. Populated whenever the provider has data for the entity.
   */
  title: string;
  /**
   * Destination URL of the result. Populated whenever the provider has data for the entity.
   * Format: uri.
   */
  url: string;
  [extra: string]: unknown;
}

export interface BraveSearchVideo {
  /**
   * Video length in seconds; null when Brave shows none.
   */
  durationSeconds?: number | null;
  /**
   * Thumbnail image URL.
   */
  image?: string | null;
  /**
   * Date Brave shows for the video. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. null when Brave shows no date.
   */
  publishedUtc?: number | null;
  /**
   * Site hosting the video, e.g. YouTube.
   */
  source?: string | null;
  /**
   * Video title as Brave shows it.
   */
  title?: string | null;
  /**
   * URL of the video page.
   * Format: uri.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Brave Search (brave.search).
 */
export interface BraveSearchData {
  /**
   * Organic results in Brave's ranked order. Ads are not included. Populated whenever the provider has data for the entity.
   */
  items: BraveSearchItem[];
  /**
   * The query Brave searched.
   */
  query: string;
  /**
   * Brave's related searches for the query. An empty array means Brave showed none; null means the source that answered cannot report them.
   */
  relatedSearches?: string[] | null;
  /**
   * Video results Brave shows for the query. An empty array means Brave showed none; null means the source that answered cannot report them.
   */
  videos?: BraveSearchVideo[] | null;
}

/**
 * Typed methods for the brave platform. Attached to the AnyAPI client as
 * `client.brave`.
 */
export class BraveNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Brave Search
   *
   * Run a Brave web search and get the ranked organic results (title, URL, snippet, position, display URL, domain) as clean JSON. Brave answers from its own independent index. Returns up to 20 results per call, with related searches and video results where the source has them; page deeper with page and pick the country Brave searches from.
   *
   * @example
   * const res = await client.brave.search({ query: "best running shoes", country: "US", limit: 20 });
   */
  search(
    input: BraveSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<BraveSearchData>> {
    return this._core.run("brave.search", input, options);
  }
}
