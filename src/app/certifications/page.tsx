import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import FilePreview, { DownloadButton } from "@/components/FilePreview";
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
              <div className="animate-float mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-accent bg-tint text-3xl shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                {c.icon}
              </div>
              <h3 className="mb-1 text-lg font-semibold text-main">{c.title}</h3>
              <p className="text-sm text-muted">{c.issuer}</p>
              <p className="font-mono-tech mt-2 text-xs text-accent2">{c.date}</p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <FilePreview title={c.title} file={c.file} label="Preview 👁" variant="small" />
                <DownloadButton file={c.file} name={c.title} label="Download ⬇" variant="small" />
                {c.url !== "#" && (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-accent hover:text-main"
                  >
                    Verify ↗
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}