export default function SectionTitle({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-12 text-center">
      <p className="font-mono-tech mb-2 text-sm tracking-widest text-accent">&lt;{label} /&gt;</p>
      <h2 className="text-gradient text-3xl font-bold sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 shadow-[0_0_15px_#22d3ee]" />
    </div>
  );
}