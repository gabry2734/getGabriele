"use client";

import { motion } from "framer-motion";

type SlideUpProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

export default function SlideUp({
  children,
  delay = 0,
  className,
}: SlideUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0, 1] as const, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
