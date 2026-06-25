"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";

const locales = ["it", "en"];

export default function Header() {
  const params = useParams();
  const lang = (params?.lang as string) || "it";

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0, 1] as const }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-lg"
    >
      <nav className="flex items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
        <Link
          href={`/${lang}`}
          className="flex items-center gap-3 font-heading text-xl font-semibold tracking-tight text-zinc-100"
        >
          <motion.span
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-0.25"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-800">
              <Image src="/logo.svg" alt="" width={28} height={28} className="h-full w-full object-cover" />
            </span>
            <span className="hidden sm:inline">ABRIELE BIANCO</span>
          </motion.span>
        </Link>

        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center gap-6 text-sm"
        >
          <Link
            href={`/${lang}/blog`}
            className="relative text-zinc-400 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-zinc-100 after:transition-all after:duration-300 hover:text-zinc-100 hover:after:w-full"
          >
            Blog
          </Link>

          <div className="flex gap-1.5">
            {locales.map((l) => (
              <Link
                key={l}
                href={lang === l ? "#" : `/${l}`}
                className={`inline-flex h-7 w-7 items-center justify-center rounded text-xs font-medium transition-all ${
                  lang === l
                    ? "bg-zinc-100 text-zinc-900"
                    : "text-zinc-500 hover:bg-zinc-800 hover:text-zinc-200"
                }`}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </div>
        </motion.div>
      </nav>
    </motion.header>
  );
}
