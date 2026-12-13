"use client";

import * as React from "react";
import { Download, Menu, X } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function ProfessionalHeader() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <a
          href="#top"
          className="flex items-center gap-3 font-sans font-semibold text-foreground"
          aria-label="Go to top"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-sm text-primary-foreground">
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-lg px-3 py-2 font-sans text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resumeFile}
            aria-label="Open resume — print or save as PDF"
            className="hidden items-center gap-2 rounded-lg bg-primary px-4 py-2 font-sans text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:inline-flex"
          >
            <Download size={15} />
            Download CV
          </a>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-lg border border-border text-foreground md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-4 py-3 md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto grid max-w-6xl gap-1">
            {NAV.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 font-sans text-sm font-medium text-foreground hover:bg-secondary"
              >
                {label}
              </a>
            ))}
            <a
              href={PROFILE.resumeFile}
              aria-label="Open resume — print or save as PDF"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2.5 font-sans text-sm font-semibold text-primary-foreground"
            >
              <Download size={15} />
              Download CV
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
