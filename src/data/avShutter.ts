import artificialVisionLogo from "@/assets/artificial-vision-logo-white.png";
import shutter360Concept from "@/assets/shutter-360.jpg";
import shutter360StereoConcept from "@/assets/shutter-360-stereo.jpg";
import type { SuiteProduct } from "@/data/site";

export const avShutterPhotos = [
  {
    src: shutter360Concept,
    alt: "AV Shutter 360 panoramic machine vision module concept render showing four global-shutter fisheye cameras and a universal 1/4-20 threaded mount",
    caption: "AV Shutter 360 · Four global-shutter fisheye cameras (Concept render)",
  },
  {
    src: shutter360StereoConcept,
    alt: "AV Shutter 360 Stereo panoramic machine vision module concept render showing three stereo pairs (six sensors) and a universal 1/4-20 threaded mount",
    caption: "AV Shutter 360 Stereo · Three stereo pairs / six sensors (Concept render)",
  },
];

export const avShutterVariants = [
  {
    name: "AV Shutter 360",
    cameraType: "Monocular",
    opticalDesign: "Four global-shutter fisheye cameras",
    depth: "Monocular panoramic imagery; no native stereo depth claim",
    status: "Coming Soon",
  },
  {
    name: "AV Shutter 360 Stereo",
    cameraType: "Stereo",
    opticalDesign: "Three stereo pairs / six sensors",
    depth: "Short-range stereo depth target; baseline and range TBD",
    status: "Coming Soon",
  },
];

export const avShutterProduct: SuiteProduct = {
  id: "av-shutter-360",
  name: "AV Shutter 360 & AV Shutter 360 Stereo",
  stage: "Capture — Panoramic machine vision modules",
  tagline: "Global-shutter 360° vision in monocular or stereo panoramic configurations.",
  status: "Coming Soon — Concept renders shown; final specifications TBD",
  logo: artificialVisionLogo,
  image: avShutterPhotos[0].src,
  description:
    "The AV Shutter 360 Suite brings synchronized global-shutter 360° vision to standalone capture and upcoming AV scanAR V2 systems. Choose AV Shutter 360 with four global-shutter fisheye cameras for monocular panoramic imagery, or AV Shutter 360 Stereo with three stereo pairs (six sensors) targeting short-range stereo depth alongside 360° panoramas. Both modules target single USB-C host connectivity and universal 1/4-20 mounting. Supplied images are concept renders; calibrated coverage, resolution, frame rate, power, weight, and IP rating are TBD.",
  features: [
    "AV Shutter 360: four global-shutter fisheye cameras for 360° panoramic imagery (monocular, no native stereo depth claim)",
    "AV Shutter 360 Stereo: three stereo pairs / six sensors targeting 360° panoramic imagery and short-range stereo depth",
    "Single USB-C host connection and synchronized capture target",
    "Universal 1/4-20 attachment concept for standalone mounting or AV scanAR V2 integration",
    "Designed to pair with AV SLAM and AV Scan capture workflows",
    "Concept renders shown — final resolution, frame rate, power, dimensions, weight, and IP rating TBD",
  ],
  outputs: ["360° panoramic imagery", "Short-range stereo depth (Stereo)", "Standalone or scanAR V2"],
};