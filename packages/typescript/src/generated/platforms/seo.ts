// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  Paginator,
  RequestOptions,
  RunResult,
} from "../../core/index.js";
import { paginate } from "../../core/index.js";

/**
 * Input for SEO Backlink Anchors (seo.backlink_anchors).
 */
export interface SeoBacklinkAnchorsInput {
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
   * Count links pointing at the target's subdomains as well as the target itself.
   * Default: true.
   */
  includeSubdomains?: boolean;
  /**
   * Maximum number of anchor texts to return. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 1000.
   * Default: 10.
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
  /**
   * Count backlinks that are live now, ones that have been lost, or both.
   * One of: live, lost, all.
   * Default: live.
   */
  status?: "live" | "lost" | "all";
  /**
   * Domain, subdomain, or full page URL to analyze. Send a domain without a protocol or leading www.
   */
  target: string;
}

export interface SeoBacklinkAnchorsAnchor {
  /**
   * Anchor text. Absent for links without text, such as image links. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  anchor?: string;
  /**
   * Backlinks counted. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  backlinks?: number;
  /**
   * Backlinks pointing at pages that no longer resolve.
   */
  brokenBacklinks?: number;
  /**
   * Linked pages with an error status.
   */
  brokenPages?: number;
  /**
   * When the first of these backlinks was seen. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  firstSeenUtc?: number;
  /**
   * Count of these backlinks, by rel attribute (nofollow, sponsored, ugc, noopener, and so on).
   */
  linksByAttribute?: {};
  /**
   * Count of these backlinks, by country code of the linking domain. An empty key means the country is unknown.
   */
  linksByCountry?: {};
  /**
   * Count of these backlinks, by type of linking site (blogs, news, ecommerce, and so on).
   */
  linksByPlatformType?: {};
  /**
   * Count of these backlinks, by the page section holding the link (article, footer, nav, and so on). An empty key means no section was detected.
   */
  linksBySemanticLocation?: {};
  /**
   * Count of these backlinks, by top-level domain of the linking page.
   */
  linksByTld?: {};
  /**
   * Count of these backlinks, by link type (anchor, image, redirect, canonical, alternate).
   */
  linksByType?: {};
  /**
   * When the last of these backlinks was lost, if they were. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  lostUtc?: number;
  /**
   * Authority rank on a 0-1000 scale. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  rank?: number;
  /**
   * Distinct linking domains.
   */
  referringDomains?: number;
  /**
   * Linking domains whose every link is nofollow.
   */
  referringDomainsNofollow?: number;
  /**
   * Distinct IP addresses of linking pages.
   */
  referringIps?: number;
  /**
   * Distinct linking registrable domains.
   */
  referringMainDomains?: number;
  /**
   * Linking registrable domains whose every link is nofollow.
   */
  referringMainDomainsNofollow?: number;
  /**
   * Distinct linking pages.
   */
  referringPages?: number;
  /**
   * Linking pages whose links are all nofollow.
   */
  referringPagesNofollow?: number;
  /**
   * Distinct subnets of linking pages.
   */
  referringSubnets?: number;
  /**
   * Average spam score of those backlinks on a 0-100 scale.
   */
  spamScore?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Backlink Anchors (seo.backlink_anchors).
 */
export interface SeoBacklinkAnchorsData {
  /**
   * Anchor texts of backlinks to the target. Populated whenever the provider has data for the entity.
   */
  anchors: SeoBacklinkAnchorsAnchor[];
  /**
   * Total anchor texts, before the limit. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  totalCount?: number;
}

/**
 * Input for SEO Backlink Competitors (seo.backlink_competitors).
 */
export interface SeoBacklinkCompetitorsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Leave out very large sites (such as google.com or wikipedia.org) that share backlinks with almost everyone.
   * Default: true.
   */
  excludeLargeDomains?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Maximum number of competing domains to return. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 1000.
   * Default: 10.
   */
  limit?: number;
  /**
   * Group results by registrable domain rather than listing subdomains separately.
   * Default: true.
   */
  mainDomainOnly?: boolean;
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
   * Domain, subdomain, or full page URL to analyze. Send a domain without a protocol or leading www.
   */
  target: string;
}

export interface SeoBacklinkCompetitorsCompetitor {
  /**
   * Competing domain. Populated whenever the provider has data for the entity.
   */
  domain: string;
  /**
   * Authority rank of the competing domain on a 0-1000 scale. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  rank?: number;
  /**
   * Backlinks the competing domain shares with the target. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  sharedBacklinks?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Backlink Competitors (seo.backlink_competitors).
 */
export interface SeoBacklinkCompetitorsData {
  /**
   * Domains sharing backlinks with the target, most shared first. Populated whenever the provider has data for the entity.
   */
  competitors: SeoBacklinkCompetitorsCompetitor[];
  /**
   * Total competing domains, before the limit. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  totalCount?: number;
}

/**
 * Input for SEO Backlinks (seo.backlinks).
 */
export interface SeoBacklinksInput {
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
   * Count links pointing at the target's subdomains as well as the target itself.
   * Default: true.
   */
  includeSubdomains?: boolean;
  /**
   * Maximum number of backlinks to return. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 1000.
   * Default: 10.
   */
  limit?: number;
  /**
   * as_is returns every backlink; one_per_domain keeps one backlink per linking domain; one_per_anchor keeps one per anchor text.
   * One of: as_is, one_per_domain, one_per_anchor.
   * Default: as_is.
   */
  mode?: "as_is" | "one_per_domain" | "one_per_anchor";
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
   * Return backlinks that are live now, ones that have been lost, or both.
   * One of: live, lost, all.
   * Default: live.
   */
  status?: "live" | "lost" | "all";
  /**
   * Domain, subdomain, or full page URL to analyze. Send a domain without a protocol or leading www.
   */
  target: string;
}

export interface SeoBacklinksBacklink {
  /**
   * Anchor text of the link.
   */
  anchor?: string;
  /**
   * rel attributes on the link, such as nofollow, sponsored, ugc, or noopener.
   */
  attributes?: string[];
  /**
   * True when the link passes ranking value (no nofollow attribute). Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  dofollow?: boolean;
  /**
   * Domain of the linking page. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  domainFrom?: string;
  /**
   * Country code of the linking domain.
   */
  domainFromCountry?: string;
  /**
   * IP address of the linking domain.
   */
  domainFromIp?: string;
  /**
   * True when the linking host is a bare IP address.
   */
  domainFromIsIp?: boolean;
  /**
   * Site types of the linking domain, such as blogs, news, or ecommerce.
   */
  domainFromPlatformTypes?: string[];
  /**
   * Authority rank of the linking domain on a 0-1000 scale.
   */
  domainFromRank?: number;
  /**
   * Domain of the target URL.
   */
  domainTo?: string;
  /**
   * When the backlink was first seen. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  firstSeenUtc?: number;
  /**
   * Backlinks grouped into this one by the requested mode.
   */
  groupCount?: number;
  /**
   * Alt text of the linked image, for image links.
   */
  imageAlt?: string;
  /**
   * URL of the linked image, for image links.
   */
  imageUrl?: string;
  /**
   * True when the target URL no longer resolves.
   */
  isBroken?: boolean;
  /**
   * True when the link reaches the target through a redirect or canonical.
   */
  isIndirect?: boolean;
  /**
   * True when the backlink has been removed.
   */
  isLost?: boolean;
  /**
   * True when the backlink appeared since the previous crawl.
   */
  isNew?: boolean;
  /**
   * True when the link was present on the first crawl of the linking page.
   */
  isOriginal?: boolean;
  /**
   * When the backlink was last seen. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  lastSeenUtc?: number;
  /**
   * How the link is placed: anchor, image, redirect, canonical, alternate, and so on.
   */
  linkType?: string;
  /**
   * Identical links from the linking page to the target.
   */
  linksCount?: number;
  /**
   * Character encoding of the linking page.
   */
  pageFromEncoding?: string;
  /**
   * Outbound links on the linking page.
   */
  pageFromExternalLinks?: number;
  /**
   * Internal links on the linking page.
   */
  pageFromInternalLinks?: number;
  /**
   * Keywords the linking page ranks in the top 10 for.
   */
  pageFromKeywordsTop10?: number;
  /**
   * Keywords the linking page ranks in the top 100 for.
   */
  pageFromKeywordsTop100?: number;
  /**
   * Keywords the linking page ranks in the top 3 for.
   */
  pageFromKeywordsTop3?: number;
  /**
   * Language code of the linking page.
   */
  pageFromLanguage?: string;
  /**
   * Authority rank of the linking page on a 0-1000 scale.
   */
  pageFromRank?: number;
  /**
   * Size of the linking page in bytes.
   */
  pageFromSize?: number;
  /**
   * HTTP status the linking page returned.
   */
  pageFromStatusCode?: number;
  /**
   * Title of the linking page.
   */
  pageFromTitle?: string;
  /**
   * When the backlink was seen on the crawl before the last one. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  previousSeenUtc?: number;
  /**
   * Authority rank of the backlink on a 0-1000 scale.
   */
  rank?: number;
  /**
   * Page section holding the link, such as article, footer, or nav.
   */
  semanticLocation?: string;
  /**
   * Spam score of the backlink on a 0-100 scale.
   */
  spamScore?: number;
  /**
   * Text right after the link on the linking page.
   */
  textAfter?: string;
  /**
   * Text right before the link on the linking page.
   */
  textBefore?: string;
  /**
   * Top-level domain of the linking page.
   */
  tldFrom?: string;
  /**
   * URL of the page carrying the link. Populated whenever the provider has data for the entity.
   */
  urlFrom: string;
  /**
   * Target URL the link points at. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  urlTo?: string;
  /**
   * Where the target URL redirects, if it does.
   */
  urlToRedirectTarget?: string;
  /**
   * Spam score of the target URL on a 0-100 scale.
   */
  urlToSpamScore?: number;
  /**
   * HTTP status the target URL returned.
   */
  urlToStatusCode?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Backlinks (seo.backlinks).
 */
export interface SeoBacklinksData {
  /**
   * Backlinks pointing at the target. Populated whenever the provider has data for the entity.
   */
  backlinks: SeoBacklinksBacklink[];
  /**
   * Total backlinks matching the request, before the limit. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  totalCount?: number;
}

/**
 * Input for SEO Backlinks Summary (seo.backlinks_summary).
 */
export interface SeoBacklinksSummaryInput {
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
   * Count links pointing at the target's subdomains as well as the target itself.
   * Default: true.
   */
  includeSubdomains?: boolean;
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
   * Domain, subdomain, or full page URL to analyze. Send a domain without a protocol or leading www.
   */
  target: string;
}

/**
 * The `data` payload of SEO Backlinks Summary (seo.backlinks_summary).
 */
export interface SeoBacklinksSummaryData {
  /**
   * Total live backlinks pointing at the target. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  backlinks?: number;
  /**
   * Average spam score of the backlinks on a 0-100 scale.
   */
  backlinksSpamScore?: number;
  /**
   * Backlinks pointing at target pages that no longer resolve.
   */
  brokenBacklinks?: number;
  /**
   * Target pages with an error status that still receive backlinks.
   */
  brokenPages?: number;
  /**
   * Content management system detected on the target.
   */
  cms?: string;
  /**
   * Country code of the target's server.
   */
  country?: string;
  /**
   * Target pages crawled.
   */
  crawledPages?: number;
  /**
   * Outbound links from the target to other domains.
   */
  externalLinks?: number;
  /**
   * When a backlink to the target was first seen. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  firstSeenUtc?: number;
  /**
   * Links between pages of the target.
   */
  internalLinks?: number;
  /**
   * IP address the target resolves to.
   */
  ipAddress?: string;
  /**
   * True when the target is a bare IP address.
   */
  isIp?: boolean;
  /**
   * Count of referring links to the target, by rel attribute (nofollow, sponsored, ugc, noopener, and so on).
   */
  linksByAttribute?: {};
  /**
   * Count of referring links to the target, by country code of the linking domain. An empty key means the country is unknown.
   */
  linksByCountry?: {};
  /**
   * Count of referring links to the target, by type of linking site (blogs, news, ecommerce, and so on).
   */
  linksByPlatformType?: {};
  /**
   * Count of referring links to the target, by the page section holding the link (article, footer, nav, and so on). An empty key means no section was detected.
   */
  linksBySemanticLocation?: {};
  /**
   * Count of referring links to the target, by top-level domain of the linking page.
   */
  linksByTld?: {};
  /**
   * Count of referring links to the target, by link type (anchor, image, redirect, canonical, alternate).
   */
  linksByType?: {};
  /**
   * When the target lost its last backlink, if it has. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  lostUtc?: number;
  /**
   * Site types detected for the target, such as blogs, news, or ecommerce.
   */
  platformTypes?: string[];
  /**
   * Authority rank of the target on a 0-1000 scale, derived from its backlink profile. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  rank?: number;
  /**
   * Distinct domains linking to the target. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  referringDomains?: number;
  /**
   * Referring domains whose every link is nofollow.
   */
  referringDomainsNofollow?: number;
  /**
   * Distinct IP addresses hosting referring pages.
   */
  referringIps?: number;
  /**
   * Distinct registrable domains linking to the target.
   */
  referringMainDomains?: number;
  /**
   * Referring registrable domains whose every link is nofollow.
   */
  referringMainDomainsNofollow?: number;
  /**
   * Distinct pages linking to the target.
   */
  referringPages?: number;
  /**
   * Referring pages whose links are all nofollow.
   */
  referringPagesNofollow?: number;
  /**
   * Distinct subnets hosting referring pages.
   */
  referringSubnets?: number;
  /**
   * Web server or CDN serving the target.
   */
  server?: string;
  /**
   * Domain or URL the totals describe. Populated whenever the provider has data for the entity.
   */
  target: string;
  /**
   * Spam score of the target itself on a 0-100 scale.
   */
  targetSpamScore?: number;
  [extra: string]: unknown;
}

/**
 * Input for SEO Competitor Domains (seo.competitors_domain).
 */
export interface SeoCompetitorsDomainInput {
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
   * Language code for SEO competitor metrics.
   * Default: en.
   */
  language?: string;
  /**
   * Maximum number of competitor domains to return. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 1000.
   * Default: 10.
   */
  limit?: number;
  /**
   * Location code for SEO competitor metrics. The default is the United States.
   * Default: 2840.
   */
  location?: number;
  /**
   * Sort order for the returned competitors: by shared keyword count (intersections), organic keyword count, organic traffic value (etv), or average position. Omit for the default order.
   * One of: intersections_desc, organic_keywords_desc, organic_etv_desc, avg_position_asc.
   */
  orderBy?:
    | "intersections_desc"
    | "organic_keywords_desc"
    | "organic_etv_desc"
    | "avg_position_asc";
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
   * Domain to analyze, without a protocol or leading www.
   */
  target: string;
}

export interface SeoCompetitorsDomainCompetitor {
  /**
   * Average ranking position across shared keywords. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  avgPosition?: number;
  /**
   * Competing domain. Populated whenever the provider has data for the entity.
   */
  domain: string;
  /**
   * Number of keywords shared with the target domain. Populated whenever the provider has data for the entity.
   */
  intersections: number;
  /**
   * Estimated monthly organic search traffic for the competitor domain.
   */
  organicEtv?: number;
  /**
   * Number of organic search results where the competitor domain appears.
   */
  organicKeywords?: number;
  /**
   * Sum of ranking positions across shared keywords. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  sumPosition?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Competitor Domains (seo.competitors_domain).
 */
export interface SeoCompetitorsDomainData {
  /**
   * SEO competitor domain records. Populated whenever the provider has data for the entity.
   */
  competitors: SeoCompetitorsDomainCompetitor[];
}

/**
 * Input for SEO Domain Intersection (seo.domain_intersection).
 */
export interface SeoDomainIntersectionInput {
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
   * When true (the default), return keywords both domains rank for (overlap). When false, return keywords the first domain ranks for that the second domain does NOT (the content-gap query); in that mode secondRank and secondUrl are absent.
   */
  intersections?: boolean;
  /**
   * Language code for SEO overlap metrics.
   * Default: en.
   */
  language?: string;
  /**
   * Maximum number of keywords to return. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 1000.
   * Default: 10.
   */
  limit?: number;
  /**
   * Location code for SEO overlap metrics. The default is the United States.
   * Default: 2840.
   */
  location?: number;
  /**
   * Sort order for the returned keywords: by search volume, cost per click, or keyword difficulty, ascending or descending. Omit for the default order.
   * One of: volume_desc, volume_asc, cpc_desc, difficulty_asc, difficulty_desc.
   */
  orderBy?:
    | "volume_desc"
    | "volume_asc"
    | "cpc_desc"
    | "difficulty_asc"
    | "difficulty_desc";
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
   * First domain to compare, without a protocol or leading www.
   */
  target1: string;
  /**
   * Second domain to compare, without a protocol or leading www.
   */
  target2: string;
}

export interface SeoDomainIntersectionKeyword {
  /**
   * Upper bound of the estimated paid-search top-of-page bid in USD.
   */
  bidHigh?: number;
  /**
   * Lower bound of the estimated paid-search top-of-page bid in USD.
   */
  bidLow?: number;
  /**
   * Paid-search competition level for the keyword (LOW, MEDIUM, HIGH).
   */
  competition?: string;
  /**
   * Average paid-search cost per click in USD.
   */
  cpc?: number;
  /**
   * Absolute organic ranking position for the first domain. Populated whenever the provider has data for the entity.
   */
  firstRank: number;
  /**
   * Search-result title of the first domain's ranking page.
   */
  firstTitle?: string;
  /**
   * Ranking URL for the first domain.
   */
  firstUrl?: string;
  /**
   * Keyword phrase both domains rank for. Populated whenever the provider has data for the entity.
   */
  keyword: string;
  /**
   * Estimated organic ranking difficulty on a 0-100 scale.
   */
  keywordDifficulty?: number;
  /**
   * Primary SEO search intent for the keyword.
   */
  searchIntent?: string;
  /**
   * Average monthly search volume for the keyword.
   */
  searchVolume?: number;
  /**
   * Absolute organic ranking position for the second domain. Absent when intersections is false (the second domain does not rank for this keyword).
   */
  secondRank?: number;
  /**
   * Search-result title of the second domain's ranking page. Absent when the second domain does not rank for this keyword.
   */
  secondTitle?: string;
  /**
   * Ranking URL for the second domain. Absent when intersections is false.
   */
  secondUrl?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  updatedUtc?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Domain Intersection (seo.domain_intersection).
 */
export interface SeoDomainIntersectionData {
  /**
   * SEO keyword records both domains rank for. Populated whenever the provider has data for the entity.
   */
  keywords: SeoDomainIntersectionKeyword[];
}

/**
 * Input for SEO Domain Pages (seo.domain_pages).
 */
export interface SeoDomainPagesInput {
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
   * Count links pointing at the target's subdomains as well as the target itself.
   * Default: true.
   */
  includeSubdomains?: boolean;
  /**
   * Maximum number of pages to return. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 1000.
   * Default: 10.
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
  /**
   * Count backlinks that are live now, ones that have been lost, or both.
   * One of: live, lost, all.
   * Default: live.
   */
  status?: "live" | "lost" | "all";
  /**
   * Domain or subdomain to list pages for, without a protocol or leading www.
   */
  target: string;
}

export interface SeoDomainPagesPage {
  /**
   * Backlinks counted. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  backlinks?: number;
  /**
   * Backlinks pointing at pages that no longer resolve.
   */
  brokenBacklinks?: number;
  /**
   * Linked pages with an error status.
   */
  brokenPages?: number;
  /**
   * Canonical URL declared by the page.
   */
  canonical?: string;
  /**
   * Character set of the page.
   */
  charset?: string;
  /**
   * Content encoding of the response.
   */
  contentEncoding?: string;
  /**
   * Host of the page. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  domain?: string;
  /**
   * Encoded page size in bytes.
   */
  encodedSize?: number;
  /**
   * Outbound links on the page.
   */
  externalLinks?: number;
  /**
   * When the page was last crawled. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  fetchedUtc?: number;
  /**
   * When the first of these backlinks was seen. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  firstSeenUtc?: number;
  /**
   * When the page was first crawled. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  firstVisitedUtc?: number;
  /**
   * H1 headings on the page.
   */
  h1?: string[];
  /**
   * H2 headings on the page.
   */
  h2?: string[];
  /**
   * H3 headings on the page.
   */
  h3?: string[];
  /**
   * Images on the page.
   */
  imagesCount?: number;
  /**
   * Internal links on the page.
   */
  internalLinks?: number;
  /**
   * IP address the page was fetched from.
   */
  ip?: string;
  /**
   * Language code of the page.
   */
  language?: string;
  /**
   * Count of these backlinks, by rel attribute (nofollow, sponsored, ugc, noopener, and so on).
   */
  linksByAttribute?: {};
  /**
   * Count of these backlinks, by country code of the linking domain. An empty key means the country is unknown.
   */
  linksByCountry?: {};
  /**
   * Count of these backlinks, by type of linking site (blogs, news, ecommerce, and so on).
   */
  linksByPlatformType?: {};
  /**
   * Count of these backlinks, by the page section holding the link (article, footer, nav, and so on). An empty key means no section was detected.
   */
  linksBySemanticLocation?: {};
  /**
   * Count of these backlinks, by top-level domain of the linking page.
   */
  linksByTld?: {};
  /**
   * Count of these backlinks, by link type (anchor, image, redirect, canonical, alternate).
   */
  linksByType?: {};
  /**
   * When the last of these backlinks was lost, if they were. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  lostUtc?: number;
  /**
   * Registrable domain of the page.
   */
  mainDomain?: string;
  /**
   * Media type of the page.
   */
  mediaType?: string;
  /**
   * Spam score of the page on a 0-100 scale.
   */
  pageSpamScore?: number;
  /**
   * Site types detected, such as blogs, news, or ecommerce.
   */
  platformTypes?: string[];
  /**
   * When the page was crawled before the last time. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  previousVisitedUtc?: number;
  /**
   * Authority rank on a 0-1000 scale. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  rank?: number;
  /**
   * Distinct linking domains.
   */
  referringDomains?: number;
  /**
   * Linking domains whose every link is nofollow.
   */
  referringDomainsNofollow?: number;
  /**
   * Distinct IP addresses of linking pages.
   */
  referringIps?: number;
  /**
   * Distinct linking registrable domains.
   */
  referringMainDomains?: number;
  /**
   * Linking registrable domains whose every link is nofollow.
   */
  referringMainDomainsNofollow?: number;
  /**
   * Distinct linking pages.
   */
  referringPages?: number;
  /**
   * Linking pages whose links are all nofollow.
   */
  referringPagesNofollow?: number;
  /**
   * Distinct subnets of linking pages.
   */
  referringSubnets?: number;
  /**
   * Web server or CDN serving the page.
   */
  server?: string;
  /**
   * Page size in bytes.
   */
  size?: number;
  /**
   * Open Graph and Twitter card tags, by tag name.
   */
  socialTags?: {};
  /**
   * Average spam score of those backlinks on a 0-100 scale.
   */
  spamScore?: number;
  /**
   * HTTP status of the page on the last crawl.
   */
  statusCode?: number;
  /**
   * Technologies detected on the page, by category.
   */
  technologies?: {};
  /**
   * Page title.
   */
  title?: string;
  /**
   * Top-level domain of the page.
   */
  tld?: string;
  /**
   * Page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  /**
   * Words on the page.
   */
  wordsCount?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Domain Pages (seo.domain_pages).
 */
export interface SeoDomainPagesData {
  /**
   * Pages of the domain with their backlink and on-page data. Populated whenever the provider has data for the entity.
   */
  pages: SeoDomainPagesPage[];
  /**
   * Total pages, before the limit. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  totalCount?: number;
}

/**
 * Input for SEO Domain Rank Overview (seo.domain_rank_overview).
 */
export interface SeoDomainRankOverviewInput {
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
   * Language code for SEO domain metrics.
   * Default: en.
   */
  language?: string;
  /**
   * Location code for SEO domain metrics. The default is the United States.
   * Default: 2840.
   */
  location?: number;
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
   * Domain to analyze, without a protocol or leading www.
   */
  target: string;
}

/**
 * The `data` payload of SEO Domain Rank Overview (seo.domain_rank_overview).
 */
export interface SeoDomainRankOverviewData {
  /**
   * Analyzed domain. Populated whenever the provider has data for the entity.
   */
  domain: string;
  /**
   * Language code the metrics are scoped to.
   */
  language?: string;
  /**
   * Location code the metrics are scoped to.
   */
  location?: number;
  /**
   * Number of organic search results where the domain appears. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  organicKeywords?: number;
  /**
   * Number of organic search results where the domain ranks first. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  organicPos1?: number;
  /**
   * Number of organic search results where the domain ranks second or third. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  organicPos2To3?: number;
  /**
   * Number of organic search results where the domain ranks fourth through tenth. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  organicPos4To10?: number;
  /**
   * Estimated monthly organic search traffic. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  organicTraffic?: number;
  /**
   * Estimated USD value of the organic search traffic. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  organicTrafficCostUsd?: number;
  /**
   * Number of paid search results where the domain appears.
   */
  paidKeywords?: number;
  /**
   * Number of paid search results where the domain ranks first.
   */
  paidPos1?: number;
  /**
   * Number of paid search results where the domain ranks second or third.
   */
  paidPos2To3?: number;
  /**
   * Number of paid search results where the domain ranks fourth through tenth.
   */
  paidPos4To10?: number;
  /**
   * Estimated monthly paid search traffic.
   */
  paidTraffic?: number;
  /**
   * Estimated USD value of the paid search traffic.
   */
  paidTrafficCostUsd?: number;
  [extra: string]: unknown;
}

/**
 * Input for SEO Domain Technologies (seo.domain_technologies).
 */
export interface SeoDomainTechnologiesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Domain to analyze, without a protocol or leading www. Billing is flat per request.
   */
  domain: string;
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
 * The `data` payload of SEO Domain Technologies (seo.domain_technologies).
 */
export interface SeoDomainTechnologiesData {
  /**
   * Language code detected from the domain's page content.
   */
  contentLanguageCode?: string;
  /**
   * Two-letter ISO country code the domain is associated with.
   */
  countryIsoCode?: string;
  /**
   * Meta description of the domain's homepage.
   */
  description?: string;
  /**
   * Domain name that was analyzed, as the detection index stores it. Populated whenever the provider has data for the entity.
   */
  domain: string;
  /**
   * Relative authority rank of the domain. Higher is stronger. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  domainRank?: number;
  /**
   * Contact email addresses published on the domain.
   */
  emails?: string[];
  /**
   * Language code declared by the domain.
   */
  languageCode?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  lastVisitedUtc?: number;
  /**
   * Contact phone numbers published on the domain.
   */
  phoneNumbers?: string[];
  /**
   * Social profile URLs linked from the domain.
   */
  socialGraphUrls?: string[];
  /**
   * Technologies detected on the domain, nested by group and then by category, with an array of technology names at each leaf. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  technologies?: {};
  /**
   * Title of the domain's homepage.
   */
  title?: string;
  [extra: string]: unknown;
}

/**
 * Input for SEO Domains By Technology (seo.domains_by_technology).
 */
export interface SeoDomainsByTechnologyInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Technology category to match, for example marketing_automation. Broader than technology: it returns every domain running anything in that category.
   */
  category?: string;
  /**
   * Pagination cursor from a previous response's nextCursor. Omit for the first page.
   */
  cursor?: string;
  /**
   * Top-level technology group to match, for example marketing or servers. The broadest selector.
   */
  group?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * On-page term to match in the site's HTML, for example highlevel. Use this to find sites running a product that the technology index does not detect by name.
   */
  keyword?: string;
  /**
   * Maximum number of domains to return in this response. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 100.
   * Default: 20.
   */
  limit?: number;
  /**
   * Sort order for the returned domains: by domain rank descending or ascending, by most recently crawled, or by country code. Omit for the default order.
   * One of: rank_desc, rank_asc, last_visited_desc, country_asc.
   */
  orderBy?: "rank_desc" | "rank_asc" | "last_visited_desc" | "country_asc";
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
   * Exact technology name to match, for example Nginx or HubSpot. Only technologies present in the detection index are accepted; any other name is rejected with a 400 error and no charge, so use keyword instead when a product is not matched by name.
   */
  technology?: string;
}

export interface SeoDomainsByTechnologyDomain {
  /**
   * Language code detected from the domain's page content.
   */
  contentLanguageCode?: string;
  /**
   * Two-letter ISO country code the domain is associated with.
   */
  countryIsoCode?: string;
  /**
   * Meta description of the domain's homepage.
   */
  description?: string;
  /**
   * Domain name of the detected website. Populated whenever the provider has data for the entity.
   */
  domain: string;
  /**
   * Relative authority rank of the domain. Higher is stronger. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  domainRank?: number;
  /**
   * Contact email addresses published on the domain.
   */
  emails?: string[];
  /**
   * Meta keywords declared on the domain's home page.
   */
  keywords?: string[];
  /**
   * Language code declared by the domain.
   */
  languageCode?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  lastVisitedUtc?: number;
  /**
   * Contact phone numbers published on the domain.
   */
  phoneNumbers?: string[];
  /**
   * Social profile URLs linked from the domain.
   */
  socialGraphUrls?: string[];
  /**
   * Technologies detected on the domain, nested by group and then by category, with an array of technology names at each leaf. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  technologies?: {};
  /**
   * Title of the domain's homepage.
   */
  title?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Domains By Technology (seo.domains_by_technology).
 */
export interface SeoDomainsByTechnologyData {
  /**
   * Domains detected running the requested technology, category, group, or on-page term. Populated whenever the provider has data for the entity.
   */
  domains: SeoDomainsByTechnologyDomain[];
  /**
   * Cursor for the next page. Null or empty when there are no further results.
   */
  nextCursor?: string | null;
  /**
   * Total number of domains matching the request across all pages.
   */
  totalCount?: number;
}

/**
 * Input for SEO Keyword Difficulty (seo.keyword_difficulty).
 */
export interface SeoKeywordDifficultyInput {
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
   * SEO keywords to score for organic ranking difficulty.
   */
  keywords: string[];
  /**
   * Language code for SEO keyword difficulty metrics.
   * Default: en.
   */
  language?: string;
  /**
   * Location code for SEO keyword difficulty metrics. The default is the United States.
   * Default: 2840.
   */
  location?: number;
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

export interface SeoKeywordDifficultyDifficultie {
  /**
   * Keyword phrase. Populated whenever the provider has data for the entity.
   */
  keyword: string;
  /**
   * Estimated organic ranking difficulty on a 0-100 scale. Omitted when the upstream has no difficulty for the keyword. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  keywordDifficulty?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Keyword Difficulty (seo.keyword_difficulty).
 */
export interface SeoKeywordDifficultyData {
  /**
   * SEO keyword difficulty records. Populated whenever the provider has data for the entity.
   */
  difficulties: SeoKeywordDifficultyDifficultie[];
}

/**
 * Input for SEO Keyword Ideas (seo.keyword_ideas).
 */
export interface SeoKeywordIdeasInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * When true, match the seeds by phrase match instead of broad match (the default, false). Ideas still come from the categories of the seeds, so not every idea will contain the seed words. For ideas that contain the seed phrase use seo.keyword_suggestions with exactMatch set to true.
   */
  closelyVariants?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Seed SEO keywords. Ideas are drawn from the product and service categories these seeds belong to, so results are broad and many ideas will not contain the seed words.
   */
  keywords: string[];
  /**
   * Language code for SEO metrics.
   * Default: en.
   */
  language?: string;
  /**
   * Maximum number of keyword ideas to return. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 1000.
   * Default: 5.
   */
  limit?: number;
  /**
   * Location code for SEO metrics. The default is the United States.
   * Default: 2840.
   */
  location?: number;
  /**
   * Sort order for the returned ideas: by search volume, cost per click, or keyword difficulty, ascending or descending. Omit for the default order.
   * One of: volume_desc, volume_asc, cpc_desc, difficulty_asc, difficulty_desc.
   */
  orderBy?:
    | "volume_desc"
    | "volume_asc"
    | "cpc_desc"
    | "difficulty_asc"
    | "difficulty_desc";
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

export interface SeoKeywordIdeasIdea {
  /**
   * Upper bound of the estimated paid-search top-of-page bid in USD.
   */
  bidHigh?: number;
  /**
   * Lower bound of the estimated paid-search top-of-page bid in USD.
   */
  bidLow?: number;
  /**
   * Paid-search competition level for the keyword idea. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  competition?: string;
  /**
   * Average paid-search cost per click in USD. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  cpc?: number;
  /**
   * Keyword idea phrase. Populated whenever the provider has data for the entity.
   */
  keyword: string;
  /**
   * Estimated organic ranking difficulty on a 0-100 scale. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  keywordDifficulty?: number;
  /**
   * Monthly search-volume history for the keyword.
   */
  monthlySearches?: SeoKeywordIdeasMonthlySearche[];
  /**
   * Primary SEO search intent for the keyword idea. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  searchIntent?: string;
  /**
   * Average monthly search volume for the keyword idea. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  searchVolume?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  updatedUtc?: number;
  [extra: string]: unknown;
}

export interface SeoKeywordIdeasMonthlySearche {
  /**
   * Calendar month number for the monthly search-volume record.
   */
  month?: number;
  /**
   * Search volume for the month.
   */
  searchVolume?: number;
  /**
   * Calendar year for the monthly search-volume record.
   */
  year?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Keyword Ideas (seo.keyword_ideas).
 */
export interface SeoKeywordIdeasData {
  /**
   * SEO keyword idea records. Populated whenever the provider has data for the entity.
   */
  ideas: SeoKeywordIdeasIdea[];
}

/**
 * Input for SEO Keyword Overview (seo.keyword_overview).
 */
export interface SeoKeywordOverviewInput {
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
   * SEO keywords to analyze.
   */
  keywords: string[];
  /**
   * Language code for SEO metrics.
   * Default: en.
   */
  language?: string;
  /**
   * Location code for SEO metrics. The default is the United States.
   * Default: 2840.
   */
  location?: number;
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

export interface SeoKeywordOverviewKeyword {
  /**
   * Upper bound of the estimated paid-search top-of-page bid in USD.
   */
  bidHigh?: number;
  /**
   * Lower bound of the estimated paid-search top-of-page bid in USD.
   */
  bidLow?: number;
  /**
   * Paid-search competition level for the keyword. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  competition?: string;
  /**
   * Average paid-search cost per click in USD. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  cpc?: number;
  /**
   * Keyword phrase. Populated whenever the provider has data for the entity.
   */
  keyword: string;
  /**
   * Estimated organic ranking difficulty on a 0-100 scale. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  keywordDifficulty?: number;
  /**
   * Monthly search-volume history for the keyword.
   */
  monthlySearches?: SeoKeywordOverviewMonthlySearche[];
  /**
   * Primary SEO search intent for the keyword. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  searchIntent?: string;
  /**
   * Average monthly search volume for the keyword. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  searchVolume?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  updatedUtc?: number;
  [extra: string]: unknown;
}

export interface SeoKeywordOverviewMonthlySearche {
  /**
   * Calendar month number for the monthly search-volume record.
   */
  month?: number;
  /**
   * Search volume for the month.
   */
  searchVolume?: number;
  /**
   * Calendar year for the monthly search-volume record.
   */
  year?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Keyword Overview (seo.keyword_overview).
 */
export interface SeoKeywordOverviewData {
  /**
   * SEO keyword metric records. Populated whenever the provider has data for the entity.
   */
  keywords: SeoKeywordOverviewKeyword[];
}

/**
 * Input for SEO Keyword Suggestions (seo.keyword_suggestions).
 */
export interface SeoKeywordSuggestionsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * When true, only return suggestions that contain the exact seed phrase; when false (the default), allow reordered and partial-match suggestions.
   */
  exactMatch?: boolean;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Seed SEO keyword used to generate keyword suggestions.
   */
  keyword: string;
  /**
   * Language code for SEO metrics.
   * Default: en.
   */
  language?: string;
  /**
   * Maximum number of keyword suggestions to return. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 1000.
   * Default: 5.
   */
  limit?: number;
  /**
   * Location code for SEO metrics. The default is the United States.
   * Default: 2840.
   */
  location?: number;
  /**
   * Sort order for the returned suggestions: by search volume, cost per click, or keyword difficulty, ascending or descending. Omit for the default order.
   * One of: volume_desc, volume_asc, cpc_desc, difficulty_asc, difficulty_desc.
   */
  orderBy?:
    | "volume_desc"
    | "volume_asc"
    | "cpc_desc"
    | "difficulty_asc"
    | "difficulty_desc";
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

export interface SeoKeywordSuggestionsSuggestion {
  /**
   * Upper bound of the estimated paid-search top-of-page bid in USD.
   */
  bidHigh?: number;
  /**
   * Lower bound of the estimated paid-search top-of-page bid in USD.
   */
  bidLow?: number;
  /**
   * Paid-search competition level for the keyword suggestion. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  competition?: string;
  /**
   * Average paid-search cost per click in USD. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  cpc?: number;
  /**
   * Keyword suggestion phrase. Populated whenever the provider has data for the entity.
   */
  keyword: string;
  /**
   * Estimated organic ranking difficulty on a 0-100 scale. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  keywordDifficulty?: number;
  /**
   * Monthly search-volume history for the keyword.
   */
  monthlySearches?: SeoKeywordSuggestionsMonthlySearche[];
  /**
   * Primary SEO search intent for the keyword suggestion. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  searchIntent?: string;
  /**
   * Average monthly search volume for the keyword suggestion. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  searchVolume?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  updatedUtc?: number;
  [extra: string]: unknown;
}

export interface SeoKeywordSuggestionsMonthlySearche {
  /**
   * Calendar month number for the monthly search-volume record.
   */
  month?: number;
  /**
   * Search volume for the month.
   */
  searchVolume?: number;
  /**
   * Calendar year for the monthly search-volume record.
   */
  year?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Keyword Suggestions (seo.keyword_suggestions).
 */
export interface SeoKeywordSuggestionsData {
  /**
   * SEO keyword suggestion records. Populated whenever the provider has data for the entity.
   */
  suggestions: SeoKeywordSuggestionsSuggestion[];
}

/**
 * Input for SEO LLM Mentions (seo.llm_mentions).
 */
export interface SeoLlmMentionsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Domain whose mentions to find, without a protocol or leading www. Send one of domain, keyword or url.
   */
  domain?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * With url, also match every page under that address's path, for example every post under /marketing/. The url must then have no query string. Ignored without url.
   * Default: false.
   */
  includeSubpaths?: boolean;
  /**
   * Brand name or phrase whose mentions to find. Send one of domain, keyword or url.
   */
  keyword?: string;
  /**
   * Language code to restrict answers to, for example en. Omit for every language.
   */
  language?: string;
  /**
   * Maximum number of AI answers to return. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 1000.
   * Default: 10.
   */
  limit?: number;
  /**
   * Location code to restrict answers to, for example 2840 for the United States. Omit for every location.
   */
  location?: number;
  /**
   * AI surface to search: google for Google AI Overviews, chat_gpt for ChatGPT.
   * One of: google, chat_gpt.
   * Default: google.
   */
  platform?: "google" | "chat_gpt";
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
   * Page whose citations in AI answers to find, as an absolute address such as https://blog.hubspot.com/marketing/. Matches that exact page unless includeSubpaths is true. Send one of domain, keyword or url.
   */
  url?: string;
}

export interface SeoLlmMentionsMention {
  /**
   * Estimated monthly AI search volume for the question.
   */
  aiSearchVolume?: number;
  /**
   * The AI answer in markdown. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  answer?: string;
  /**
   * When this answer was first recorded. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  firstResponseUtc?: number;
  /**
   * Language code of the answer.
   */
  language?: string;
  /**
   * When this answer was last recorded. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  lastResponseUtc?: number;
  /**
   * Location code of the answer.
   */
  location?: number;
  /**
   * Model that produced the answer.
   */
  model?: string;
  /**
   * Monthly AI search-volume history for the question.
   */
  monthlySearches?: SeoLlmMentionsMonthlySearche[];
  /**
   * AI surface that answered: google or chat_gpt. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  platform?: string;
  /**
   * Question the AI answered. Populated whenever the provider has data for the entity.
   */
  question: string;
  /**
   * Sources the answer cites.
   */
  sources?: SeoLlmMentionsSource[];
  [extra: string]: unknown;
}

export interface SeoLlmMentionsMonthlySearche {
  /**
   * Calendar month number for the monthly search-volume record.
   */
  month?: number;
  /**
   * AI search volume for the month.
   */
  searchVolume?: number;
  /**
   * Calendar year for the monthly search-volume record.
   */
  year?: number;
  [extra: string]: unknown;
}

export interface SeoLlmMentionsSource {
  /**
   * Source domain.
   */
  domain?: string;
  /**
   * 1-based position of the source in the answer.
   */
  position?: number;
  /**
   * Text excerpt from the source.
   */
  snippet?: string;
  /**
   * Publisher name.
   */
  sourceName?: string;
  /**
   * Source page title.
   */
  title?: string;
  /**
   * Source URL.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO LLM Mentions (seo.llm_mentions).
 */
export interface SeoLlmMentionsData {
  /**
   * AI answers that mention the target. Populated whenever the provider has data for the entity.
   */
  mentions: SeoLlmMentionsMention[];
  /**
   * Total AI answers mentioning the target, before the limit. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  totalCount?: number;
}

/**
 * Input for SEO LLM Top Brands (seo.llm_top_brands).
 */
export interface SeoLlmTopBrandsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * How many entries each breakdown list (cited domains, brands, locations, and so on) carries.
   * Range: minimum 1, maximum 10.
   * Default: 5.
   */
  breakdownLimit?: number;
  /**
   * Only count AI answers that mention or cite this domain, without a protocol or leading www. Send one of domain, keyword or url.
   */
  domain?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * With url, also match every page under that address's path, for example every post under /marketing/. The url must then have no query string. Ignored without url.
   * Default: false.
   */
  includeSubpaths?: boolean;
  /**
   * Only count AI answers that contain this word or phrase. Send one of domain, keyword or url.
   */
  keyword?: string;
  /**
   * Language code to restrict answers to, for example en. Omit for every language.
   */
  language?: string;
  /**
   * Maximum number of brands to return. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 1000.
   * Default: 10.
   */
  limit?: number;
  /**
   * Location code to restrict answers to, for example 2840 for the United States. Omit for every location.
   */
  location?: number;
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
   * Only count AI answers that cite this page, given as an absolute address such as https://blog.hubspot.com/marketing/. Matches that exact page unless includeSubpaths is true. Send one of domain, keyword or url.
   */
  url?: string;
}

export interface SeoLlmTopBrandsBrand {
  /**
   * Estimated monthly AI search volume of those answers. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  aiSearchVolume?: number;
  /**
   * Brand name. Populated whenever the provider has data for the entity.
   */
  brand: string;
  /**
   * Categories of the brands named in answers mentioning this brand.
   */
  brandCategories?: SeoLlmTopBrandsBrandCategorie[];
  /**
   * Brands most often named in answers mentioning this brand.
   */
  brands?: SeoLlmTopBrandsBrand2[];
  /**
   * Domains most often cited as sources in answers mentioning this brand.
   */
  citedDomains?: SeoLlmTopBrandsCitedDomain[];
  /**
   * Mentions of this brand, by language.
   */
  languages?: SeoLlmTopBrandsLanguage[];
  /**
   * Mentions of this brand, by location.
   */
  locations?: SeoLlmTopBrandsLocation[];
  /**
   * AI answers that mention this brand. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  mentions?: number;
  /**
   * Mentions of this brand, by AI surface.
   */
  platforms?: SeoLlmTopBrandsPlatform[];
  /**
   * Domains most often in the web results behind answers mentioning this brand.
   */
  searchResultDomains?: SeoLlmTopBrandsSearchResultDomain[];
  [extra: string]: unknown;
}

export interface SeoLlmTopBrandsBrandCategorie {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Category of the named brand.
   */
  category: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopBrandsBrand2 {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Brand named in the answer.
   */
  brand: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopBrandsCitedDomain {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Domain cited as a source.
   */
  domain: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopBrandsLanguage {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Language code.
   */
  language: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopBrandsLocation {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Location code, for example 2840 for the United States.
   */
  location: number;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopBrandsPlatform {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  /**
   * AI surface: google (AI Overviews) or chat_gpt.
   */
  platform: string;
  [extra: string]: unknown;
}

export interface SeoLlmTopBrandsSearchResultDomain {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Domain in the web results the AI consulted.
   */
  domain: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopBrandsOverallBrandCategorie {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Category of the named brand.
   */
  category: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopBrandsOverallBrand {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Brand named in the answer.
   */
  brand: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopBrandsOverallCitedDomain {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Domain cited as a source.
   */
  domain: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopBrandsOverallLanguage {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Language code.
   */
  language: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopBrandsOverallLocation {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Location code, for example 2840 for the United States.
   */
  location: number;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopBrandsOverallPlatform {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  /**
   * AI surface: google (AI Overviews) or chat_gpt.
   */
  platform: string;
  [extra: string]: unknown;
}

export interface SeoLlmTopBrandsOverallSearchResultDomain {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Domain in the web results the AI consulted.
   */
  domain: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO LLM Top Brands (seo.llm_top_brands).
 */
export interface SeoLlmTopBrandsData {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Brands named in matching AI answers, most mentioned first. Populated whenever the provider has data for the entity.
   */
  brands: SeoLlmTopBrandsBrand[];
  /**
   * AI answers matching the request.
   */
  mentions?: number;
  /**
   * Categories of the brands named in answers mentioning the target.
   */
  overallBrandCategories?: SeoLlmTopBrandsOverallBrandCategorie[];
  /**
   * Brands most often named in answers mentioning the target.
   */
  overallBrands?: SeoLlmTopBrandsOverallBrand[];
  /**
   * Domains most often cited as sources in answers mentioning the target.
   */
  overallCitedDomains?: SeoLlmTopBrandsOverallCitedDomain[];
  /**
   * Mentions of the target, by language.
   */
  overallLanguages?: SeoLlmTopBrandsOverallLanguage[];
  /**
   * Mentions of the target, by location.
   */
  overallLocations?: SeoLlmTopBrandsOverallLocation[];
  /**
   * Mentions of the target, by AI surface.
   */
  overallPlatforms?: SeoLlmTopBrandsOverallPlatform[];
  /**
   * Domains most often in the web results behind answers mentioning the target.
   */
  overallSearchResultDomains?: SeoLlmTopBrandsOverallSearchResultDomain[];
  /**
   * Total brands matching the request, before the limit. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  totalCount?: number;
}

/**
 * Input for SEO LLM Top Domains (seo.llm_top_domains).
 */
export interface SeoLlmTopDomainsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * How many entries each breakdown list (cited domains, brands, locations, and so on) carries.
   * Range: minimum 1, maximum 10.
   * Default: 5.
   */
  breakdownLimit?: number;
  /**
   * Only count AI answers that mention or cite this domain, without a protocol or leading www. Send one of domain, keyword or url.
   */
  domain?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * With url, also match every page under that address's path, for example every post under /marketing/. The url must then have no query string. Ignored without url.
   * Default: false.
   */
  includeSubpaths?: boolean;
  /**
   * Only count AI answers that contain this word or phrase. Send one of domain, keyword or url.
   */
  keyword?: string;
  /**
   * Language code to restrict answers to, for example en. Omit for every language.
   */
  language?: string;
  /**
   * Maximum number of domains to return. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 1000.
   * Default: 10.
   */
  limit?: number;
  /**
   * Location code to restrict answers to, for example 2840 for the United States. Omit for every location.
   */
  location?: number;
  /**
   * AI surface to count: google for Google AI Overviews, chat_gpt for ChatGPT. Omit for both.
   * One of: google, chat_gpt.
   */
  platform?: "google" | "chat_gpt";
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
   * Only count AI answers that cite this page, given as an absolute address such as https://blog.hubspot.com/marketing/. Matches that exact page unless includeSubpaths is true. Send one of domain, keyword or url.
   */
  url?: string;
}

export interface SeoLlmTopDomainsDomain {
  /**
   * Estimated monthly AI search volume of those answers. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  aiSearchVolume?: number;
  /**
   * Categories of the brands named in answers mentioning this domain.
   */
  brandCategories?: SeoLlmTopDomainsBrandCategorie[];
  /**
   * Brands most often named in answers mentioning this domain.
   */
  brands?: SeoLlmTopDomainsBrand[];
  /**
   * Domains most often cited as sources in answers mentioning this domain.
   */
  citedDomains?: SeoLlmTopDomainsCitedDomain[];
  /**
   * Cited domain. Populated whenever the provider has data for the entity.
   */
  domain: string;
  /**
   * Mentions of this domain, by language.
   */
  languages?: SeoLlmTopDomainsLanguage[];
  /**
   * Mentions of this domain, by location.
   */
  locations?: SeoLlmTopDomainsLocation[];
  /**
   * AI answers that mention this domain. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  mentions?: number;
  /**
   * Mentions of this domain, by AI surface.
   */
  platforms?: SeoLlmTopDomainsPlatform[];
  /**
   * Domains most often in the web results behind answers mentioning this domain.
   */
  searchResultDomains?: SeoLlmTopDomainsSearchResultDomain[];
  [extra: string]: unknown;
}

export interface SeoLlmTopDomainsBrandCategorie {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Category of the named brand.
   */
  category: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopDomainsBrand {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Brand named in the answer.
   */
  brand: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopDomainsCitedDomain {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Domain cited as a source.
   */
  domain: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopDomainsLanguage {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Language code.
   */
  language: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopDomainsLocation {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Location code, for example 2840 for the United States.
   */
  location: number;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopDomainsPlatform {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  /**
   * AI surface: google (AI Overviews) or chat_gpt.
   */
  platform: string;
  [extra: string]: unknown;
}

export interface SeoLlmTopDomainsSearchResultDomain {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Domain in the web results the AI consulted.
   */
  domain: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopDomainsOverallBrandCategorie {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Category of the named brand.
   */
  category: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopDomainsOverallBrand {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Brand named in the answer.
   */
  brand: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopDomainsOverallCitedDomain {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Domain cited as a source.
   */
  domain: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopDomainsOverallLanguage {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Language code.
   */
  language: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopDomainsOverallLocation {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Location code, for example 2840 for the United States.
   */
  location: number;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopDomainsOverallPlatform {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  /**
   * AI surface: google (AI Overviews) or chat_gpt.
   */
  platform: string;
  [extra: string]: unknown;
}

export interface SeoLlmTopDomainsOverallSearchResultDomain {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Domain in the web results the AI consulted.
   */
  domain: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO LLM Top Domains (seo.llm_top_domains).
 */
export interface SeoLlmTopDomainsData {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Domains cited in matching AI answers, most mentioned first. Populated whenever the provider has data for the entity.
   */
  domains: SeoLlmTopDomainsDomain[];
  /**
   * AI answers matching the request.
   */
  mentions?: number;
  /**
   * Categories of the brands named in answers mentioning the target.
   */
  overallBrandCategories?: SeoLlmTopDomainsOverallBrandCategorie[];
  /**
   * Brands most often named in answers mentioning the target.
   */
  overallBrands?: SeoLlmTopDomainsOverallBrand[];
  /**
   * Domains most often cited as sources in answers mentioning the target.
   */
  overallCitedDomains?: SeoLlmTopDomainsOverallCitedDomain[];
  /**
   * Mentions of the target, by language.
   */
  overallLanguages?: SeoLlmTopDomainsOverallLanguage[];
  /**
   * Mentions of the target, by location.
   */
  overallLocations?: SeoLlmTopDomainsOverallLocation[];
  /**
   * Mentions of the target, by AI surface.
   */
  overallPlatforms?: SeoLlmTopDomainsOverallPlatform[];
  /**
   * Domains most often in the web results behind answers mentioning the target.
   */
  overallSearchResultDomains?: SeoLlmTopDomainsOverallSearchResultDomain[];
  /**
   * Total domains matching the request, before the limit. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  totalCount?: number;
}

/**
 * Input for SEO LLM Top Pages (seo.llm_top_pages).
 */
export interface SeoLlmTopPagesInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * How many entries each breakdown list (cited domains, brands, locations, and so on) carries.
   * Range: minimum 1, maximum 10.
   * Default: 5.
   */
  breakdownLimit?: number;
  /**
   * Only count AI answers that mention or cite this domain, without a protocol or leading www. Send one of domain, keyword or url.
   */
  domain?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * With url, also match every page under that address's path, for example every post under /marketing/. The url must then have no query string. Ignored without url.
   * Default: false.
   */
  includeSubpaths?: boolean;
  /**
   * Only count AI answers that contain this word or phrase. Send one of domain, keyword or url.
   */
  keyword?: string;
  /**
   * Language code to restrict answers to, for example en. Omit for every language.
   */
  language?: string;
  /**
   * Maximum number of pages to return. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 1000.
   * Default: 10.
   */
  limit?: number;
  /**
   * Location code to restrict answers to, for example 2840 for the United States. Omit for every location.
   */
  location?: number;
  /**
   * AI surface to count: google for Google AI Overviews, chat_gpt for ChatGPT. Omit for both.
   * One of: google, chat_gpt.
   */
  platform?: "google" | "chat_gpt";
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
   * Only count AI answers that cite this page, given as an absolute address such as https://blog.hubspot.com/marketing/. Matches that exact page unless includeSubpaths is true. Send one of domain, keyword or url.
   */
  url?: string;
}

export interface SeoLlmTopPagesOverallBrandCategorie {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Category of the named brand.
   */
  category: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopPagesOverallBrand {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Brand named in the answer.
   */
  brand: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopPagesOverallCitedDomain {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Domain cited as a source.
   */
  domain: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopPagesOverallLanguage {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Language code.
   */
  language: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopPagesOverallLocation {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Location code, for example 2840 for the United States.
   */
  location: number;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopPagesOverallPlatform {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  /**
   * AI surface: google (AI Overviews) or chat_gpt.
   */
  platform: string;
  [extra: string]: unknown;
}

export interface SeoLlmTopPagesOverallSearchResultDomain {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Domain in the web results the AI consulted.
   */
  domain: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopPagesPage {
  /**
   * Estimated monthly AI search volume of those answers. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  aiSearchVolume?: number;
  /**
   * Categories of the brands named in answers mentioning this page.
   */
  brandCategories?: SeoLlmTopPagesBrandCategorie[];
  /**
   * Brands most often named in answers mentioning this page.
   */
  brands?: SeoLlmTopPagesBrand[];
  /**
   * Domains most often cited as sources in answers mentioning this page.
   */
  citedDomains?: SeoLlmTopPagesCitedDomain[];
  /**
   * Mentions of this page, by language.
   */
  languages?: SeoLlmTopPagesLanguage[];
  /**
   * Mentions of this page, by location.
   */
  locations?: SeoLlmTopPagesLocation[];
  /**
   * AI answers that mention this page. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  mentions?: number;
  /**
   * Cited page URL. Populated whenever the provider has data for the entity.
   */
  page: string;
  /**
   * Mentions of this page, by AI surface.
   */
  platforms?: SeoLlmTopPagesPlatform[];
  /**
   * Domains most often in the web results behind answers mentioning this page.
   */
  searchResultDomains?: SeoLlmTopPagesSearchResultDomain[];
  [extra: string]: unknown;
}

export interface SeoLlmTopPagesBrandCategorie {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Category of the named brand.
   */
  category: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopPagesBrand {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Brand named in the answer.
   */
  brand: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopPagesCitedDomain {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Domain cited as a source.
   */
  domain: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopPagesLanguage {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Language code.
   */
  language: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopPagesLocation {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Location code, for example 2840 for the United States.
   */
  location: number;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

export interface SeoLlmTopPagesPlatform {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  /**
   * AI surface: google (AI Overviews) or chat_gpt.
   */
  platform: string;
  [extra: string]: unknown;
}

export interface SeoLlmTopPagesSearchResultDomain {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * Domain in the web results the AI consulted.
   */
  domain: string;
  /**
   * AI answers counted in this group.
   */
  mentions?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO LLM Top Pages (seo.llm_top_pages).
 */
export interface SeoLlmTopPagesData {
  /**
   * Estimated monthly AI search volume of those answers.
   */
  aiSearchVolume?: number;
  /**
   * AI answers matching the request.
   */
  mentions?: number;
  /**
   * Categories of the brands named in answers mentioning the target.
   */
  overallBrandCategories?: SeoLlmTopPagesOverallBrandCategorie[];
  /**
   * Brands most often named in answers mentioning the target.
   */
  overallBrands?: SeoLlmTopPagesOverallBrand[];
  /**
   * Domains most often cited as sources in answers mentioning the target.
   */
  overallCitedDomains?: SeoLlmTopPagesOverallCitedDomain[];
  /**
   * Mentions of the target, by language.
   */
  overallLanguages?: SeoLlmTopPagesOverallLanguage[];
  /**
   * Mentions of the target, by location.
   */
  overallLocations?: SeoLlmTopPagesOverallLocation[];
  /**
   * Mentions of the target, by AI surface.
   */
  overallPlatforms?: SeoLlmTopPagesOverallPlatform[];
  /**
   * Domains most often in the web results behind answers mentioning the target.
   */
  overallSearchResultDomains?: SeoLlmTopPagesOverallSearchResultDomain[];
  /**
   * Pages cited in matching AI answers, most mentioned first. Populated whenever the provider has data for the entity.
   */
  pages: SeoLlmTopPagesPage[];
  /**
   * Total pages matching the request, before the limit. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  totalCount?: number;
}

/**
 * Input for Google Local Pack (seo.local_pack).
 */
export interface SeoLocalPackInput {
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
   * Search keyword, for example coffee shop or plumber.
   */
  keyword: string;
  /**
   * Language code for the search results.
   * Default: en.
   */
  language?: string;
  /**
   * Maximum number of local pack businesses to return. Google usually shows three. Billing is flat per request.
   * Range: minimum 1, maximum 100.
   */
  limit?: number;
  /**
   * Location to search from, formatted like City,Region,Country; for example, New York,New York,United States.
   */
  location: string;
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
   * Optional; omit it and routing is unchanged, with the cheapest source serving. Name the output fields this request must be able to return, for example `address` or `cid`, and it is served only by a source that returns every one of them. Fields you do not name are still returned whenever the serving source has them. This can raise your price: when the cheapest source cannot return a named field, a dearer source serves, and you are quoted and charged its price. A named field can still be absent on a business that genuinely lacks it. Naming a combination that no single source returns together is refused as invalid input, with no charge.
   */
  requireFields?: (
    | "address"
    | "bookingUrl"
    | "category"
    | "cid"
    | "description"
    | "directionsUrl"
    | "hours"
    | "image"
    | "knowledgeGraphId"
    | "priceLevel"
    | "rankGroup"
    | (string & {})
  )[];
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface SeoLocalPackPlace {
  /**
   * The address line Google shows for the business in the pack. For a business that serves an area rather than a storefront, Google shows years in business and the city here instead.
   */
  address?: string;
  /**
   * Booking link Google shows for the business, when it has one. The query string carries the booking session, so it is kept.
   */
  bookingUrl?: string;
  /**
   * Business category Google shows, such as Coffee shop or Plumber.
   */
  category?: string;
  /**
   * Google customer id (CID) of the business listing.
   */
  cid?: string;
  /**
   * The text Google prints under the business name in the pack. Usually it is every line: the street address or years in business, opening hours, and a review quote. On some responses it is only the review quote, with the address and hours in their own fields.
   */
  description?: string;
  /**
   * Google Maps directions link to the business, with tracking query parameters removed.
   */
  directionsUrl?: string;
  /**
   * Host name of the business website, such as www.example.com. Absent when url is a Google redirect link.
   */
  domain?: string;
  /**
   * Opening hours text Google shows, such as Open 24 hours or Closed - Opens 7 AM.
   */
  hours?: string;
  /**
   * Thumbnail photo URL Google shows for the business.
   */
  image?: string;
  /**
   * Google Knowledge Graph id of the business, such as /g/11vb1r7rlr.
   */
  knowledgeGraphId?: string;
  /**
   * Business name. Populated whenever the provider has data for the entity.
   */
  name: string;
  /**
   * Business phone number, when Google shows one, as Google prints it: national format such as (512) 890-2933 or international format such as +1 512-890-2933.
   */
  phone?: string;
  /**
   * One-based position of the business in the local pack, counting only unpaid listings. Populated whenever the provider has data for the entity.
   */
  position: number;
  /**
   * Price range Google shows for the business, such as $10-20.
   */
  priceLevel?: string;
  /**
   * Position of the business among every element of the Google results page, counting from the top.
   */
  rankAbsolute?: number;
  /**
   * Position Google gives the business inside the local pack, counting sponsored listings, so it can be higher than position when an ad sits above it.
   */
  rankGroup?: number;
  /**
   * Average Google star rating out of 5. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  rating?: number;
  /**
   * Number of Google reviews behind the rating. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  reviewsCount?: number;
  /**
   * Business website URL, when listed, with tracking query parameters removed. When Google gives the website only as its own redirect link and the link cannot be followed at request time, this is that working https://www.google.com/goto link instead.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of Google Local Pack (seo.local_pack).
 */
export interface SeoLocalPackData {
  /**
   * Businesses in the Google local pack, in the order Google shows them. Populated whenever the provider has data for the entity.
   */
  places: SeoLocalPackPlace[];
}

/**
 * Input for SEO Ranked Keywords (seo.ranked_keywords).
 */
export interface SeoRankedKeywordsInput {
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
   * Language code for SEO ranking metrics.
   * Default: en.
   */
  language?: string;
  /**
   * Maximum number of ranked keywords to return. 1,000 is the per-call maximum; use offset to fetch more. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 1000.
   * Default: 10.
   */
  limit?: number;
  /**
   * Location code for SEO ranking metrics. The default is the United States.
   * Default: 2840.
   */
  location?: number;
  /**
   * Number of ranked keywords to skip in the chosen sort order. To fetch the next page, set offset to the previous offset plus limit, and keep the same orderBy, location, and language across pages. You are billed only for the keywords returned.
   * Range: minimum 0.
   * Default: 0.
   */
  offset?: number;
  /**
   * Sort order for the returned ranked keywords: by SERP position (ascending for best rankings first), search volume, or estimated traffic value (etv). Omit for the default order.
   * One of: position_asc, position_desc, volume_desc, etv_desc.
   */
  orderBy?: "position_asc" | "position_desc" | "volume_desc" | "etv_desc";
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
   * Domain to analyze, without a protocol or leading www.
   */
  target: string;
}

export interface SeoRankedKeywordsRankedKeyword {
  /**
   * Paid-search competition level for the keyword (LOW, MEDIUM, HIGH).
   */
  competition?: string;
  /**
   * Average paid-search cost per click in USD.
   */
  cpc?: number;
  /**
   * Search-result snippet of the ranking page.
   */
  description?: string;
  /**
   * Domain of the ranking page.
   */
  domain?: string;
  /**
   * Estimated organic search traffic for the ranking URL.
   */
  etv?: number;
  /**
   * Keyword phrase the domain ranks for. Populated whenever the provider has data for the entity.
   */
  keyword: string;
  /**
   * Estimated organic ranking difficulty on a 0-100 scale.
   */
  keywordDifficulty?: number;
  /**
   * Absolute organic ranking position for the keyword. Populated whenever the provider has data for the entity.
   */
  rankAbsolute: number;
  /**
   * Grouped organic ranking position for the keyword. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  rankGroup?: number;
  /**
   * Primary SEO search intent for the keyword.
   */
  searchIntent?: string;
  /**
   * Average monthly search volume for the keyword. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  searchVolume?: number;
  /**
   * Search-result title of the ranking page.
   */
  title?: string;
  /**
   * SERP element type the ranking appeared as (e.g. organic, featured_snippet).
   */
  type?: string;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  updatedUtc?: number;
  /**
   * Ranking URL for the domain.
   */
  url?: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Ranked Keywords (seo.ranked_keywords).
 */
export interface SeoRankedKeywordsData {
  /**
   * SEO ranked keyword records for the domain. Populated whenever the provider has data for the entity.
   */
  rankedKeywords: SeoRankedKeywordsRankedKeyword[];
}

/**
 * Input for SEO Referring Domains (seo.referring_domains).
 */
export interface SeoReferringDomainsInput {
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
   * Count links pointing at the target's subdomains as well as the target itself.
   * Default: true.
   */
  includeSubdomains?: boolean;
  /**
   * Maximum number of referring domains to return. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 1000.
   * Default: 10.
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
  /**
   * Domain, subdomain, or full page URL to analyze. Send a domain without a protocol or leading www.
   */
  target: string;
}

export interface SeoReferringDomainsReferringDomain {
  /**
   * Backlinks from this domain to the target. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  backlinks?: number;
  /**
   * Backlinks from this domain to target pages that no longer resolve.
   */
  brokenBacklinks?: number;
  /**
   * Target pages with an error status that this domain still links to.
   */
  brokenPages?: number;
  /**
   * Referring domain. Populated whenever the provider has data for the entity.
   */
  domain: string;
  /**
   * When a link from this domain was first seen. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  firstSeenUtc?: number;
  /**
   * Count of this domain's links to the target, by rel attribute (nofollow, sponsored, ugc, noopener, and so on).
   */
  linksByAttribute?: {};
  /**
   * Count of this domain's links to the target, by country code of the linking domain. An empty key means the country is unknown.
   */
  linksByCountry?: {};
  /**
   * Count of this domain's links to the target, by type of linking site (blogs, news, ecommerce, and so on).
   */
  linksByPlatformType?: {};
  /**
   * Count of this domain's links to the target, by the page section holding the link (article, footer, nav, and so on). An empty key means no section was detected.
   */
  linksBySemanticLocation?: {};
  /**
   * Count of this domain's links to the target, by top-level domain of the linking page.
   */
  linksByTld?: {};
  /**
   * Count of this domain's links to the target, by link type (anchor, image, redirect, canonical, alternate).
   */
  linksByType?: {};
  /**
   * When this domain's last link to the target was lost, if it was. UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  lostUtc?: number;
  /**
   * Authority rank of the referring domain on a 0-1000 scale. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  rank?: number;
  /**
   * Distinct domains linking to this referring domain.
   */
  referringDomains?: number;
  /**
   * Domains whose every link to this referring domain is nofollow.
   */
  referringDomainsNofollow?: number;
  /**
   * Distinct IP addresses among this domain's linking pages.
   */
  referringIps?: number;
  /**
   * Distinct registrable domains linking to this referring domain.
   */
  referringMainDomains?: number;
  /**
   * Registrable domains whose every link to this referring domain is nofollow.
   */
  referringMainDomainsNofollow?: number;
  /**
   * Pages on this domain linking to the target.
   */
  referringPages?: number;
  /**
   * Pages on this domain whose links to the target are all nofollow.
   */
  referringPagesNofollow?: number;
  /**
   * Distinct subnets among this domain's linking pages.
   */
  referringSubnets?: number;
  /**
   * Average spam score of this domain's backlinks on a 0-100 scale.
   */
  spamScore?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Referring Domains (seo.referring_domains).
 */
export interface SeoReferringDomainsData {
  /**
   * Domains linking to the target. Populated whenever the provider has data for the entity.
   */
  referringDomains: SeoReferringDomainsReferringDomain[];
  /**
   * Total referring domains, before the limit. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  totalCount?: number;
}

/**
 * Input for SEO Related Keywords (seo.related_keywords).
 */
export interface SeoRelatedKeywordsInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Depth of the related-keyword expansion (0-4). Higher depth explores a broader keyword tree; the number of returned results, and therefore the price, is still capped by limit.
   * Range: minimum 0, maximum 4.
   */
  depth?: number;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * Seed SEO keyword used to find related keywords.
   */
  keyword: string;
  /**
   * Language code for SEO metrics.
   * Default: en.
   */
  language?: string;
  /**
   * Maximum number of related keywords to return. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 1000.
   * Default: 5.
   */
  limit?: number;
  /**
   * Location code for SEO metrics. The default is the United States.
   * Default: 2840.
   */
  location?: number;
  /**
   * Sort order for the returned related keywords: by search volume, cost per click, or keyword difficulty, ascending or descending. Omit for the default order.
   * One of: volume_desc, volume_asc, cpc_desc, difficulty_asc, difficulty_desc.
   */
  orderBy?:
    | "volume_desc"
    | "volume_asc"
    | "cpc_desc"
    | "difficulty_asc"
    | "difficulty_desc";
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

export interface SeoRelatedKeywordsRelatedKeyword {
  /**
   * Upper bound of the estimated paid-search top-of-page bid in USD.
   */
  bidHigh?: number;
  /**
   * Lower bound of the estimated paid-search top-of-page bid in USD.
   */
  bidLow?: number;
  /**
   * Paid-search competition level for the related keyword. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  competition?: string;
  /**
   * Average paid-search cost per click in USD. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  cpc?: number;
  /**
   * Related-keyword graph depth from the seed keyword. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  depth?: number;
  /**
   * Related keyword phrase. Populated whenever the provider has data for the entity.
   */
  keyword: string;
  /**
   * Estimated organic ranking difficulty on a 0-100 scale. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  keywordDifficulty?: number;
  /**
   * Further keywords DataForSEO relates to this one.
   */
  keywords?: string[];
  /**
   * Monthly search-volume history for the keyword.
   */
  monthlySearches?: SeoRelatedKeywordsMonthlySearche[];
  /**
   * Primary SEO search intent for the related keyword. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  searchIntent?: string;
  /**
   * Average monthly search volume for the related keyword. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  searchVolume?: number;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  updatedUtc?: number;
  [extra: string]: unknown;
}

export interface SeoRelatedKeywordsMonthlySearche {
  /**
   * Calendar month number for the monthly search-volume record.
   */
  month?: number;
  /**
   * Search volume for the month.
   */
  searchVolume?: number;
  /**
   * Calendar year for the monthly search-volume record.
   */
  year?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Related Keywords (seo.related_keywords).
 */
export interface SeoRelatedKeywordsData {
  /**
   * SEO related keyword records. Populated whenever the provider has data for the entity.
   */
  relatedKeywords: SeoRelatedKeywordsRelatedKeyword[];
}

/**
 * Input for SEO Search Intent (seo.search_intent).
 */
export interface SeoSearchIntentInput {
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
   * SEO keywords to classify by search intent.
   */
  keywords: string[];
  /**
   * Language code of the keywords, for example en. Search intent is classified by one multilingual model, so this no longer changes the result: keywords in different languages can be classified together in one call.
   * Default: en.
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
}

export interface SeoSearchIntentIntent {
  /**
   * Primary SEO search intent for the keyword. Populated whenever the provider has data for the entity.
   */
  intent: string;
  /**
   * Keyword phrase. Populated whenever the provider has data for the entity.
   */
  keyword: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Search Intent (seo.search_intent).
 */
export interface SeoSearchIntentData {
  /**
   * SEO keyword search intent records. Populated whenever the provider has data for the entity.
   */
  intents: SeoSearchIntentIntent[];
}

/**
 * Input for SEO Search Volume (seo.search_volume).
 */
export interface SeoSearchVolumeInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Start of the historical monthly-searches window, formatted YYYY-MM-DD. Cannot be more than four years before today. Omit for the default trailing window.
   */
  dateFrom?: string;
  /**
   * End of the historical monthly-searches window, formatted YYYY-MM-DD. Omit for the default trailing window.
   */
  dateTo?: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * SEO keyword phrases to retrieve search-volume metrics for.
   */
  keywords: string[];
  /**
   * Language code for SEO search-volume metrics.
   * Default: en.
   */
  language?: string;
  /**
   * Location code for SEO search-volume metrics. The default is the United States.
   * Default: 2840.
   */
  location?: number;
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
   * When true, include Google search-partner network volume in the reported numbers; when false (the default), count Google search only.
   */
  searchPartners?: boolean;
  /**
   * Optional and experimental: its behavior may change. We recommend leaving it out and letting automatic routing choose: routing usually serves the cheapest source, uses cheaper sources as they are added, and fails over to another source when one fails, so your requests are not tied to the uptime of one source. To control cost, set a price ceiling instead: on requests paid from your AnyAPI wallet, the `max_cost_usd` REST query parameter or MCP `run_api` argument skips any source that would charge more, and refuses the request with no charge if none is left. Avoid pinning a single source, especially with `allowFallbacks` false: when that source has an outage your requests fail while others are served. If you send it, list source ids from this endpoint's `lanes[].source.id` in /catalog or /apis; they are tried first in the order given, then the others, unless `allowFallbacks` is false. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the sources that may serve. An id that does not serve this endpoint is rejected as invalid input with no charge; a listed source that is not serving right now is skipped and another source serves, or, with `allowFallbacks` false, the request is refused with no charge. On a paginated walk, later pages must include the source that served page one, or omit `source`, unless no listed source is serving right now.
   */
  source?: string[];
}

export interface SeoSearchVolumeKeyword {
  /**
   * Upper bound of the estimated paid-search top-of-page bid in USD.
   */
  bidHigh?: number;
  /**
   * Lower bound of the estimated paid-search top-of-page bid in USD.
   */
  bidLow?: number;
  /**
   * Paid-search competition level for the keyword. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  competition?: string;
  /**
   * Paid-search competition index for the keyword.
   */
  competitionIndex?: number;
  /**
   * Average paid-search cost per click in USD. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  cpc?: number;
  /**
   * Keyword phrase. Populated whenever the provider has data for the entity.
   */
  keyword: string;
  /**
   * Monthly search-volume history for the keyword.
   */
  monthlySearches?: SeoSearchVolumeMonthlySearche[];
  /**
   * Average monthly search volume for the keyword. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  searchVolume?: number;
  [extra: string]: unknown;
}

export interface SeoSearchVolumeMonthlySearche {
  /**
   * Calendar month number for the monthly search-volume record.
   */
  month?: number;
  /**
   * Search volume for the month.
   */
  searchVolume?: number;
  /**
   * Calendar year for the monthly search-volume record.
   */
  year?: number;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Search Volume (seo.search_volume).
 */
export interface SeoSearchVolumeData {
  /**
   * SEO keyword search-volume records. Populated whenever the provider has data for the entity.
   */
  keywords: SeoSearchVolumeKeyword[];
}

/**
 * Input for SEO Top Pages (seo.top_pages).
 */
export interface SeoTopPagesInput {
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
   * Language code for search metrics.
   * Default: en.
   */
  language?: string;
  /**
   * Maximum number of pages to return. You are billed per returned result, so a lower limit costs less.
   * Range: minimum 1, maximum 1000.
   * Default: 10.
   */
  limit?: number;
  /**
   * Location code for search metrics. The default is the United States.
   * Default: 2840.
   */
  location?: number;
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
   * Count rankings the page holds now, rankings it has lost, or both.
   * One of: live, lost, all.
   * Default: live.
   */
  status?: "live" | "lost" | "all";
  /**
   * Domain to analyze, without a protocol or leading www.
   */
  target: string;
}

export interface SeoTopPagesPage {
  /**
   * Organic keywords that moved down since the previous update.
   */
  organicDown?: number;
  /**
   * Keywords the page ranks for in organic results. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  organicKeywords?: number;
  /**
   * Organic keywords no longer ranking since the previous update.
   */
  organicLost?: number;
  /**
   * Organic keywords newly ranking since the previous update.
   */
  organicNew?: number;
  /**
   * Organic keywords ranking the page at positions 1.
   */
  organicPos1?: number;
  /**
   * Organic keywords ranking the page at positions 11-20.
   */
  organicPos11To20?: number;
  /**
   * Organic keywords ranking the page at positions 21-30.
   */
  organicPos21To30?: number;
  /**
   * Organic keywords ranking the page at positions 2-3.
   */
  organicPos2To3?: number;
  /**
   * Organic keywords ranking the page at positions 31-40.
   */
  organicPos31To40?: number;
  /**
   * Organic keywords ranking the page at positions 41-50.
   */
  organicPos41To50?: number;
  /**
   * Organic keywords ranking the page at positions 4-10.
   */
  organicPos4To10?: number;
  /**
   * Organic keywords ranking the page at positions 51-60.
   */
  organicPos51To60?: number;
  /**
   * Organic keywords ranking the page at positions 61-70.
   */
  organicPos61To70?: number;
  /**
   * Organic keywords ranking the page at positions 71-80.
   */
  organicPos71To80?: number;
  /**
   * Organic keywords ranking the page at positions 81-90.
   */
  organicPos81To90?: number;
  /**
   * Organic keywords ranking the page at positions 91-100.
   */
  organicPos91To100?: number;
  /**
   * Estimated monthly organic traffic to the page. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  organicTraffic?: number;
  /**
   * Estimated monthly cost in USD of buying the page's organic traffic as ads.
   */
  organicTrafficCostUsd?: number;
  /**
   * Organic keywords that moved up since the previous update.
   */
  organicUp?: number;
  /**
   * Paid keywords that moved down since the previous update.
   */
  paidDown?: number;
  /**
   * Keywords the page ranks for in paid results.
   */
  paidKeywords?: number;
  /**
   * Paid keywords no longer ranking since the previous update.
   */
  paidLost?: number;
  /**
   * Paid keywords newly ranking since the previous update.
   */
  paidNew?: number;
  /**
   * Paid keywords ranking the page at positions 1.
   */
  paidPos1?: number;
  /**
   * Paid keywords ranking the page at positions 11-20.
   */
  paidPos11To20?: number;
  /**
   * Paid keywords ranking the page at positions 21-30.
   */
  paidPos21To30?: number;
  /**
   * Paid keywords ranking the page at positions 2-3.
   */
  paidPos2To3?: number;
  /**
   * Paid keywords ranking the page at positions 31-40.
   */
  paidPos31To40?: number;
  /**
   * Paid keywords ranking the page at positions 41-50.
   */
  paidPos41To50?: number;
  /**
   * Paid keywords ranking the page at positions 4-10.
   */
  paidPos4To10?: number;
  /**
   * Paid keywords ranking the page at positions 51-60.
   */
  paidPos51To60?: number;
  /**
   * Paid keywords ranking the page at positions 61-70.
   */
  paidPos61To70?: number;
  /**
   * Paid keywords ranking the page at positions 71-80.
   */
  paidPos71To80?: number;
  /**
   * Paid keywords ranking the page at positions 81-90.
   */
  paidPos81To90?: number;
  /**
   * Paid keywords ranking the page at positions 91-100.
   */
  paidPos91To100?: number;
  /**
   * Estimated monthly paid traffic to the page.
   */
  paidTraffic?: number;
  /**
   * Estimated monthly cost in USD of buying the page's paid traffic as ads.
   */
  paidTrafficCostUsd?: number;
  /**
   * Paid keywords that moved up since the previous update.
   */
  paidUp?: number;
  /**
   * Page URL. Populated whenever the provider has data for the entity.
   */
  url: string;
  [extra: string]: unknown;
}

/**
 * The `data` payload of SEO Top Pages (seo.top_pages).
 */
export interface SeoTopPagesData {
  /**
   * Pages of the domain ranked by organic search traffic. Populated whenever the provider has data for the entity.
   */
  pages: SeoTopPagesPage[];
  /**
   * Total ranking pages, before the limit. Populated whenever the provider has data for the entity.
   * Present whenever the upstream returns this record.
   */
  totalCount?: number;
}

/**
 * Typed methods for the seo platform. Attached to the AnyAPI client as
 * `client.seo`.
 */
export class SeoNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * SEO Backlink Anchors
   *
   * Get AnyAPI SEO anchor texts of the backlinks pointing at a domain or URL, each with backlink and referring domain counts, authority rank, and spam score as normalized JSON.
   *
   * @example
   * const res = await client.seo.backlinkAnchors({ target: "ahrefs.com", limit: 10 });
   */
  backlinkAnchors(
    input: SeoBacklinkAnchorsInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoBacklinkAnchorsData>> {
    return this._core.run("seo.backlink_anchors", input, options);
  }

  /**
   * SEO Backlink Competitors
   *
   * Find the domains that share the most backlinks with a domain or URL, each with its authority rank and shared backlink count as normalized JSON.
   *
   * @example
   * const res = await client.seo.backlinkCompetitors({ target: "ahrefs.com", limit: 10 });
   */
  backlinkCompetitors(
    input: SeoBacklinkCompetitorsInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoBacklinkCompetitorsData>> {
    return this._core.run("seo.backlink_competitors", input, options);
  }

  /**
   * SEO Backlinks
   *
   * Get AnyAPI SEO backlinks for a domain or URL, each with the linking page, anchor text, dofollow flag, authority rank, spam score, and first and last seen dates as normalized JSON.
   *
   * @example
   * const res = await client.seo.backlinks({ target: "ahrefs.com", limit: 10 });
   */
  backlinks(
    input: SeoBacklinksInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoBacklinksData>> {
    return this._core.run("seo.backlinks", input, options);
  }

  /**
   * SEO Backlinks Summary
   *
   * Get AnyAPI SEO backlink profile totals for a domain or URL: backlinks, referring domains, authority rank, spam score, and broken links as normalized JSON.
   *
   * @example
   * const res = await client.seo.backlinksSummary({ target: "ahrefs.com" });
   */
  backlinksSummary(
    input: SeoBacklinksSummaryInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoBacklinksSummaryData>> {
    return this._core.run("seo.backlinks_summary", input, options);
  }

  /**
   * SEO Competitor Domains
   *
   * Get AnyAPI SEO competitor domains for a target domain with shared keyword counts and organic metrics as normalized JSON.
   *
   * @example
   * const res = await client.seo.competitorsDomain({ target: "github.com", language: "en", limit: 10, location: 2840 });
   */
  competitorsDomain(
    input: SeoCompetitorsDomainInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoCompetitorsDomainData>> {
    return this._core.run("seo.competitors_domain", input, options);
  }

  /**
   * SEO Domain Intersection
   *
   * Get AnyAPI SEO keyword overlap for two domains with each domain's rankings, URLs, volume, CPC, and difficulty as normalized JSON.
   *
   * @example
   * const res = await client.seo.domainIntersection({ target1: "github.com", target2: "gitlab.com", language: "en", limit: 10, location: 2840 });
   */
  domainIntersection(
    input: SeoDomainIntersectionInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoDomainIntersectionData>> {
    return this._core.run("seo.domain_intersection", input, options);
  }

  /**
   * SEO Domain Pages
   *
   * Get AnyAPI SEO pages of a domain with their backlink profile (rank, backlinks, referring domains) and on-page data (title, headings, word count, status, technologies) as normalized JSON.
   *
   * @example
   * const res = await client.seo.domainPages({ target: "ahrefs.com", limit: 10 });
   */
  domainPages(
    input: SeoDomainPagesInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoDomainPagesData>> {
    return this._core.run("seo.domain_pages", input, options);
  }

  /**
   * SEO Domain Rank Overview
   *
   * Get AnyAPI SEO domain ranking, organic traffic, and paid traffic metrics as normalized JSON.
   *
   * @example
   * const res = await client.seo.domainRankOverview({ target: "ahrefs.com", language: "en", location: 2840 });
   */
  domainRankOverview(
    input: SeoDomainRankOverviewInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoDomainRankOverviewData>> {
    return this._core.run("seo.domain_rank_overview", input, options);
  }

  /**
   * SEO Domain Technologies
   *
   * Detect the technology stack a website runs: CMS, analytics, marketing, hosting, and security, plus contacts and social profiles as normalized JSON.
   *
   * @example
   * const res = await client.seo.domainTechnologies({ domain: "hubspot.com" });
   */
  domainTechnologies(
    input: SeoDomainTechnologiesInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoDomainTechnologiesData>> {
    return this._core.run("seo.domain_technologies", input, options);
  }

  /**
   * SEO Domains By Technology
   *
   * Find websites running a given technology, category, or on-page term: domain, rank, detected stack, contacts, and social profiles as normalized JSON.
   *
   * @example
   * const res = await client.seo.domainsByTechnology({ keyword: "highlevel", limit: 10, orderBy: "rank_desc" });
   */
  domainsByTechnology(
    input: SeoDomainsByTechnologyInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoDomainsByTechnologyData>> {
    return this._core.run("seo.domains_by_technology", input, options);
  }

  /**
   * Iterate every result of SEO Domains By Technology across pages.
   *
   * Yields items directly; call `.pages()` on the return value to walk whole
   * result pages instead (each carries its own costUsd).
   */
  iterDomainsByTechnology(
    input: SeoDomainsByTechnologyInput,
    options?: RequestOptions,
  ): Paginator<
    SeoDomainsByTechnologyDomain,
    RunResult<SeoDomainsByTechnologyData>
  > {
    return paginate<
      SeoDomainsByTechnologyDomain,
      RunResult<SeoDomainsByTechnologyData>
    >(
      this._core,
      "seo.domains_by_technology",
      input as unknown as Record<string, unknown>,
      "domains",
      false,
      options,
    );
  }

  /**
   * SEO Keyword Difficulty
   *
   * Get AnyAPI SEO keyword difficulty scores for one or more keywords as normalized JSON.
   *
   * @example
   * const res = await client.seo.keywordDifficulty({ keywords: ["seo tools"], language: "en", location: 2840 });
   */
  keywordDifficulty(
    input: SeoKeywordDifficultyInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoKeywordDifficultyData>> {
    return this._core.run("seo.keyword_difficulty", input, options);
  }

  /**
   * SEO Keyword Ideas
   *
   * Find AnyAPI SEO keyword ideas from seed terms with volume, CPC, competition, difficulty, and intent as normalized JSON. Ideas are broad: they come from the product and service categories of the seeds, so many will not contain the seed words. For ideas that contain the seed phrase use seo.keyword_suggestions with exactMatch set to true; for Google's related searches use seo.related_keywords.
   *
   * @example
   * const res = await client.seo.keywordIdeas({ keywords: ["project management software"], language: "en", limit: 5, location: 2840 });
   */
  keywordIdeas(
    input: SeoKeywordIdeasInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoKeywordIdeasData>> {
    return this._core.run("seo.keyword_ideas", input, options);
  }

  /**
   * SEO Keyword Overview
   *
   * Get AnyAPI SEO keyword metrics including search volume, CPC, competition, difficulty, and search intent as normalized JSON.
   *
   * @example
   * const res = await client.seo.keywordOverview({ keywords: ["project management software"], language: "en", location: 2840 });
   */
  keywordOverview(
    input: SeoKeywordOverviewInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoKeywordOverviewData>> {
    return this._core.run("seo.keyword_overview", input, options);
  }

  /**
   * SEO Keyword Suggestions
   *
   * Find AnyAPI SEO keyword suggestions from a seed term with volume, CPC, competition, difficulty, and intent as normalized JSON.
   *
   * @example
   * const res = await client.seo.keywordSuggestions({ keyword: "project management software", language: "en", limit: 5, location: 2840 });
   */
  keywordSuggestions(
    input: SeoKeywordSuggestionsInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoKeywordSuggestionsData>> {
    return this._core.run("seo.keyword_suggestions", input, options);
  }

  /**
   * SEO LLM Mentions
   *
   * Find AI answers that mention a domain or keyword, or cite a page or a whole site section, from Google AI Overviews or ChatGPT, each with the question asked, the answer, its cited sources, and AI search volume as normalized JSON.
   *
   * @example
   * const res = await client.seo.llmMentions({ domain: "ahrefs.com", limit: 5, platform: "google" });
   */
  llmMentions(
    input: SeoLlmMentionsInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoLlmMentionsData>> {
    return this._core.run("seo.llm_mentions", input, options);
  }

  /**
   * SEO LLM Top Brands
   *
   * Rank the brands ChatGPT names most often in answers about a keyword, a domain, a page, or a whole site section, each with mention count, AI search volume, and the sources and categories behind them as normalized JSON.
   *
   * @example
   * const res = await client.seo.llmTopBrands({ keyword: "seo tools", limit: 5 });
   */
  llmTopBrands(
    input: SeoLlmTopBrandsInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoLlmTopBrandsData>> {
    return this._core.run("seo.llm_top_brands", input, options);
  }

  /**
   * SEO LLM Top Domains
   *
   * Rank the domains Google AI Overviews and ChatGPT cite most often in answers about a keyword, a domain, a page, or a whole site section, each with mention count, AI search volume, and breakdowns by platform, location, and co-cited sources as normalized JSON.
   *
   * @example
   * const res = await client.seo.llmTopDomains({ keyword: "seo tools", limit: 5 });
   */
  llmTopDomains(
    input: SeoLlmTopDomainsInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoLlmTopDomainsData>> {
    return this._core.run("seo.llm_top_domains", input, options);
  }

  /**
   * SEO LLM Top Pages
   *
   * Rank the pages Google AI Overviews and ChatGPT cite most often in answers about a keyword, a domain, a page, or a whole site section, each with mention count, AI search volume, and breakdowns by platform, location, and co-cited sources as normalized JSON.
   *
   * @example
   * const res = await client.seo.llmTopPages({ keyword: "seo tools", limit: 5 });
   */
  llmTopPages(
    input: SeoLlmTopPagesInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoLlmTopPagesData>> {
    return this._core.run("seo.llm_top_pages", input, options);
  }

  /**
   * Google Local Pack
   *
   * Get the Google local pack for a keyword in a city: the short list of businesses Google shows in the map box on its normal search results page, in pack order, with rating, review count, address, category, opening hours, phone, website, booking link, and Google listing ids. Sponsored listings are left out. For the full Google Maps results list, use maps.search.
   *
   * @example
   * const res = await client.seo.localPack({ keyword: "coffee shop", location: "New York,New York,United States", language: "en" });
   */
  localPack(
    input: SeoLocalPackInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoLocalPackData>> {
    return this._core.run("seo.local_pack", input, options);
  }

  /**
   * SEO Ranked Keywords
   *
   * Get AnyAPI SEO ranked keywords for a domain with rankings, traffic estimates, volume, CPC, difficulty, and intent as normalized JSON. One call returns up to 1,000 keywords; use offset to page further.
   *
   * @example
   * const res = await client.seo.rankedKeywords({ target: "github.com", language: "en", limit: 10, location: 2840 });
   */
  rankedKeywords(
    input: SeoRankedKeywordsInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoRankedKeywordsData>> {
    return this._core.run("seo.ranked_keywords", input, options);
  }

  /**
   * SEO Referring Domains
   *
   * Get AnyAPI SEO referring domains for a domain or URL, each with its backlink count, authority rank, spam score, and first seen date as normalized JSON.
   *
   * @example
   * const res = await client.seo.referringDomains({ target: "ahrefs.com", limit: 10 });
   */
  referringDomains(
    input: SeoReferringDomainsInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoReferringDomainsData>> {
    return this._core.run("seo.referring_domains", input, options);
  }

  /**
   * SEO Related Keywords
   *
   * Find AnyAPI SEO related keywords from a seed term with volume, CPC, competition, difficulty, and intent as normalized JSON.
   *
   * @example
   * const res = await client.seo.relatedKeywords({ keyword: "project management software", language: "en", limit: 5, location: 2840 });
   */
  relatedKeywords(
    input: SeoRelatedKeywordsInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoRelatedKeywordsData>> {
    return this._core.run("seo.related_keywords", input, options);
  }

  /**
   * SEO Search Intent
   *
   * Classify AnyAPI SEO keyword search intent as normalized JSON.
   *
   * @example
   * const res = await client.seo.searchIntent({ keywords: ["seo tools"], language: "en" });
   */
  searchIntent(
    input: SeoSearchIntentInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoSearchIntentData>> {
    return this._core.run("seo.search_intent", input, options);
  }

  /**
   * SEO Search Volume
   *
   * Get AnyAPI SEO keyword search volume, CPC, competition, bid estimates, and monthly history as normalized JSON.
   *
   * @example
   * const res = await client.seo.searchVolume({ keywords: ["seo tools"], language: "en", location: 2840 });
   */
  searchVolume(
    input: SeoSearchVolumeInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoSearchVolumeData>> {
    return this._core.run("seo.search_volume", input, options);
  }

  /**
   * SEO Top Pages
   *
   * Get AnyAPI SEO top pages of a domain by organic search, each with ranking keyword counts, estimated traffic and its ad value, and position distribution as normalized JSON.
   *
   * @example
   * const res = await client.seo.topPages({ target: "ahrefs.com", limit: 10 });
   */
  topPages(
    input: SeoTopPagesInput,
    options?: RequestOptions,
  ): Promise<RunResult<SeoTopPagesData>> {
    return this._core.run("seo.top_pages", input, options);
  }
}
