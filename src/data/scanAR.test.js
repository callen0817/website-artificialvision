import { expect, test } from "bun:test";
import {
  comingSoonHardware,
  scanHubUnits,
  scanarHero,
  scanarLineup,
  scanarMounts,
  scannerComparisonRows,
} from "./scanAR";

test("AV scanAR catalog includes all 4 core models, 3 mounts, 2 scanHUB units, 11 comparison rows, and 3 coming soon items", () => {
  expect(scanarLineup.map((m) => m.id)).toEqual(["scanar-m", "scanar", "scanar-stereo", "scanar-dual-rtk"]);
  expect(scanarMounts.map((m) => m.id)).toEqual(["mount-backpack", "mount-hardhat", "mount-drone"]);
  expect(scanHubUnits.map((u) => u.id)).toEqual(["scanhub-mpu", "scanhub-slim"]);
  expect(scannerComparisonRows).toHaveLength(11);
  expect(comingSoonHardware.map((c) => c.id)).toEqual(["scanar-v2", "coaxial-scanar", "coaxial-scanar-stereo"]);
});

test("every distinct hardware, mount, scanHUB, and coming soon CTA uses a unique email subject", () => {
  const subjects = [
    scanarHero.emailSubject,
    ...scanarLineup.map((m) => m.emailSubject),
    ...scanarMounts.map((m) => m.standaloneSubject),
    ...scanarMounts.flatMap((m) =>
      m.views.filter((v) => v.emailSubject !== m.standaloneSubject).map((v) => v.emailSubject)
    ),
    ...scanHubUnits.map((u) => u.emailSubject),
    ...comingSoonHardware.map((c) => c.emailSubject),
  ];

  expect(new Set(subjects).size).toBe(subjects.length);
  for (const subject of subjects) {
    expect(subject.startsWith("Inquiry:")).toBe(true);
  }
});

test("no product pricing appears anywhere in scanAR hardware data", () => {
  const serialized = JSON.stringify({
    scanarHero,
    scanarLineup,
    scanarMounts,
    scanHubUnits,
    scannerComparisonRows,
    comingSoonHardware,
  });
  expect(serialized).not.toMatch(/\$\d/);
});
