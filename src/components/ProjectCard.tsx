type Project = {
  title: string;
  description: string;
  tags: string[];
  github: string;
  live?: string;
};

export default function ProjectCard({ p }: { p: Project }) {
  const hasLive = p.live && p.live !== "#";

  return (
    <div className="glow-card flex h-full flex-col p-6">
      <div className="mb-4 text-3xl">🚀</div>
      <h3 className="mb-2 text-xl font-semibold text-main">{p.title}</h3>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
      <div className="mb-5 flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span
            key={t}
            className="font-mono-tech rounded-full border border-accent bg-tint px-3 py-1 text-xs text-accent"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="flex gap-4 text-sm font-medium">
        <a
          href={p.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:text-main hover:drop-shadow-[0_0_8px_#22d3ee]"
        >
          GitHub ↗
        </a>
        {hasLive && (
          <a
            href={p.live}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent2 hover:text-main hover:drop-shadow-[0_0_8px_#a78bfa]"
          >
            Live Demo ↗
          </a>
        )}
      </div>
    </div>
  );
}