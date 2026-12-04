import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/portfolio";


export const metadata = { title: "Projects | Sammy" };

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <SectionTitle label="projects" title="My Projects" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 100}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}