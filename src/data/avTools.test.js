import { expect, test } from "bun:test";
import { avToolsProduct, revitPlugins } from "./avTools";

const nfXplodePath = new URL("../assets/nf-xplode-download.zip", import.meta.url);
const avSnapPath = new URL("../assets/av-snap-revit-download.zip", import.meta.url);

test("AV Tools offers all three Revit 2024-current add-ins for free", () => {
  expect(revitPlugins.map((plugin) => plugin.id)).toEqual(["nf-xplode", "av-snap-revit", "av-shift-revit"]);
  for (const plugin of revitPlugins) {
    expect(plugin.price).toBe(0);
    expect(plugin.description.length).toBeGreaterThan(20);
  }
  expect(avToolsProduct.description).toContain("Revit 2024");
});

test("All three Revit tools download supplied repository ZIP archives", async () => {
  const nfXplode = revitPlugins.find((plugin) => plugin.id === "nf-xplode");
  const avSnap = revitPlugins.find((plugin) => plugin.id === "av-snap-revit");

  expect(nfXplode?.downloadUrl).toBe(nfXplodePath.href);
  expect(avSnap?.downloadUrl).toBe(avSnapPath.href);

  const nfFile = Bun.file(nfXplodePath);
  const snapFile = Bun.file(avSnapPath);
  expect(await nfFile.exists()).toBe(true);
  expect(await snapFile.exists()).toBe(true);
  expect(nfFile.size).toBe(1117629);
  expect(snapFile.size).toBeGreaterThan(100000);
  const shiftPlugin = revitPlugins.find((plugin) => plugin.id === "av-shift-revit");
  const shiftFile = Bun.file(new URL("../assets/av-shift-revit-download.zip", import.meta.url));
  expect(shiftPlugin?.downloadUrl).toBe(shiftFile.name ? new URL("../assets/av-shift-revit-download.zip", import.meta.url).href : "");
  expect(await shiftFile.exists()).toBe(true);
});

test("every available add-in has a matching AV Tools reporting product and database probe", async () => {
  const catalog = await Bun.file(new URL("../../scripts/register-av-tools.sql", import.meta.url)).text();
  const probe = await Bun.file(new URL("../../scripts/check-av-tools.sql", import.meta.url)).text();
  for (const plugin of revitPlugins.filter(p => p.downloadUrl)) {
    const seed = catalog.split("\n").find(line => line.includes("('" + plugin.id + "',"));
    expect(seed).toContain("'av-tools'");
    expect(probe).toContain("'" + plugin.id + "'");
  }
});
