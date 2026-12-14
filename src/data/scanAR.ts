import scanarMPhoto from "@/assets/scanar-m.jpg";
import scanarRigPhoto from "@/assets/scanar-rig.jpg";
import scanarRtkRigPhoto from "@/assets/scanar-rtk-rig.jpg";
import scanarStereoRtkPhoto from "@/assets/scanar-stereo-rtk.jpg";
import scanarStereoPhoto from "@/assets/scanar-stereo.jpg";
import scanHubPhoto from "@/assets/scanhub.jpg";
import backpackFrontPhoto from "@/assets/scanar-backpack-front.jpg";
import backpackRearPhoto from "@/assets/scanar-backpack-rear.jpg";
import backpackRtkPhoto from "@/assets/scanar-backpack-rtk.jpg";
import backpackStereoPhoto from "@/assets/scanar-backpack-stereo.jpg";
import hardhatRtkPhoto from "@/assets/scanar-hardhat-rtk.jpg";
import hardhatStereoPhoto from "@/assets/scanar-hardhat-stereo.jpg";
import droneRtkPhoto from "@/assets/scanar-drone-rtk.jpg";
import droneStereoPhoto from "@/assets/scanar-drone-stereo.jpg";
import coaxialRtkPhoto from "@/assets/scanar-coaxial-rtk.jpg";
import coaxialStereoPhoto from "@/assets/scanar-coaxial-stereo.jpg";
import scanarV2Photo from "@/assets/scanar-v2.jpg";
import type { SpecRow } from "@/data/avSlam";

export interface ScanarModelVariant {
  id: string;
  label: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export interface ScanarModel {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  variants?: ScanarModelVariant[];
  description: string;
  specs: SpecRow[];
  disclaimer: string;
  emailSubject: string;
  emailIntro: string;
  referenceLinks?: { label: string; url: string }[];
}

export interface MountView {
  id: string;
  label: string;
  src: string;
  alt: string;
  caption: string;
  emailSubject: string;
  ctaLabel: string;
}

export interface ScanarMountSystem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  compatibility: string[];
  standaloneSubject: string;
  standaloneLabel: string;
  views: MountView[];
}

export interface ScanHubUnit {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  description: string;
  specs: SpecRow[];
  disclaimer: string;
  emailSubject: string;
  referenceUrl?: string;
}

export interface ScannerComparisonRow {
  system: string;
  lidar: string;
  rgbDepthImu: string;
  gnssRtk: string;
  mobileStation: string;
  cSlam: string;
  liveViewHost: string;
  processing: string;
  pointCloudStructured: string;
  gaussianSplat: string;
  isAv?: boolean;
}

export interface ComingSoonHardware {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  darkFrame?: boolean;
  description: string;
  specs: SpecRow[];
  disclaimer: string;
  emailSubject: string;
}

export const scanarHero = {
  eyebrow: "AV scanAR Hardware Ecosystem · Powered by AV SLAM",
  headline: "Modular scanning hardware and mounts built for AV SLAM.",
  description:
    "From bring-your-own iPhone/iPad capture with AV scanAR M to modular stereo, Dual RTK, hardhat, backpack, and aerial mounts powered by AV scanHUB MPU — every configuration runs on Artificial Vision's proprietary AV SLAM and AV Scan stack.",
  heroImage: scanarRigPhoto,
  heroAlt: "AV scanAR sensor rig with RoboSense Airy hemispherical LiDAR dome and multi-camera array",
  heroCaption: "AV scanAR · LiDAR + Multi-Camera",
  secondaryImage: scanarStereoPhoto,
  secondaryAlt: "AV scanAR Stereo sensor module with RoboSense Airy LiDAR dome and Orbbec Gemini 336L global-shutter stereo camera",
  emailSubject: "Inquiry: AV scanAR Hardware Lineup",
  emailIntro:
    "I'm interested in the AV scanAR hardware ecosystem and would like to discuss configurations, mounts, and availability.",
};

