import { PROFILE } from "@/lib/portfolio-data";

export function ProfessionalFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-card/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-center sm:flex-row sm:text-left md:px-6">
        <div>
          <div className="font-sans text-sm font-semibold text-foreground">{PROFILE.name}</div>
          <div className="mt-1 font-sans text-sm text-muted-foreground">
            © {new Date().getFullYear()} · Remote worldwide
          </div>
        </div>
        <a
          href={`mailto:${PROFILE.email}`}
          className="rounded-lg px-3 py-2 font-sans text-sm font-medium text-primary transition-colors hover:bg-secondary"
        >
          Get in touch
        </a>
      </div>
    </footer>
  );
}
