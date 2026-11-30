"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className="flex h-10 w-10 items-center justify-center rounded-full border border-accent bg-tint text-lg transition hover:scale-110 hover:shadow-[0_0_20px_rgba(34,211,238,0.6)]"
    >
      <span className="icon-sun">☀️</span>
      <span className="icon-moon">🌙</span>
    </button>
  );
}