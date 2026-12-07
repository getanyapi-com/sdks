// TypeScript code emitter (SPEC.md sections 2.4, 2.5, 1.5). Pure module: `emitTypescript`
// takes an IR and an output directory and returns a FileMap (relativePath -> content); it
// does NOT touch the filesystem. `writeFileMap` is the tiny two-line integration seam the
// gen-ir CLI calls. All emitted text is run through prettier (deterministic, byte-stable).
//
// The emitter reads ONLY ir.json-shaped data (never openapi.json). It targets the frozen
// handwritten core surface built by the ts-runtime agent under ../core/:
//   - types.ts:      RunResult, Output, RequestOptions, Paginator, ClientCore
//   - client.ts:     the AnyAPI base class (run/balance/me/catalog/describe) + ClientCore
//   - pagination.ts: paginate<Item, Data>(core, slug, input, itemsField, options)
// Import paths are relative with the ".js" extension (ESM, moduleResolution: Bundler).
//
// No em/en dashes anywhere (SPEC hard rule 0.3). Named exports only (0.4). Every emitted
// file leads with the generated header (0.5).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import * as prettier from "prettier";

import {
  claimTypeName,
  docComment,
  doubleQuote,
  GENERATED_HEADER_TS,
  itemTypeName,
  literalUnion,
  normalizeDashes,
  objectKey,
  openLiteralUnion,
  pascalCase,
  titleCase,
  type TypeNameClaims,
} from "./emit-shared.js";
import type {
  ArrayNode,
  FileMap,
  IR,
  ObjectNode,
  SchemaNode,
  SkuEntry,
} from "./ir-types.js";

const OUT_ROOT = "packages/typescript/src/generated";

// Prettier options: repo default config (no .prettierrc present) plus the TS parser. Kept
// explicit so two runs on any machine are byte-identical.
const PRETTIER_OPTIONS: prettier.Options = { parser: "typescript" };

/** Format one emitted TS source string with prettier. Deterministic. */
async function format(source: string): Promise<string> {
  return prettier.format(source, PRETTIER_OPTIONS);
}

// --------------------------------------------------------------------------------------
// Type rendering
// --------------------------------------------------------------------------------------

/**
 * A nested named interface discovered while rendering a data payload. We hoist every open
 * or closed inner object that sits inside an array (an "item record") to a top-level named
 * interface so the generated surface has readable names (SPEC 2.5 `FacebookAdsSearchAd`).
 * Non-array-nested objects are rendered inline.
 */
interface NestedType {
  name: string;
  source: string;
}

/** Hoisted interfaces for one declaration, plus the type names claimed across the SKU. */
interface Hoist {
  types: NestedType[];
  claims: TypeNameClaims;
}

/**
 * Render a SchemaNode as an inline TS type expression. Objects nested directly inside an
 * ARRAY get hoisted to a named interface (via `hoist`) and referenced by name; other
 * objects render as inline `{ ... }` literals. `path` seeds hoisted-type names for arrays
 * whose element is an object.
 */
function renderType(
  node: SchemaNode,
  operationId: string,
  arrayPropName: string | null,
  hoist: Hoist,
  openEnums: boolean,
): string {
  let rendered: string;
  switch (node.kind) {
    case "string":
      rendered =
        node.enum && node.enum.length > 0
          ? openEnums
            ? openLiteralUnion(node.enum)
            : literalUnion(node.enum)
          : "string";
      break;
    case "integer":
    case "number":
      rendered = "number";
      break;
    case "boolean":
      rendered = "boolean";
      break;
    case "null":
      rendered = "null";
      break;
    case "unknown":
      rendered = "unknown";
      break;
    case "array":
      rendered = renderArrayType(
        node,
        operationId,
        arrayPropName,
        hoist,
        openEnums,
      );
      break;
    case "object":
      rendered = renderInlineObject(node, operationId, hoist, openEnums);
      break;
  }
  return node.nullable && rendered !== "null" ? `${rendered} | null` : rendered;
}

/** True when a schema subtree contains any string enum (rendered closed on input, open on output). */
function hasStringEnum(node: SchemaNode): boolean {
  switch (node.kind) {
    case "string":
      return Boolean(node.enum && node.enum.length > 0);
    case "array":
      return hasStringEnum(node.items);
    case "object":
      return Object.values(node.properties).some(hasStringEnum);
    default:
      return false;
  }
}

