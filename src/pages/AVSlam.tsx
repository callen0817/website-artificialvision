import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, Layers3, Cpu, Radio, ShieldCheck } from "lucide-react";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import Reveal from "@/components/site/Reveal";
import SlamPlatformInquiry from "@/components/site/SlamPlatformInquiry";
import { Button } from "@/components/ui/button";
import {
  avSlamBriefNote,
  avSlamSpecs,
  slamAlgorithmComparison,
  slamComparisonDisclaimer,
  slamDifferentiators,
} from "@/data/avSlam";

const diffIcons = [Layers3, Radio, ShieldCheck, Cpu];

export default function AVSlam() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-border">
          <div className="absolute inset-0 grid-lines opacity-60 pointer-events-none" />
          <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
            <div className="max-w-3xl animate-fade-up">
              <p className="label-mono text-gold">AV SLAM · Proprietary Spatial Mapping Engine</p>
              <h1 className="mt-6 font-display text-[2.6rem] leading-[1.05] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
                Your sensors.
                <br />
                <span className="text-gold">Our SLAM.</span>
              </h1>
              <p className="mt-7 text-muted-foreground leading-relaxed sm:text-lg">
                AV SLAM is Artificial Vision&apos;s proprietary spatial mapping engine and integration architecture —
                engineered for cross-platform deployment and multi-sensor flexibility across AV Scan, AV scanAR,
                AV scanHUB, and third-party OEM hardware.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href="#inquiry">
                    Inquire about AV SLAM
                    <ArrowRight />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="#comparison">Algorithm comparison</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* PLATFORM & SENSOR FLEXIBILITY */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <Reveal className="max-w-3xl">
              <p className="label-mono text-gold">01 — Architecture &amp; flexibility</p>
              <h2 className="mt-5 font-display text-3xl leading-tight tracking-[-0.02em] sm:text-[2.6rem]">
                Built for platform and sensor freedom
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Commercial SLAM devices typically lock you into one fixed scanner, one operating system, and one closed
                cloud pipeline — while academic open-source stacks often target a single sensor pair under copyleft
                licenses. AV SLAM is architected to decouple the mapping engine from any single hardware box.
              </p>
            </Reveal>

            <div className="mt-14 grid border-t border-l border-border md:grid-cols-2 lg:grid-cols-4">
              {slamDifferentiators.map((item, i) => {
                const Icon = diffIcons[i % diffIcons.length];
                return (
                  <Reveal key={item.title} delay={i * 70} className="border-r border-b border-border bg-background p-8">
                    <Icon className="h-6 w-6 text-gold" strokeWidth={1.4} />
                    <h3 className="mt-6 font-display text-lg tracking-tight">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* SPECIFICATION TABLE */}
        <section className="border-t border-border bg-surface py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <Reveal className="max-w-3xl">
              <p className="label-mono text-gold">02 — Specification overview</p>
              <h2 className="mt-5 font-display text-3xl tracking-[-0.02em] sm:text-[2.6rem]">
                Engine capabilities &amp; integration scope
              </h2>
            </Reveal>

            <div className="mt-12 border border-border bg-background">
              <div className="hidden sm:grid sm:grid-cols-[240px_1fr] border-b border-border bg-surface px-6 py-4">
                <span className="label-mono text-muted-foreground">Specification</span>
                <span className="label-mono text-muted-foreground">Details</span>
              </div>
              <div className="divide-y divide-border">
                {avSlamSpecs.map((row) => (
                  <div key={row.specification} className="grid gap-2 px-6 py-5 sm:grid-cols-[240px_1fr] sm:gap-8">
                    <span className="label-mono text-gold">{row.specification}</span>
                    <span className="text-sm leading-relaxed text-foreground/85">{row.details}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{avSlamBriefNote}</p>
          </div>
        </section>

        {/* ALGORITHM COMPARISON */}
        <section id="comparison" className="scroll-mt-20 border-t border-border py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <Reveal className="max-w-3xl">
              <p className="label-mono text-gold">03 — SLAM algorithm comparison</p>
              <h2 className="mt-5 font-display text-3xl tracking-[-0.02em] sm:text-[2.6rem]">
                How AV SLAM compares to established SLAM engines
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Feature scope comparison across representative research and open-source SLAM stacks — highlighting input
                flexibility, licensing model, and cross-platform architecture.
              </p>
            </Reveal>

            <div className="mt-12 overflow-x-auto border border-border bg-background">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface">
                    <th className="px-6 py-4 label-mono text-muted-foreground font-normal">Engine</th>
                    <th className="px-6 py-4 label-mono text-muted-foreground font-normal">Inputs</th>
                    <th className="px-6 py-4 label-mono text-muted-foreground font-normal">License</th>
                    <th className="px-6 py-4 label-mono text-muted-foreground font-normal">Architecture / scope</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {slamAlgorithmComparison.map((row) => (
                    <tr key={row.engine} className={row.isAvSlam ? "bg-gold/10" : "hover:bg-surface/60 transition-colors"}>
                      <td className="px-6 py-4 font-display font-medium text-foreground whitespace-nowrap">
                        {row.referenceUrl ? (
                          <a
                            href={row.referenceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
                          >
                            {row.engine}
                            <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                          </a>
                        ) : (
                          <span className="text-foreground">{row.engine}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-foreground/80">{row.inputs}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`label-mono inline-block border px-2.5 py-1 ${
                            row.isAvSlam ? "border-gold/50 text-gold" : "border-border text-muted-foreground"
                          }`}
                        >
                          {row.license}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground leading-relaxed">{row.scope}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{slamComparisonDisclaimer}</p>

            {/* Cross-link to hardware comparison */}
            <div className="mt-12 grid gap-6 border border-border bg-surface p-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="label-mono text-gold">Comparing full SLAM devices?</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                  See how the AV scanAR family (powered by AV SLAM) compares side by side against NavVis, Leica, FARO,
                  XGRIDS, and Matterport mobile SLAM and terrestrial scanners — or explore AV Scan for bring-your-own
                  sensor capture.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild variant="outline">
                  <Link to="/scanar#comparison">
                    Scanner comparison
                    <ArrowRight />
                  </Link>
                </Button>
                <Button asChild>
                  <Link to="/av-scan">
                    Explore AV Scan
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* LOGO-ONLY PLATFORM CONTACT FORM */}
        <section id="inquiry" className="scroll-mt-20 border-t border-border py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <Reveal>
              <SlamPlatformInquiry />
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
