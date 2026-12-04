"use client";
import Link from "next/link";
import FilePreview, { DownloadButton } from "@/components/FilePreview";
import { cvPaywall, profile } from "@/data/portfolio";

export default function CvActions({ title = "Samwel Omolo CV" }: { title?: string }) {
  // CV unlocked: normal preview + download
  if (!cvPaywall.enabled) {
    return (
      <>
        <FilePreview title={title} file={profile.cv} label="Preview CV 👁" variant="outline" />
        <DownloadButton file={profile.cv} name="Samwel-Omolo-CV" label="Download CV ⬇" variant="outline" />
      </>
    );
  }

  // CV locked: buttons stay visible but go to the payment page
  return (
    <>
      <Link href="/pay/cv" className="btn-glow btn-outline">
        Preview CV 👁
      </Link>
      <Link href="/pay/cv" className="btn-glow btn-outline">
        Download CV ⬇
      </Link>
    </>
  );
}