export const scanarLineup: ScanarModel[] = [
  {
    id: "scanar-m",
    name: "AV scanAR M",
    subtitle: "Bring your own compatible phone or tablet. Compact external LiDAR capture.",
    badge: "BYO iPhone / iPad · External LiDAR",
    image: scanarMPhoto,
    imageAlt: "AV scanAR M LiDAR mount shown attached to an iPad, front mount view, and side profile",
    imageCaption: "AV scanAR M · Mounted on iPad, front, and side views",
    description:
      "Connect external RoboSense Airy LiDAR directly to a compatible iPhone or iPad while utilizing the host's native cameras and sensors. Universal 1/4-20 mounting supports handheld, backpack, hardhat, and tripod workflows.",
    specs: [
      { specification: "LiDAR", details: "RoboSense Airy: 96 channels; 360° H × 90° V; 856,320 points/s; 10 Hz." },
      { specification: "Range / sensor accuracy", details: "60 m maximum; 30 m at 10% reflectance; typical 15 mm (1 sigma), sensor only." },
      { specification: "Sensor interface", details: "100 Mbps Ethernet UDP; 9–32 V DC; typical 8 W; internal IMU." },
      { specification: "Capture modes", details: "Mobile SLAM; physical station capture with detachable motorized mount (development)." },
      { specification: "Host / imaging", details: "iPhone or iPad; native cameras and available native sensors. Android external sensor support pending." },
      { specification: "Mounting", details: "Universal 1/4-20 mounting; handheld, backpack, hardhat and tripod targets. Not drone rated." },
      { specification: "Display", details: "Optional wired AR glasses; display only." },
      { specification: "System metrics", details: "Weight, runtime, accuracy, enclosure IP and output throughput: TBD." },
    ],
    disclaimer:
      "Airy component values are not complete-system ratings. External LiDAR operation and simultaneous display/power require host-specific testing.",
    emailSubject: "Inquiry: AV scanAR M",
    emailIntro: "I'm interested in AV scanAR M (external LiDAR mount for iPhone/iPad). Please share details and availability.",
    referenceLinks: [
      { label: "RoboSense Airy manual", url: "https://github.com/RoboSense-Robotics/product-manual/blob/main/docs/en/Airy.md" },
    ],
  },
  {
    id: "scanar",
    name: "AV scanAR",
    subtitle: "Modular mobile LiDAR with optional monocular imagery and mobile or dedicated edge processing.",
    badge: "Modular Mobile LiDAR",
    image: scanarRigPhoto,
    imageAlt: "AV scanAR sensor rig with RoboSense Airy hemispherical LiDAR dome and multi-camera array",
    imageCaption: "AV scanAR · Modular LiDAR dome and multi-camera sensor rig",
    description:
      "Modular RoboSense Airy LiDAR capture paired with optional monocular imaging and your choice of compatible mobile host or AV scanHUB MPU / Linux edge compute across handheld, backpack, hardhat, tripod, and UAV mounts.",
    specs: [
      { specification: "LiDAR", details: "RoboSense Airy: 96 channels; 360° H × 90° V; 856,320 points/s; 10 Hz." },
      { specification: "Range / sensor accuracy", details: "60 m maximum; 30 m at 10% reflectance; typical 15 mm (1 sigma), sensor only." },
      { specification: "Sensor interface", details: "100 Mbps Ethernet UDP; 9–32 V DC; typical 8 W; internal IMU." },
      { specification: "Capture modes", details: "Mobile SLAM; physical station capture with detachable motorized mount (development)." },
      { specification: "Imaging", details: "Optional monocular camera; exact model, resolution, shutter and FOV TBD." },
      { specification: "Compute", details: "Compatible mobile host or AV scanHUB MPU / Linux; final bundle contents TBD." },
      { specification: "Mounting", details: "Handheld, backpack, hardhat, tripod and UAV integration targets." },
      { specification: "System metrics", details: "Accuracy, dimensions, weight, IP rating, battery life and complete-system throughput TBD." },
    ],
    disclaimer: "Configuration brief; production qualification pending.",
    emailSubject: "Inquiry: AV scanAR",
    emailIntro: "I'm interested in AV scanAR modular LiDAR hardware. Please share configuration options and availability.",
    referenceLinks: [
      { label: "RoboSense Airy manual", url: "https://github.com/RoboSense-Robotics/product-manual/blob/main/docs/en/Airy.md" },
    ],
  },
  {
    id: "scanar-stereo",
    name: "AV scanAR Stereo",
    subtitle: "LiDAR geometry with optional global-shutter stereo depth and RGB imaging.",
    badge: "LiDAR + Global-Shutter Stereo",
    image: scanarStereoPhoto,
    imageAlt: "AV scanAR Stereo module combining a RoboSense Airy LiDAR dome and Orbbec Gemini 336L global-shutter stereo camera",
    imageCaption: "AV scanAR Stereo · RoboSense Airy LiDAR + Orbbec Gemini 336L stereo module",
    description:
      "Combines RoboSense Airy hemispherical LiDAR with an optional Orbbec Gemini 336L global-shutter IR stereo depth and RGB camera module for richer visual texture and close-range depth capture across modular mounts.",
    specs: [
      { specification: "LiDAR", details: "RoboSense Airy: 96 channels; 360° H × 90° V; 856,320 points/s; 10 Hz." },
      { specification: "Range / sensor accuracy", details: "60 m maximum; 30 m at 10% reflectance; typical 15 mm (1 sigma), sensor only." },
      { specification: "Sensor interface", details: "100 Mbps Ethernet UDP; 9–32 V DC; typical 8 W; internal IMU." },
      { specification: "Capture modes", details: "Mobile SLAM; physical station capture with detachable motorized mount (development)." },
      { specification: "Stereo module", details: "Optional Orbbec Gemini 336L: 95 mm baseline; global-shutter IR and RGB." },
      { specification: "Depth", details: "Optional stereo: 1280 × 800 at 30 fps; 90° × 65° FOV; 0.17–20+ m working range (0.25–6 m ideal)." },
      { specification: "RGB", details: "Optional stereo module: up to 1280 × 800 at 60 fps; 94° × 68° FOV; USB-C 3.0." },
      { specification: "Compute / mounting", details: "Compatible mobile host or AV scanHUB MPU; modular handheld, backpack, hardhat, tripod and UAV targets." },
    ],
    disclaimer:
      "LiDAR/stereo synchronization, calibration and fused accuracy remain to be validated. Full system weight, IP, runtime and precision TBD.",
    emailSubject: "Inquiry: AV scanAR Stereo",
    emailIntro: "I'm interested in AV scanAR Stereo (Airy LiDAR + Orbbec Gemini 336L). Please share configuration options and availability.",
    referenceLinks: [
      { label: "RoboSense Airy manual", url: "https://github.com/RoboSense-Robotics/product-manual/blob/main/docs/en/Airy.md" },
      { label: "Orbbec Gemini 336L", url: "https://www.orbbec.com/products/stereo-vision-camera/gemini-336l/" },
    ],
  },
  {
    id: "scanar-dual-rtk",
    name: "AV scanAR Dual RTK",
    subtitle: "AV scanAR and AV scanAR Stereo variants with dual RTK positioning upgrade.",
    badge: "Dual RTK Positioning Upgrade",
    image: scanarRtkRigPhoto,
    imageAlt: "AV scanAR Dual RTK sensor rig with RoboSense Airy LiDAR dome, multi-camera array, and twin GNSS RTK antennas",
    imageCaption: "AV scanAR Dual RTK · LiDAR dome, multi-camera array, and twin RTK antennas",
    variants: [
      {
        id: "scanar-rtk",
        label: "AV scanAR Dual RTK",
        image: scanarRtkRigPhoto,
        imageAlt: "AV scanAR Dual RTK sensor rig with RoboSense Airy LiDAR dome, multi-camera array, and twin GNSS RTK antennas",
        imageCaption: "AV scanAR Dual RTK · LiDAR dome, multi-camera array, and twin RTK antennas",
      },
      {
        id: "scanar-stereo-rtk",
        label: "AV scanAR Stereo Dual RTK",
        image: scanarStereoRtkPhoto,
        imageAlt: "AV scanAR Stereo Dual RTK sensor rig with RoboSense Airy LiDAR dome, Orbbec Gemini 336L stereo camera, and twin GNSS RTK antennas",
        imageCaption: "AV scanAR Stereo Dual RTK · LiDAR dome, stereo camera, and twin RTK antennas",
      },
    ],
    description:
      "Adds dual RTK receivers and antennas to AV scanAR or AV scanAR Stereo for outdoor georeferencing and heading capability, with local AV SLAM fallback in GNSS-denied indoor or obstructed environments.",
    specs: [
      { specification: "Variants", details: "AV scanAR Dual RTK / AV scanAR Stereo Dual RTK; base sensor specifications unchanged." },
      { specification: "GNSS architecture", details: "Dual RTK receivers / antennas intended; exact receiver, baseline and correction protocol TBD." },
      { specification: "Positioning", details: "Georeferencing and heading capability target; accuracy depends on corrections, geometry and sky visibility." },
      { specification: "GNSS-denied use", details: "Local SLAM fallback target." },
      { specification: "Integration", details: "Time synchronization and lever-arm calibration required." },
      { specification: "Validation", details: "Absolute position, heading, fix availability, reacquisition and repeatability TBD." },
    ],
    disclaimer:
      "Do not expect advertised centimeter-level complete-system accuracy before field validation. Dual RTK does not guarantee a fixed solution.",
    emailSubject: "Inquiry: AV scanAR Dual RTK",
    emailIntro: "I'm interested in the AV scanAR Dual RTK / AV scanAR Stereo Dual RTK upgrade. Please share details and availability.",
  },
];

