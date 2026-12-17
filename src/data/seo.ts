export const SITE_URL = "https://artificialviz.com";
export const SITE_NAME = "Artificial Vision";

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
  ogType?: "website" | "article";
  robots?: string;
  schemaType?: "WebSite" | "SoftwareApplication" | "Product" | "AboutPage" | "ContactPage" | "CollectionPage" | "WebPage";
  applicationCategory?: string;
}

export const routeSeoList: RouteSeo[] = [
  {
    path: "/",
    title: "Artificial Vision — AV scanAR M & AV Synthesis | Find your sense.",
    description:
      "Meet AV scanAR M for compact external LiDAR capture on iPhone and iPad powered by AV SLAM, alongside AV Synthesis Pre-VDC construction project intelligence.",
    schemaType: "WebSite",
  },
  {
    path: "/av-synthesis",
    title: "AV Synthesis — Pre-VDC Construction Project Intelligence | Artificial Vision",
    description:
      "Verify, direct, and clarify construction documents before VDC begins. Explore evidence-backed project intelligence, connected responsibilities, and sheet-processing capacity in AV Synthesis.",
    schemaType: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
  },
  {
    path: "/av-scan",
    title: "AV Scan — Cross-Platform Capture Powered by AV SLAM | Artificial Vision",
    description:
      "Cross-platform, device-agnostic reality capture software powered by proprietary AV SLAM across Windows, Linux, and iOS/iPadOS with built-in or external LiDAR and stereo sensors.",
    schemaType: "SoftwareApplication",
    applicationCategory: "DesignApplication",
  },
  {
    path: "/av-slam",
    title: "AV SLAM — Your Sensors. Our SLAM. | Artificial Vision",
    description:
      "Proprietary cross-platform, multi-sensor spatial mapping engine and OEM integration architecture engineered for Windows, Linux, iOS/iPadOS, and embedded edge hardware.",
    schemaType: "SoftwareApplication",
    applicationCategory: "DeveloperApplication",
  },
  {
    path: "/scanar",
    title: "AV scanAR — Modular LiDAR Hardware, Mounts & scanHUB | Artificial Vision",
    description:
      "Explore AV scanAR M, AV scanAR, AV scanAR Stereo, Dual RTK, modular backpack, hardhat, and drone mounts, AV scanHUB MPU, scanner comparisons, and upcoming AV scanAR V2.",
    schemaType: "Product",
  },
  {
    path: "/av-sort",
    title: "AV Sort — Batch PDF Processing & Sheet Labeling | Artificial Vision",
    description:
      "Intelligent batch PDF processing, searchable PDF conversion, automatic construction drawing titleblock recognition, and sheet labeling for AEC document workflows.",
    schemaType: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
  },
  {
    path: "/av-shift",
    title: "AV Shift — Spatial Data to Structured Models | Artificial Vision",
    description:
      "AI-assisted conversion and interpretation of spatial data, point clouds, and technical construction drawings into structured models and downstream BIM workflows.",
    schemaType: "SoftwareApplication",
    applicationCategory: "DesignApplication",
  },
  {
    path: "/av-suite",
    title: "AV Suite — Connected Construction & Spatial Software | Artificial Vision",
    description:
      "Explore Artificial Vision's software ecosystem: AV Synthesis, AV Scan, AV Structure, AV Snap, AV Segment, AV Splat, AV Showcase, AV Sort, AV Shift, AV Tools Revit add-ins, AV Hero, and AV Shutter 360.",
    schemaType: "CollectionPage",
  },
  {
    path: "/av-suite/av-synthesis",
    title: "AV Synthesis in AV Suite — Pre-VDC Intelligence | Artificial Vision",
    description:
      "Overview of AV Synthesis within AV Suite: AI-powered Pre-VDC drawing and specification intelligence connecting requirements, issues, assumptions, RFIs, and schedule readiness.",
    schemaType: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
  },
  {
    path: "/av-suite/av-scan",
    title: "AV Scan in AV Suite — Universal Spatial Capture | Artificial Vision",
    description:
      "Overview of AV Scan within AV Suite: cross-platform, device-agnostic reality capture powered by AV SLAM for built-in device sensors, AV scanAR hardware, or BYO sensors.",
    schemaType: "SoftwareApplication",
    applicationCategory: "DesignApplication",
  },
  {
    path: "/av-suite/av-structure",
    title: "AV Structure — Unstructured SLAM to Structured E57 | Artificial Vision",
    description:
      "Convert unstructured SLAM point clouds into structured E57 files with embedded panospheres, Autodesk ReCap RealView spheres, pose-driven virtual waypoints, and LiDAR-photogrammetry fusion.",
    schemaType: "SoftwareApplication",
    applicationCategory: "DesignApplication",
  },
  {
    path: "/av-suite/av-snap",
    title: "AV Snap — Free Point Cloud & Model Alignment for Windows + Revit Add-In | Artificial Vision",
    description:
      "Align point clouds and models without survey control. Download the free AV Snap Windows x64 installer (.exe) and the free native Revit 2024–current AV Snap add-in under AV Tools.",
    schemaType: "SoftwareApplication",
    applicationCategory: "DesignApplication",
  },
  {
    path: "/av-suite/av-segment",
    title: "AV Segment — AI Point Cloud Classification for ReCap | Artificial Vision",
    description:
      "AI-assisted automatic point cloud segmentation for walls, windows, doors, floors, ceilings, and roofs with direct Autodesk ReCap classification compatibility.",
    schemaType: "SoftwareApplication",
    applicationCategory: "DesignApplication",
  },
  {
    path: "/av-suite/av-splat",
    title: "AV Splat — Point Clouds to Real-Time Gaussian Splats | Artificial Vision",
    description:
      "Convert survey-grade point clouds into continuous, photorealistic, real-time Gaussian splat scenes suitable for review, web embedding, and immersive spatial visualization.",
    schemaType: "SoftwareApplication",
    applicationCategory: "MultimediaApplication",
  },
  {
    path: "/av-suite/av-showcase",
    title: "AV Showcase — Offline Self-Hosted Virtual Walkthroughs | Artificial Vision",
    description:
      "Convert structured point clouds and panoramas into offline, embeddable, self-hosted virtual walkthroughs and digital twin environments without recurring platform hosting fees.",
    schemaType: "SoftwareApplication",
    applicationCategory: "MultimediaApplication",
  },
  {
    path: "/av-suite/av-sort",
    title: "AV Sort in AV Suite — Construction Drawing PDF Labeling | Artificial Vision",
    description:
      "Overview of AV Sort within AV Suite: batch PDF processing, searchable PDF conversion, titleblock recognition on construction drawings, and automated sheet labeling.",
    schemaType: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
  },
  {
    path: "/av-suite/av-shift",
    title: "AV Shift in AV Suite — Point Clouds & Drawings to Models | Artificial Vision",
    description:
      "Overview of AV Shift within AV Suite: AI-assisted interpretation of point clouds and technical drawings into structured 3D models and BIM-ready workflows, plus the free AV Shift Revit 2024–current add-in under AV Tools.",
    schemaType: "SoftwareApplication",
    applicationCategory: "DesignApplication",
  },
  {
    path: "/av-suite/av-tools",
    title: "AV Tools — Free Revit 2024–Current Ribbon & Add-Ins (NF Xplode, AV Snap, AV Shift) | Artificial Vision",
    description:
      "Download free native C# add-ins for Autodesk Revit 2024–current in the shared AV Tools ribbon, including NF Xplode for nested families and AV Snap for two-way scan-to-BIM alignment, and AV Shift for point cloud transformation and Scan-to-BIM.",
    schemaType: "SoftwareApplication",
    applicationCategory: "DesignApplication",
  },
  {
    path: "/av-suite/av-hero",
    title: "AV Hero — Reality-Capture Arcade RPG & Business Sim | Artificial Vision",
    description:
      "Playable reality-capture arcade RPG and surveying business simulation built in Godot 4.7 WebAssembly featuring authentic 3D laser scanning physics, 32 reference devices, and multiplayer co-op.",
    schemaType: "SoftwareApplication",
    applicationCategory: "GameApplication",
  },
  {
    path: "/av-suite/av-shutter-360",
    title: "AV Shutter 360 & AV Shutter 360 Stereo — Panoramic Vision Modules | Artificial Vision",
    description:
      "Upcoming global-shutter 360° panoramic machine vision modules in monocular (four fisheye cameras) and stereo (three stereo pairs) configurations with USB-C and 1/4-20 mounting.",
    schemaType: "Product",
  },
  {
    path: "/about",
    title: "About Artificial Vision — Construction, VDC & Reality Capture | Find your sense.",
    description:
      "Meet the construction, BIM, VDC, and reality-capture expertise behind Artificial Vision's Pre-VDC intelligence software, AV SLAM mapping engine, and modular scanAR hardware.",
    schemaType: "AboutPage",
  },
  {
    path: "/contact",
    title: "Contact Artificial Vision — Demos, Hardware & Partnerships",
    description:
      "Connect with Artificial Vision engineers to discuss AV Synthesis demonstrations, AV SLAM licensing, AV scanAR hardware and mounts, Revit add-ins, and strategic partnerships.",
    schemaType: "ContactPage",
  },
  {
    path: "/insights",
    title: "Resources & Insights — Construction Technology & Reality Capture | Artificial Vision",
    description:
      "Product release notes, Pre-VDC workflows, spatial capture insights, and engineering updates from Artificial Vision.",
    schemaType: "CollectionPage",
  },
  {
    path: "/admin",
    title: "Admin | Artificial Vision",
    description: "Artificial Vision internal administration console.",
    robots: "noindex, nofollow",
    schemaType: "WebPage",
  },
];

