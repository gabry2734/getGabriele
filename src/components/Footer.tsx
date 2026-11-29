"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import SocialLinks from "@/components/SocialLinks";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import { getDictionary } from "@/lib/dictionaries";

export default function Footer() {
  const params = useParams();
  const lang = (params?.lang as string) || "it";
  const dict = getDictionary(lang === "en" ? "en" : "it");

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      className="bg-black pt-10 pb-12 sm:px-10 px-6 text-center"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center gap-4 md:grid md:grid-cols-3 md:items-center">
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="md:text-left"
          >
            <Link
              href={`/${lang}`}
              className="inline-flex items-center gap-3 font-heading text-xl font-semibold tracking-tight text-zinc-100"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-800">
                <Image src="/logo.svg" alt="Gabriele Bianco" width={28} height={28} className="h-full w-full object-cover" />
              </span>
              <span>GABRIELE BIANCO</span>
            </Link>
            <a
              href="mailto:gabrielebianco@getgabriele.it"
              className="mt-1 block text-sm text-zinc-400 underline underline-offset-2 transition-colors hover:text-zinc-200"
            >
              gabrielebianco@getgabriele.it
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:justify-self-center"
          >
            <SocialLinks label={dict.social.follow} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="text-sm text-zinc-500 md:text-right"
          >
            Design by{" "}
            <Link
              href={`/${lang}`}
              className="text-zinc-400 underline underline-offset-2 transition-colors hover:text-zinc-200"
            >
              Gabriele Bianco
            </Link>
          </motion.p>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-4 text-center text-xs text-zinc-700"
        >
          &copy; {new Date().getFullYear()} Gabriele Bianco
        </motion.p>
        <p className="mt-2 flex justify-center gap-4 text-xs text-zinc-600">
          <Link
            href={`/${lang}/privacy/`}
            className="underline underline-offset-2 transition-colors hover:text-zinc-300"
          >
            {lang === "en" ? "Privacy" : "Privacy e cookie"}
          </Link>
          <CookieSettingsButton
            label={lang === "en" ? "Cookie settings" : "Preferenze cookie"}
          />
        </p>
      </div>
    </motion.footer>
  );
}