export const scanarMounts: ScanarMountSystem[] = [
  {
    id: "mount-backpack",
    name: "Backpack Mount & Carrier",
    subtitle: "Telescoping mast backpack available standalone or configured with scanAR / scanAR Stereo",
    description:
      "Purpose-built scanning backpack with an integrated telescoping 1/4-20 mast and dedicated internal compartment for AV scanHUB MPU and power. Purchase the backpack mount on its own or paired with AV scanAR or AV scanAR Stereo.",
    compatibility: ["AV scanAR M", "AV scanAR", "AV scanAR Stereo", "AV scanAR Dual RTK", "AV scanHUB MPU"],
    standaloneSubject: "Inquiry: AV scanAR Backpack Mount",
    standaloneLabel: "Inquire: Backpack Mount Only",
    views: [
      {
        id: "backpack-front",
        label: "Mount Front",
        src: backpackFrontPhoto,
        alt: "Artificial Vision scanning backpack front view with telescoping 1/4-20 sensor mast",
        caption: "Backpack Mount · Front view with telescoping 1/4-20 mast",
        emailSubject: "Inquiry: AV scanAR Backpack Mount",
        ctaLabel: "Inquire about Backpack Mount",
      },
      {
        id: "backpack-rear",
        label: "Mount Harness",
        src: backpackRearPhoto,
        alt: "Artificial Vision scanning backpack rear view showing padded harness and AV shoulder straps",
        caption: "Backpack Mount · Rear harness and ergonomic straps",
        emailSubject: "Inquiry: AV scanAR Backpack Mount",
        ctaLabel: "Inquire about Backpack Mount",
      },
      {
        id: "backpack-scanar",
        label: "With scanAR",
        src: backpackRtkPhoto,
        alt: "AV scanAR LiDAR and multi-camera rig mounted on the Artificial Vision backpack mast",
        caption: "Backpack Configuration · Mounted with AV scanAR",
        emailSubject: "Inquiry: AV scanAR Backpack Kit",
        ctaLabel: "Inquire about scanAR Backpack Kit",
      },
      {
        id: "backpack-stereo",
        label: "With scanAR Stereo",
        src: backpackStereoPhoto,
        alt: "AV scanAR Stereo mounted on the Artificial Vision backpack mast",
        caption: "Backpack Configuration · Mounted with AV scanAR Stereo",
        emailSubject: "Inquiry: AV scanAR Stereo Backpack Kit",
        ctaLabel: "Inquire about scanAR Stereo Backpack Kit",
      },
    ],
  },
  {
    id: "mount-hardhat",
    name: "Hardhat Mount & Wearable Kit",
    subtitle: "Hands-free overhead capture mount for job sites — available standalone or as a full kit",
    description:
      "Low-profile top mount engineered for hands-free walking capture on active construction and industrial sites. Keeps sensors above shoulder obstructions while pairing with AV scanAR, AV scanAR Stereo, or AV scanAR M.",
    compatibility: ["AV scanAR M", "AV scanAR", "AV scanAR Stereo", "AV scanAR Dual RTK"],
    standaloneSubject: "Inquiry: AV scanAR Hardhat Mount",
    standaloneLabel: "Inquire: Hardhat Mount Only",
    views: [
      {
        id: "hardhat-scanar",
        label: "With scanAR",
        src: hardhatRtkPhoto,
        alt: "AV scanAR LiDAR and multi-camera rig mounted on a carbon-fiber Artificial Vision hardhat",
        caption: "Hardhat Configuration · Mounted with AV scanAR",
        emailSubject: "Inquiry: AV scanAR Hardhat Kit",
        ctaLabel: "Inquire about scanAR Hardhat Kit",
      },
      {
        id: "hardhat-stereo",
        label: "With scanAR Stereo",
        src: hardhatStereoPhoto,
        alt: "AV scanAR Stereo mounted on a carbon-fiber Artificial Vision hardhat",
        caption: "Hardhat Configuration · Mounted with AV scanAR Stereo",
        emailSubject: "Inquiry: AV scanAR Stereo Hardhat Kit",
        ctaLabel: "Inquire about scanAR Stereo Hardhat Kit",
      },
    ],
  },
  {
    id: "mount-drone",
    name: "Drone Mount & Aerial Platform",
    subtitle: "Underslung UAV payload mount for AV scanAR and AV scanAR Stereo",
    description:
      "Modular aerial mounting integration for multirotor inspection platforms, carrying AV scanAR or AV scanAR Stereo with Dual RTK options and onboard AV scanHUB compute. Standalone drone mount inquiries supported (note: AV scanAR M is not drone rated).",
    compatibility: ["AV scanAR", "AV scanAR Stereo", "AV scanAR Dual RTK", "AV scanHUB MPU"],
    standaloneSubject: "Inquiry: AV scanAR Drone Mount",
    standaloneLabel: "Inquire: Drone Mount Only",
    views: [
      {
        id: "drone-scanar",
        label: "With scanAR",
        src: droneRtkPhoto,
        alt: "Caged multirotor drone carrying underslung AV scanAR LiDAR and multi-camera payload with top Scan AR module",
        caption: "Aerial Configuration · Caged multirotor with AV scanAR",
        emailSubject: "Inquiry: AV scanAR Drone Kit",
        ctaLabel: "Inquire about scanAR Drone Kit",
      },
      {
        id: "drone-stereo",
        label: "With scanAR Stereo",
        src: droneStereoPhoto,
        alt: "Caged multirotor drone carrying AV scanAR Stereo payload and top Scan AR module",
        caption: "Aerial Configuration · Caged multirotor with AV scanAR Stereo",
        emailSubject: "Inquiry: AV scanAR Stereo Drone Kit",
        ctaLabel: "Inquire about scanAR Stereo Drone Kit",
      },
    ],
  },
];

