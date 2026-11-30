import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { certifications } from "@/data/portfolio";

export const metadata = { title: "Certifications | Sammy" };

export default function CertificationsPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <SectionTitle label="certifications" title="Certifications & Badges" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal key={c.title} delay={i * 90}>
            <div className="glow-card flex h-full flex-col p-6">
              <div className="animate-float mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-400/10 text-3xl shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                {c.icon}
              </div>
              <h3 className="mb-1 text-lg font-semibold text-main">{c.title}</h3>
              <p className="text-sm text-muted">{c.issuer}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-mono-tech text-xs text-accent2">{c.date}</span>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-accent hover:text-main hover:drop-shadow-[0_0_8px_#22d3ee]"
                >
                  Verify ↗
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}