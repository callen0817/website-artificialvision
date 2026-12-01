import { expect, test } from "bun:test";
import {
  avSlamBriefNote,
  avSlamSpecs,
  slamAlgorithmComparison,
  slamInquiryPlatforms,
} from "./avSlam";

test("AV SLAM comparison covers AV SLAM plus all 7 reference algorithms", () => {
  expect(slamAlgorithmComparison.map((row) => row.engine)).toEqual([
    "AV SLAM",
    "FAST-LIO2",
    "FAST-LIVO2",
    "LIO-SAM",
    "ORB-SLAM3",
    "RTAB-Map",
    "KISS-ICP",
    "OpenVINS",
  ]);
});

test("AV SLAM inquiry platforms match Windows, Linux, OEM, and iOS with unique email subjects", () => {
  expect(slamInquiryPlatforms.map((p) => p.id)).toEqual(["windows", "linux", "oem", "ios"]);
  const subjects = slamInquiryPlatforms.map((p) => p.emailSubject);
  expect(new Set(subjects).size).toBe(subjects.length);
});

test("AV SLAM specs preserve performance caveat and contain no pricing", () => {
  const combined = `${avSlamBriefNote} ${avSlamSpecs.map((s) => `${s.specification} ${s.details}`).join(" ")}`;
  expect(combined.toLowerCase()).toContain("no accuracy superiority claim");
  expect(combined).not.toMatch(/\$\d/);
});
