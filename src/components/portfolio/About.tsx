"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, CheckCircle2 } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";

const SPECIALTIES = [
  "UNREAL ENGINE",
  "C++",
  "MULTIPLAYER NETWORKING",
  "GAMEPLAY SYSTEMS",
  "PERFORMANCE OPTIMIZATION",
  "SYSTEM DESIGN",
  "VR / IMMERSIVE",
  "REST API",
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <SectionTitle index="01" title="ABOUT" accent="amber" />

      <div className="grid gap-6 md:grid-cols-5">
        {/* Professional profile */}
        <div className="md:col-span-3">
            <div className="neon-border-amber relative h-full overflow-hidden bg-card/70 p-7 backdrop-blur-sm">
              <div className="mb-3 flex items-center gap-2 font-sans text-sm font-semibold text-primary">
                <BriefcaseBusiness size={16} /> Professional profile
              </div>
              <div className="space-y-4 font-sans text-base leading-relaxed text-foreground/90">
                {PROFILE.bio.map((p, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    {p}
                  </motion.p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Abu Dhabi", "Remote", "C++", "Unreal 5"].map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-secondary px-3 py-1 font-sans text-sm text-secondary-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[color-mix(in_oklch,var(--neon-amber)_15%,transparent)] blur-2xl" />
            </div>
        </div>

        {/* Recruiter-ready summary */}
        <div className="md:col-span-2">
          <div className="neon-border-green h-full bg-card/70 p-6">
            <h3 className="font-sans text-lg font-semibold text-foreground">At a glance</h3>
            <div className="mt-5 space-y-4">
              {[
                ["Role", PROFILE.role],
                ["Core skills", PROFILE.stack],
                ["Focus", PROFILE.focus],
                ["Availability", "Open to remote opportunities"],
              ].map(([label, value]) => (
                <div key={label} className="flex gap-3">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" />
                  <div>
                    <div className="font-sans text-sm font-medium text-muted-foreground">{label}</div>
                    <div className="mt-0.5 font-sans text-sm font-medium text-foreground">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2" aria-label="Specialties">
        {SPECIALTIES.map((specialty) => (
          <span
            key={specialty}
            className="rounded-full border border-border bg-card px-3 py-1.5 font-sans text-sm text-muted-foreground"
          >
            {specialty}
          </span>
        ))}
      </div>
    </section>
  );
}

export function SectionTitle({
  index,
  title,
  accent,
}: {
  index: string;
  title: string;
  accent: "amber" | "orange" | "magenta" | "green";
}) {
  const color =
    accent === "amber"
      ? "neon-amber"
      : accent === "orange"
        ? "neon-orange"
        : accent === "magenta"
          ? "neon-magenta"
          : "neon-green";
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <div className={`font-pixel text-xs font-medium opacity-70 ${color}`}>{index}</div>
        <h2 className={`mt-2 font-pixel text-xl ${color} sm:text-2xl`}>
          {title}
        </h2>
      </div>
      <div className={`h-px flex-1 bg-[color-mix(in_oklch,var(--neon-${accent})_30%,transparent)]`} />
    </div>
  );
}
