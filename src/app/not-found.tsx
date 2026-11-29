import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 - Pagina non trovata",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="font-heading text-5xl font-bold">404</h1>
      <p className="font-body text-white/70">
        Pagina non trovata / Page not found
      </p>
      <p className="font-body">
        <Link href="/it/" className="underline">
          Italiano
        </Link>
        {" · "}
        <Link href="/en/" className="underline">
          English
        </Link>
      </p>
    </main>
  );
}
