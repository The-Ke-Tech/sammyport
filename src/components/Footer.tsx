"use client";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

export default function Footer() {
  const [year, setYear] = useState("");

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  return (
    <footer className="relative z-10 mt-24 border-t border-line bg-nav py-8 text-center backdrop-blur">
      <div className="mb-3 flex justify-center gap-6 text-sm">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent">LinkedIn</a>
        <a href={`mailto:${profile.email}`} className="text-muted hover:text-accent">Email</a>
      </div>
      <p className="font-mono-tech text-xs text-faint">
        © {year} {profile.fullName}. Built with Next.js, React, TypeScript &amp; Tailwind.
      </p>
    </footer>
  );
}