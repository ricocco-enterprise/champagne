import { afterEach, describe, expect, it } from "vitest";
import { NextRequest } from "next/server";

import { config, middleware } from "./middleware";

const originalVercelEnv = process.env.VERCEL_ENV;

afterEach(() => {
  process.env.VERCEL_ENV = originalVercelEnv;
});

describe("Bellhop preview middleware", () => {
  it("returns not found in the production environment", () => {
    process.env.VERCEL_ENV = "production";

    const response = middleware(
      new NextRequest("https://www.smhdental.co.uk/preview/bellhop-study"),
    );

    expect(response.status).toBe(404);
  });

  it("allows the route and forwards its pathname outside production", () => {
    process.env.VERCEL_ENV = "preview";

    const response = middleware(
      new NextRequest("https://example.vercel.app/preview/bellhop-study"),
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("x-middleware-request-x-champagne-pathname")).toBe(
      "/preview/bellhop-study",
    );
  });

  it("matches the Bellhop route explicitly", () => {
    expect(config.matcher).toContain("/preview/bellhop-study");
  });
});
