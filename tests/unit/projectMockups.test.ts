import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { featuredRepos } from "@/data/contributions";

describe("featured project mockups", () => {
  const withMockups = featuredRepos.filter((r) => r.mockups?.length);

  it("Social Media Downloader is shipped, linked and has mockups", () => {
    const smd = featuredRepos.find((r) => r.name === "Social Media Downloader");
    expect(smd?.status).toBe("Shipped");
    expect(smd?.link?.href).toBe("https://www.socialmediadownloader.app");
    expect(smd?.mockups?.length).toBe(4);
  });

  it("every mockup file exists and has alt text", () => {
    for (const r of withMockups) {
      for (const m of r.mockups!) {
        expect(existsSync(join(process.cwd(), "public", m.src))).toBe(true);
        expect(m.alt.length).toBeGreaterThan(20);
      }
    }
  });
});
