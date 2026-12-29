// Generated - do not edit. Regenerate with: pnpm generate

import type {
  ClientCore,
  RequestOptions,
  RunResult,
} from "../../core/index.js";

/**
 * Input for Email Verification - Allegrow (email_verification.allegrow).
 */
export interface EmailVerificationAllegrowInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Email address to validate.
   * Format: email.
   */
  email: string;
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
 * The `data` payload of Email Verification - Allegrow (email_verification.allegrow).
 */
export interface EmailVerificationAllegrowData {
  /**
   * The Allegrow dataset's own verdict field, returned verbatim as the source spells it (safe in the captured response). It duplicates status in the same response and is not remapped into the good/risky/bad vocabulary email.verify uses.
   */
  allegrowStatus?: string | null;
  /**
   * Email domain.
   */
  domain?: string | null;
  /**
   * Validated email address.
   * Format: email.
   */
  email: string | null;
  /**
   * Whether the domain accepts mail for arbitrary recipients.
   */
  isCatchAll?: boolean | null;
  /**
   * Whether the mailbox appears to be a role account.
   */
  isRoleAccount?: boolean | null;
  /**
   * Detected mail provider.
   */
  mxProvider?: string | null;
  /**
   * MX record hosts published by the email domain.
   */
  mxRecords?: string[] | null;
  /**
   * The source's own identifier for this validation, surfaced so a result can be traced back to the record the source created.
   */
  providerRequestId?: string | null;
  /**
   * Deliverability verdict; negative verdicts are successful billable results.
   * One of: safe, do_not_mail_abuse, some_risk, block_bounce_risk, dead_email, spamtrap, more_time_required, missing_email, null.
   */
  status:
    | "safe"
    | "do_not_mail_abuse"
    | "some_risk"
    | "block_bounce_risk"
    | "dead_email"
    | "spamtrap"
    | "more_time_required"
    | "missing_email"
    | "null"
    | (string & {})
    | null;
  /**
   * More specific validation result when available.
   */
  subStatus?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  validatedUtc?: number | null;
  [extra: string]: unknown;
}

/**
 * Input for Email Verification - BounceBan (email_verification.bounceban).
 */
export interface EmailVerificationBouncebanInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  disableCatchallVerify?: boolean;
  /**
   * Format: email.
   */
  email: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * One of: regular, deepverify.
   */
  mode?: "regular" | "deepverify";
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
 * The `data` payload of Email Verification - BounceBan (email_verification.bounceban).
 */
export interface EmailVerificationBouncebanData {
  email: string | null;
  isCatchAll?: boolean | null;
  isDisposable?: boolean | null;
  isFree?: boolean | null;
  isRole?: boolean | null;
  mode?: string | null;
  mxRecords?: string[] | null;
  reason?: string | null;
  /**
   * Deliverability verdict; negative verdicts are successful results.
   */
  result: string | null;
  score?: number | null;
  smtpProvider?: string | null;
  verifiedAt?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for Email Verification - Icypeas (email_verification.icypeas).
 */
export interface EmailVerificationIcypeasInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Format: email.
   */
  email: string;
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
 * The `data` payload of Email Verification - Icypeas (email_verification.icypeas).
 */
export interface EmailVerificationIcypeasData {
  /**
   * Confidence rating for the address, returned verbatim as the source spells it (ultra_sure in the captured response). It is not remapped to another verdict vocabulary.
   */
  certainty?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  createdUtc?: number | null;
  /**
   * The verified email address as the source returned it.
   * Format: email.
   */
  email?: string | null;
  /**
   * First name carried by the source's scan record. Present only when that record holds identity data, which the verification path usually does not.
   */
  firstname?: string | null;
  /**
   * Full name carried by the source's scan record. Present only when that record holds identity data, which the verification path usually does not.
   */
  fullname?: string | null;
  /**
   * Gender carried by the source's scan record, returned verbatim. Present only when that record holds identity data, which the verification path usually does not; the source's UNKNOWN sentinel is reported as absent.
   */
  gender?: string | null;
  /**
   * Last name carried by the source's scan record. Present only when that record holds identity data, which the verification path usually does not.
   */
  lastname?: string | null;
  /**
   * LinkedIn profile URL carried by the source's scan record. Present only when that record holds identity data, which the verification path usually does not.
   */
  linkedinUrl?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time). Multiply by 1000 for a JS Date in milliseconds.
   */
  modifiedUtc?: number | null;
  /**
   * Mail provider detected from the address domain's MX records.
   */
  mxProvider?: string | null;
  /**
   * MX record hosts published by the address domain.
   */
  mxRecords?: string[] | null;
  /**
   * Phone numbers carried by the source's scan record, passed through in whatever shape the source returns them. Empty in the captured response and absent when the source holds none, so this field is not type-constrained.
   */
  phones?: unknown;
  /**
   * SaaS services carried by the source's scan record, passed through in whatever shape the source returns them. Empty in the captured response and absent when the source holds none, so this field is not type-constrained.
   */
  saasServices?: unknown;
  /**
   * The source's own identifier for the scan record behind this verification, surfaced so a result can be traced back to it at the source.
   */
  scanId?: string | null;
  /**
   * The source's own label for the kind of scan record it created, returned verbatim (__icypeas__individual in the captured response). It is not a person's name.
   */
  scanName?: string | null;
  /**
   * Position the source assigned to this record within the scan it belongs to; 0 for a single-address verification.
   */
  scanOrder?: number | null;
  /**
   * The source's own identifier for the account that ran the scan.
   */
  scanUser?: string | null;
  /**
   * Scan outcome for the address, returned verbatim as the source spells it (FOUND in the captured response; the scan also reports NOT_FOUND). This is not the good/risky/bad vocabulary used by email.verify.
   */
  status: string | null;
  [extra: string]: unknown;
}