/**
 * Resolve the TS type expression for a single element of an ArrayNode. When the element is
 * an object, hoist it to a named item interface (`itemTypeName(operationId, arrayPropName)`)
 * and return its claimed name (plus `| null` if nullable); otherwise render the element
 * inline. `arrayPropName` is the name of the property that HOLDS this array (drives the
 * item-type suffix); null (a nested/anonymous array) falls back to "Item".
 */
function renderArrayElementType(
  node: ArrayNode,
  operationId: string,
  arrayPropName: string | null,
  hoist: Hoist,
  openEnums: boolean,
): string {
  const items = node.items;
  if (items.kind === "object") {
    // Only split input/output interface claims when enum openness changes the emitted type.
    const variant = hasStringEnum(items)
      ? openEnums
        ? "open"
        : "closed"
      : undefined;
    const { name, fresh } = claimTypeName(
      hoist.claims,
      itemTypeName(operationId, arrayPropName ?? "item"),
      items,
      variant,
    );
    if (fresh) hoistItemInterface(name, items, operationId, hoist, openEnums);
    return items.nullable ? `${name} | null` : name;
  }
  return renderType(items, operationId, null, hoist, openEnums);
}

/**
 * Array type from an ArrayNode: render the element type via `renderArrayElementType` and
 * append `[]`, parenthesizing union/intersection element types so `[]` binds correctly.
 */
function renderArrayType(
  node: ArrayNode,
  operationId: string,
  arrayPropName: string | null,
  hoist: Hoist,
  openEnums: boolean,
): string {
  const inner = renderArrayElementType(
    node,
    operationId,
    arrayPropName,
    hoist,
    openEnums,
  );
  return /[ |&]/.test(inner) ? `(${inner})[]` : `${inner}[]`;
}

/** Render an object as an inline `{ key: Type; ... }` literal (used for non-hoisted objects). */
function renderInlineObject(
  node: ObjectNode,
  operationId: string,
  hoist: Hoist,
  openEnums: boolean,
): string {
  const members = renderObjectMembers(
    node,
    operationId,
    hoist,
    false,
    openEnums,
  );
  return `{\n${members}\n}`;
}

/**
 * Hoist an array-element object to a top-level named interface under a freshly claimed name
 * (`claimTypeName`), so a repeated shape is emitted once and a different shape never shares
 * its name. Recurses so nested arrays of objects inside the item are hoisted too.
 */
function hoistItemInterface(
  name: string,
  node: ObjectNode,
  operationId: string,
  hoist: Hoist,
  openEnums: boolean,
): void {
  // The name is already claimed, so a self-similar nested shape reuses it instead of
  // recursing forever. Push a placeholder first to keep parent-before-child order.
  const entry: NestedType = { name, source: "" };
  hoist.types.push(entry);
  const members = renderObjectMembers(
    node,
    operationId,
    hoist,
    false,
    openEnums,
  );
  const index = node.open ? "\n  [extra: string]: unknown;" : "";
  const doc = node.description
    ? docComment([normalizeDashes(node.description)])
    : "";
  entry.source = `${doc}export interface ${name} {\n${members}${index}\n}`;
}

/**
 * Render the members of an object node. `topLevelInput` toggles input-optionality rules
 * (defaults / required per SPEC 1.4.3); for output data every declared property is emitted
 * as-is (required-ness is informational there, all output fields are present-or-typed).
 * When `topLevelArrayElements` is provided, each direct array property records its exact
 * element type so paginated iterators reuse it without re-deriving or assuming an object.
 */
