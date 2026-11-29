import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { hasLocale } from "@/lib/dictionaries";
import CookieSettingsButton from "@/components/CookieSettingsButton";

type Props = {
  params: Promise<{ lang: string }>;
};

const siteUrl = "https://getgabriele.it";
const email = "gabrielebianco@getgabriele.it";

export async function generateStaticParams() {
  return [{ lang: "it" }, { lang: "en" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: lang === "en" ? "Privacy and cookies | Gabriele Bianco" : "Privacy e cookie | Gabriele Bianco",
    alternates: {
      canonical: `${siteUrl}/${lang}/privacy/`,
      languages: {
        it: `${siteUrl}/it/privacy/`,
        en: `${siteUrl}/en/privacy/`,
        "x-default": `${siteUrl}/it/privacy/`,
      },
    },
  };
}

export default async function PrivacyPage({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const h2 = "mt-10 text-xl font-semibold text-white";
  const p = "mt-3 text-zinc-300";

  return (
    <main className="mx-auto max-w-3xl px-6 pt-32 pb-28 sm:px-10">
      <Link
        href={`/${lang}/`}
        className="mb-8 inline-flex text-sm text-zinc-400 transition-colors hover:text-zinc-200"
      >
        {lang === "it" ? "← Torna alla home" : "← Back to home"}
      </Link>

      {lang === "it" ? (
        <>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Privacy e cookie
          </h1>

          <h2 className={h2}>Titolare del trattamento</h2>
          <p className={p}>
            Gabriele Bianco. Per qualsiasi richiesta scrivi a{" "}
            <a className="underline" href={`mailto:${email}`}>{email}</a>.
          </p>

          <h2 className={h2}>Cosa raccolgo</h2>
          <p className={p}>
            Il sito non ha account, moduli o pubblicità. Se accetti i cookie di
            analisi, Google Analytics 4 raccoglie dati statistici sulle visite:
            pagine viste, durata, tipo di dispositivo e browser, paese di
            provenienza. Google tratta questi dati come fornitore del servizio.
          </p>

          <h2 className={h2}>Cookie</h2>
          <p className={p}>
            Cookie tecnici: il sito salva nel browser solo la tua scelta sui
            cookie (chiave <code>cookie-consent</code>), per non chiedertela di
            nuovo.
          </p>
          <p className={p}>
            Cookie di analisi (<code>_ga</code> e <code>_ga_*</code>): sono
            usati da Google Analytics per riconoscere un visitatore tra una
            pagina e l&apos;altra. Vengono salvati <strong>solo se accetti</strong>.
            Durano fino a 2 anni.
          </p>
          <p className={p}>
            Non uso cookie di profilazione né di pubblicità.
          </p>

          <h2 className={h2}>Base giuridica</h2>
          <p className={p}>
            Il tuo consenso (art. 6.1.a GDPR). Puoi revocarlo in qualsiasi
            momento, senza conseguenze per l&apos;uso del sito.
          </p>

          <h2 className={h2}>I tuoi diritti</h2>
          <p className={p}>
            Puoi chiedere accesso, rettifica o cancellazione dei dati e
            presentare reclamo al Garante per la protezione dei dati personali
            (garanteprivacy.it).
          </p>

          <h2 className={h2}>Cambia la tua scelta</h2>
          <p className={p}>
            <CookieSettingsButton label="Gestisci le preferenze sui cookie" />
          </p>
        </>
      ) : (
        <>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Privacy and cookies
          </h1>

          <h2 className={h2}>Data controller</h2>
          <p className={p}>
            Gabriele Bianco. For any request write to{" "}
            <a className="underline" href={`mailto:${email}`}>{email}</a>.
          </p>

          <h2 className={h2}>What I collect</h2>
          <p className={p}>
            The site has no accounts, forms or ads. If you accept analytics
            cookies, Google Analytics 4 collects statistical data about visits:
            pages viewed, duration, device and browser type, and country. Google
            processes this data as a service provider.
          </p>

          <h2 className={h2}>Cookies</h2>
          <p className={p}>
            Technical storage: the site saves only your cookie choice in your
            browser (key <code>cookie-consent</code>), so it does not ask again.
          </p>
          <p className={p}>
            Analytics cookies (<code>_ga</code> and <code>_ga_*</code>): used by
            Google Analytics to recognise a visitor across pages. They are set{" "}
            <strong>only if you accept</strong>. They last up to 2 years.
          </p>
          <p className={p}>I do not use profiling or advertising cookies.</p>

          <h2 className={h2}>Legal basis</h2>
          <p className={p}>
            Your consent (Art. 6.1.a GDPR). You can withdraw it at any time,
            with no effect on your use of the site.
          </p>

          <h2 className={h2}>Your rights</h2>
          <p className={p}>
            You can ask for access, correction or deletion of your data, and
            file a complaint with your data protection authority (in Italy, the
            Garante: garanteprivacy.it).
          </p>

          <h2 className={h2}>Change your choice</h2>
          <p className={p}>
            <CookieSettingsButton label="Manage cookie preferences" />
          </p>
        </>
      )}
    </main>
  );
}
