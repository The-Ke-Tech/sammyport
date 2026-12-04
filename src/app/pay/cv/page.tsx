"use client";
import { useState } from "react";
import SectionTitle from "@/components/SectionTitle";
import Reveal from "@/components/Reveal";
import { cvPaywall } from "@/data/portfolio";

const steps = [
  "Open the M-Pesa menu on your phone (or the M-Pesa app).",
  "Choose Send Money.",
  `Enter the number: ${cvPaywall.mpesaNumber}.`,
  `Enter the exact amount: ${cvPaywall.amount}.`,
  "Enter your M-Pesa PIN and confirm. Check that the name shown matches the one on this page.",
  "Wait for the M-Pesa confirmation SMS.",
  `Send the confirmation message (or a screenshot) to the same number on WhatsApp, with the reference "${cvPaywall.reference}", to get your CV unlocked.`,
];

export default function CvPayPage() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(cvPaywall.mpesaNumber.replace(/\s/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section className="mx-auto max-w-2xl px-5 py-12">
      <SectionTitle label="cv-access" title="Unlock CV Access" />

      <Reveal>
        <div className="alert-red alert-blink-border mb-4 text-sm">
          <strong>⛔ ACCESS DENIED:</strong> the CV cannot be previewed or downloaded until payment is
          completed and confirmed.
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="mb-8 rounded-2xl border border-red-500/60 bg-red-500/10 p-8 text-center shadow-[0_0_40px_rgba(239,68,68,0.25)]">
          <p className="font-mono-tech mb-1 text-xs tracking-widest text-red-400">M-PESA · SEND MONEY</p>
          <p className="my-3 font-mono-tech text-4xl font-extrabold text-red-500 sm:text-5xl">
            {cvPaywall.mpesaNumber}
          </p>
          <p className="text-sm text-muted">
            Name: <span className="font-semibold text-main">{cvPaywall.accountName}</span>
          </p>
          <p className="mt-1 text-sm text-muted">
            Amount: <span className="font-semibold text-red-500">{cvPaywall.amount}</span>
          </p>
          <p className="mt-1 text-sm text-muted">
            Reference: <span className="font-semibold text-main">{cvPaywall.reference}</span>
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button onClick={copy} className="btn-glow btn-outline">
              {copied ? "Copied ✓" : "Copy number 📋"}
            </button>
            <a href={`tel:${cvPaywall.mpesaNumber.replace(/\s/g, "")}`} className="btn-glow btn-outline">
              Call 📞
            </a>
          </div>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div className="glow-card p-8">
          <h3 className="font-mono-tech mb-5 text-lg text-red-500">🚨 How to pay</h3>
          <ol className="space-y-4">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-red-500 bg-red-500/10 font-mono-tech text-sm text-red-500">
                  {i + 1}
                </span>
                <span className="pt-1 text-sm text-soft">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      <Reveal delay={160}>
        <div className="mt-6 space-y-3">
          <div className="alert-red text-sm">
            <strong>⚠ WARNING:</strong> send the exact amount to the number shown above only.
          </div>
          <div className="alert-red text-sm">
            <strong>⚠ NOTE:</strong> payment is not confirmed until you contact me with your M-Pesa
            message. Keep it as proof.
          </div>
          <div className="alert-red text-sm">
            <strong>⚠ IMPORTANT:</strong> a portfolio payment does not include CV access. The CV is
            unlocked separately.
          </div>
        </div>
      </Reveal>

      <Reveal delay={200}>
        <div className="mt-8 text-center">
          <a href={cvPaywall.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-glow btn-danger">
            Paid? Contact me to unlock CV 🔓
          </a>
        </div>
      </Reveal>
    </section>
  );
}