// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for ChatGPT Search (chatgpt.search).
 */
export interface ChatgptSearchInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * ISO-3166 alpha-2 country to ask from, e.g. US, GB, DE. ChatGPT localizes both the pages it retrieves and the answer it writes, so this is the difference between what a US buyer and a UK buyer are told.
   * Default: US.
   */
  country?: string;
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
   * Question or research prompt for ChatGPT to answer using web search.
   */
  prompt: string;
  /**
   * Serve only from a source that can return sponsored placements shown with the answer. One source currently qualifies, so the request cannot fall back when it is unavailable.
   * Default: false.
   */
  requireAds?: boolean;
  /**
   * Serve only from a source that can return brands and other named entities recognized in the answer. One source currently qualifies, so the request cannot fall back when it is unavailable.
   * Default: false.
   */
  requireEntities?: boolean;
  /**
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `cited` or `ads`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a result that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "address"
    | "ads"
    | "advertiserName"
    | "advertiserUrl"
    | "answerPosition"
    | "category"
    | "cited"
    | "createdUtc"
    | "currency"
    | "description"
    | "domain"
    | "entities"
    | "image"
    | "merchants"
    | "name"
    | "phone"
    | "places"
    | "position"
    | "rating"
    | "reviewCount"
    | "snippet"
    | "webSearchTriggered"
    | "websiteUrl"
    | (string & {})
  )[];
  /**
   * Serve only from a source that can return places shown with the answer. Leaving this off still returns places whenever the source that answered can. Turning it on selects the single source that guarantees them, which costs more and has nothing to fall back to if it is unavailable.
   * Default: false.
   */
  requirePlaces?: boolean;
  /**
   * Serve only from a source that can return shopping cards shown with the answer. Leaving this off still returns shopping cards whenever the source that answered can. Turning it on selects the single source that guarantees them, which costs more and has nothing to fall back to if it is unavailable.
   * Default: false.
   */
  requireShoppingCards?: boolean;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
  /**
   * Whether to insist ChatGPT browses the web. force instructs it to search and is the default; auto lets ChatGPT decide, and it answers from memory roughly half the time. When the source that lets it decide cannot answer, an auto request is served by a source that always searches, at that source's higher price. Check webSearchTriggered for what actually happened - an answer written without a search is not web-grounded.
   * One of: force, auto.
   * Default: force.
   */
  webSearch?: "force" | "auto";
}

export interface ChatgptSearchAd {
  /**
   * Advertiser name.
   */
  advertiserName?: string | null;
  /**
   * Advertiser URL, tracking parameters stripped.
   * Format: uri.
   */
  advertiserUrl?: string | null;
  /**
   * Advertised domain.
   */
  domain?: string | null;
  /**
   * Sponsored image URL.
   * Format: uri.
   */
  image?: string | null;
  /**
   * Sponsored placement text.
   */
  snippet?: string | null;
  /**
   * Sponsored placement title.
   */
  title: string;
  /**
   * Sponsored destination URL, tracking parameters stripped.
   * Format: uri.
   */
  url?: string | null;
  [extra: string]: unknown;
}

export interface ChatgptSearchCitation {
  /**
   * One-based answer section where ChatGPT cited this source. null means the source that answered cannot report the position.
   */
  answerPosition?: number | null;
  /**
   * Source page title when supplied by the search engine.
   */
  title: string;
  /**
   * Source page URL.
   * Format: uri.
   */
  url: string;
  [extra: string]: unknown;
}

export interface ChatgptSearchEntitie {
  /**
   * Entity category.
   */
  category?: string | null;
  /**
   * Entity domain.
   */
  domain?: string | null;
  /**
   * Entity name.
   */
  title: string;
  /**
   * Entity URL, tracking parameters stripped.
   * Format: uri.
   */
  url?: string | null;
  [extra: string]: unknown;
}

export interface ChatgptSearchPlace {
  /**
   * Place address as displayed.
   */
  address?: string | null;
  /**
   * Place category shown by ChatGPT.
   */
  category?: string | null;
  /**
   * Place description shown by ChatGPT.
   */
  description?: string | null;
  /**
   * Place or business name.
   */
  name: string;
  /**
   * Place phone number as displayed.
   */
  phone?: string | null;
  /**
   * One-based position in the places block.
   */
  position?: number;
  /**
   * Place rating when the source reports one.
   */
  rating?: number | null;
  /**
   * Number of reviews behind the displayed rating.
   */
  reviewCount?: number | null;
  /**
   * Place website URL with tracking parameters stripped; an id parameter is kept, since a page such as Facebook profile.php needs it.
   * Format: uri.
   */
  websiteUrl?: string | null;
  [extra: string]: unknown;
}

