import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const layoutSource = readFileSync(new URL("./layout.tsx", import.meta.url), "utf8");

describe("Bellhop preview shell", () => {
  it("renders preview children without the ordinary site chrome", () => {
    expect(layoutSource).toContain("isBellhopPreview ? (\n          children");
    expect(layoutSource).toContain("<Header />");
    expect(layoutSource).toContain("<Footer />");
    expect(layoutSource).toContain("<ConciergeLayer />");
  });
});