function renderObjectMembers(
  node: ObjectNode,
  operationId: string,
  hoist: Hoist,
  topLevelInput: boolean,
  openEnums: boolean,
  topLevelArrayElements?: Map<string, string>,
): string {
  const required = new Set(node.required);
  const mustPopulate = new Set(node.mustPopulate ?? []);
  const lines: string[] = [];
  for (const [key, child] of Object.entries(node.properties)) {
    const optional = topLevelInput
      ? isInputOptional(child, required.has(key))
      : !required.has(key);
    // `requireFields` is lane-derived on the gateway and shifts as lanes come and go, so
    // keep its union open even on inputs while preserving autocomplete for current fields.
    const propOpenEnums = openEnums || (topLevelInput && key === "requireFields");
    // N1: the must-populate note is emitted only on OPTIONAL fields (a required field is
    // always present, so the note adds nothing).
    const doc = propDocComment(
      child,
      key,
      optional && mustPopulate.has(key),
      2,
    );
    let type: string;
    if (topLevelArrayElements && child.kind === "array") {
      const elem = renderArrayElementType(
        child,
        operationId,
        key,
        hoist,
        propOpenEnums,
      );
      topLevelArrayElements.set(key, elem);
      const arrType = /[ |&]/.test(elem) ? `(${elem})[]` : `${elem}[]`;
      type = child.nullable ? `${arrType} | null` : arrType;
    } else {
      type = renderType(child, operationId, key, hoist, propOpenEnums);
    }
    if (doc) lines.push(doc.trimEnd());
    lines.push(`  ${objectKey(key)}${optional ? "?" : ""}: ${type};`);
  }
  return lines.join("\n");
}

/**
 * Input optionality (SPEC 1.4.3): a property WITH a default is optional regardless of the
 * required array (the server fills it); a property in `required` and WITHOUT a default is
 * required; everything else is optional.
 */
function isInputOptional(node: SchemaNode, inRequired: boolean): boolean {
  const hasDefault =
    "default" in node &&
    (node as { default?: unknown }).default !== null &&
    (node as { default?: unknown }).default !== undefined;
  if (hasDefault) return true;
  return !inRequired;
}

// --------------------------------------------------------------------------------------
// Doc comments for properties
// --------------------------------------------------------------------------------------

/**
 * Build the doc-comment lines for a single property from its SchemaNode: description,
 * bounds (min/max), format, enum choices, default, and the must-populate note (SPEC 1.4).
 * Returns "" when there is nothing to document (no comment emitted).
 */
function propDocComment(
  node: SchemaNode,
  key: string,
  mustPopulate: boolean,
  indent: number,
): string {
  const lines: string[] = [];
  if (node.description) lines.push(normalizeDashes(node.description));

  if (node.kind === "integer" || node.kind === "number") {
    const bounds: string[] = [];
    if (node.minimum !== null && node.minimum !== undefined) {
      bounds.push(`minimum ${node.minimum}`);
    }
    if (node.maximum !== null && node.maximum !== undefined) {
      bounds.push(`maximum ${node.maximum}`);
    }
    if (bounds.length > 0) lines.push(`Range: ${bounds.join(", ")}.`);
  }

  if (node.kind === "string" && node.format) {
    lines.push(`Format: ${node.format}.`);
  }

  if (node.kind === "string" && node.enum && node.enum.length > 0) {
    lines.push(`One of: ${node.enum.join(", ")}.`);
  }

  const def = defaultValue(node);
  if (def !== undefined) {
    lines.push(`Default: ${def}.`);
  }

  if (mustPopulate) {
    lines.push("Present whenever the upstream returns this record.");
  }

  if (lines.length === 0) return "";
  return docComment(lines, indent);
}

/** Return a printable default value string, or undefined when there is no default. */
function defaultValue(node: SchemaNode): string | undefined {
  if (!("default" in node)) return undefined;
  const raw = (node as { default?: unknown }).default;
  if (raw === null || raw === undefined) return undefined;
  if (typeof raw === "string") return raw;
  return JSON.stringify(raw);
}

// --------------------------------------------------------------------------------------
// Per-SKU emission
// --------------------------------------------------------------------------------------

/** The set of core type names a platform file may reference, for a single import line. */
interface CoreImports {
  runResult: boolean;
  bareRunResult: boolean;
  requestOptions: boolean;
  paginator: boolean;
  clientCore: boolean;
  paginate: boolean;
}

interface EmittedSkuTypes {
  source: string;
  iterItemType: string | null;
}

/**
 * Emit the input interface, hoisted item interfaces, and the data type alias for one SKU.
 * Returns the concatenated type-declaration source (no namespace class) plus the resolved
 * element type of `sku.pagination.itemsField` when the SKU is paginated.
 */
