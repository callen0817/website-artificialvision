import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, Cable, ScanLine, Map, Combine, FolderCheck, Mail } from "lucide-react";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import Reveal from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import {
  avScanHubImage,
  avScanImage,
  avScanNote,
  avScanSpecs,
  avScanTiers,
  deviceProfiles,
  sensorClasses,
} from "@/data/avScan";
import { mailtoInquiry } from "@/data/site";

const stages = [
  { icon: Cable, title: "Connect", body: "Identify supported hardware and its available spatial workflows." },
  { icon: ScanLine, title: "Capture", body: "Acquire real sensor data in one standalone capture environment." },
  { icon: Map, title: "Map", body: "Run proprietary AV SLAM and compatible reconstruction pipelines locally." },
  { icon: Combine, title: "Combine", body: "Register compatible overlapping captures into a common coordinate space." },
  { icon: FolderCheck, title: "Deliver", body: "Save persistent projects, structured outputs, and Gaussian splatting workflows." },
];

function Flow({ items }: { items: string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-5 gap-y-4 border-y border-border py-7">
      {items.map((item, index) => (
        <li key={item} className="flex items-center gap-5 text-sm">
          <span>{item}</span>
          {index < items.length - 1 && <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-gold" />}
        </li>
      ))}
    </ol>
  );
}

export default function AVScan() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden pt-28 pb-14 lg:pt-36 lg:pb-20 border-b border-border">
          <div className="absolute inset-0 grid-lines pointer-events-none" />
          <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
            <p className="label-mono text-gold">Artificial Vision · Powered by AV SLAM</p>
            <h1 className="font-display text-5xl sm:text-7xl mt-6">AV Scan</h1>
            <h2 className="font-display text-3xl sm:text-5xl mt-5">
              Cross-platform. Device-agnostic. <span className="text-gold">Powered by AV SLAM.</span>
            </h2>
            <p className="mt-7 max-w-3xl text-lg text-muted-foreground leading-relaxed">
              AV Scan is universal reality-capture software powered by Artificial Vision&apos;s proprietary AV SLAM
              engine — running across Windows, Linux, and iOS/iPadOS (with Android in development) on built-in sensors,
              bring-your-own external hardware, or AV scanAR systems.
            </p>
            <p className="mt-5 max-w-3xl text-muted-foreground leading-relaxed">
              Capture locally and offline. Run mobile mapping alongside distinct physical terrestrial and virtual
              station workflows. Register independent captures into one persistent spatial project.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="#access">
                  Explore access tiers
                  <ArrowRight />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/av-slam">
                  Explore AV SLAM
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <a href="#how-it-works">
                  See how it works
                  <ArrowDown />
                </a>
              </Button>
            </div>
            <div className="mt-12 pt-6 border-t border-border flex items-center gap-6">
              <div className="h-20 w-20 shrink-0 rounded-lg bg-background flex items-center justify-center p-2">
                <img src={avScanImage} alt="AV Scan product mark" className="h-full w-full object-contain" />
              </div>
              <p className="text-sm text-muted-foreground">
                Any compatible sensor. Windows, Linux &amp; iOS/iPadOS.
                <br />
                <span className="text-foreground">One spatial platform powered by AV SLAM.</span>
              </p>
            </div>
          </div>
        </section>

        {/* ACCESS TIERS & SPEC OVERVIEW */}
        <section id="access" className="scroll-mt-24 border-b border-border bg-surface py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <Reveal className="max-w-3xl">
              <p className="label-mono text-gold">Cross-platform access</p>
              <h2 className="mt-5 font-display text-3xl sm:text-4xl">
                Start with built-in sensors. Scale to external hardware.
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Whether capturing on a compatible phone or tablet with built-in sensors or deploying external LiDAR and
                AV scanAR rigs on Windows, Linux, or iOS/iPadOS, AV Scan keeps your workflow in one local-first
                application.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {avScanTiers.map((tier) => (
                <Reveal key={tier.id} className="flex flex-col border border-border bg-background p-8 lg:p-10">
                  <span className="label-mono text-gold">{tier.label}</span>
                  <h3 className="mt-4 font-display text-2xl sm:text-3xl tracking-tight">{tier.name}</h3>
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{tier.description}</p>
                  <ul className="mt-6 divide-y divide-border border-y border-border">
                    {tier.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 py-3.5 text-sm text-foreground/85">
                        <span className="mt-2.5 h-px w-4 shrink-0 bg-gold" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <Button asChild size="lg" variant={tier.id === "professional" ? "default" : "outline"} className="w-full justify-between">
                      <a
                        href={mailtoInquiry(
                          tier.emailSubject,
                          `I'm interested in AV Scan (${tier.name}).\n\nTarget platforms:\nSensors:\nCompany:\n`
                        )}
                      >
                        <span className="inline-flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          {tier.ctaLabel}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-12 border border-border bg-background">
              <div className="hidden sm:grid sm:grid-cols-[220px_1fr] border-b border-border bg-surface px-6 py-4">
                <span className="label-mono text-muted-foreground">Specification</span>
                <span className="label-mono text-muted-foreground">Details</span>
              </div>
              <div className="divide-y divide-border">
                {avScanSpecs.map((row) => (
                  <div key={row.specification} className="grid gap-2 px-6 py-4 sm:grid-cols-[220px_1fr] sm:gap-8">
                    <span className="label-mono text-gold">{row.specification}</span>
                    <span className="text-sm text-foreground/85 leading-relaxed">{row.details}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">{avScanNote}</p>
          </div>
        </section>

        {/* THE PLATFORM */}
        <section id="how-it-works" className="scroll-mt-24 py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <Reveal className="max-w-3xl">
              <p className="label-mono text-gold">The platform</p>
              <h2 className="mt-5 font-display text-3xl sm:text-4xl">The software defines the scanner.</h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Traditional spatial-capture systems lock you into fixed hardware and proprietary vendor apps. AV Scan
                decouples capture from the box: connect supported sensors across Windows, Linux, or iOS/iPadOS, let AV
                Scan inspect capabilities, run AV SLAM locally, and deliver persistent spatial projects.
              </p>
            </Reveal>
            <div className="mt-10">
              <Flow items={["LiDAR / RGB-D / Stereo / Camera", "AV Scan + AV SLAM", "Spatial Map & Structured Outputs"]} />
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {stages.map((stage) => (
                <Reveal key={stage.title} className="border-t border-border pt-6">
                  <stage.icon className="h-6 w-6 text-gold" strokeWidth={1.4} />
                  <h3 className="font-display text-xl mt-5">{stage.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-4">{stage.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SENSOR ECOSYSTEM */}
        <section id="connect" className="scroll-mt-24 border-t border-border py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <p className="label-mono text-gold">Connect · Sensor ecosystem</p>
            <h2 className="font-display text-3xl sm:text-4xl mt-5">Connect the sensors you need.</h2>
            <p className="max-w-3xl mt-6 text-muted-foreground leading-relaxed">
              Built around a device-agnostic sensor ecosystem, not one locked scanner. AV Scan determines what a
              connected device provides and selects compatible AV SLAM capture and reconstruction workflows.
            </p>
            <div className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
              {sensorClasses.map((sensor) => (
                <Reveal key={sensor.name} className="border-t border-border py-7">
                  <h3 className="font-display text-xl">{sensor.name}</h3>
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{sensor.detail}</p>
                  <p className="mt-6 text-sm text-gold">{sensor.example}</p>
                </Reveal>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Capabilities differ by sensor, calibration and available drivers. Compatibility is qualified, not universal.
            </p>
          </div>
        </section>

        {/* DEVICE UNDERSTANDING */}
        <section className="border-t border-border py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <p className="label-mono text-gold">Device understanding</p>
            <h2 className="mt-5 font-display text-3xl sm:text-4xl">
              Connect hardware.
              <br />
              Let AV Scan understand it.
            </h2>
            <p className="mt-6 max-w-3xl text-muted-foreground leading-relaxed">
              AV Scan inspects connected hardware to build a Device Profile: available connections, data streams,
              calibration, timing and compatible reconstruction methods.
            </p>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {deviceProfiles.map((profile, index) => (
                <Reveal key={profile.title} className="border-t border-border pt-7">
                  <span className="label-mono text-gold">0{index + 1}</span>
                  <h3 className="mt-4 text-xl font-display">{profile.title}</h3>
                  <p className="mt-4 text-muted-foreground text-sm leading-relaxed">{profile.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CAPTURE & MAP */}
        <section className="border-t border-border py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <p className="label-mono text-gold">Capture &amp; Map</p>
            <h2 className="font-display text-3xl sm:text-4xl mt-5">Capture the physical world.</h2>
            <p className="mt-6 max-w-3xl text-muted-foreground leading-relaxed">
              AV Scan provides one standalone, offline-capable capture environment across mobile mapping, physical
              terrestrial stations, and virtual stations — eliminating separate manufacturer apps.
            </p>
            <div className="mt-10">
              <Flow items={["Create Project", "Select Sensor", "Start", "Capture", "Stop", "Save"]} />
            </div>
            <ul className="mt-7 grid gap-x-12 sm:grid-cols-2">
              {[
                "Live 3D point-cloud visualization",
                "Mobile mapping plus distinct physical terrestrial and virtual station workflows",
                "Local/offline processing with persistent spatial projects",
                "Colored point clouds, structured outputs, and AV Splat Gaussian splatting targets",
              ].map((item) => (
                <li className="border-b border-border py-4 text-sm" key={item}>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-16 grid gap-10 lg:grid-cols-2">
              <Reveal>
                <h3 className="font-display text-3xl">Build the scanner you need.</h3>
                <p className="mt-5 text-muted-foreground leading-relaxed">
                  A single AV Scan host can operate multiple sensor instances. The architecture is modular rather than
                  forcing one predetermined sensor package.
                </p>
              </Reveal>
              <Reveal>
                <Flow items={["Supported sensor instances", "One AV Scan Node"]} />
                <p className="mt-5 text-sm text-muted-foreground leading-relaxed">
                  Multiple sensors can participate in the architecture today. Calibrated heterogeneous sensor fusion and
                  multi-device collaborative mapping remain under active validation in AV SLAM.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* OPTIONAL EDGE HARDWARE — AV SCANHUB MPU */}
        <section className="border-t border-border py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <Reveal>
                <p className="label-mono text-gold">Optional dedicated edge hardware</p>
                <h2 className="mt-5 font-display text-3xl sm:text-4xl">AV scanHUB MPU.</h2>
                <p className="mt-6 text-muted-foreground leading-relaxed">
                  AV Scan runs on your own compatible Windows, Linux, or iOS/iPadOS hardware — or pair it with{" "}
                  <strong className="text-foreground font-medium">AV scanHUB MPU</strong>, Artificial Vision&apos;s
                  dedicated NVIDIA Jetson Orin NX 16 GB edge computer preloaded with AV SLAM and AV Scan for field
                  capture with AV scanAR hardware. A compact <strong className="text-foreground font-medium">AV scanHUB Slim MPU</strong>{" "}
                  is also planned.
                </p>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  Sensors connect directly over Gigabit Ethernet and USB 3.2, with HDMI 2.1 display output and active
                  cooling built for extended mobile mapping.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <Link to="/scanar#scanhub">
                      Explore AV scanHUB MPU
                      <ArrowRight />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <a
                      href={mailtoInquiry(
                        "Inquiry: AV scanHUB MPU",
                        "I'm interested in AV scanHUB MPU preloaded with AV SLAM and AV Scan."
                      )}
                    >
                      <Mail className="h-4 w-4" />
                      Inquire about AV scanHUB
                    </a>
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <figure className="border border-border bg-white">
                  <img
                    src={avScanHubImage}
                    alt="AV scanHUB MPU edge computer showing Ethernet, USB 3.2, USB-C, and HDMI ports alongside top active cooling fan"
                    loading="lazy"
                    className="h-[400px] w-full object-contain p-5"
                  />
                  <figcaption className="border-t border-border bg-surface px-6 py-4 label-mono text-muted-foreground">
                    AV scanHUB MPU · Edge compute preloaded with AV SLAM &amp; AV Scan
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        {/* COMBINE / REGISTRATION */}
        <section className="border-y border-border bg-surface py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <p className="label-mono text-gold">Combine · Registration</p>
            <h2 className="mt-5 font-display text-3xl sm:text-5xl">
              Separate captures.
              <br />
              One coordinate space.
            </h2>
            <p className="mt-7 max-w-3xl text-muted-foreground leading-relaxed">
              Not every environment is captured in one pass. AV Scan registers compatible overlapping point clouds from
              different sensors, sessions and projects — determining the rigid transformation required to align
              compatible metric datasets into one combined spatial result.
            </p>
            <div className="mt-12">
              <Flow items={["Airy LiDAR Capture + Gemini RGB-D Capture", "Automatic Registration", "Merged Spatial Dataset"]} />
            </div>
            <div className="mt-14 grid gap-12 md:grid-cols-2">
              <Reveal>
                <h3 className="text-2xl font-display">Combine without destroying the source.</h3>
                <p className="mt-5 text-muted-foreground leading-relaxed">
                  Original captures remain preserved. AV Scan stores the transformation that places them into a common
                  coordinate system, then saves registered datasets as a new combined spatial project. Source provenance
                  stays intact.
                </p>
              </Reveal>
              <Reveal>
                <h3 className="text-2xl font-display">Geometry with context.</h3>
                <p className="mt-5 text-muted-foreground leading-relaxed">
                  LiDAR can contribute geometry and reflectance; RGB-D or visual sensors can contribute geometry with
                  native RGB. Registration preserves available source attributes in one coordinate space without
                  inventing color for LiDAR points.
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  Cyan / amber alignment views are diagnostic inspection colors, not stored point-cloud coloration.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* CROSS-PROJECT & ROADMAP */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <p className="label-mono text-gold">Cross-project registration</p>
            <h2 className="mt-5 font-display text-3xl sm:text-4xl">
              The capture does not have to
              <br className="hidden sm:block" /> happen all at once.
            </h2>
            <p className="mt-6 max-w-3xl text-muted-foreground leading-relaxed">
              Capture a building on different days, with different sensors or computers, as separate AV Scan projects.
              Select compatible overlapping spatial datasets and register them into a common result.
            </p>
            <div className="mt-10">
              <Flow items={["Project A — LiDAR + Project B — RGB-D", "Register", "Combined Project"]} />
            </div>
            <div className="mt-14 border-t border-border pt-7">
              <p className="label-mono text-gold">Looking ahead · Roadmap</p>
              <h3 className="mt-4 font-display text-2xl">Toward collaborative mapping &amp; remote diagnostics.</h3>
              <p className="mt-5 max-w-3xl text-muted-foreground leading-relaxed">
                The AV SLAM and AV Scan architecture extends toward multi-device collaborative mapping, calibrated
                heterogeneous sensor fusion, Android external sensor support, and consent-based remote diagnostics.
                These are roadmap directions under validation, not claims of currently shipping functionality.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
            <div>
              <p className="label-mono text-gold">AV Scan · Powered by AV SLAM</p>
              <h2 className="mt-5 font-display text-3xl">Any Sensor. One Map.</h2>
              <p className="mt-4 text-muted-foreground">
                Discuss cross-platform deployment, supported hardware, and your capture workflow.
              </p>
            </div>
            <Button asChild size="lg">
              <a
                href={mailtoInquiry(
                  "Inquiry: AV Scan — General Workflow",
                  "I'd like to explore AV Scan powered by AV SLAM.\n\nPlatform:\nSensors:\nCapture workflow:\nCompany:\n"
                )}
              >
                <Mail className="h-4 w-4" />
                Inquire about AV Scan
                <ArrowRight />
              </a>
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}