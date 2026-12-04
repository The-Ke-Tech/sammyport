"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { paywall } from "@/data/portfolio";

export default function PaywallGate() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const onPay = pathname.startsWith("/pay");
  const visible = paywall.enabled && show && !onPay;

  useEffect(() => {
    if (!paywall.enabled) return;
    const t = setTimeout(() => setShow(true), paywall.delaySeconds * 1000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!visible) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="paywall-overlay fixed inset-0 z-[90] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Premium access required"
    >
      <div className="paywall-card relative w-full max-w-md overflow-hidden rounded-3xl border border-line p-8 text-center">
        <div className="paywall-scan" />

        {/* photo with spinning neon ring + lock badge */}
        <div className="relative mx-auto mb-6 h-32 w-32">
          <div className="ring-spin absolute -inset-1.5 rounded-full" />
          <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-[var(--bg)] bg-surface">
            <Image
              src={paywall.photo}
              alt="Portfolio owner"
              fill
              sizes="128px"
              className="object-cover object-top"
            />
          </div>
          <div className="lock-bob absolute -bottom-1 -right-1 flex h-11 w-11 items-center justify-center rounded-full border border-accent bg-surface text-xl shadow-[0_0_20px_rgba(34,211,238,0.6)]">
            🔒
          </div>
        </div>

        <p className="font-mono-tech mb-2 text-xs tracking-[0.3em] text-accent">ACCESS LOCKED</p>
        <h2 className="text-gradient mb-3 text-2xl font-extrabold sm:text-3xl">Premium Access Required</h2>
        <p className="mb-6 text-sm leading-relaxed text-muted">
          Viewing this portfolio requires premium access. Please clear your pending dues to unlock the full
          site.
        </p>

        <div className="mb-6 flex items-center justify-between rounded-xl border border-line bg-tint px-4 py-3">
          <span className="font-mono-tech text-xs text-faint">DUES</span>
          <span className="text-lg font-bold text-main">{paywall.amount}</span>
        </div>

        <Link href="/pay" className="btn-glow btn-primary pulse-ring w-full justify-center">
          Proceed to Pay Now ➤
        </Link>
        <p className="font-mono-tech mt-4 text-[11px] text-faint">🔐 Secure unlock after confirmation</p>
      </div>
    </div>
  );
}