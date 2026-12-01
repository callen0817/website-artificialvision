import React from "react";
import { Mail, ArrowRight } from "lucide-react";
import { slamInquiryPlatforms, type SlamPlatformId } from "@/data/avSlam";
import { CONTACT_EMAIL } from "@/data/site";
import { cn } from "@/lib/utils";

function PlatformLogo({ id, className }: { id: SlamPlatformId; className?: string }) {
  switch (id) {
    case "windows":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <rect x="2" y="2" width="9.2" height="9.2" />
          <rect x="12.8" y="2" width="9.2" height="9.2" />
          <rect x="2" y="12.8" width="9.2" height="9.2" />
          <rect x="12.8" y="12.8" width="9.2" height="9.2" />
        </svg>
      );
    case "linux":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M12 2.1c-2.3 0-3.7 1.7-3.7 4.2 0 1 .2 1.9.4 2.5-.9 1.2-2.2 3-2.6 5.1-.3 1.4 0 2.7.5 3.6-.8.4-1.6 1-1.6 1.9 0 .9.9 1.5 2.3 1.5 1.1 0 2.1-.3 2.7-.8.6.2 1.3.3 2 .3s1.4-.1 2-.3c.6.5 1.6.8 2.7.8 1.4 0 2.3-.6 2.3-1.5 0-.9-.8-1.5-1.6-1.9.5-.9.8-2.2.5-3.6-.4-2.1-1.7-3.9-2.6-5.1.2-.6.4-1.5.4-2.5 0-2.5-1.4-4.2-3.7-4.2Zm-1.4 3.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Zm2.8 0a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6ZM12 7.4c.9 0 1.6.4 1.6.9s-.7 1.1-1.6 1.1-1.6-.6-1.6-1.1.7-.9 1.6-.9Zm0 3c1.8 0 3.2 2.2 3.2 4.9 0 2.2-1.3 3.7-3.2 3.7s-3.2-1.5-3.2-3.7c0-2.7 1.4-4.9 3.2-4.9Z" />
        </svg>
      );
    case "oem":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden className={className}>
          <rect x="6.5" y="6.5" width="11" height="11" rx="1" />
          <rect x="9.75" y="9.75" width="4.5" height="4.5" fill="currentColor" stroke="none" />
          <path d="M9 2.5v4M12 2.5v4M15 2.5v4M9 17.5v4M12 17.5v4M15 17.5v4M2.5 9h4M2.5 12h4M2.5 15h4M17.5 9h4M17.5 12h4M17.5 15h4" />
        </svg>
      );
    case "ios":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
          <path d="M16.365 1.43c0 1.14-.465 2.235-1.225 3.035-.81.85-2.065 1.515-3.275 1.42-.145-1.11.41-2.29 1.16-3.095.815-.875 2.185-1.525 3.34-1.36Zm3.67 16.07c-.56 1.245-.825 1.805-1.545 2.91-1.005 1.535-2.42 3.445-4.175 3.46-1.56.015-1.96-1.015-4.08-1-2.115.015-2.555 1.02-4.12 1.005-1.75-.015-3.095-1.74-4.1-3.275-2.815-4.29-3.11-9.32-1.375-11.99 1.235-1.9 3.185-3.015 5.015-3.015 1.865 0 3.04 1.025 4.585 1.025 1.495 0 2.41-1.025 4.57-1.025 1.63 0 3.355.89 4.585 2.425-4.03 2.21-3.375 7.97.54 9.475Z" />
        </svg>
      );
  }
}

const fieldClass =
  "w-full bg-background border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none transition-colors";

export default function SlamPlatformInquiry() {
  const [selectedId, setSelectedId] = React.useState<SlamPlatformId>("windows");
  const selected = slamInquiryPlatforms.find((p) => p.id === selectedId) ?? slamInquiryPlatforms[0];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const get = (name: string) =>
      (form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement)?.value.trim() ?? "";

    const body = [
      `AV SLAM Inquiry (${selected.label})`,
      "",
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Company: ${get("company")}`,
      `Target Sensors / Hardware: ${get("sensors")}`,
      `Notes: ${get("notes")}`,
    ].join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(selected.emailSubject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="border border-border bg-surface p-8 lg:p-12">
      <div className="max-w-2xl">
        <p className="label-mono text-gold">Platform &amp; OEM Inquiry</p>
        <h2 className="mt-4 font-display text-3xl tracking-[-0.02em] sm:text-[2.4rem]">
          Deploy AV SLAM on your target platform.
        </h2>
        <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
          Select a target icon below to route your inquiry directly to Artificial Vision.
        </p>
      </div>

      <div
        role="group"
        aria-label="Select AV SLAM target platform"
        className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {slamInquiryPlatforms.map((platform) => {
          const isActive = platform.id === selectedId;
          return (
            <button
              key={platform.id}
              type="button"
              onClick={() => setSelectedId(platform.id)}
              aria-label={platform.label}
              aria-pressed={isActive}
              title={platform.label}
              className={cn(
                "group relative flex h-24 items-center justify-center border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                isActive
                  ? "border-gold bg-background text-foreground shadow-sm"
                  : "border-border bg-background/60 text-foreground/55 hover:border-gold/60 hover:bg-background hover:text-foreground"
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "absolute right-3 top-3 h-2 w-2 rounded-full transition-colors",
                  isActive ? "bg-gold" : "bg-border group-hover:bg-gold/40"
                )}
              />
              <PlatformLogo id={platform.id} className="h-9 w-9 transition-transform duration-200 group-hover:scale-105" />
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" className={fieldClass} />
        <input name="email" type="email" required placeholder="Work email" className={fieldClass} />
        <input name="company" placeholder="Company / organization" className={fieldClass} />
        <input name="sensors" placeholder="Sensors or hardware (e.g., LiDAR, stereo, IMU)" className={fieldClass} />
        <textarea
          name="notes"
          rows={3}
          placeholder={selected.introPlaceholder}
          className={cn(fieldClass, "sm:col-span-2 resize-none")}
        />
        <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
          <p className="label-mono text-muted-foreground">
            Direct email: {CONTACT_EMAIL}
          </p>
          <button
            type="submit"
            className="group inline-flex items-center justify-center gap-2 bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-colors hover:bg-gold hover:text-accent-foreground"
          >
            <Mail className="h-4 w-4" />
            Contact Artificial Vision
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </form>
    </div>
  );
}
