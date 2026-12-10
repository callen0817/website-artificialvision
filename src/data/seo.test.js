import { expect, test } from "bun:test";
import {
  buildStructuredData,
  getCanonicalUrl,
  getRouteSeo,
  prerenderRoutes,
  routeSeoMap,
} from "./seo";

test("every prerendered route has a unique title and unique meta description", () => {
  const titles = new Set();
  const descriptions = new Set();

  for (const route of prerenderRoutes) {
    const seo = routeSeoMap[route];
    expect(seo).toBeDefined();
    expect(seo.title.trim().length).toBeGreaterThan(20);
    expect(seo.description.trim().length).toBeGreaterThan(70);
    expect(titles.has(seo.title)).toBe(false);
    expect(descriptions.has(seo.description)).toBe(false);
    titles.add(seo.title);
    descriptions.add(seo.description);
  }
});

test("prerenderRoutes includes all core pages and AV Suite product links while excluding /admin", () => {
  expect(prerenderRoutes).toContain("/");
  expect(prerenderRoutes).toContain("/av-synthesis");
  expect(prerenderRoutes).toContain("/av-scan");
  expect(prerenderRoutes).toContain("/av-slam");
  expect(prerenderRoutes).toContain("/scanar");
  expect(prerenderRoutes).toContain("/av-suite");
  expect(prerenderRoutes).toContain("/av-suite/av-tools");
  expect(prerenderRoutes).toContain("/av-suite/av-snap");
  expect(prerenderRoutes).toContain("/av-suite/av-shutter-360");
  expect(prerenderRoutes).toContain("/about");
  expect(prerenderRoutes).toContain("/contact");
  expect(prerenderRoutes).toContain("/insights");
  expect(prerenderRoutes).not.toContain("/admin");
  expect(getRouteSeo("/admin").robots).toBe("noindex, nofollow");
});

test("canonical URLs and JSON-LD structured data resolve cleanly", () => {
  expect(getCanonicalUrl("/")).toBe("https://artificialviz.com/");
  expect(getCanonicalUrl("/av-synthesis")).toBe("https://artificialviz.com/av-synthesis");
  expect(getCanonicalUrl("/av-suite/av-tools/")).toBe("https://artificialviz.com/av-suite/av-tools");

  const ld = buildStructuredData("/av-synthesis", getRouteSeo("/av-synthesis"));
  expect(ld["@context"]).toBe("https://schema.org");
  expect(ld.url).toBe("https://artificialviz.com/av-synthesis");
});
