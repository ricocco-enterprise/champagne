import { describe, expect, it } from "vitest";

import { metadata } from "./page";

describe("Bellhop scroll study route", () => {
  it("is explicitly excluded from search indexing", () => {
    expect(metadata.robots).toMatchObject({ index: false, follow: false });
  });

  it("identifies the real practice rather than the repository name", () => {
    expect(metadata.title).toContain("St Mary's House Dental Care");
  });
});