export interface ChatgptSearchSearchResult {
  /**
   * Whether this retrieved page made it into citations. false means ChatGPT read the page and chose not to cite it, which is a different and more actionable fact than the page being absent.
   */
  cited?: boolean;
  /**
   * Title of the retrieved page, empty when the source did not send one.
   */
  title?: string;
  /**
   * Canonical URL of the retrieved page, tracking parameters stripped.
   * Format: uri.
   */
  url?: string;
  [extra: string]: unknown;
}

export interface ChatgptSearchShoppingCard {
  /**
   * ISO 4217 currency code when the source reports it.
   */
  currency?: string | null;
  /**
   * Product description shown on the shopping card.
   */
  description?: string | null;
  /**
   * Product image URL.
   * Format: uri.
   */
  image?: string | null;
  /**
   * Merchant name shown on the shopping card.
   */
  merchants?: string | null;
  /**
   * Displayed product price as a number when the source reports one.
   */
  price?: number | null;
  /**
   * Product rating when the source reports one.
   */
  rating?: number | null;
  /**
   * Product name shown by ChatGPT.
   */
  title: string;
  /**
   * Product page URL with its query kept, since the query can name the product variant (e.g. color and size).
   * Format: uri.
   */
  url?: string | null;
  [extra: string]: unknown;
}

/**
 * The `data` payload of ChatGPT Search (chatgpt.search).
 */
export interface ChatgptSearchData {
  /**
   * Sponsored placements ChatGPT displayed with the answer. null means the source that answered cannot report ads; an empty array means none were shown.
   */
  ads?: ChatgptSearchAd[] | null;
  /**
   * The web-grounded answer as text. Populated whenever the provider has data for the entity.
   */
  answer: string;
  /**
   * The answer in Markdown when the engine returns a Markdown rendering, otherwise the same text as answer. Populated whenever the provider has data for the entity.
   */
  answerMarkdown: string;
  /**
   * Sources cited by the answer. Populated whenever the provider has data for the entity.
   */
  citations: ChatgptSearchCitation[];
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds. null means the source that answered does not report when it answered.
   */
  createdUtc?: number | null;
  /**
   * Brands and other named entities recognized in the answer. null means the source that answered cannot report them; an empty array means none were identified.
   */
  entities?: ChatgptSearchEntitie[] | null;
  /**
   * The ChatGPT model that produced the answer. null means the source that answered does not report it, which is not the same as an unknown model.
   */
  model?: string | null;
  /**
   * Places and local businesses ChatGPT displayed with the answer. null means the source that answered cannot report them; an empty array means none were shown.
   */
  places?: ChatgptSearchPlace[] | null;
  /**
   * The prompt answered by ChatGPT.
   */
  prompt: string;
  /**
   * The web search queries ChatGPT ran to ground its answer. null means the source that answered cannot report them; an empty array means it searched with none recorded.
   */
  searchQueries?: string[] | null;
  /**
   * Pages ChatGPT retrieved while answering. A SUPERSET of citations: a page can be read and not cited. null means the source that answered cannot report them.
   */
  searchResults?: ChatgptSearchSearchResult[] | null;
  /**
   * Products ChatGPT displayed with the answer. null means the source that answered cannot report shopping cards; an empty array means none were shown.
   */
  shoppingCards?: ChatgptSearchShoppingCard[] | null;
  /**
   * Whether ChatGPT actually ran a web search before answering. ChatGPT decides this per session, and an answer written without one is not web-grounded. null means the source that answered cannot report it, which is not the same as false.
   */
  webSearchTriggered?: boolean | null;
}

/**
 * Typed methods for the chatgpt platform. Attached to the AnyAPI client as
 * `client.chatgpt`.
 */
export class ChatgptNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * ChatGPT Search
   *
   * Ask ChatGPT a web-grounded question and receive an answer with source citations. ChatGPT composes each answer per request, so the same prompt returns different wording and a different source set.
   *
   * @example
   * const res = await client.chatgpt.search({ prompt: "What is AnyAPI at getanyapi.com, and what does it offer?" });
   */
  search(
    input: ChatgptSearchInput,
    options?: RequestOptions,
  ): Promise<RunResult<ChatgptSearchData>> {
    return this._core.run("chatgpt.search", input, options);
  }
}
