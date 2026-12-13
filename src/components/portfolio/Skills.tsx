"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "./About";
import { SKILLS, type Skill } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

const accent: Record<Skill["accent"], string> = {
  amber: "var(--neon-amber)",
  orange: "var(--neon-orange)",
  magenta: "var(--neon-magenta)",
  green: "var(--neon-green)",
};

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <SectionTitle index="04" title="SKILLS" accent="green" />

      <div className="grid gap-5 md:grid-cols-2">
        {SKILLS.map((s, i) => {
          return (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
                <div className="relative h-full overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-base font-semibold text-foreground">{s.name}</span>
                    <span
                      className="font-sans text-sm font-medium text-muted-foreground"
                    >
                      {s.level >= 90 ? "Expert" : s.level >= 80 ? "Advanced" : "Proficient"}
                    </span>
                  </div>

                  <div
                    className="mt-4 h-2 overflow-hidden rounded-full bg-secondary"
                    role="progressbar"
                    aria-label={`${s.name} proficiency`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={s.level}
                  >
                    <div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${s.level}%` }} />
                  </div>

                </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export { accent as skillAccent };
