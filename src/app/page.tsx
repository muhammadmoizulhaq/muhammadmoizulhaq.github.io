import { ProfessionalHeader } from "@/components/portfolio/ProfessionalHeader";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { Contact } from "@/components/portfolio/Contact";
import { ProfessionalFooter } from "@/components/portfolio/ProfessionalFooter";
import { ProjectModal } from "@/components/portfolio/ProjectModal";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background">
      <ProjectModal />
      <ProfessionalHeader />
      <main className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <ProfessionalFooter />
    </div>
  );
}