function emitSkuTypes(sku: SkuEntry): EmittedSkuTypes {
  const parts: string[] = [];

  // Input interface. Input schema is always an object in this catalog; guard anyway.
  // One claim map across input and data: their hoisted interfaces share the module scope.
  // Input enums stay closed so callers get strict checks before spending money.
  const claims: TypeNameClaims = new Map();
  const inputHoist: Hoist = { types: [], claims };
  if (sku.input.kind === "object") {
    const members = renderObjectMembers(
      sku.input,
      sku.operationId,
      inputHoist,
      true,
      false,
    );
    const index = sku.input.open ? "\n  [extra: string]: unknown;" : "";
    const inputDoc = docComment([`Input for ${sku.name} (${sku.slug}).`]);
    // Any nested item interfaces discovered in the input come first.
    for (const t of inputHoist.types) parts.push(t.source);
    parts.push(
      `${inputDoc}export interface ${sku.inputTypeName} {\n${members}${index}\n}`,
    );
  } else {
    parts.push(
      `export type ${sku.inputTypeName} = ${renderType(
        sku.input,
        sku.operationId,
        null,
        inputHoist,
        false,
      )};`,
    );
  }

  // Data payload type. Hoist item interfaces first, then the data type itself.
  // Output enums are open (`"a" | "b" | (string & {})`) so new gateway values stay compatible.
  const dataHoist: Hoist = { types: [], claims };
  const topLevelArrayElements = new Map<string, string>();
  const data = sku.output.data;
  if (data.kind === "object") {
    const members = renderObjectMembers(
      data,
      sku.operationId,
      dataHoist,
      false,
      true,
      topLevelArrayElements,
    );
    const index = data.open ? "\n  [extra: string]: unknown;" : "";
    const dataDoc = docComment([
      `The \`data\` payload of ${sku.name} (${sku.slug}).`,
    ]);
    for (const t of dataHoist.types) parts.push(t.source);
    parts.push(
      `${dataDoc}export interface ${sku.outputTypeName} {\n${members}${index}\n}`,
    );
  } else {
    const rendered = renderType(data, sku.operationId, null, dataHoist, true);
    for (const t of dataHoist.types) parts.push(t.source);
    parts.push(`export type ${sku.outputTypeName} = ${rendered};`);
  }

  const iterItemType =
    sku.pagination.paginated && sku.pagination.itemsField !== null
      ? (topLevelArrayElements.get(sku.pagination.itemsField) ?? "unknown")
      : null;

  return { source: parts.join("\n\n"), iterItemType };
}

/** Build the TSDoc for a generated namespace method (SPEC 2.4). */
function methodDoc(sku: SkuEntry): string {
  const lines: string[] = [sku.name];
  if (sku.description) {
    lines.push("", normalizeDashes(sku.description));
  }
  const example = exampleCall(sku);
  if (example) {
    lines.push("", "@example", example);
  }
  return docComment(lines, 2);
}

/**
 * The `@example` line for a method: `const res = await client.<ns>.<method>({ ... });`
 * The input object is rendered as an idiomatic TS object literal (SPEC S4): unquoted
 * identifier keys (only non-identifier keys are quoted), a space after each colon, and
 * required input fields first (schema-declared order) then the remaining optionals. Returns
 * "" when the SKU has no example.
 */
function exampleCall(sku: SkuEntry): string {
  if (sku.example === null || sku.example === undefined) return "";
  if (typeof sku.example !== "object" || Array.isArray(sku.example)) {
    return `const res = await client.${sku.tsNamespace}.${sku.tsMethod}(${JSON.stringify(
      sku.example,
    )});`;
  }
  const literal = renderExampleObject(
    sku.example as Record<string, unknown>,
    sku.input,
  );
  return `const res = await client.${sku.tsNamespace}.${sku.tsMethod}(${literal});`;
}

/** Order example keys: required input fields (declared order) first, then the rest. */
function exampleKeyOrder(
  example: Record<string, unknown>,
  input: SchemaNode,
): string[] {
  const present = Object.keys(example);
  if (input.kind !== "object") return present;
  const required = new Set(input.required);
  const declared = Object.keys(input.properties);
  const requiredFirst = declared.filter((k) => required.has(k) && k in example);
  const rest = present.filter((k) => !requiredFirst.includes(k));
  return [...requiredFirst, ...rest];
}