export const scanHubUnits: ScanHubUnit[] = [
  {
    id: "scanhub-mpu",
    name: "AV scanHUB MPU",
    badge: "Mobile Processing Unit · Preloaded with AV SLAM & AV Scan",
    tagline: "Artificial Vision configured edge computer built to power AV scanAR in the field.",
    image: scanHubPhoto,
    imageAlt: "AV scanHUB MPU showing side I/O ports (HDMI, USB-A 3.2, Ethernet, USB-C, dual antennas) and top active cooling fan with Artificial Vision logo",
    imageCaption: "AV scanHUB MPU · Side I/O connections and top active cooling",
    description:
      "Dedicated mobile edge compute preloaded with AV SLAM and AV Scan so scanAR hardware operates cleanly without tethering to a personal laptop. Connects sensors directly over Gigabit Ethernet and USB 3.2 with HDMI display output and active cooling.",
    specs: [
      { specification: "Base platform", details: "Seeed reComputer Classic J4012; NVIDIA Jetson Orin NX 16 GB." },
      { specification: "CPU / GPU", details: "8-core Arm Cortex-A78AE; 1024-core Ampere GPU." },
      { specification: "AI compute", details: "Up to 100 TOPS (vendor-rated classic configuration; not SLAM throughput)." },
      { specification: "Memory / storage", details: "16 GB LPDDR5; 128 GB NVMe SSD factory base." },
      { specification: "Connectivity", details: "Gigabit Ethernet; 2 × USB-A 3.2; USB-C device-mode; HDMI 2.1; 2 × CSI." },
      { specification: "Expansion", details: "M.2 SSD / Wi-Fi; mini-PCIe; CAN and expansion headers." },
      { specification: "Power", details: "9–19 V DC, 5.5 × 2.5 mm barrel input." },
      { specification: "Software", details: "Linux / JetPack base; AV SLAM and AV Scan configured for edge capture." },
    ],
    disclaimer:
      "Proprietary MPU branding refers to AV software and integration, not ownership of NVIDIA silicon or Seeed hardware. Exact J4012 revision, SSD and OS image confirmed prior to release.",
    emailSubject: "Inquiry: AV scanHUB MPU",
    referenceUrl: "https://www.seeed.cc/product/recomputer-classic-jetson",
  },
  {
    id: "scanhub-slim",
    name: "AV scanHUB Slim MPU",
    badge: "Planned · Compact Edge Compute",
    tagline: "Reduced-footprint Jetson Orin NX edge computer for wearable and embedded deployments.",
    description:
      "Planned compact edge processing configuration pairing Jetson Orin NX with a proposed A603 carrier board and preloaded AV SLAM Linux environment for smaller wearable, hardhat, and UAV envelopes.",
    specs: [
      { specification: "Architecture", details: "Jetson Orin NX with proposed A603 carrier board." },
      { specification: "Software", details: "AV SLAM preloaded; Linux edge capture environment." },
      { specification: "Purpose", details: "Reduced size and integration footprint for wearable and embedded deployments." },
      { specification: "I/O", details: "Final carrier revision, Ethernet, USB, display and power configuration TBD." },
      { specification: "Mechanical", details: "Enclosure, cooling, mounting, weight and dimensions TBD." },
      { specification: "Qualification", details: "Thermal soak, vibration, power and sensor bandwidth validation required." },
    ],
    disclaimer:
      "Planned configuration; final specifications remain pending until carrier board, module and enclosure BOM are frozen.",
    emailSubject: "Inquiry: AV scanHUB Slim MPU",
  },
];

