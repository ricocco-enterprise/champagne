import { describe, expect, it } from "vitest";

import { metadata } from "./page";

describe("Bellhop scroll study route", () => {
  it("is explicitly excluded from search indexing", () => {
    expect(metadata.robots).toMatchObject({ index: false, follow: false });
  });

  it("identifies the real practice rather than the repository name", () => {
    expect(metadata.title).toContain("St Mary's House Dental Care");
  });

  it("describes the route as a non-production concept rather than authenticated content", () => {
    expect(metadata.description).toContain("non-production interaction concept");
    expect(metadata.description).not.toContain("private");
  });
});