/** Render a JS value as an idiomatic TS literal (unquoted identifier object keys). */
function renderExampleValue(value: unknown): string {
  if (value === null) return "null";
  if (typeof value === "string") return doubleQuote(value);
  if (typeof value === "number" || typeof value === "boolean")
    return String(value);
  if (Array.isArray(value)) {
    return `[${value.map(renderExampleValue).join(", ")}]`;
  }
  if (typeof value === "object") {
    return renderExampleObject(value as Record<string, unknown>, {
      kind: "unknown",
    });
  }
  return JSON.stringify(value);
}

/** Render an object example as `{ key: value, ... }` with required-first key ordering. */
function renderExampleObject(
  obj: Record<string, unknown>,
  input: SchemaNode,
): string {
  const keys = exampleKeyOrder(obj, input);
  if (keys.length === 0) return "{}";
  const parts = keys.map(
    (k) => `${objectKey(k)}: ${renderExampleValue(obj[k])}`,
  );
  return `{ ${parts.join(", ")} }`;
}

/** The RunResult<Data> or BareRunResult<Data> type a method returns, per envelope. */
function resultType(sku: SkuEntry): string {
  return sku.output.envelope === "bare"
    ? `BareRunResult<${sku.outputTypeName}>`
    : `RunResult<${sku.outputTypeName}>`;
}

/** Emit one namespace method (the run call) plus, when paginated, its iterator method. */
function emitMethods(sku: SkuEntry, iterItemType: string | null): string {
  const doc = methodDoc(sku);
  const ret = resultType(sku);
  // Bare SKUs return output = data directly; cast the untyped core seam to the bare shape.
  // Found-data SKUs return the discriminated RunResult straight through.
  const body =
    sku.output.envelope === "bare"
      ? `    return this._core.run(${doubleQuote(sku.slug)}, input, options) as unknown as Promise<${ret}>;`
      : `    return this._core.run(${doubleQuote(sku.slug)}, input, options);`;
  const run =
    `${doc}` +
    `  ${sku.tsMethod}(\n` +
    `    input: ${sku.inputTypeName},\n` +
    `    options?: RequestOptions,\n` +
    `  ): Promise<${ret}> {\n` +
    `${body}\n` +
    `  }`;

  const iter = emitIterator(sku, iterItemType);
  return iter ? `${run}\n\n${iter}` : run;
}

/**
 * Emit the paginated iterator method (SPEC 2.5), only when paginated AND itemsField is
 * non-null (and tsIterMethod is set). Returns "" otherwise. The item type comes from the
 * resolved element type of the itemsField array (hoisted interface for object items, or
 * inline scalar/union type for primitive items such as string[]).
 */
function emitIterator(sku: SkuEntry, iterItemType: string | null): string {
  if (!sku.pagination.paginated) return "";
  if (sku.pagination.itemsField === null) return "";
  if (sku.tsIterMethod === null) return "";

  const itemsField = sku.pagination.itemsField;
  const itemType = iterItemType ?? "unknown";
  const bare = sku.output.envelope === "bare";
  const pageResult = bare
    ? `BareRunResult<${sku.outputTypeName}>`
    : `RunResult<${sku.outputTypeName}>`;
  const doc = docComment(
    [
      `Iterate every result of ${sku.name} across pages.`,
      "",
      "Yields items directly; call `.pages()` on the return value to walk whole",
      "result pages instead (each carries its own costUsd).",
    ],
    2,
  );
  return (
    `${doc}` +
    `  ${sku.tsIterMethod}(\n` +
    `    input: ${sku.inputTypeName},\n` +
    `    options?: RequestOptions,\n` +
    `  ): Paginator<${itemType}, ${pageResult}> {\n` +
    `    return paginate<${itemType}, ${pageResult}>(\n` +
    `      this._core,\n` +
    `      ${doubleQuote(sku.slug)},\n` +
    `      input as unknown as Record<string, unknown>,\n` +
    `      ${doubleQuote(itemsField)},\n` +
    `      ${bare ? "true" : "false"},\n` +
    `      options,\n` +
    `    );\n` +
    `  }`
  );
}

// --------------------------------------------------------------------------------------
// Platform files
// --------------------------------------------------------------------------------------

/** Group SKUs by platform (file), each group sorted ascending by slug. */
function groupByPlatform(skus: SkuEntry[]): Map<string, SkuEntry[]> {
  const groups = new Map<string, SkuEntry[]>();
  for (const sku of skus) {
    const list = groups.get(sku.platform) ?? [];
    list.push(sku);
    groups.set(sku.platform, list);
  }
  for (const list of groups.values()) {
    list.sort((a, b) => (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0));
  }
  // Return in platform-sorted order for determinism.
  return new Map([...groups.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1)));
}

