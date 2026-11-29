"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const STORAGE_KEY = "cookie-consent";
export const OPEN_EVENT = "open-cookie-banner";

type Choice = "granted" | "denied";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const texts = {
  it: {
    title: "Cookie e privacy",
    body: "Uso Google Analytics per capire come viene visitato il sito. Parte solo se accetti. Puoi cambiare idea in qualsiasi momento.",
    accept: "Accetta",
    reject: "Rifiuta",
    more: "Leggi l'informativa",
  },
  en: {
    title: "Cookies and privacy",
    body: "I use Google Analytics to understand how the site is visited. It only starts if you accept. You can change your mind at any time.",
    accept: "Accept",
    reject: "Reject",
    more: "Read the policy",
  },
};

function applyConsent(choice: Choice) {
  window.gtag?.("consent", "update", {
    analytics_storage: choice,
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

export default function CookieBanner() {
  const params = useParams();
  const lang = params?.lang === "en" ? "en" : "it";
  const t = texts[lang];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {}
    if (saved !== "granted" && saved !== "denied") {
      const id = setTimeout(() => setVisible(true), 0);
      return () => clearTimeout(id);
    }
  }, []);

  useEffect(() => {
    const open = () => setVisible(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  function choose(choice: Choice) {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {}
    applyConsent(choice);
    setVisible(false);
  }

  if (!visible) return null;

  const button =
    "flex-1 rounded-md border border-white/30 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black sm:flex-none";

  return (
    <div
      role="dialog"
      aria-label={t.title}
      className="fixed inset-x-4 bottom-4 z-[9990] mx-auto max-w-xl rounded-lg border border-white/15 bg-zinc-950/95 p-4 shadow-xl backdrop-blur sm:p-5"
    >
      <p className="font-heading text-sm font-semibold text-white">{t.title}</p>
      <p className="mt-1 text-sm text-zinc-300">
        {t.body}{" "}
        <Link
          href={`/${lang}/privacy/`}
          className="underline underline-offset-2 hover:text-white"
        >
          {t.more}
        </Link>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => choose("denied")} className={button}>
          {t.reject}
        </button>
        <button type="button" onClick={() => choose("granted")} className={button}>
          {t.accept}
        </button>
      </div>
    </div>
  );
}
