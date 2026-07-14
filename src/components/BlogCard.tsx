"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type Props = {
  title: string;
  description: string;
  date: string;
  slug: string;
  lang: string;
  readMore: string;
};

export default function BlogCard({ title, description, date, slug, lang, readMore }: Props) {
  const formattedDate = new Date(date).toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="group rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md sm:p-8"
    >
      <time className="text-xs font-medium text-zinc-400">{formattedDate}</time>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-zinc-900 group-hover:text-zinc-600 sm:text-2xl">
        {title}
      </h2>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-500">
        {description}
      </p>
      <Link
        href={`/${lang}/blog/${slug}`}
        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-900"
      >
        {readMore}
      </Link>
    </motion.article>
  );
}
