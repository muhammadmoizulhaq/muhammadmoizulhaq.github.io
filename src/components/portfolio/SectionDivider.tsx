type Accent = "amber" | "orange" | "magenta" | "green";

const colorVar: Record<Accent, string> = {
  amber: "var(--neon-amber)",
  orange: "var(--neon-orange)",
  magenta: "var(--neon-magenta)",
  green: "var(--neon-green)",
};

export function SectionDivider({
  accent = "amber",
}: {
  symbol?: string;
  accent?: Accent;
}) {
  const c = colorVar[accent];
  return (
    <div className="mx-auto max-w-6xl px-4 py-2 md:px-6" aria-hidden>
      <div
        className="h-px w-full"
        style={{ backgroundColor: `color-mix(in oklch, ${c} 18%, transparent)` }}
      />
    </div>
  );
}
