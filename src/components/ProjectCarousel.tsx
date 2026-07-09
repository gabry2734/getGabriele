"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  images: string[];
  title: string;
  isActive: boolean;
  imageFit?: "cover" | "contain";
  imageScale?: number;
};

export default function ProjectCarousel({
  images,
  title,
  isActive,
  imageFit,
  imageScale,
}: Props) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!isActive || images.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % images.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isActive, images.length]);

  return (
    <div>
      <div className="relative overflow-hidden" style={{ aspectRatio: imageFit === "contain" ? "auto" : "9/19" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0"
          >
            <img
              src={images[current]}
              alt={`${title} ${current + 1}`}
              className="block w-full h-full"
              style={{
                objectFit: imageFit ?? "cover",
                ...(imageScale ? { transform: `scale(${imageScale})` } : {}),
              }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-2">
          {images.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === current ? "w-6 bg-zinc-400" : "w-1.5 bg-zinc-700"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
