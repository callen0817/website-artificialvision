import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Mail, Cpu } from "lucide-react";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import Reveal from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { mailtoInquiry } from "@/data/site";
import {
  comingSoonHardware,
  scanHubUnits,
  scanarHero,
  scanarLineup,
  scanarMounts,
  scannerComparisonNotes,
  scannerComparisonRows,
  scannerComparisonSources,
  type ScanarModel,
  type ScanarMountSystem,
} from "@/data/scanAR";
import { cn } from "@/lib/utils";

function LineupCard({ model, index }: { model: ScanarModel; index: number }) {
  const [variantIndex, setVariantIndex] = React.useState(0);
  const activeVariant = model.variants?.[variantIndex];
  const image = activeVariant?.image ?? model.image;
  const imageAlt = activeVariant?.imageAlt ?? model.imageAlt;
  const imageCaption = activeVariant?.imageCaption ?? model.imageCaption;

  return (
    <Reveal
      delay={(index % 2) * 80}
      className="scroll-mt-20 flex flex-col border border-border bg-background"
    >
      <div id={model.id} className="scroll-mt-20 bg-white p-6">
        <img
          key={image}
          src={image}
          alt={imageAlt}
          className="h-[320px] w-full object-contain"
        />
      </div>
      <div className="border-t border-border bg-surface px-6 py-3 flex items-center justify-between gap-3">
        <span className="label-mono text-muted-foreground">{imageCaption}</span>
        <span className="label-mono shrink-0 text-gold">{model.badge}</span>
      </div>

      {model.variants && model.variants.length > 1 && (
        <div className="flex flex-wrap gap-1.5 border-t border-border bg-background px-6 py-3">
          {model.variants.map((variant, idx) => (
            <button
              key={variant.id}
              type="button"
              onClick={() => setVariantIndex(idx)}
              className={cn(
                "label-mono border px-3 py-1.5 transition-colors",
                idx === variantIndex
                  ? "border-gold bg-surface text-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-gold/60 hover:text-foreground"
              )}
            >
              {variant.label}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-display text-2xl sm:text-3xl tracking-tight">{model.name}</h3>
        <p className="mt-2 text-base text-titanium">{model.subtitle}</p>
        <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{model.description}</p>

        <dl className="mt-6 divide-y divide-border border-y border-border">
          {model.specs.map((row) => (
            <div key={row.specification} className="grid gap-1 py-3 sm:grid-cols-[175px_1fr] sm:gap-4 text-xs">
              <dt className="label-mono text-gold">{row.specification}</dt>
              <dd className="text-foreground/85 leading-relaxed">{row.details}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 text-xs text-muted-foreground leading-relaxed">{model.disclaimer}</p>

        {model.referenceLinks && (
          <div className="mt-3 flex flex-wrap gap-4">
            {model.referenceLinks.map((ref) => (
              <a
                key={ref.url}
                href={ref.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 label-mono text-muted-foreground hover:text-gold transition-colors"
              >
                {ref.label}
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        )}

        <div className="mt-auto pt-7">
          <Button asChild size="lg" className="w-full justify-between">
            <a href={mailtoInquiry(model.emailSubject, model.emailIntro)}>
              <span className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Inquire about {model.name}
              </span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </Reveal>
  );
}

function MountCard({ mount }: { mount: ScanarMountSystem }) {
  const [viewIndex, setViewIndex] = React.useState(0);
  const activeView = mount.views[viewIndex] ?? mount.views[0];
  const isStandaloneView = activeView.emailSubject === mount.standaloneSubject;

  return (
    <div id={mount.id} className="scroll-mt-20 flex flex-col border border-border bg-background">
      <div className="relative bg-white p-4">
        <img
          key={activeView.src}
          src={activeView.src}
          alt={activeView.alt}
          className="h-[360px] w-full object-contain"
        />
      </div>

      <div className="border-t border-border bg-surface px-5 py-3 flex items-center justify-between gap-3">
        <span className="label-mono text-muted-foreground">{activeView.caption}</span>
        <span className="label-mono shrink-0 text-muted-foreground">
          {viewIndex + 1} / {mount.views.length}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-border bg-background px-5 py-3">
        {mount.views.map((view, idx) => (
          <button
            key={view.id}
            type="button"
            onClick={() => setViewIndex(idx)}
            className={cn(
              "label-mono border px-3 py-1.5 transition-colors",
              idx === viewIndex
                ? "border-gold bg-surface text-foreground"
                : "border-border bg-background text-muted-foreground hover:border-gold/60 hover:text-foreground"
            )}
          >
            {view.label}
          </button>
        ))}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl tracking-tight">{mount.name}</h3>
        <p className="mt-2 text-sm text-titanium">{mount.subtitle}</p>
        <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{mount.description}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {mount.compatibility.map((item) => (
            <span key={item} className="label-mono border border-border px-2.5 py-1 text-muted-foreground">
              {item}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-7 flex flex-col gap-2.5">
          <Button asChild size="default" className="w-full justify-between">
            <a
              href={mailtoInquiry(
                activeView.emailSubject,
                `I'm interested in ${activeView.caption}. Please share configuration details and availability.`
              )}
            >
              <span className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4" />
                {activeView.ctaLabel}
              </span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          {!isStandaloneView && (
            <Button asChild variant="outline" size="default" className="w-full justify-between">
              <a
                href={mailtoInquiry(
                  mount.standaloneSubject,
                  `I'm interested in purchasing the standalone ${mount.name}. Please share availability and mounting details.`
                )}
              >
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {mount.standaloneLabel}
                </span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

const ScanAR = () => {
  const [carouselApi, setCarouselApi] = React.useState<CarouselApi>();
  const [activeSlide, setActiveSlide] = React.useState(0);

  React.useEffect(() => {
    if (!carouselApi) return;
    const sync = () => setActiveSlide(carouselApi.selectedScrollSnap());
    sync();
    carouselApi.on("select", sync);
    carouselApi.on("reInit", sync);
    return () => {
      carouselApi.off("select", sync);
      carouselApi.off("reInit", sync);
    };
  }, [carouselApi]);

  const primaryScanHub = scanHubUnits[0];
  const slimScanHub = scanHubUnits[1];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-border">
          <div className="absolute inset-0 grid-lines opacity-60 pointer-events-none" />
          <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
            <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
              <div className="animate-fade-up">
                <p className="label-mono text-gold">{scanarHero.eyebrow}</p>
                <h1 className="mt-6 font-display text-[2.6rem] leading-[1.05] tracking-[-0.03em] sm:text-6xl">
                  {scanarHero.headline}
                </h1>
                <p className="mt-7 max-w-xl text-muted-foreground leading-relaxed sm:text-lg">
                  {scanarHero.description}
                </p>

                <div className="mt-9 flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <a href={mailtoInquiry(scanarHero.emailSubject, scanarHero.emailIntro)}>
                      <Mail className="h-4 w-4" />
                      Contact us about AV scanAR
                      <ArrowRight />
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link to="/av-slam">
                      Powered by AV SLAM
                      <ArrowRight />
                    </Link>
                  </Button>
                </div>

                <div className="mt-10 flex flex-wrap gap-2">
                  {[
                    ["Hardware Lineup", "#lineup"],
                    ["Mounts & Kits", "#mounts"],
                    ["AV scanHUB", "#scanhub"],
                    ["Scanner Comparison", "#comparison"],
                    ["Coming Soon", "#coming-soon"],
                  ].map(([label, href]) => (
                    <a
                      key={href}
                      href={href}
                      className="label-mono border border-border bg-background px-3 py-1.5 text-muted-foreground hover:border-gold hover:text-gold transition-colors"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
                <figure className="bg-white">
                  <img
                    src={scanarHero.heroImage}
                    alt={scanarHero.heroAlt}
                    className="h-[360px] w-full object-contain p-4"
                  />
                  <figcaption className="border-t border-border bg-surface px-4 py-3 label-mono text-muted-foreground">
                    {scanarHero.heroCaption}
                  </figcaption>
                </figure>
                <figure className="bg-white">
                  <img
                    src={scanarHero.secondaryImage}
                    alt={scanarHero.secondaryAlt}
                    className="h-[360px] w-full object-contain p-4"
                  />
                  <figcaption className="border-t border-border bg-surface px-4 py-3 label-mono text-muted-foreground">
                    AV scanAR Stereo · LiDAR + Stereo
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* CORE SCANNER LINEUP */}
        <section id="lineup" className="scroll-mt-20 py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <Reveal className="max-w-3xl">
              <p className="label-mono text-gold">01 — Scanning Hardware</p>
              <h2 className="mt-5 font-display text-3xl leading-tight tracking-[-0.02em] sm:text-[2.6rem]">
                The AV scanAR lineup
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Every AV scanAR system is built around RoboSense Airy 96-channel hemispherical LiDAR and powered by
                AV SLAM and AV Scan — scaling from bring-your-own iPhone/iPad capture to stereo vision and Dual RTK.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              {scanarLineup.map((model, i) => (
                <LineupCard key={model.id} model={model} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* MODULAR MOUNTS & CARRIERS */}
        <section id="mounts" className="scroll-mt-20 border-t border-border bg-surface py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <Reveal className="max-w-3xl">
              <p className="label-mono text-gold">02 — Modular Mounts &amp; Configurations</p>
              <h2 className="mt-5 font-display text-3xl leading-tight tracking-[-0.02em] sm:text-[2.6rem]">
                Mounts sold separately or configured with scanAR
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Switch between handheld, backpack, hardhat, tripod, and UAV deployments using Artificial Vision&apos;s
                modular mounting ecosystem. Toggle each carrier below to inspect standalone mount views alongside
                AV scanAR and AV scanAR Stereo configurations.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-8 lg:grid-cols-3">
              {scanarMounts.map((mount) => (
                <MountCard key={mount.id} mount={mount} />
              ))}
            </div>
          </div>
        </section>

        {/* AV SCANHUB MPU */}
        <section id="scanhub" className="scroll-mt-20 border-t border-border py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <Reveal className="max-w-3xl">
              <p className="label-mono text-gold">03 — Dedicated Edge Processing</p>
              <h2 className="mt-5 font-display text-3xl leading-tight tracking-[-0.02em] sm:text-[2.6rem]">
                AV scanHUB — proprietary edge compute preloaded with AV SLAM &amp; AV Scan
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Power AV scanAR hardware in the field without carrying a laptop. AV scanHUB ships configured with
                Artificial Vision&apos;s Linux edge environment, AV SLAM, and AV Scan ready for sensor connection.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-10 border border-border bg-background lg:grid-cols-[1fr_1.15fr] lg:items-center">
              <div className="bg-white p-2 sm:p-4 h-full flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border">
                <div className="flex flex-1 items-center justify-center overflow-hidden">
                  <img
                    src={primaryScanHub.image}
                    alt={primaryScanHub.imageAlt}
                    loading="lazy"
                    className="h-[360px] sm:h-[440px] w-full scale-110 object-contain"
                  />
                </div>
                {primaryScanHub.imageCaption && (
                  <p className="mt-4 border-t border-border px-4 pt-4 pb-2 label-mono text-muted-foreground">
                    {primaryScanHub.imageCaption}
                  </p>
                )}
              </div>

              <div className="p-8 lg:p-10">
                <span className="label-mono text-gold">{primaryScanHub.badge}</span>
                <h3 className="mt-4 font-display text-3xl tracking-tight">{primaryScanHub.name}</h3>
                <p className="mt-2 text-base text-titanium">{primaryScanHub.tagline}</p>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{primaryScanHub.description}</p>

                <dl className="mt-6 divide-y divide-border border-y border-border">
                  {primaryScanHub.specs.map((row) => (
                    <div key={row.specification} className="grid gap-1 py-3 sm:grid-cols-[165px_1fr] sm:gap-4 text-xs">
                      <dt className="label-mono text-gold">{row.specification}</dt>
                      <dd className="text-foreground/85 leading-relaxed">{row.details}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-4 text-xs text-muted-foreground leading-relaxed">{primaryScanHub.disclaimer}</p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Button asChild size="lg">
                    <a
                      href={mailtoInquiry(
                        primaryScanHub.emailSubject,
                        "I'm interested in AV scanHUB MPU preloaded with AV SLAM and AV Scan. Please share availability and technical details."
                      )}
                    >
                      <Mail className="h-4 w-4" />
                      Inquire about AV scanHUB MPU
                      <ArrowRight />
                    </a>
                  </Button>
                  {primaryScanHub.referenceUrl && (
                    <a
                      href={primaryScanHub.referenceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 label-mono text-muted-foreground hover:text-gold transition-colors"
                    >
                      Base platform reference
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* AV scanHUB Slim MPU Planned */}
            <Reveal className="mt-8 border border-border bg-surface p-8 lg:p-10">
              <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-start">
                <div>
                  <div className="inline-flex items-center gap-2 label-mono text-gold">
                    <Cpu className="h-4 w-4" />
                    {slimScanHub.badge}
                  </div>
                  <h3 className="mt-4 font-display text-2xl tracking-tight">{slimScanHub.name}</h3>
                  <p className="mt-2 text-sm text-titanium">{slimScanHub.tagline}</p>
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{slimScanHub.description}</p>
                  <p className="mt-4 text-xs text-muted-foreground leading-relaxed">{slimScanHub.disclaimer}</p>
                  <Button asChild variant="outline" size="default" className="mt-6">
                    <a
                      href={mailtoInquiry(
                        slimScanHub.emailSubject,
                        "I'm interested in updates on the planned AV scanHUB Slim MPU configuration."
                      )}
                    >
                      <Mail className="h-4 w-4" />
                      Inquire about AV scanHUB Slim MPU
                      <ArrowRight />
                    </a>
                  </Button>
                </div>

                <dl className="divide-y divide-border border-y border-border bg-background px-5">
                  {slimScanHub.specs.map((row) => (
                    <div key={row.specification} className="grid gap-1 py-3 sm:grid-cols-[150px_1fr] sm:gap-4 text-xs">
                      <dt className="label-mono text-gold">{row.specification}</dt>
                      <dd className="text-foreground/85 leading-relaxed">{row.details}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SCANNER COMPARISON TABLE */}
        <section id="comparison" className="scroll-mt-20 border-t border-border bg-surface py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <Reveal className="max-w-3xl">
              <p className="label-mono text-gold">04 — Scanner Comparison</p>
              <h2 className="mt-5 font-display text-3xl leading-tight tracking-[-0.02em] sm:text-[2.6rem]">
                Mobile SLAM &amp; terrestrial scanner comparison
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Feature and architecture comparison across the AV scanAR family and established mobile SLAM and
                terrestrial laser scanners. Scroll horizontally to inspect every capability column.
              </p>
            </Reveal>

            <div className="mt-12 overflow-x-auto border border-border bg-background">
              <table className="w-full min-w-[1280px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-border bg-surface">
                    <th className="sticky left-0 z-10 border-r border-border bg-surface px-4 py-4 label-mono text-muted-foreground font-normal min-w-[170px]">
                      System
                    </th>
                    <th className="px-4 py-4 label-mono text-muted-foreground font-normal">LiDAR / range / pts/s</th>
                    <th className="px-4 py-4 label-mono text-muted-foreground font-normal">RGB / depth / IMU</th>
                    <th className="px-4 py-4 label-mono text-muted-foreground font-normal">GNSS / RTK</th>
                    <th className="px-4 py-4 label-mono text-muted-foreground font-normal">Mobile / station</th>
                    <th className="px-4 py-4 label-mono text-muted-foreground font-normal">C-SLAM</th>
                    <th className="px-4 py-4 label-mono text-muted-foreground font-normal">Live view / host</th>
                    <th className="px-4 py-4 label-mono text-muted-foreground font-normal">Processing</th>
                    <th className="px-4 py-4 label-mono text-muted-foreground font-normal">Point cloud / structured</th>
                    <th className="px-4 py-4 label-mono text-muted-foreground font-normal">Gaussian splat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {scannerComparisonRows.map((row) => (
                    <tr
                      key={row.system}
                      className={row.isAv ? "bg-gold/10" : "hover:bg-surface/60 transition-colors"}
                    >
                      <td
                        className={cn(
                          "sticky left-0 z-10 border-r border-border px-4 py-4 font-display text-sm font-medium text-foreground whitespace-nowrap",
                          row.isAv ? "bg-[#f3eee2]" : "bg-background"
                        )}
                      >
                        {row.system}
                      </td>
                      <td className="px-4 py-4 text-foreground/85 leading-relaxed">{row.lidar}</td>
                      <td className="px-4 py-4 text-foreground/85 leading-relaxed">{row.rgbDepthImu}</td>
                      <td className="px-4 py-4 text-foreground/85 leading-relaxed">{row.gnssRtk}</td>
                      <td className="px-4 py-4 text-foreground/85 leading-relaxed">{row.mobileStation}</td>
                      <td className="px-4 py-4 text-foreground/85 leading-relaxed">{row.cSlam}</td>
                      <td className="px-4 py-4 text-foreground/85 leading-relaxed">{row.liveViewHost}</td>
                      <td className="px-4 py-4 text-foreground/85 leading-relaxed">{row.processing}</td>
                      <td className="px-4 py-4 text-foreground/85 leading-relaxed">{row.pointCloudStructured}</td>
                      <td className="px-4 py-4 text-foreground/85 leading-relaxed">{row.gaussianSplat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{scannerComparisonNotes}</p>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {scannerComparisonSources.map((src) => (
                <a
                  key={src.label}
                  href={src.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 label-mono text-muted-foreground hover:text-gold transition-colors"
                >
                  {src.label}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* COMING SOON CAROUSEL */}
        <section id="coming-soon" className="scroll-mt-20 border-t border-border py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <Reveal className="max-w-2xl">
                <p className="label-mono text-gold">05 — Coming Soon</p>
                <h2 className="mt-5 font-display text-3xl leading-tight tracking-[-0.02em] sm:text-[2.6rem]">
                  Next-generation scanAR hardware
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Preview upcoming AV scanAR V2 systems with integrated AV Shutter 360 panoramic modules alongside our
                  coaxial drone platforms for AV scanAR and AV scanAR Stereo.
                </p>
              </Reveal>

              <div className="flex items-center gap-3">
                <span className="label-mono text-muted-foreground">
                  {activeSlide + 1} / {comingSoonHardware.length}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Previous coming soon hardware slide"
                  onClick={() => carouselApi?.scrollPrev()}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Next coming soon hardware slide"
                  onClick={() => carouselApi?.scrollNext()}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="mt-12">
              <Carousel setApi={setCarouselApi} opts={{ loop: true }} aria-label="Coming soon AV scanAR hardware">
                <CarouselContent className="items-stretch">
                  {comingSoonHardware.map((item) => (
                    <CarouselItem key={item.id} className="flex">
                      <div className="grid w-full border border-border bg-background lg:grid-cols-[1.15fr_1fr]">
                        <div
                          className={cn(
                            "flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border",
                            item.darkFrame ? "bg-neutral-950" : "bg-white"
                          )}
                        >
                          <div className={cn("flex flex-1 items-center justify-center", item.darkFrame ? "p-3" : "p-6")}>
                            <img
                              src={item.image}
                              alt={item.imageAlt}
                              loading="lazy"
                              className={cn(
                                "w-full object-contain",
                                item.darkFrame ? "h-auto max-h-[500px]" : "h-[400px] sm:h-[460px]"
                              )}
                            />
                          </div>
                          <p className="border-t border-border bg-surface px-6 py-3.5 label-mono text-muted-foreground">
                            {item.imageCaption}
                          </p>
                        </div>

                        <div className="flex flex-col p-7 lg:p-9">
                          <span className="label-mono text-gold">{item.badge}</span>
                          <h3 className="mt-3 font-display text-3xl tracking-tight">{item.name}</h3>
                          <p className="mt-2 text-base text-titanium">{item.tagline}</p>
                          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.description}</p>

                          <dl className="mt-5 divide-y divide-border border-y border-border">
                            {item.specs.map((row) => (
                              <div key={row.specification} className="grid gap-1 py-2.5 sm:grid-cols-[145px_1fr] sm:gap-4 text-xs">
                                <dt className="label-mono text-gold">{row.specification}</dt>
                                <dd className="text-foreground/85 leading-relaxed">{row.details}</dd>
                              </div>
                            ))}
                          </dl>

                          <p className="mt-3 text-xs text-muted-foreground leading-relaxed">{item.disclaimer}</p>

                          <div className="mt-auto pt-6 flex flex-wrap gap-3">
                            <Button asChild size="lg">
                              <a
                                href={mailtoInquiry(
                                  item.emailSubject,
                                  `I'm interested in ${item.name} (Coming Soon). Please keep me updated on development milestones and availability.`
                                )}
                              >
                                <Mail className="h-4 w-4" />
                                Inquire about {item.name}
                                <ArrowRight />
                              </a>
                            </Button>
                            {item.id === "scanar-v2" && (
                              <Button asChild size="lg" variant="outline">
                                <Link to="/av-suite/av-shutter-360">
                                  View AV Shutter 360 Suite
                                  <ArrowRight />
                                </Link>
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                {comingSoonHardware.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => carouselApi?.scrollTo(idx)}
                    aria-label={`View ${item.name}`}
                    className={cn(
                      "label-mono border px-3.5 py-2 transition-colors",
                      idx === activeSlide
                        ? "border-gold bg-surface text-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-gold/60 hover:text-foreground"
                    )}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ECOSYSTEM CTA */}
        <section className="border-t border-border bg-surface py-20 lg:py-28">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
            <Reveal className="flex flex-col items-start justify-between gap-8 border border-border bg-background p-10 lg:flex-row lg:items-center lg:p-14">
              <div className="max-w-2xl">
                <p className="label-mono text-gold">Complete spatial stack</p>
                <h2 className="mt-4 font-display text-2xl tracking-[-0.02em] sm:text-3xl">
                  Hardware capture powered by AV SLAM, AV Scan, and AV Suite.
                </h2>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  Explore the proprietary AV SLAM engine, cross-platform AV Scan software, and downstream AV Suite
                  processing workflows — or contact us directly to discuss your configuration.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link to="/av-slam">
                    Explore AV SLAM
                    <ArrowRight />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/av-scan">
                    Explore AV Scan
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};

export default ScanAR;