import avSegmentLogo from "@/assets/av-segment-logo.png";
import avSnapLogo from "@/assets/av-snap-logo.png";
import avSplatLogo from "@/assets/av-splat-logo.png";
import avStructureLogo from "@/assets/av-structure-logo.png";
import avShowcaseLogo from "@/assets/av-showcase-logo.png";
import avSegmentHero from "@/assets/av-segment-hero.jpg";
import avSnapHero from "@/assets/av-snap-hero.jpg";
import avSplatHero from "@/assets/av-splat-hero.jpg";
import avStructureHero from "@/assets/av-structure-hero.jpg";
import avShowcaseHero from "@/assets/av-showcase-hero.jpg";
import { synthesisAssetUrl } from "@/data/synthesisAsset";
import synthesisHero from "@/assets/av-synthesis-hero.jpg";
import { avScanImage } from "@/data/avScan";
import avScanHero from "@/assets/av-scan-hero.jpg";

export const CONTACT_EMAIL = "chris@consultc4.com";

export const mailtoInquiry = (subject: string, intro: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(intro)}`;

export interface SuiteProduct {
  id: string;
  name: string;
  stage: string;
  tagline: string;
  logo: string;
  image: string;
  description: string;
  features: string[];
  outputs: string[];
  status: string;
  href?: string;
  imageCaption?: string;
}

export const suiteProducts: SuiteProduct[] = [
  {
    id: "av-synthesis",
    name: "AV Synthesis",
    stage: "Pre-VDC — Project intelligence",
    tagline: "Evidence-backed construction project intelligence",
    logo: synthesisAssetUrl,
    image: synthesisHero,
    imageCaption: "Construction document intelligence · Conceptual illustration",
    status: "Primary commercial product",
    href: "/av-synthesis",
    description: "AI-powered Pre-VDC intelligence that transforms construction documents into connected, evidence-backed project information before modeling, coordination, and construction depend on it. Artificial Vision's first major commercial software release connects requirements, issue findings, assumptions, RFIs, responsibility, affected schedule activities, and readiness—with evidence-first human review.",
    features: ["Drawing and specification intelligence", "Evidence-linked requirements, issues, and assumptions", "RFIs, responsibility, assignment, and accountability", "Schedule relationships, Upcoming Work, and readiness", "Trade Intelligence, revisions, regulatory verification, search, and reports"],
    outputs: ["Project intelligence", "Evidence-linked findings", "Readiness states"],
  },
  {
    id: "av-scan",
    name: "AV Scan",
    stage: "Capture — Powered by AV SLAM",
    tagline: "Cross-platform, device-agnostic reality capture",
    logo: avScanImage,
    image: avScanHero,
    imageCaption: "Universal spatial capture · Conceptual illustration",
    status: "Primary software product",
    href: "/av-scan",
    description: "Cross-platform, device-agnostic reality capture software powered by proprietary AV SLAM. Run across Windows, Linux, and iOS/iPadOS (Android in development) with compatible built-in sensors, AV scanAR hardware, or bring-your-own LiDAR, depth, stereo, and camera sensors.",
    features: ["Powered by proprietary AV SLAM engine", "Cross-platform builds (Windows, Linux, iOS/iPadOS; Android in development)", "Free built-in sensor access & Professional external hardware access", "Local/offline mobile mapping plus physical terrestrial and virtual stations", "Cross-capture and cross-project registration with source preservation"],
    outputs: ["Colored point clouds", "Structured outputs", "Gaussian splatting workflow"],
  },
  {
    id: "av-structure",
    status: "In Development",
    name: "AV Structure",
    stage: "01 — Structure",
    tagline: "Structured spatial data processing",
    logo: avStructureLogo,
    image: avStructureHero,
    description:
      "AV Structure converts unstructured SLAM data into structured E57 files with embedded panospheres and Autodesk ReCap RealView spheres. Using pose information and captured photography or photogrammetry, it generates virtual waypoints that intelligently split point clouds along realistic scanner hardware fields of view. This is critical for merging LiDAR with photogrammetry — especially in the drone industry — and lets terrestrial-grade projects be completed faster on SLAM hardware without sacrificing the flexibility of terrestrial data.",
    features: [
      "Unstructured SLAM → structured E57",
      "Embedded panospheres and ReCap RealView spheres",
      "Pose-driven virtual waypoint generation",
      "FOV-aware intelligent point cloud splitting",
      "LiDAR + photogrammetry fusion for drone workflows",
    ],
    outputs: ["Structured E57", "RealView spheres", "Waypoint graph"],
  },
  {
    id: "av-snap",
    status: "Free download · Windows x64 installer (.exe) + Revit 2024–current add-in",
    name: "AV Snap",
    stage: "02 — Align",
    tagline: "Automated spatial alignment",
    logo: avSnapLogo,
    image: avSnapHero,
    description:
      "AV Snap aligns point clouds and models to themselves and to each other — cloud to cloud, model to model, cloud to model, and the reverse. Data is often captured without survey control, and AV Snap makes accurate registration possible regardless. Download the free AV Snap Windows desktop installer (.exe) directly below, or grab the free native Revit 2024–current add-in under AV Tools for two-way Model ↔ Point Cloud alignment inside any Revit project.",
    features: [
      "Point cloud ↔ point cloud registration",
      "Point cloud ↔ model registration",
      "Model ↔ model registration",
      "Free Windows x64 desktop installer (.exe) available now",
      "Free native Revit 2024–current add-in under AV Tools (Model to Cloud & Cloud to Model)",
      "No survey control required — removes manual alignment time and human error",
    ],
    outputs: ["Windows x64 installer (.exe)", "Registered datasets", "Transform matrices", "Revit 2024–current add-in"],
  },
  {
    id: "av-segment",
    status: "In Development",
    name: "AV Segment",
    stage: "03 — Classify",
    tagline: "AI-assisted point cloud classification",
    logo: avSegmentLogo,
    image: avSegmentHero,
    description:
      "AV Segment ingests a point cloud and segments the data automatically. Current support covers walls, windows, doors, floors, ceilings, and roofs, with further categories in development. Critically, the segmentation is compatible with Autodesk ReCap classifications, so results drop straight into existing documentation, BIM, and QA workflows without translation.",
    features: [
      "Walls, windows, doors, floors, ceilings, roofs",
      "Autodesk ReCap classification compatibility",
      "Additional categories in active development",
      "Batch processing across large captures",
      "Direct point cloud ingest",
    ],
    outputs: ["Classified point cloud", "ReCap-ready classes", "Per-class exports"],
  },
  {
    id: "av-splat",
    status: "In Development",
    name: "AV Splat",
    stage: "04 — Reconstruct",
    tagline: "Spatial visualization and reconstruction",
    logo: avSplatLogo,
    image: avSplatHero,
    description:
      "AV Splat converts point clouds into Gaussian splats — turning survey-grade capture data into continuous, photorealistic, real-time renderable scenes. Dense scans become lightweight visual assets suitable for review, presentation, web embedding, and immersive spatial experiences, while retaining the geometry of the source capture.",
    features: [
      "Point cloud → Gaussian splat conversion",
      "Photorealistic real-time rendering",
      "Lightweight output for web, AR, and VR",
      "Retains source capture geometry",
      "Batch conversion support",
    ],
    outputs: ["Gaussian splat scene", "Web-ready viewer asset"],
  },
  {
    id: "av-showcase",
    status: "In Development",
    name: "AV Showcase",
    stage: "05 — Deliver",
    tagline: "Offline digital twin environments",
    logo: avShowcaseLogo,
    image: avShowcaseHero,
    description:
      "AV Showcase converts point clouds into virtual walkthroughs comparable to Matterport and similar platforms. Point cloud data is structured, if it is not already, and the resulting panoramas and point cloud data are fused into an offline virtual walkthrough that can be embedded anywhere. Bypass steadily rising hosting fees by hosting your own captured data — or convert data you already host into something offline and permanently viewable.",
    features: [
      "Point cloud → navigable virtual walkthrough",
      "Panorama and point cloud fusion",
      "Offline capable and embeddable",
      "Self-hosted — no recurring platform fees",
      "Converts existing hosted tours to offline assets",
    ],
    outputs: ["Embeddable walkthrough", "Offline package", "Panorama set"],
  },
];