/**
 * Input for Email Verification - ZeroBounce (email_verification.zerobounce).
 */
export interface EmailVerificationZerobounceInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Email address to validate.
   * Format: email.
   */
  email: string;
  /**
   * Optional. Source ids to skip for this request, taken from this endpoint's `lanes[].source.id`. The cheapest remaining source serves. You are charged for the source that serves, plus any source tried before it that charged for its attempt, and never more than the most this endpoint can cost with the remaining sources. An id that does not serve this endpoint, or that is also in `source`, is rejected as invalid input with no charge; skipping every source is rejected the same way.
   */
  ignoreSources?: string[];
  /**
   * IP address the address signed up from. ZeroBounce uses it to add the geographic fields to the answer.
   */
  ipAddress?: string;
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
 * The `data` payload of Email Verification - ZeroBounce (email_verification.zerobounce).
 */
export interface EmailVerificationZerobounceData {
  /**
   * Local part of the address, before the @.
   */
  account?: string | null;
  /**
   * True when the domain accepts mail to any local part, so no address on it can be individually confirmed.
   */
  catchallDomain?: boolean | null;
  /**
   * City from the supplied signup IP.
   */
  city?: string | null;
  /**
   * Country from the supplied signup IP.
   */
  country?: string | null;
  /**
   * Corrected address when ZeroBounce spots a likely typo.
   */
  didYouMean?: string | null;
  /**
   * Domain part of the address.
   */
  domain?: string | null;
  /**
   * How long the domain has been registered, in days.
   */
  domainAgeDays?: number | null;
  /**
   * The address that was validated.
   */
  email: string | null;
  /**
   * First name ZeroBounce associates with the address.
   */
  firstName?: string | null;
  /**
   * True for a free consumer mailbox such as gmail.com.
   */
  freeEmail?: boolean | null;
  /**
   * Gender ZeroBounce associates with the address.
   */
  gender?: string | null;
  /**
   * Last name ZeroBounce associates with the address.
   */
  lastName?: string | null;
  /**
   * True when the domain publishes MX records.
   */
  mxFound?: boolean | null;
  /**
   * The domain's primary MX host.
   */
  mxRecord?: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) ZeroBounce ran the check. Multiply by 1000 for a JS Date in milliseconds.
   */
  processedUtc?: number | null;
  /**
   * Region from the supplied signup IP.
   */
  region?: string | null;
  /**
   * Mailbox provider behind the domain, e.g. g-suite.
   */
  smtpProvider?: string | null;
  /**
   * Deliverability verdict: valid, invalid, catch-all, unknown, spamtrap, abuse or do_not_mail.
   */
  status: string | null;
  /**
   * Why that verdict was reached, e.g. mailbox_not_found, role_based, disposable.
   */
  subStatus?: string | null;
  /**
   * Postal code from the supplied signup IP.
   */
  zipcode?: string | null;
  [extra: string]: unknown;
}