export const scannerComparisonRows: ScannerComparisonRow[] = [
  {
    system: "AV scanAR family",
    lidar: "1 × Airy 96 ch; 60 m max (30 m at 10%); 856,320",
    rgbDepthImu: "M: native RGB/depth if equipped; scanAR & Stereo: optional RGB; optional stereo depth on Stereo; IMU",
    gnssRtk: "Native GNSS if equipped; optional dual RTK*",
    mobileStation: "Mobile; motorized physical station*",
    cSlam: "Multi-device*",
    liveViewHost: "Live cloud; iOS/iPadOS, Windows/Linux host; Android*",
    processing: "Local; optional refinement*",
    pointCloudStructured: "Cloud; structured stations / E57 workflow*",
    gaussianSplat: "AV Splat workflow*",
    isAv: true,
  },
  {
    system: "NavVis CLX",
    lidar: "2 LiDAR; 30 m operational; 400k",
    rgbDepthImu: "3 × 12 MP; IMU; stereo depth ND",
    gnssRtk: "ND; control points",
    mobileStation: "Mobile / —",
    cSlam: "ND",
    liveViewHost: "Live 2D/3D; integrated display",
    processing: "IVION Processing",
    pointCloudStructured: "E57, LAS, PLY; structured ND",
    gaussianSplat: "ND",
  },
  {
    system: "NavVis VLX 3",
    lidar: "2 × 32 ch; 50 m operational; 2.56M",
    rgbDepthImu: "4 × 20 MP; IMU; stereo depth ND",
    gnssRtk: "ND; control points",
    mobileStation: "Mobile / —",
    cSlam: "ND",
    liveViewHost: "Live coverage; integrated display",
    processing: "IVION Processing",
    pointCloudStructured: "E57, LAS, PLY; structured ND",
    gaussianSplat: "ND",
  },
  {
    system: "Leica BLK2GO",
    lidar: "Dual-axis LiDAR; 25 m; 420k",
    rgbDepthImu: "3 panoramic + 12 MP detail; IMU",
    gnssRtk: "ND",
    mobileStation: "Mobile / —",
    cSlam: "ND",
    liveViewHost: "Live 2D/3D; iOS/Android app",
    processing: "Cyclone REGISTER 360 PLUS",
    pointCloudStructured: "Point cloud; structured ND",
    gaussianSplat: "ND",
  },
  {
    system: "FARO Orbis Premium",
    lidar: "32 ch; 120 m; 640k",
    rgbDepthImu: "30 MP mobile / 72 MP station pano; IMU ND",
    gnssRtk: "Control points; RTK ND",
    mobileStation: "Mobile + Flash station",
    cSlam: "ND",
    liveViewHost: "Live; iOS/Android app",
    processing: "Connect / SCENE / Sphere XG",
    pointCloudStructured: "Mobile E57/LAS/LAZ/PLY; Flash E57; structure ND",
    gaussianSplat: "ND",
  },
  {
    system: "XGRIDS Lixel L2 Pro",
    lidar: "16/32 ch; 120/300 m; 320/640k",
    rgbDepthImu: "2 × 48 MP + positioning camera; IMU",
    gnssRtk: "RTK supported",
    mobileStation: "Mobile / —",
    cSlam: "ND",
    liveViewHost: "Live; LixelGO app",
    processing: "Real-time export; optional LixelStudio",
    pointCloudStructured: "E57/LAS/PLY; structured ND",
    gaussianSplat: "LCC workflow (verify model support)",
  },
  {
    system: "Leica BLK360",
    lidar: "LiDAR; 45 m; 680k",
    rgbDepthImu: "RGB imaging; other sensors ND",
    gnssRtk: "ND",
    mobileStation: "— / Station",
    cSlam: "ND",
    liveViewHost: "Mobile control; live cloud ND",
    processing: "Cyclone workflow",
    pointCloudStructured: "Station point clouds; export structure ND",
    gaussianSplat: "ND",
  },
  {
    system: "Leica RTC360",
    lidar: "LiDAR; 130 m; 2M",
    rgbDepthImu: "HDR imaging; VIS tracking",
    gnssRtk: "ND",
    mobileStation: "— / Station",
    cSlam: "ND",
    liveViewHost: "Field registration; live cloud ND",
    processing: "Cyclone workflow",
    pointCloudStructured: "Station point clouds; export structure ND",
    gaussianSplat: "ND",
  },
  {
    system: "FARO Focus Premium",
    lidar: "LiDAR; 200 m; 2M",
    rgbDepthImu: "RGB imaging; other sensors ND",
    gnssRtk: "ND",
    mobileStation: "— / Station",
    cSlam: "ND",
    liveViewHost: "FARO Stream; live cloud ND",
    processing: "SCENE / Sphere XG",
    pointCloudStructured: "Station point clouds; export structure ND",
    gaussianSplat: "ND",
  },
  {
    system: "Matterport Pro3",
    lidar: "LiDAR; 100 m E57 only; 100k",
    rgbDepthImu: "134.2 MP pano; LiDAR depth",
    gnssRtk: "GPS included; RTK ND",
    mobileStation: "— / Station",
    cSlam: "ND",
    liveViewHost: "iOS/Android capture app; live cloud ND",
    processing: "Cloud model processing",
    pointCloudStructured: "E57 option; structured ND",
    gaussianSplat: "ND",
  },
  {
    system: "3DMakerpro Owl",
    lidar: "LiDAR; range/rate ND",
    rgbDepthImu: "ND",
    gnssRtk: "ND",
    mobileStation: "— / Station (prior brief)",
    cSlam: "ND",
    liveViewHost: "ND",
    processing: "ND",
    pointCloudStructured: "ND",
    gaussianSplat: "ND",
  },
];

