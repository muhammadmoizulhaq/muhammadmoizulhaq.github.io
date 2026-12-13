"use client";

import { ProfessionalHeader } from "@/components/portfolio/ProfessionalHeader";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { Interests } from "@/components/portfolio/Interests";
import { Contact } from "@/components/portfolio/Contact";
import { ProfessionalFooter } from "@/components/portfolio/ProfessionalFooter";
import { SectionDivider } from "@/components/portfolio/SectionDivider";
import { ProjectModal } from "@/components/portfolio/ProjectModal";

export default function Home() {
  return (
    <div className="relative grid-bg flex min-h-screen flex-col overflow-x-clip">
      <ProjectModal />
      <ProfessionalHeader />
      <main className="flex-1">
        <Hero />
        <About />
        <SectionDivider symbol="◆" accent="orange" />
        <Experience />
        <SectionDivider symbol="▼" accent="magenta" />
        <Projects />
        <SectionDivider symbol="◆" accent="green" />
        <Skills />
        <Interests />
        <SectionDivider symbol="▼" accent="amber" />
        <Contact />
      </main>
      <ProfessionalFooter />
    </div>
  );
}
