import { slugify } from "./index";

describe("slugify", () => {
  it("converts basic text to slug", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  it("trims, lowercases, and collapses spaces", () => {
    expect(slugify(" HELLO world ")).toBe("hello-world");
  });

  it("replaces underscores with hyphens", () => {
    expect(slugify("hello__world")).toBe("hello-world");
  });

  it("collapses repeated hyphens", () => {
    expect(slugify("hello---world")).toBe("hello-world");
  });

  it("handles mixed spaces and underscores", () => {
    expect(slugify("hello _ world")).toBe("hello-world");
  });

  it("removes punctuation", () => {
    expect(slugify("hello, world!")).toBe("hello-world");
  });

  it("removes special characters", () => {
    expect(slugify("hello@world#test")).toBe("helloworldtest");
  });

  it("returns empty string for empty input", () => {
    expect(slugify("")).toBe("");
  });

  it("returns empty string for whitespace only", () => {
    expect(slugify("   ")).toBe("");
  });

  it("returns empty string for hyphens only", () => {
    expect(slugify("---")).toBe("");
  });

  it("handles numbers", () => {
    expect(slugify("123 456")).toBe("123-456");
  });

  it("removes accented characters", () => {
    expect(slugify("Café au lait")).toBe("café-au-lait");
  });

  it("throws error if input is not a string", () => {
    expect(() => slugify(123 as unknown as string)).toThrow(TypeError);
  });
});
