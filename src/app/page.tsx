import Image from "next/image";
import GlowButton from "@/components/GlowButton";
import FilePreview, { DownloadButton } from "@/components/FilePreview";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import TypeWriter from "@/components/TypeWriter";
import ProjectCard from "@/components/ProjectCard";
import { profile, stats, skills, projects } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="mx-auto flex min-h-[85vh] max-w-6xl flex-col-reverse items-center justify-center gap-10 px-5 text-center md:flex-row md:text-left">
        <div className="flex-1">
          <p className="font-mono-tech mb-4 text-accent">&gt; Hello, world. I&apos;m</p>
          <h1 className="mb-4 text-5xl font-extrabold text-main sm:text-7xl">
            {profile.name}<span className="text-accent">.</span>
          </h1>
          <h2 className="mb-6 min-h-[2.5rem] text-2xl sm:text-3xl">
            <TypeWriter words={profile.roles} />
          </h2>
          <p className="mx-auto mb-8 max-w-xl leading-relaxed text-muted md:mx-0">{profile.tagline}</p>
          <div className="flex flex-wrap justify-center gap-4 md:justify-start">
  <GlowButton href="/projects">View Projects →</GlowButton>
  <FilePreview title="Samwel Omolo CV" file={profile.cv} label="Preview CV 👁" variant="outline" />
  {/* profile photo <DownloadButton file={profile.cv} name="Sammy-CV" label="Download CV ⬇" variant="outline" />*/}
  <GlowButton href="/contact" variant="outline">Hire Me</GlowButton>
</div>
        </div>

        {/* profile photo */}
        <div className="animate-float relative flex h-64 w-64 shrink-0 items-center justify-center sm:h-80 sm:w-80">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400 to-violet-600 opacity-40 blur-2xl" />
          <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-cyan-400/60 bg-surface shadow-[0_0_50px_rgba(34,211,238,0.5)]">
            <Image
              src="/sam.jpg"
              alt="Sammy, IT graduate and developer"
              fill
              priority
              sizes="(min-width: 640px) 320px, 256px"
              className="object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 100}>
            <div className="glow-card p-6 text-center">
              <p className="text-gradient text-4xl font-bold">{s.value}</p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* ABOUT */}
      <section className="mx-auto max-w-4xl px-5 py-24">
        <SectionTitle label="about" title="About Me" />
        <Reveal>
          <div className="glow-card p-8">
            <p className="leading-relaxed text-soft">{profile.about}</p>
            <p className="font-mono-tech mt-4 text-sm text-accent">📍 {profile.location}</p>
          </div>
        </Reveal>
      </section>

      {/* SKILLS */}
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <SectionTitle label="skills" title="Tech Stack" />
        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((group, gi) => (
            <Reveal key={group.category} delay={gi * 120}>
              <div className="glow-card h-full p-6">
                <h3 className="font-mono-tech mb-5 text-lg text-accent">{group.category}</h3>
                <div className="space-y-4">
                  {group.items.map((s) => (
                    <div key={s.name}>
                      <div className="mb-1 flex justify-between text-sm">
                        <span className="text-soft">{s.name}</span>
                        <span className="font-mono-tech text-faint">{s.level}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-track">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 shadow-[0_0_10px_#22d3ee]"
                          style={{ width: `${s.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="mx-auto max-w-6xl px-5 pb-12">
        <SectionTitle label="projects" title="Featured Projects" />
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <GlowButton href="/projects" variant="outline">See all projects</GlowButton>
        </div>
      </section>
    </>
  );
}