import { Briefcase, MapPin } from "lucide-react";
import { SectionTitle } from "./About";
import { EXPERIENCES } from "@/lib/portfolio-data";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <SectionTitle title="Experience" />

      <div className="divide-y divide-border">
        {EXPERIENCES.map((exp) => (
          <article key={exp.id} className="grid gap-4 py-7 first:pt-0 md:grid-cols-[minmax(12rem,0.8fr)_2fr] md:gap-10">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{exp.period}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin size={14} aria-hidden="true" />
                {exp.location}
              </p>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <Briefcase size={16} className="text-primary" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-foreground">{exp.role}</h3>
                {exp.current && (
                  <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                    Current
                  </span>
                )}
              </div>
              <p className="mt-1 font-medium text-primary">{exp.company}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
                {exp.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
