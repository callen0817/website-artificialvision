export interface SpecRow {
  specification: string;
  details: string;
}

export interface SlamAlgorithmRow {
  engine: string;
  inputs: string;
  license: string;
  scope: string;
  referenceUrl?: string;
  isAvSlam?: boolean;
}

export type SlamPlatformId = "windows" | "linux" | "oem" | "ios";

export interface SlamInquiryPlatform {
  id: SlamPlatformId;
  label: string;
  emailSubject: string;
  introPlaceholder: string;
}

export const avSlamSpecs: SpecRow[] = [
  {
    specification: "Platform",
    details: "Founder-reported builds on Windows, Linux and iOS/iPadOS; Android in development.",
  },
  {
    specification: "Input architecture",
    details: "LiDAR, mono/stereo vision, depth, IMU, GNSS/RTK; heterogeneous sensor fusion target.",
  },
  {
    specification: "Mapping",
    details: "Local processing, mobile mapping, GPS-denied operation; deterministic repeatability target.",
  },
  {
    specification: "Collaboration",
    details: "Multi-device collaborative mapping and multi-sensor sessions: validation pending.",
  },
  {
    specification: "Outputs",
    details: "Point clouds, trajectory, color and structured station outputs; Gaussian splatting via platform workflow.",
  },
  {
    specification: "OEM",
    details: "Integration into third-party hardware and branded products, subject to compatibility.",
  },
  {
    specification: "Performance",
    details: "ATE, RPE, drift, precision, throughput, memory and power benchmarks not yet published.",
  },
];

export const avSlamBriefNote =
  "Development brief; implementation breadth and release readiness require regression testing. No accuracy superiority claim.";

export const slamDifferentiators = [
  {
    title: "Cross-platform native deployment",
    body: "Unlike SLAM software locked to a single dedicated capture box or one desktop OS, AV SLAM targets Windows, Linux (including Jetson edge computers), and iOS/iPadOS — with Android in development.",
  },
  {
    title: "Multi-modal sensor flexibility",
    body: "Designed around heterogeneous inputs — LiDAR, monocular and stereo cameras, depth sensors, IMUs, and GNSS/RTK — instead of forcing teams into one fixed sensor rig.",
  },
  {
    title: "Commercial & OEM ready",
    body: "Proprietary integration architecture built for both Artificial Vision products (AV Scan, AV scanAR, AV scanHUB) and third-party OEM hardware without copyleft GPL restrictions.",
  },
  {
    title: "Local processing, open workflow",
    body: "Runs locally with GPS-denied mobile mapping and flows directly into point clouds, trajectories, structured station outputs, and Gaussian splatting workflows.",
  },
];

export const slamAlgorithmComparison: SlamAlgorithmRow[] = [
  {
    engine: "AV SLAM",
    inputs: "Multi-modal target",
    license: "Proprietary",
    scope: "Cross-platform builds reported; fusion, C-SLAM and benchmarks pending.",
    isAvSlam: true,
  },
  {
    engine: "FAST-LIO2",
    inputs: "LiDAR + IMU",
    license: "GPL-2.0",
    scope: "Direct point registration; incremental mapping.",
    referenceUrl: "https://github.com/hku-mars/FAST_LIO",
  },
  {
    engine: "FAST-LIVO2",
    inputs: "LiDAR + IMU + vision",
    license: "GPL-2.0",
    scope: "Direct visual/inertial/LiDAR fusion.",
    referenceUrl: "https://github.com/hku-mars/FAST-LIVO2",
  },
  {
    engine: "LIO-SAM",
    inputs: "LiDAR + IMU",
    license: "BSD-3-Clause",
    scope: "Factor graph; optional GPS and loop closure.",
    referenceUrl: "https://github.com/TixiaoShan/LIO-SAM",
  },
  {
    engine: "ORB-SLAM3",
    inputs: "Mono/stereo/RGB-D + IMU options",
    license: "GPL-3.0",
    scope: "Visual and visual-inertial multi-map SLAM.",
    referenceUrl: "https://github.com/UZ-SLAMLab/ORB_SLAM3",
  },
  {
    engine: "RTAB-Map",
    inputs: "RGB-D/stereo/LiDAR",
    license: "BSD-3-Clause",
    scope: "Graph mapping and appearance-based loop closure.",
    referenceUrl: "https://github.com/introlab/rtabmap",
  },
  {
    engine: "KISS-ICP",
    inputs: "LiDAR",
    license: "MIT",
    scope: "LiDAR odometry; not a full loop-closing SLAM stack.",
    referenceUrl: "https://github.com/PRBonn/kiss-icp",
  },
  {
    engine: "OpenVINS",
    inputs: "Camera + IMU",
    license: "GPL-3.0",
    scope: "Visual-inertial state estimation.",
    referenceUrl: "https://github.com/rpng/open_vins",
  },
];

export const slamComparisonDisclaimer =
  "Representative established research systems; feature scope, not a performance ranking. Upstream repositories are reference points, not evidence of code reuse. Verify exact revision and licenses before commercial integration. Benchmark all systems on identical recorded datasets and hardware.";

export const slamInquiryPlatforms: SlamInquiryPlatform[] = [
  {
    id: "windows",
    label: "Windows",
    emailSubject: "Inquiry: AV SLAM — Windows",
    introPlaceholder: "Tell us about your Windows workstation, sensors, and capture workflow.",
  },
  {
    id: "linux",
    label: "Linux",
    emailSubject: "Inquiry: AV SLAM — Linux",
    introPlaceholder: "Tell us about your Linux / Jetson edge setup, sensors, and deployment target.",
  },
  {
    id: "oem",
    label: "OEM Integration",
    emailSubject: "Inquiry: AV SLAM — OEM Integration",
    introPlaceholder: "Tell us about your hardware platform, sensor suite, and OEM integration goals.",
  },
  {
    id: "ios",
    label: "iOS",
    emailSubject: "Inquiry: AV SLAM — iOS",
    introPlaceholder: "Tell us about your iPhone / iPad deployment and external or native sensors.",
  },
];
