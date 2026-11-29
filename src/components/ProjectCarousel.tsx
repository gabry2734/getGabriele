"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  images: string[];
  title: string;
  isActive: boolean;
  imageFit?: "cover" | "contain";
  imageScale?: number;
  aspectRatio?: string;
  emptyLabel?: string;
};

const isVideo = (src: string) => /\.(mp4|webm)$/i.test(src);

export default function ProjectCarousel({
  images,
  title,
  isActive,
  imageFit,
  imageScale,
  aspectRatio = "9/19",
  emptyLabel,
}: Props) {
  const [current, setCurrent] = useState(0);
  const currentIsVideo = images.length > 0 && isVideo(images[current]);
  const next = () => setCurrent((c) => (c + 1) % images.length);
  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);

  useEffect(() => {
    // I video passano al successivo quando finiscono (onEnded), non a tempo.
    if (!isActive || images.length <= 1 || currentIsVideo) return;
    const timer = setTimeout(
      () => setCurrent((c) => (c + 1) % images.length),
      5500,
    );
    return () => clearTimeout(timer);
  }, [isActive, images.length, current, currentIsVideo]);

  const fitStyle = {
    objectFit: imageFit ?? "cover",
    ...(imageScale ? { transform: `scale(${imageScale})` } : {}),
  } as const;

  if (images.length === 0) {
    return (
      <div
        className="flex items-center justify-center"
        style={{ aspectRatio }}
      >
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          {emptyLabel}
        </span>
      </div>
    );
  }

  return (
    <div>
      <div className="relative overflow-hidden" style={{ aspectRatio: imageFit === "contain" ? "auto" : aspectRatio }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0"
          >
            {currentIsVideo ? (
              <video
                src={images[current]}
                aria-label={`${title} ${current + 1}`}
                className="block w-full h-full"
                style={fitStyle}
                autoPlay
                muted
                playsInline
                loop={images.length === 1}
                onEnded={next}
              />
            ) : (
              <img
                src={images[current]}
                alt={`${title} - screenshot ${current + 1}/${images.length}`}
                className="block w-full h-full"
                style={fitStyle}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous"
              onClick={prev}
              className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white/80 backdrop-blur transition hover:bg-black/70 hover:text-white"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={next}
              className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white/80 backdrop-blur transition hover:bg-black/70 hover:text-white"
            >
              ›
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-2">
          {images.map((_, i) => (
            <button
              type="button"
              key={i}
              aria-label={`${i + 1} / ${images.length}`}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === current ? "w-6 bg-zinc-400" : "w-1.5 bg-zinc-700 hover:bg-zinc-500"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
