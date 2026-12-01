import { expect, test } from "bun:test";
import { avShutterPhotos, avShutterVariants } from "./avShutter";

test("both AV Shutter 360 monocular and stereo variants are coming soon", () => {
  const monocular = avShutterVariants.find((item) => item.name === "AV Shutter 360");
  const stereo = avShutterVariants.find((item) => item.name === "AV Shutter 360 Stereo");
  expect(monocular?.cameraType).toBe("Monocular");
  expect(monocular?.status).toBe("Coming Soon");
  expect(stereo?.cameraType).toBe("Stereo");
  expect(stereo?.status).toBe("Coming Soon");
});

test("AV Shutter slider includes concept renders for both variants", () => {
  expect(avShutterPhotos).toHaveLength(2);
  expect(avShutterPhotos[0].caption).toContain("AV Shutter 360");
  expect(avShutterPhotos[1].caption).toContain("AV Shutter 360 Stereo");
});