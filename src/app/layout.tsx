import type { Metadata } from "next";
import { Sora, DM_Sans } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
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

export const metadata: Metadata = {
  title: "Gabriele",
  description: "Personal blog and space",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${heading.variable} ${body.variable}`}>
      <body className="min-h-screen bg-zinc-950 font-body text-zinc-100 antialiased">
        <Preloader />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
