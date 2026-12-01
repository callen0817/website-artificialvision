import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const metadata: Record<string, [string, string]> = {
  "/": ["Artificial Vision — AV scanAR M & AV Synthesis | Find your sense.", "Meet AV scanAR M for compact external LiDAR capture on iPhone and iPad powered by AV SLAM, alongside AV Synthesis Pre-VDC construction project intelligence."],
  "/av-synthesis": ["AV Synthesis — Pre-VDC prepares the preconstruction | Artificial Vision", "Verify. Direct. Clarify. Explore evidence-backed project intelligence, connected responsibilities, and sheet-processing capacity with AV Synthesis."],
  "/av-sort": ["AV Sort — Batch PDF processing and sheet labeling | Artificial Vision", "Intelligent batch PDF processing, searchable PDF conversion, titleblock recognition and sheet labeling. Coming soon."],
  "/av-shift": ["AV Shift — Spatial data to structured models | Artificial Vision", "AI-assisted conversion of spatial data, point clouds and technical drawings into structured models and workflows. Coming soon."],
  "/av-scan": ["AV Scan — Cross-Platform Capture Powered by AV SLAM | Artificial Vision", "Cross-platform, device-agnostic reality capture software powered by proprietary AV SLAM across Windows, Linux, and iOS/iPadOS."],
  "/av-suite": ["AV Suite — Software ecosystem | Artificial Vision", "Explore AV Synthesis and AV Scan alongside AV Structure, AV Snap, AV Segment, AV Splat, AV Showcase, AV Tools, AV Hero, and AV Shutter 360."],
  "/scanar": ["AV scanAR — Modular LiDAR Hardware, Mounts & scanHUB | Artificial Vision", "Explore AV scanAR M, AV scanAR, AV scanAR Stereo, Dual RTK, modular backpack/hardhat/drone mounts, AV scanHUB MPU, scanner comparisons, and upcoming scanAR V2."],
  "/av-slam": ["AV SLAM — Your Sensors. Our SLAM. | Artificial Vision", "Proprietary cross-platform, multi-sensor spatial mapping engine and OEM integration architecture by Artificial Vision."],
  "/about": ["About Artificial Vision — Find your sense.", "Construction, BIM, VDC and reality-capture experience behind Artificial Vision's software and hardware."],
  "/contact": ["Contact Artificial Vision", "Discuss AV Synthesis demos, software, reality capture, hardware and partnerships with Artificial Vision."],
  "/insights": ["Resources & Insights | Artificial Vision", "Artificial Vision product releases, construction technology insights and company updates."],
  "/admin": ["Admin | Artificial Vision", "Artificial Vision administration."],
};
export default function PageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const [title, description] = metadata[pathname] ?? (pathname.startsWith("/av-suite/") ? metadata["/av-suite"] : undefined) ?? ["Page not found | Artificial Vision", "Explore Artificial Vision's construction technology products."];
    document.title = title;
    for (const [selector, content] of [["meta[name='description']", description], ["meta[property='og:title']", title], ["meta[property='og:description']", description], ["meta[name='twitter:title']", title], ["meta[name='twitter:description']", description]]) document.querySelector(selector)?.setAttribute("content", content);
    document.querySelector("link[rel='canonical']")?.setAttribute("href", `https://artificialviz.com${pathname === "/" ? "/" : pathname}`);
  }, [pathname]);
  return null;
}