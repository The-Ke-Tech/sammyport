"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Variant = "primary" | "outline" | "small";

const styles: Record<Variant, string> = {
  primary: "btn-glow btn-primary",
  outline: "btn-glow btn-outline",
  small:
    "inline-flex items-center gap-1 rounded-lg border border-accent bg-tint px-3 py-1.5 text-sm font-medium text-accent transition hover:scale-105 hover:shadow-[0_0_15px_rgba(34,211,238,0.5)]",
};

function fileExt(file: string) {
  return file.split(".").pop()?.toLowerCase() ?? "pdf";
}

function safeName(name: string) {
  return name.replace(/[^a-zA-Z0-9-_ ]/g, "").trim().replace(/\s+/g, "-") || "file";
}

/* ---------- Download button (works on mobile too) ---------- */
export function DownloadButton({
  file,
  name,
  label = "Download ⬇",
  variant = "outline",
}: {
  file: string;
  name: string;
  label?: string;
  variant?: Variant;
}) {
  return (
    <a href={file} download={`${safeName(name)}.${fileExt(file)}`} className={styles[variant]}>
      {label}
    </a>
  );
}

/* ---------- Preview button + popup ---------- */
export default function FilePreview({
  title,
  file,
  label = "Preview 👁",
  variant = "outline",
}: {
  title: string;
  file: string;
  label?: string;
  variant?: Variant;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [mobile, setMobile] = useState(false);
  const isPdf = fileExt(file) === "pdf";

  useEffect(() => {
    setMounted(true);
    setMobile(
      window.matchMedia("(pointer: coarse)").matches ||
        /android|iphone|ipad|ipod/i.test(navigator.userAgent)
    );
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const modal = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="flex h-full max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-accent bg-[var(--bg)] shadow-[0_0_50px_rgba(34,211,238,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
          <h3 className="font-mono-tech truncate text-sm font-semibold text-main sm:text-base">{title}</h3>
          <div className="flex items-center gap-2">
            <a href={file} target="_blank" rel="noopener noreferrer" className={styles.small}>
              Open ↗
            </a>
            <DownloadButton file={file} name={title} label="Download ⬇" variant="small" />
            <button
              onClick={() => setOpen(false)}
              aria-label="Close preview"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-main transition hover:scale-110 hover:border-accent"
            >
              ✕
            </button>
          </div>
        </div>

        {/* body */}
        <div className="relative flex-1 overflow-auto bg-black/30">
          {!isPdf ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={file} alt={title} className="mx-auto h-full w-full object-contain" />
          ) : mobile ? (
            <div className="flex h-full flex-col items-center justify-center gap-5 p-8 text-center">
              <div className="animate-float text-6xl">📄</div>
              <p className="max-w-xs text-sm text-soft">
                PDF previews don&apos;t display inside pop-ups on phones. Tap below to view or save it.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a href={file} target="_blank" rel="noopener noreferrer" className="btn-glow btn-primary">
                  Open PDF ↗
                </a>
                <DownloadButton file={file} name={title} label="Download ⬇" variant="outline" />
              </div>
            </div>
          ) : (
            <iframe src={`${file}#view=FitH`} title={title} className="h-full w-full" />
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button onClick={() => setOpen(true)} className={styles[variant]}>
        {label}
      </button>
      {open && mounted && createPortal(modal, document.body)}
    </>
  );
}