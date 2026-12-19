// Validators for the measured per-source evidence that only discovery detail carries:
// `fills` (per-field fill counts) and `observed` (measured capabilities). Both are optional;
// a capability name this SDK does not know is dropped so new measurements need no release.

import {
  integerField,
  malformed,
  record,
  stringField,
} from "./discovery-validation.js";
import type {
  DiscoveryLane,
  FieldFill,
  ObservedCapability,
  ObservedCapabilityName,
  SourceFills,
  SourceObserved,
} from "./types.js";

const KNOWN_CAPABILITIES: ReadonlySet<string> = new Set<ObservedCapabilityName>(
  ["redirect_links", "page_depth"],
);

function list(value: unknown, path: string): unknown[] {
  return Array.isArray(value) ? value : malformed(path);
}

function parseFieldFill(value: unknown, path: string): FieldFill {
  const raw = record(value, path);
  return {
    field: stringField(raw, "field", path),
    records: integerField(raw, "records", path),
    filled: integerField(raw, "filled", path),
  };
}

export function parseFills(value: unknown, path: string): SourceFills {
  const raw = record(value, path);
  return {
    window: stringField(raw, "window", path),
    since: stringField(raw, "since", path),
    unit: stringField(raw, "unit", path),
    records: integerField(raw, "records", path),
    fields: list(raw["fields"], `${path}.fields`).map((field, index) =>
      parseFieldFill(field, `${path}.fields[${index}]`),
    ),
  };
}

function parseCapability(
  value: unknown,
  path: string,
): ObservedCapability | undefined {
  const raw = record(value, path);
  const name = stringField(raw, "capability", path);
  if (!KNOWN_CAPABILITIES.has(name)) return undefined;
  const capability: ObservedCapability = {
    capability: name as ObservedCapabilityName,
    attempts: integerField(raw, "attempts", path),
    matched: integerField(raw, "matched", path),
  };
  if (raw["condition"] !== undefined)
    capability.condition = stringField(raw, "condition", path);
  if (raw["bucket"] !== undefined)
    capability.bucket = stringField(raw, "bucket", path);
  return capability;
}

export function parseObserved(value: unknown, path: string): SourceObserved {
  const raw = record(value, path);
  return {
    window: stringField(raw, "window", path),
    since: stringField(raw, "since", path),
    capabilities: list(raw["capabilities"], `${path}.capabilities`).flatMap(
      (item, index) => {
        const capability = parseCapability(
          item,
          `${path}.capabilities[${index}]`,
        );
        return capability === undefined ? [] : [capability];
      },
    ),
  };
}

/** Adds a lane's optional measured evidence; absent or null leaves the lane unchanged. */
export function withEvidence(
  lane: DiscoveryLane,
  value: unknown,
  path: string,
): DiscoveryLane {
  const raw = record(value, path);
  if (raw["fills"] !== undefined && raw["fills"] !== null)
    lane.fills = parseFills(raw["fills"], `${path}.fills`);
  if (raw["observed"] !== undefined && raw["observed"] !== null)
    lane.observed = parseObserved(raw["observed"], `${path}.observed`);
  return lane;
}
