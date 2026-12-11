import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { AnyAPI, agentSignup } from "../src/index.js";
import { mockFetch, type RecordedCall } from "./helpers.js";

const manifest = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
) as { version: string };
const expected = `getanyapi-ts/${manifest.version}`;

function userAgents(call: RecordedCall): string[] {
  const headers = call.init.headers as Record<string, string>;
  return Object.entries(headers)
    .filter(([name]) => name.toLowerCase() === "user-agent")
    .map(([, value]) => value);
}

class HeaderProbe extends AnyAPI {
  probe(headers: Record<string, string>): Promise<unknown> {
    return this.request("GET", "https://api.getanyapi.com/v1/me", {
      timeoutMs: 1000,
      maxRetries: 0,
      headers,
    });
  }
}

describe("default User-Agent", () => {
  it("is sent on run, durable, discovery, and account requests", async () => {
    const { fetch, calls } = mockFetch([{ status: 200, body: {} }]);
    const client = new AnyAPI({ apiKey: "k", fetch, maxRetries: 0 });
    const ignore = () => undefined;
    await client.run("a.b", {}).catch(ignore);
    await client.start("a.b", {}).catch(ignore);
    await client.requests.get("req_1").catch(ignore);
    await client.catalog().catch(ignore);
    await client.search({ query: "x" }).catch(ignore);
    await client.describe("a.b").catch(ignore);
    await client.me().catch(ignore);
    expect(calls.length).toBeGreaterThanOrEqual(7);
    for (const call of calls) expect(userAgents(call)).toEqual([expected]);
  });

  it("is sent on agent signup", async () => {
    const { fetch, calls } = mockFetch([
      { status: 200, body: { secret: "s", capUsd: 1 } },
    ]);
    await agentSignup({ fetch });
    expect(userAgents(calls[0]!)).toEqual([expected]);
  });

  it("yields to a caller User-Agent under any casing", async () => {
    const { fetch, calls } = mockFetch([{ status: 200, body: {} }]);
    const client = new HeaderProbe({ apiKey: "k", fetch });
    await client.probe({ "user-agent": "custom/1" });
    expect(userAgents(calls[0]!)).toEqual(["custom/1"]);
  });
});
