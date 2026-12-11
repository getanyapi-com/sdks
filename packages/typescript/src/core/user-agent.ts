// The SDK's default User-Agent. The version is read from this package's own manifest, which
// the release bump (`version:apply`) writes, so the header never drifts from the release.

import { version } from "../../package.json";

export const USER_AGENT = `getanyapi-ts/${version}`;

/**
 * Add the default User-Agent unless the headers already carry one under any casing, so a
 * caller's value wins and the request never carries two.
 */
export function withUserAgent(
  headers: Record<string, string>,
): Record<string, string> {
  const present = Object.keys(headers).some(
    (name) => name.toLowerCase() === "user-agent",
  );
  return present ? headers : { ...headers, "User-Agent": USER_AGENT };
}