export const scannerComparisonNotes =
  "* AV development / validation pending; not a released feature claim. ND = not established in reviewed sources, not absence. — = not a documented primary capture mode. C-SLAM means simultaneous shared-map estimation across devices, not post-registration or cloud collaboration. Structured means station-indexed organized data, not merely E57 format. Mobile host means processing on host for AV; competitor apps may only control dedicated hardware. Range/rate are vendor or component specifications, not equivalent measured system performance. BLK360, RTC360, Focus and Owl entries retain prior brief values where not reverified.";

export const scannerComparisonSources = [
  { label: "RoboSense Airy", url: "https://github.com/RoboSense-Robotics/product-manual/blob/main/docs/en/Airy.md" },
  { label: "NavVis CLX", url: "https://knowledge.navvis.com/docs/navvis-clx-specifications" },
  { label: "NavVis VLX 3", url: "https://knowledge.navvis.com/docs/navvis-vlx-3-specifications" },
  { label: "Leica BLK2GO", url: "https://shop.leica-geosystems.com/reality-capture/blk2go/technology" },
  { label: "XGRIDS Lixel L2 Pro", url: "https://docs.xgrids.com/en-us/03-lixel-l/01-lixel-l2-pro/latest/01-product-overview.html" },
  { label: "Matterport Pro3", url: "https://matterport.com/pro3" },
  { label: "Leica BLK360", url: "https://rcdocs.leica-geosystems.com/docs/leica-blk360-laser-scanner-specifications" },
  { label: "FARO Orbis Premium", url: "https://media.faro.com/-/media/Project/FARO/FARO/FARO/Resources/2_TECH-SHEET/2024/Orbis-Premium/CMO12127_Techsheet_OrbisPremium_AECO_A4_ENG_Web.pdf" },
];

