"use client";

import type { ReactNode } from "react";
import { ChevronDown, MapPin, Mail, Phone } from "lucide-react";
import { CountUp } from "./CountUp";
import { PROFILE, STATS } from "@/lib/portfolio-data";

export function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col items-start justify-center px-4 py-16 md:px-6"
    >
      <article className="relative z-10 w-full text-left">
        <div className="mb-6 font-sans text-sm font-medium tracking-wide text-primary">
          Gameplay &amp; systems engineer · Open to opportunities
        </div>

        <div className="mb-6 grid h-20 w-20 place-items-center rounded-2xl bg-primary text-2xl font-semibold text-primary-foreground shadow-lg shadow-primary/15">
          {PROFILE.monogram}
        </div>

        <h1 className="font-sans text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Muhammad Moiz
          <br />
          <span className="text-primary">ul Haq</span>
        </h1>

        <div className="mt-5 max-w-2xl font-sans text-xl font-medium text-primary sm:text-2xl">
          {PROFILE.title}
        </div>

        <p className="mt-6 max-w-xl font-retro text-base text-foreground/80 sm:text-lg">
          {PROFILE.tagline}
        </p>

        {/* quick contact chips */}
        <div className="mt-8 flex flex-wrap items-center justify-start gap-3">
          <Chip icon={<MapPin size={14} />} text={PROFILE.location} />
          <a href={`mailto:${PROFILE.email}`}>
            <Chip icon={<Mail size={14} />} text={PROFILE.email} hover />
          </a>
          <a href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}>
            <Chip icon={<Phone size={14} />} text={PROFILE.phone} hover />
          </a>
        </div>

        {/* stats strip — count-up on scroll into view */}
        <div className="mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-border bg-card px-4 py-4 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="font-sans text-2xl font-semibold tracking-tight text-primary">
                <CountUp value={s.value} />
              </div>
              <div className="mt-1 font-sans text-xs font-medium text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <a
          href="#about"
          className="mt-12 inline-flex flex-col items-start gap-1 font-retro text-sm font-medium text-primary opacity-90 transition-opacity hover:opacity-100"
        >
          Explore my experience
          <ChevronDown size={18} />
        </a>
      </article>

    </section>
  );
}
function Chip({
  icon,
  text,
  hover,
}: {
  icon: ReactNode;
  text: string;
  hover?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 font-sans text-sm text-foreground shadow-sm transition-all ${
        hover ? "hover:border-primary/40 hover:text-primary" : ""
      }`}
    >
      <span className="text-primary">{icon}</span>
      {text}
    </span>
  );
}
