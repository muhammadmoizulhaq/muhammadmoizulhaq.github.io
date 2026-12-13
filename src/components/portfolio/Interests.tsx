import type { ReactNode } from "react";
import { Gamepad2, Leaf, Scroll, Globe, Newspaper } from "lucide-react";
import { SectionTitle } from "./About";
import { INTERESTS } from "@/lib/portfolio-data";

const iconMap: Record<string, ReactNode> = {
  gamepad: <Gamepad2 size={20} />,
  leaf: <Leaf size={20} />,
  scroll: <Scroll size={20} />,
  globe: <Globe size={20} />,
  newspaper: <Newspaper size={20} />,
};

export function Interests() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:px-6">
      <SectionTitle title="Interests" />
      <ul className="flex flex-wrap gap-3">
        {INTERESTS.map((interest) => (
          <li
            key={interest.name}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm text-muted-foreground"
          >
            <span className="text-primary">{iconMap[interest.icon]}</span>
            {interest.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
