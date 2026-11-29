import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  metadataBase: new URL("https://getgabriele.it"),
  title: "Gabriele Bianco",
  description: "Portfolio di Gabriele Bianco, sviluppatore e studente.",
  alternates: { canonical: "/it/" },
};

export default function RootPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/it/" />
      <noscript>
        <Link href="/it/">Gabriele Bianco - Italiano</Link> ·{" "}
        <Link href="/en/">English</Link>
      </noscript>
    </>
  );
}
