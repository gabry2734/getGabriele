"use client";

import { OPEN_EVENT } from "@/components/CookieBanner";

export default function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className="underline underline-offset-2 transition-colors hover:text-zinc-300"
    >
      {label}
    </button>
  );
}
