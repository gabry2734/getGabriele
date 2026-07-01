import type { Metadata } from "next";
import { Sora, DM_Sans, Montserrat } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${heading.variable} ${body.variable} ${description.variable}`}>
      <body className="min-h-screen bg-black font-body text-zinc-100 antialiased">
        <Preloader />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
