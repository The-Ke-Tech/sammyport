"use client";
import { useState } from "react";
import SectionTitle from "@/components/SectionTitle";
import Reveal from "@/components/Reveal";
import { profile } from "@/data/portfolio";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const input =
    "w-full rounded-xl border border-line bg-tint px-4 py-3 text-main outline-none transition placeholder:text-faint focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.3)]";

  return (
    <section className="mx-auto max-w-3xl px-5 py-12">
      <SectionTitle label="contact" title="Let's Work Together" />
      <Reveal>
        <form onSubmit={send} className="glow-card space-y-5 p-8">
          <input required placeholder="Your name" className={input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input required type="email" placeholder="Your email" className={input} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <textarea required rows={5} placeholder="Your message" className={input} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          <button type="submit" className="btn-glow btn-primary w-full justify-center">Send Message ➤</button>
        </form>
      </Reveal>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-glow btn-outline">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-glow btn-outline">LinkedIn</a>
        <a href={`mailto:${profile.email}`} className="btn-glow btn-outline">{profile.email}</a>
      </div>
    </section>
  );
}