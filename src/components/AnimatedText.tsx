"use client";

import { motion } from "framer-motion";

type AnimatedTextProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
};

const wordVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0, 1] as const, delay: i * 0.04 },
  }),
};

export default function AnimatedText({
  text,
  as: Tag = "h1",
  className,
}: AnimatedTextProps) {
  const words = text.split(" ");

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            custom={i}
            variants={wordVariants}
            initial="hidden"
            animate="visible"
            className="inline-block"
          >
            {word}
            {i < words.length - 1 && "\u00A0"}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
