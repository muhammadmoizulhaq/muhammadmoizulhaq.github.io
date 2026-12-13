import { ArrowDown, Download, Mail, MapPin } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[68vh] max-w-6xl items-center px-4 py-20 md:px-6"
    >
      <article className="max-w-3xl">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-secondary-foreground">
          <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
          Open to opportunities
        </div>

        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Muhammad Moiz
          <br />
          <span className="text-primary">ul Haq</span>
        </h1>

        <p className="mt-5 text-xl font-medium text-foreground sm:text-2xl">
          {PROFILE.title}
        </p>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {PROFILE.tagline}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <MapPin size={16} aria-hidden="true" />
            {PROFILE.location}
          </span>
          <span>5+ years of experience</span>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={PROFILE.resumeFile}
            aria-label="Open resume — print or save as PDF"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Download size={16} aria-hidden="true" />
            View résumé
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Mail size={16} aria-hidden="true" />
            Contact me
          </a>
          <a
            href="#experience"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Experience
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </div>
      </article>
    </section>
  );
}