/**
 * Input for Email Activity - ZeroBounce (email_verification.zerobounce_activity).
 */
export interface EmailVerificationZerobounceActivityInput {
  /**
   * Optional, default true. We recommend leaving it out. Setting it to false is experimental (its behavior may change) and ties the request to the sources listed in `source`: only they may serve, the request is refused with no charge if none of them can, and no other source rescues it when they fail. To control cost, set `max_cost_usd` instead: the REST query parameter or MCP `run_api` argument, on requests paid from your AnyAPI wallet. When true, the listed sources are tried first and any other source may serve after them, at the normal price.
   * Default: true.
   */
  allowFallbacks?: boolean;
  /**
   * Email address to check for activity.
   * Format: email.
   */
  email: string;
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
 * The `data` payload of Email Activity - ZeroBounce (email_verification.zerobounce_activity).
 */
export interface EmailVerificationZerobounceActivityData {
  /**
   * How recently the address was active, in days. ZeroBounce buckets this rather than giving an exact figure.
   */
  activeInDays?: number | null;
  /**
   * The address that was checked.
   */
  email: string | null;
  /**
   * UTC epoch timestamp in seconds (Unix time) ZeroBounce first saw activity from the address. Multiply by 1000 for a JS Date in milliseconds.
   */
  firstSeenUtc?: number | null;
  /**
   * True when ZeroBounce has seen engagement from this address.
   */
  hasActivity: boolean | null;
  [extra: string]: unknown;
}

/**
 * Typed methods for the email_verification platform. Attached to the AnyAPI client as
 * `client.emailVerification`.
 */
export class EmailVerificationNamespace {
  constructor(private readonly _core: ClientCore) {}

  /**
   * Email Verification - Allegrow
   *
   * Validate an email address and return its deliverability verdict and mailbox signals.
   *
   * @example
   * const res = await client.emailVerification.allegrow({ email: "tim@apollo.io" });
   */
  allegrow(
    input: EmailVerificationAllegrowInput,
    options?: RequestOptions,
  ): Promise<RunResult<EmailVerificationAllegrowData>> {
    return this._core.run("email_verification.allegrow", input, options);
  }

  /**
   * Email Verification - BounceBan
   *
   * Verify an email address, including catch-all handling. Completion uses the durable Request lifecycle; a negative verdict is a successful result.
   *
   * @example
   * const res = await client.emailVerification.bounceban({ email: "tim@apollo.io", mode: "regular" });
   */
  bounceban(
    input: EmailVerificationBouncebanInput,
    options?: RequestOptions,
  ): Promise<RunResult<EmailVerificationBouncebanData>> {
    return this._core.run("email_verification.bounceban", input, options);
  }

  /**
   * Email Verification - Icypeas
   *
   * Verify an email address. A valid negative verdict is a successful, billable result.
   *
   * @example
   * const res = await client.emailVerification.icypeas({ email: "support@stripe.com" });
   */
  icypeas(
    input: EmailVerificationIcypeasInput,
    options?: RequestOptions,
  ): Promise<RunResult<EmailVerificationIcypeasData>> {
    return this._core.run("email_verification.icypeas", input, options);
  }

  /**
   * Email Verification - ZeroBounce
   *
   * Validate one email address against ZeroBounce, with the deliverability verdict, why it was reached, the mailbox provider, and any owner details ZeroBounce holds. A negative verdict is a successful, billable result.
   *
   * @example
   * const res = await client.emailVerification.zerobounce({ email: "tim@apollo.io" });
   */
  zerobounce(
    input: EmailVerificationZerobounceInput,
    options?: RequestOptions,
  ): Promise<RunResult<EmailVerificationZerobounceData>> {
    return this._core.run("email_verification.zerobounce", input, options);
  }

  /**
   * Email Activity - ZeroBounce
   *
   * Check whether an email address has shown recent activity across ZeroBounce's engagement network before you re-engage it. A no-activity answer is a successful, billable result.
   *
   * @example
   * const res = await client.emailVerification.zerobounceActivity({ email: "dshah@hubspot.com" });
   */
  zerobounceActivity(
    input: EmailVerificationZerobounceActivityInput,
    options?: RequestOptions,
  ): Promise<RunResult<EmailVerificationZerobounceActivityData>> {
    return this._core.run(
      "email_verification.zerobounce_activity",
      input,
      options,
    );
  }
}
