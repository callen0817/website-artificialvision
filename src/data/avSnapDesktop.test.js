import { expect, test } from "bun:test";
import { avSnapWindowsInstaller } from "./avSnapDesktop";

test("AV Snap Windows installer is a free download separate from av-snap-revit", () => {
  expect(avSnapWindowsInstaller.id).toBe("av-snap");
  expect(avSnapWindowsInstaller.price).toBe(0);
  expect(avSnapWindowsInstaller.downloadFileName).toBe("AV-Snap-Windows-x64-Setup.exe");
  expect(avSnapWindowsInstaller.downloadUrl).toBe(
    "https://github.com/callen0817/av-snap/releases/download/v1.0.0/AV-Snap-Windows-x64-Setup.exe"
  );
});
