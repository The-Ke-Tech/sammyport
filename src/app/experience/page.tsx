import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { experience, education } from "@/data/portfolio";

export const metadata = { title: "Experience | Sammy" };

type Item = { role: string; company: string; period: string; points: string[] };

function Timeline({ items }: { items: Item[] }) {
  return (
    <div className="relative ml-4 border-l-2 border-cyan-400/30 pl-8">
      {items.map((e, i) => (
        <Reveal key={e.role + e.company} delay={i * 120} className="relative mb-10 last:mb-0">
          <span className="absolute -left-[41px] top-2 h-4 w-4 rounded-full bg-cyan-400 shadow-[0_0_15px_#22d3ee]" />
          <div className="glow-card p-6">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-semibold text-main">{e.role}</h3>
              <span className="font-mono-tech rounded-full border border-violet-400/40 bg-violet-400/10 px-3 py-1 text-xs text-accent2">
                {e.period}
              </span>
            </div>
            <p className="mb-3 text-accent">{e.company}</p>
            <ul className="list-inside list-disc space-y-1 text-sm text-muted">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function ExperiencePage() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-12">
      <SectionTitle label="experience" title="Work Experience" />
      <Timeline items={experience} />
      <div className="mt-20">
        <SectionTitle label="education" title="Education" />
        <Timeline items={education} />
      </div>
    </section>
  );
}