export const comingSoonHardware: ComingSoonHardware[] = [
  {
    id: "scanar-v2",
    name: "AV scanAR V2",
    badge: "Coming Soon · Dual LiDAR + AV Shutter 360 Suite",
    tagline: "Dual 96-channel Airy LiDAR paired with integrated AV Shutter 360 or AV Shutter 360 Stereo.",
    image: scanarV2Photo,
    imageAlt: "AV scanAR V2 concept artwork showing backpack-mounted dual LiDAR system with integrated AV Shutter 360 and AV Shutter 360 Stereo options",
    imageCaption: "AV scanAR V2 with AV Shutter 360 Suite · Concept artwork",
    darkFrame: true,
    description:
      "Next-generation modular multi-sensor capture combining two 96-channel RoboSense Airy LiDAR sensors with either AV Shutter 360 (four global-shutter panoramic cameras) or AV Shutter 360 Stereo (three stereo pairs / six sensors) for mobile SLAM and terrestrial workflows.",
    specs: [
      { specification: "Configurations", details: "Dual Airy + AV Shutter 360; dual Airy + AV Shutter 360 Stereo." },
      { specification: "LiDAR", details: "2 × 96-channel Airy; nominal aggregate 1,712,640 points/s before filtering." },
      { specification: "Vision", details: "Four panoramic cameras (Shutter 360) or six sensors in three stereo pairs (Shutter 360 Stereo)." },
      { specification: "Capture", details: "Complementary LiDAR coverage, mobile SLAM and physical terrestrial mode targets." },
      { specification: "Mounts / compute", details: "Backpack, tripod and modular mounting; AV scanHUB / compatible host." },
      { specification: "Validation", details: "Coverage, synchronization, bandwidth, thermal limits, accuracy and weight TBD." },
    ],
    disclaimer:
      "Concept artwork supplied by founder. Aggregate raw rate is arithmetic, not measured fused output; full spherical coverage not established.",
    emailSubject: "Inquiry: AV scanAR V2 (Coming Soon)",
  },
  {
    id: "coaxial-scanar",
    name: "Coaxial Drone — AV scanAR",
    badge: "Coming Soon · Compact Coaxial Aerial Platform",
    tagline: "Compact counter-rotating coaxial UAV carrying AV scanAR with Dual RTK.",
    image: coaxialRtkPhoto,
    imageAlt: "Coaxial drone concept carrying an underslung AV scanAR Dual RTK LiDAR and camera payload",
    imageCaption: "Coaxial Drone with AV scanAR Dual RTK · Coming soon concept",
    description:
      "Cylindrical coaxial UAV concept engineered for tight industrial corridors, shafts, and overhead spaces while carrying an underslung AV scanAR payload powered by AV SLAM.",
    specs: [
      { specification: "Airframe concept", details: "Counter-rotating coaxial rotor architecture with compact vertical profile." },
      { specification: "Payload", details: "Underslung AV scanAR (RoboSense Airy LiDAR + camera + Dual RTK antenna arms)." },
      { specification: "Mapping stack", details: "Powered by AV SLAM and AV Scan workflows." },
      { specification: "Status", details: "In development; flight endurance, payload mass, and flight envelope TBD." },
    ],
    disclaimer: "Development concept; airframe specifications, flight qualification, and availability TBD.",
    emailSubject: "Inquiry: Coaxial Drone with AV scanAR (Coming Soon)",
  },
  {
    id: "coaxial-scanar-stereo",
    name: "Coaxial Drone — AV scanAR Stereo",
    badge: "Coming Soon · Compact Coaxial Aerial Platform",
    tagline: "Compact counter-rotating coaxial UAV carrying AV scanAR Stereo (LiDAR + global-shutter stereo).",
    image: coaxialStereoPhoto,
    imageAlt: "Coaxial drone concept carrying an underslung AV scanAR Stereo payload with Airy LiDAR and Orbbec Gemini 336L stereo bar",
    imageCaption: "Coaxial Drone with AV scanAR Stereo · Coming soon concept",
    description:
      "Pairs the compact coaxial UAV platform with AV scanAR Stereo — combining hemispherical RoboSense Airy LiDAR and global-shutter stereo depth/RGB imaging for confined aerial mapping.",
    specs: [
      { specification: "Airframe concept", details: "Counter-rotating coaxial rotor architecture with compact vertical profile." },
      { specification: "Payload", details: "Underslung AV scanAR Stereo (RoboSense Airy LiDAR + Orbbec Gemini 336L stereo module)." },
      { specification: "Mapping stack", details: "Powered by AV SLAM and AV Scan workflows." },
      { specification: "Status", details: "In development; flight endurance, payload mass, and synchronization TBD." },
    ],
    disclaimer: "Development concept; airframe specifications, flight qualification, and availability TBD.",
    emailSubject: "Inquiry: Coaxial Drone with AV scanAR Stereo (Coming Soon)",
  },
];