/** The namespace class name for a platform, e.g. platform "amazon" -> "AmazonNamespace". */
function namespaceClassName(platform: string): string {
  return `${pascalCase(platform)}Namespace`;
}

/** Which core symbols a platform group needs, so the import line is minimal + stable. */
function coreImportsFor(skus: SkuEntry[]): CoreImports {
  const hasIter = skus.some(
    (s) =>
      s.pagination.paginated &&
      s.pagination.itemsField !== null &&
      s.tsIterMethod,
  );
  const hasBare = skus.some((s) => s.output.envelope === "bare");
  const hasFoundData = skus.some((s) => s.output.envelope !== "bare");
  return {
    runResult: hasFoundData,
    bareRunResult: hasBare,
    requestOptions: true,
    clientCore: true,
    paginator: hasIter,
    paginate: hasIter,
  };
}

/**
 * Render the core type + helper import block for a platform file. Platform files live at
 * `generated/platforms/<platform>.ts`, so the path to the handwritten core is `../../core`.
 */
function coreImportBlock(imports: CoreImports): string {
  const typeNames: string[] = [];
  if (imports.bareRunResult) typeNames.push("BareRunResult");
  if (imports.clientCore) typeNames.push("ClientCore");
  if (imports.requestOptions) typeNames.push("RequestOptions");
  if (imports.runResult) typeNames.push("RunResult");
  if (imports.paginator) typeNames.push("Paginator");
  typeNames.sort();

  // Everything comes from the handwritten core barrel (../../core/index.js) so the emitted
  // import path never has to track which core file owns which symbol.
  const lines: string[] = [];
  lines.push(
    `import type { ${typeNames.join(", ")} } from "../../core/index.js";`,
  );
  if (imports.paginate) {
    lines.push(`import { paginate } from "../../core/index.js";`);
  }
  return lines.join("\n");
}

/** Emit a full `platforms/<platform>.ts` file source (unformatted). */
function emitPlatformFile(platform: string, skus: SkuEntry[]): string {
  const imports = coreImportsFor(skus);
  const className = namespaceClassName(platform);

  const emittedTypes = skus.map(emitSkuTypes);
  const typeBlocks = emittedTypes.map((e) => e.source).join("\n\n");
  const methodBlocks = skus
    .map((sku, i) => emitMethods(sku, emittedTypes[i]!.iterItemType))
    .join("\n\n");

  const classDoc = docComment([
    `Typed methods for the ${platform} platform. Attached to the AnyAPI client as`,
    `\`client.${skus[0]!.tsNamespace}\`.`,
  ]);

  const classSource =
    `${classDoc}export class ${className} {\n` +
    `  constructor(private readonly _core: ClientCore) {}\n\n` +
    `${methodBlocks}\n` +
    `}`;

  return [
    GENERATED_HEADER_TS.trimEnd(),
    coreImportBlock(imports),
    typeBlocks,
    classSource,
  ].join("\n\n");
}

// --------------------------------------------------------------------------------------
// sku-map.ts, client.ts, index.ts
// --------------------------------------------------------------------------------------

/**
 * Emit `sku-map.ts`: a CONCRETE `SkuMap` interface mapping every slug literal to its
 * `{ input; data; result }` types. `result` is `BareRunResult<Data>` for bare SKUs and
 * `RunResult<Data>` for found-data SKUs (SPEC 1.2 erratum). No module augmentation - the
 * generated `AnyAPI` subclass reads this map directly to type its `run` overloads, so the
 * concrete map survives .d.ts bundling (SPEC 2.1 erratum, B2). Unknown slugs fall back to
 * RunResult<unknown> via the subclass string overload.
 */
