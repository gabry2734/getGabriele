import type { Metadata } from "next";
import { Sora, DM_Sans, Montserrat } from "next/font/google";
import Script from "next/script";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import HtmlLang from "@/components/HtmlLang";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";

const heading = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const description = Montserrat({
  variable: "--font-description",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Gabriele",
  description: "Personal blog and space",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${heading.variable} ${body.variable} ${description.variable}`}
    >
      <body className="min-h-screen bg-black font-body text-zinc-100 antialiased">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JM0RPJVFK7"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-JM0RPJVFK7');
          `}
        </Script>
        <HtmlLang />
        <Preloader />
        <CustomCursor />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Person",
                name: "Gabriele Bianco",
                url: "https://getgabriele.it/it/",
                email: "gabrielebianco@getgabriele.it",
                sameAs: [
                  "https://www.instagram.com/gabrielebiancoo_",
                  "https://www.linkedin.com/in/gabriele-bianco-685341341",
                  "https://github.com/gabry2734",
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "Gabriele Bianco",
                url: "https://getgabriele.it/",
                description:
                  "Personal blog and portfolio of Gabriele Bianco, developer and student.",
              },
            ]),
          }}
        />
        {children}
      </body>
    </html>
  );
}
