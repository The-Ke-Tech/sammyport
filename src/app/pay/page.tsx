"use client";
import { useState } from "react";
import SectionTitle from "@/components/SectionTitle";
import Reveal from "@/components/Reveal";
import { paywall } from "@/data/portfolio";

const steps = [
  "Open the M-Pesa menu on your phone (or the M-Pesa app).",
  "Choose Send Money.",
  `Enter the number: ${paywall.mpesaNumber}.`,
  `Enter the amount: ${paywall.amount}.`,
  "Enter your M-Pesa PIN and confirm. Check that the name shown matches the one below.",
  "Wait for the M-Pesa confirmation SMS.",
  "Send the confirmation message (or a screenshot) to the same number on WhatsApp or by SMS to get unlocked.",
];

export default function PayPage() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(paywall.mpesaNumber.replace(/\s/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section className="mx-auto max-w-2xl px-5 py-12">
      <SectionTitle label="payment" title="Complete Your Payment" />

      <Reveal>
        <div className="glow-card mb-8 p-8 text-center">
          <p className="font-mono-tech mb-1 text-xs tracking-widest text-accent">M-PESA · SEND MONEY</p>
          <p className="text-gradient font-mono-tech my-3 text-4xl font-extrabold sm:text-5xl">
            {paywall.mpesaNumber}
          </p>
          <p className="text-sm text-muted">
            Name: <span className="font-semibold text-main">{paywall.accountName}</span>
          </p>
          <p className="mt-1 text-sm text-muted">
            Amount: <span className="font-semibold text-main">{paywall.amount}</span>
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button onClick={copy} className="btn-glow btn-outline">
              {copied ? "Copied ✓" : "Copy number 📋"}
            </button>
            <a href={`tel:${paywall.mpesaNumber.replace(/\s/g, "")}`} className="btn-glow btn-outline">
              Call 📞
            </a>
          </div>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="glow-card p-8">
          <h3 className="font-mono-tech mb-5 text-lg text-accent">How to pay</h3>
          <ol className="space-y-4">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent bg-tint font-mono-tech text-sm text-accent">
                  {i + 1}
                </span>
                <span className="pt-1 text-sm text-soft">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      <Reveal delay={200}>
        <div className="mt-8 text-center">
          <a href={paywall.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-glow btn-primary">
            Paid? Contact me to unlock 🔓
          </a>
          <p className="mt-3 text-xs text-faint">Access is restored once your payment is confirmed.</p>
        </div>
      </Reveal>
    </section>
  );
}