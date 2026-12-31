import { describe, expect, it } from "vitest";
import { docComment } from "../src/emit-shared.js";

describe("docComment", () => {
  it("keeps a description that ends the comment inside it", () => {
    const comment = docComment(["Fetch posts. */ static { run(); } /** more */"]);
    expect(comment.match(/\*\//g)).toHaveLength(1);
    expect(comment.trimEnd().endsWith("*/")).toBe(true);
  });
});
