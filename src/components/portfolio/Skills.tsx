import { SectionTitle } from "./About";
import { SKILLS } from "@/lib/portfolio-data";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-20 md:px-6">
      <SectionTitle title="Skills" />

      <ul className="flex flex-wrap gap-3">
        {SKILLS.map((skill) => (
          <li
            key={skill.name}
            className="rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground"
          >
            {skill.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