function emitSkuMap(skus: SkuEntry[]): string {
  // Group type imports by platform file for a stable import block.
  const byPlatform = groupByPlatform(skus);
  const importLines: string[] = [];
  for (const [platform, list] of byPlatform) {
    const names: string[] = [];
    for (const sku of list) {
      names.push(sku.inputTypeName, sku.outputTypeName);
    }
    names.sort();
    importLines.push(
      `import type { ${names.join(", ")} } from "./platforms/${platform}.js";`,
    );
  }
  const coreResultTypes = ["BareRunResult", "RunResult"];

  const sorted = [...skus].sort((a, b) => (a.slug < b.slug ? -1 : 1));
  const entries = sorted
    .map((s) => {
      const result =
        s.output.envelope === "bare"
          ? `BareRunResult<${s.outputTypeName}>`
          : `RunResult<${s.outputTypeName}>`;
      return `  ${objectKey(s.slug)}: { input: ${s.inputTypeName}; data: ${s.outputTypeName}; result: ${result} };`;
    })
    .join("\n");

  const doc = docComment([
    "Maps every SKU slug literal to its input, data payload, and run-result types. The",
    "generated `client.run(slug, input)` overload reads this map so the compiler infers the",
    "right shapes by slug. `result` is BareRunResult<Data> for bare SKUs (output IS the",
    "data) and RunResult<Data> for found-data SKUs (the discriminated envelope).",
  ]);

  return [
    GENERATED_HEADER_TS.trimEnd(),
    `import type { ${coreResultTypes.join(", ")} } from "../core/index.js";`,
    importLines.join("\n"),
    `${doc}export interface SkuMap {\n${entries}\n}`,
  ].join("\n\n");
}

/** Emit `client.ts`: the AnyAPI class attaching every namespace as a lazy getter. */
function emitClient(skus: SkuEntry[]): string {
  const byPlatform = groupByPlatform(skus);

  const nsImports: string[] = [];
  for (const [platform] of byPlatform) {
    nsImports.push(
      `import { ${namespaceClassName(platform)} } from "./platforms/${platform}.js";`,
    );
  }

  const getters: string[] = [];
  for (const [platform, list] of byPlatform) {
    const className = namespaceClassName(platform);
    const getter = list[0]!.tsNamespace;
    const doc = docComment([`Typed methods for the ${platform} platform.`], 2);
    getters.push(
      `${doc}` +
        `  get ${getter}(): ${className} {\n` +
        `    return (this._namespaces[${doubleQuote(getter)}] ??= new ${className}(\n` +
        `      this._core,\n` +
        `    )) as ${className};\n` +
        `  }`,
    );
  }

  const classDoc = docComment([
    "The AnyAPI client. Extends the handwritten core base (run/balance/me/catalog/",
    "describe) and attaches every platform namespace as a lazily instantiated getter.",
    "",
    'import { AnyAPI } from "@getanyapi/sdk";',
  ]);

  // Typed run overloads read the concrete SkuMap (B2): a known slug literal returns its
  // mapped result type (RunResult or BareRunResult); an unknown slug falls back to the base
  // string overload returning RunResult<unknown>.
  const runDoc = docComment(
    [
      "Generic typed run for any SKU by slug. A known slug literal infers its input and",
      "result type from the SkuMap; any other string returns RunResult<unknown>.",
    ],
    2,
  );
  const runOverloads =
    `${runDoc}` +
    `  run<K extends keyof SkuMap>(\n` +
    `    slug: K,\n` +
    `    input: SkuMap[K]["input"],\n` +
    `    options?: RequestOptions,\n` +
    `  ): Promise<SkuMap[K]["result"]>;\n` +
    `  run<T = unknown, S extends string = string>(\n` +
    `    slug: S extends keyof SkuMap ? never : S,\n` +
    `    input: unknown,\n` +
    `    options?: RequestOptions,\n` +
    `  ): Promise<RunResult<T>>;\n` +
    `  run(\n` +
    `    slug: string,\n` +
    `    input: unknown,\n` +
    `    options?: RequestOptions,\n` +
    `  ): Promise<RunResult<unknown>> {\n` +
    `    return super.run(slug, input, options);\n` +
    `  }`;

  const body =
    `${classDoc}export class AnyAPI extends AnyAPIBase {\n` +
    `  private readonly _namespaces: Record<string, unknown> = {};\n\n` +
    `${runOverloads}\n\n` +
    `${getters.join("\n\n")}\n` +
    `}`;

  return [
    GENERATED_HEADER_TS.trimEnd(),
    `import { AnyAPI as AnyAPIBase } from "../core/index.js";`,
    `import type { RequestOptions, RunResult } from "../core/index.js";`,
    `import type { SkuMap } from "./sku-map.js";`,
    nsImports.join("\n"),
    body,
  ].join("\n\n");
}

