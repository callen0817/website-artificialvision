import mark from "@/assets/av-scan-logo.png";
import scanHubPhoto from "@/assets/scanhub.jpg";
import type { SpecRow } from "@/data/avSlam";

export const avScanImage = mark;
export const avScanHubImage = scanHubPhoto;

export const avScanSpecs: SpecRow[] = [
  {
    specification: "Free access",
    details: "Compatible built-in cameras, depth/LiDAR, IMU and GPS only.",
  },
  {
    specification: "Professional access",
    details: "External compatible sensors; AV scanAR or bring-your-own hardware.",
  },
  {
    specification: "Platforms",
    details: "Windows, Linux, iOS/iPadOS builds reported; Android in development.",
  },
  {
    specification: "Capture",
    details: "Mobile mapping; physical terrestrial and virtual stations are distinct workflows.",
  },
  {
    specification: "Processing",
    details: "Local/offline design; colored point clouds, structured outputs, Gaussian splatting workflow targets.",
  },
  {
    specification: "Support",
    details: "In-app AI chat; escalation and consent-based remote diagnostics planned.",
  },
  {
    specification: "Upgrades",
    details: "Included with paid annual subscription.",
  },
];

export const avScanTiers = [
  {
    id: "free",
    name: "Free Access",
    label: "Built-in device sensors",
    description:
      "Get started on your own compatible device using built-in cameras, depth/LiDAR, IMU, and GPS powered by AV SLAM.",
    bullets: [
      "Compatible built-in cameras, depth/LiDAR, IMU, and GPS only",
      "Cross-platform capture architecture (Windows, Linux, iOS/iPadOS; Android in development)",
      "Local/offline capture and project workflows",
      "In-app AI chat support",
    ],
    emailSubject: "Inquiry: AV Scan — Free & Cross-Platform Access",
    ctaLabel: "Inquire about Free Access",
  },
  {
    id: "professional",
    name: "Professional Access",
    label: "External hardware & AV scanAR",
    description:
      "Unlock external compatible sensors — connect AV scanAR hardware or bring your own supported LiDAR, stereo, depth, and camera sensors.",
    bullets: [
      "External compatible sensors: AV scanAR family or bring-your-own hardware",
      "Mobile mapping plus distinct physical terrestrial and virtual station workflows",
      "Colored point clouds, structured outputs, and AV Splat Gaussian splatting workflow targets",
      "Upgrades included with paid annual subscription",
    ],
    emailSubject: "Inquiry: AV Scan — Professional Access",
    ctaLabel: "Inquire about Professional Access",
  },
];

export const avScanNote =
  "Product roadmap and entitlement specification; individual sensor and OS support must be validated.";

export const sensorClasses = [
  { name: "LiDAR", detail: "High-accuracy geometry and mapping.", example: "RoboSense Airy" },
  { name: "RGB-D / Stereo", detail: "Depth, visual geometry and native RGB capture.", example: "Orbbec Gemini 336L" },
  { name: "Cameras", detail: "Visual reconstruction from imaging hardware where supported.", example: "USB / UVC & native iOS cameras" },
  { name: "IMU & Positioning", detail: "Motion and positioning information within compatible sensor-specific mapping pipelines.", example: "Internal IMU & GNSS / RTK targets" },
];

export const deviceProfiles = [
  { title: "Known devices", body: "Previously validated hardware can load established profiles." },
  { title: "Supported device families", body: "Manufacturer drivers and SDKs provide device capabilities and calibration." },
  { title: "Unknown devices", body: "If the available hardware capabilities support a valid spatial workflow, AV Scan can create an experimental device profile for qualification." },
];