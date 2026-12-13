import toolsMark from "../assets/av-tools-logo.png";
import nfXplodeMark from "../assets/av-nf-xplode.png";
import avSnapMark from "../assets/av-snap-logo.png";
import avShiftMark from "../assets/av-shift-logo.png";
import artwork from "../assets/av-tools-hero.jpg";
import type { SuiteProduct } from "./site";

const nfXplodeDownloadUrl = new URL("../assets/nf-xplode-download.zip", import.meta.url).href;
const avSnapRevitDownloadUrl = new URL("../assets/av-snap-revit-download.zip", import.meta.url).href;
const avShiftRevitDownloadUrl = new URL("../assets/av-shift-revit-download.zip", import.meta.url).href;

export interface RevitPlugin {
  id: string;
  name: string;
  compatibility: string;
  description: string;
  icon: string;
  price: number;
  downloadUrl: string | null;
  downloadFileName?: string;
}

export const revitPlugins: RevitPlugin[] = [
  {
    id: "nf-xplode",
    name: "NF Xplode",
    compatibility: "Revit 2024–current · AV Tools ribbon",
    description:
      "Explodes nested Revit families into a simplified family while retaining the exact scale you have set.",
    icon: nfXplodeMark,
    price: 0,
    downloadUrl: nfXplodeDownloadUrl,
    downloadFileName: "NF-Xplode-Revit-Plugin.zip",
  },
  {
    id: "av-snap-revit",
    name: "AV Snap",
    compatibility: "Revit 2024–current · Native C# (no pyRevit)",
    description:
      "Two-way rigid scan-to-BIM alignment directly inside Revit (Model to Cloud and Cloud to Model) with 360° Auto-Align, Control Points, Manual transforms, and .alignment.json interop.",
    icon: avSnapMark,
    price: 0,
    downloadUrl: avSnapRevitDownloadUrl,
    downloadFileName: "AV-Snap-Revit-2024-Current.zip",
  },
  {
    id: "av-shift-revit",
    name: "AV Shift",
    compatibility: "Revit 2024–current · Native C# (no pyRevit)",
    description:
      "Coordinate, datum and unit transformation for point clouds, plus the automated Scan-to-BIM engine, launched as a native C# add-in from the shared AV Tools ribbon in Revit alongside Learn from Final RVT. Run install_revit_addin.bat to add it to your existing AV Tools tab (no pyRevit required).",
    icon: avShiftMark,
    price: 0,
    downloadUrl: avShiftRevitDownloadUrl,
    downloadFileName: "AV-Shift-Revit-2024-Current.zip",
  },
];

export const avToolsProduct: SuiteProduct = {
  id: "av-tools",
  name: "AV Tools",
  stage: "Tools — Revit 2024–current ribbon",
  tagline: "Unified Revit ribbon (2024–current) for all Artificial Vision Revit add-ins",
  logo: toolsMark,
  image: artwork,
  imageCaption: "Unified Revit 2024–current add-in ribbon · Conceptual illustration",
  status: "Free to download and use · Autodesk Revit 2024–current",
  description:
    "AV Tools is a shared Autodesk Revit ribbon for Revit 2024 through current versions (2024, 2025, 2026, 2027+) that brings all Artificial Vision Revit add-in tools together in one tab. Install any tool individually and its installer automatically joins the shared AV Tools ribbon without overwriting your other AV add-ins.",
  features: [
    "Single shared AV Tools ribbon tab for Autodesk Revit 2024–current",
    "Native C# add-ins with multi-target builds (Revit 2024, 2025–2026, 2027+) — no pyRevit required",
    "Modular installers that add or remove individual tools without affecting other AV Tools",
    "Free to download and use across commercial and personal Revit workflows",
  ],
  outputs: ["Revit 2024–current", "Shared AV Tools ribbon", "Free add-ins"],
};