/**
 * Emit the generated `index.ts` barrel: re-export the generated client, sku-map, and each
 * platform file's exports, plus a re-export of the core public surface so the package
 * `src/index.ts` can re-export from here alone (SPEC deliverable 4). Named exports only.
 */
function emitIndex(skus: SkuEntry[]): string {
  const byPlatform = groupByPlatform(skus);
  const lines: string[] = [];

  lines.push(`export { AnyAPI } from "./client.js";`);
  lines.push(`export type { SkuMap } from "./sku-map.js";`);
  for (const [platform] of byPlatform) {
    lines.push(`export * from "./platforms/${platform}.js";`);
  }

  // Re-export the handwritten core public surface (named). These names are frozen in
  // SPEC section 2; the ts-runtime agent owns their implementation under ../core/.
  const coreValues = [
    "agentSignup",
    "unwrap",
    "NOT_FOUND_REASONS",
    "AnyAPIError",
    "BadRequestError",
    "AuthenticationError",
    "InsufficientBalanceError",
    "NotFoundError",
    "ResultNotFoundError",
    "RateLimitedError",
    "UpstreamError",
    "ConnectionError",
    "TimeoutError",
    "RequestPendingError",
  ];
  const coreTypes = [
    "ClientOptions",
    "RunResult",
    "BareRunResult",
    "Output",
    "NotFoundReason",
    "RequestOptions",
    "RequestSnapshot",
    "RequestStatus",
    "StartOptions",
    "Paginator",
    "AccountProfile",
    "CatalogOptions",
    "FlatPricingOffer",
    "LinearPricingOffer",
    "PricingOffer",
    "DiscoveryPricing",
    "DiscoveryExecutionMode",
    "DiscoveryExecution",
    "DiscoverySource",
    "LaneHealth",
    "DiscoveryLane",
    "DiscoveryLatency",
    "CatalogEntry",
    "SearchOptions",
    "HighlightField",
    "CatalogSearchResult",
    "CatalogSearchResults",
    "AgentSignupOptions",
    "AgentSignupResult",
  ];

  const doc = docComment([
    "Barrel for the generated surface plus a re-export of the handwritten core public",
    "surface (named exports only). The package entry re-exports from here.",
  ]);

  return [
    GENERATED_HEADER_TS.trimEnd(),
    doc.trimEnd(),
    lines.join("\n"),
    `export { ${coreValues.join(", ")} } from "../core/index.js";`,
    `export type { ${coreTypes.join(", ")} } from "../core/index.js";`,
  ].join("\n\n");
}

// --------------------------------------------------------------------------------------
// Public entry
// --------------------------------------------------------------------------------------

/**
 * Emit the full TypeScript SDK surface from an IR. Pure: returns a FileMap of
 * repo-relative path -> formatted file content. Does not write to disk. Two runs on the
 * same IR are byte-identical (deterministic ordering + prettier).
 *
 * @param ir     the parsed ir.json (SPEC section 1).
 * @param outDir output root for the generated files. Defaults to the SPEC directory
 *               `packages/typescript/src/generated`. Paths in the returned map are
 *               `<outDir>/...`.
 */
export async function emitTypescript(
  ir: IR,
  outDir: string = OUT_ROOT,
): Promise<FileMap> {
  const skus = [...ir.skus].sort((a, b) => (a.slug < b.slug ? -1 : 1));
  const byPlatform = groupByPlatform(skus);

  const raw: FileMap = {};
  for (const [platform, list] of byPlatform) {
    raw[`platforms/${platform}.ts`] = emitPlatformFile(platform, list);
  }
  raw["sku-map.ts"] = emitSkuMap(skus);
  raw["client.ts"] = emitClient(skus);
  raw["index.ts"] = emitIndex(skus);

  const out: FileMap = {};
  for (const relPath of Object.keys(raw).sort()) {
    const formatted = await format(raw[relPath]!);
    out[join(outDir, relPath)] = formatted;
  }
  return out;
}

/** Write a FileMap to disk, creating parent directories. The tiny integration seam. */
export function writeFileMap(files: FileMap): void {
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content, "utf8");
  }
}

export { OUT_ROOT };
export { itemTypeName, namespaceClassName };
