import { BriefcaseBusiness } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <SectionTitle title="About" />

      <div className="grid gap-10 md:grid-cols-[minmax(0,1.5fr)_minmax(16rem,1fr)]">
        <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
          <div className="mb-2 flex items-center gap-2 font-medium text-foreground">
            <BriefcaseBusiness size={17} className="text-primary" />
            Professional profile
          </div>
          {PROFILE.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className="divide-y divide-border border-y border-border">
          {[
            ["Role", PROFILE.role],
            ["Core skills", PROFILE.stack],
            ["Location", PROFILE.location],
            ["Availability", "Open to remote opportunities"],
          ].map(([label, value]) => (
            <div key={label} className="grid grid-cols-[7rem_1fr] gap-3 py-3 text-sm">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="mb-8 border-b border-border pb-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
      {title}
    </h2>
  );
}
