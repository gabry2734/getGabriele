"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type BlogCardProps = {
  slug: string;
  title: string;
  date: string;
  description: string;
  lang: string;
  readMore: string;
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0, 1] as const },
  },
};

export default function BlogCard({
  slug,
  title,
  date,
  description,
  lang,
  readMore,
}: BlogCardProps) {
  return (
    <motion.div variants={cardVariants}>
      <Link
        href={`/${lang}/blog/${slug}`}
        className="group relative block rounded-lg border border-zinc-200 bg-white p-6 transition-all duration-300 hover:scale-[1.02] hover:border-zinc-300 hover:shadow-[0_0_30px_-5px_rgba(0,0,0,0.08)] active:scale-[0.98]"
      >
        <time className="text-sm text-zinc-400">{date}</time>
        <h2 className="mt-1 text-xl font-semibold text-[#454545] transition-colors group-hover:text-black">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-500">
          {description}
        </p>
        <motion.span
          className="mt-3 inline-block text-sm font-medium text-[#636363] transition-colors group-hover:text-black"
          whileHover={{ x: 4 }}
          transition={{ duration: 0.2 }}
        >
          {readMore}
        </motion.span>
      </Link>
    </motion.div>
  );
}