export const routeSeoMap: Record<string, RouteSeo> = Object.fromEntries(
  routeSeoList.map((entry) => [entry.path, entry])
);

export const prerenderRoutes: string[] = routeSeoList
  .filter((entry) => entry.path !== "/admin")
  .map((entry) => entry.path);

export const notFoundSeo: RouteSeo = {
  path: "/404",
  title: "Page Not Found | Artificial Vision",
  description: "Explore Artificial Vision's construction technology software, AV SLAM, AV scanAR hardware, and free Revit add-ins.",
  robots: "noindex, follow",
  schemaType: "WebPage",
};

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

export function getCanonicalUrl(pathname: string): string {
  const normalized = normalizePathname(pathname);
  return normalized === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export function getRouteSeo(pathname: string): RouteSeo {
  const normalized = normalizePathname(pathname);
  if (routeSeoMap[normalized]) return routeSeoMap[normalized];
  if (normalized.startsWith("/av-suite/")) return routeSeoMap["/av-suite"];
  return notFoundSeo;
}

export function buildStructuredData(pathname: string, seo: RouteSeo): Record<string, unknown> {
  const canonical = getCanonicalUrl(pathname);
  const organization = {
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon.png`,
    email: "chris@consultc4.com",
    slogan: "Find your sense.",
  };

  if (seo.path === "/") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        organization,
        {
          "@type": "WebSite",
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          description: seo.description,
        },
      ],
    };
  }

  if (seo.schemaType === "SoftwareApplication") {
    return {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: seo.title.split(" — ")[0],
      description: seo.description,
      url: canonical,
      applicationCategory: seo.applicationCategory ?? "BusinessApplication",
      publisher: organization,
    };
  }

  if (seo.schemaType === "Product") {
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: seo.title.split(" — ")[0],
      description: seo.description,
      url: canonical,
      brand: { "@type": "Brand", name: SITE_NAME },
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": seo.schemaType ?? "WebPage",
    name: seo.title,
    description: seo.description,
    url: canonical,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
    publisher: organization,
  };
}
