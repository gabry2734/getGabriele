"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";

const locales = ["it", "en"];

export default function Header() {
  const params = useParams();
  const lang = (params?.lang as string) || "it";
  const [visible, setVisible] = useState(true);
  const lastScroll = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const cur = window.scrollY;
      setVisible(cur < lastScroll.current || cur < 10);
      lastScroll.current = cur;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={{ y: visible ? 0 : -120 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg"
    >
      <nav className="flex items-center justify-between px-10 pt-8 pb-4 sm:px-14 lg:px-20">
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
              <Image src="/logo.svg" alt="Gabriele Bianco" width={28} height={28} className="h-full w-full object-cover" />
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
          <a
            href="https://www.credly.com/users/gabriele-bianco"
            target="_blank"
            rel="noopener noreferrer"
            className="relative text-zinc-400 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-zinc-100 after:transition-all after:duration-300 hover:text-zinc-100 hover:after:w-full"
          >
            Credly
          </a>
          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="relative text-zinc-400 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-zinc-100 after:transition-all after:duration-300 hover:text-zinc-100 hover:after:w-full"
          >
            CV
          </a>
          {/* Blog nascosto dal menu
          <Link
            href={`/${lang}/blog`}
            className="relative text-zinc-400 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-zinc-100 after:transition-all after:duration-300 hover:text-zinc-100 hover:after:w-full"
          >
            Blog
          </Link>
          */}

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
