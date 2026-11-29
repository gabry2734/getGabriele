import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export async function generateStaticParams() {
  return [{ lang: "it" }, { lang: "en" }];
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

const siteUrl = "https://getgabriele.it";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang === "en" ? "en_GB" : "it_IT";

  const titles: Record<string, string> = {
    it: "Gabriele Bianco | Sviluppatore & Studente",
    en: "Gabriele Bianco | Developer & Student",
  };

  const descriptions: Record<string, string> = {
    it: "Sviluppatore web: realizzo siti front-end e automazioni per aziende (email, documenti, piattaforme di calcolo). Scopri i miei progetti e richiedi un preventivo.",
    en: "Web developer: I build front-end websites and business automations (emails, documents, calculation platforms). Explore my projects and request a quote.",
  };

  return {
    title: titles[lang],
    description: descriptions[lang],
    alternates: {
      canonical: `${siteUrl}/${lang}/`,
      languages: {
        it: `${siteUrl}/it/`,
        en: `${siteUrl}/en/`,
        "x-default": `${siteUrl}/it/`,
      },
    },
    openGraph: {
      title: titles[lang],
      description: descriptions[lang],
      url: `${siteUrl}/${lang}/`,
      siteName: "Gabriele Bianco",
      locale,
      type: "website",
      images: [
        {
          url: `${siteUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: "Gabriele Bianco",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titles[lang],
      description: descriptions[lang],
      images: [`${siteUrl}/og-image.png`],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LangLayout({
  children,
}: Props) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
