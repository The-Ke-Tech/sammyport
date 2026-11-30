"use client";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

export default function FloatingButtons() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`flex h-12 w-12 items-center justify-center rounded-full border border-violet-400/60 bg-surface text-xl text-accent2 backdrop-blur transition-all duration-300 hover:scale-110 hover:shadow-[0_0_25px_#a78bfa] ${
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        ↑
      </button>

      <a
        href={profile.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="animate-float flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-xl text-main shadow-[0_0_20px_#10b981] transition hover:scale-110"
      >
        💬
      </a>

      <a
        href={`mailto:${profile.email}`}
        aria-label="Send email"
        className="pulse-ring flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 text-2xl text-[#04121a] transition hover:scale-110"
      >
        ✉
      </a>
    </div>
  );
}