"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setIsComplete(true), 0);
      return () => clearTimeout(t);
    }
    const duration = 900;
    const interval = 16;
    const steps = duration / interval;
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      const t = Math.min(frame / steps, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased * 100);

      if (t >= 1) {
        clearInterval(timer);
        setTimeout(() => setIsComplete(true), 150);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-zinc-950"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.svg
            viewBox="1700 800 1200 2400"
            className="mb-12 h-16 w-16"
            xmlns="http://www.w3.org/2000/svg"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <path
              fill="#f5f5f5"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M1807.395,1497.856h979.048v-340.095V905.303l-252.461,252.459c-318.159,0-212.079,0.002-530.235,0.002l-248.965-248.964l-143.739,248.964l-196.353,340.093l-93.558,162.05l-98.179,170.048l-9.397,16.279c11.342-6.708,23.493-12.191,36.266-16.279c17.165-5.49,35.459-8.456,54.448-8.456c18.987,0,37.281,2.966,54.445,8.456c71.955,23.021,124.054,90.446,124.054,170.044c0,79.6-52.099,147.029-124.059,170.047c-17.165,5.49-35.456,8.454-54.44,8.454c-18.988,0-37.279-2.963-54.444-8.454c-12.775-4.085-24.927-9.573-36.27-16.281l9.4,16.281l98.177,170.046l93.56,162.054l196.354,340.091l143.739,248.965l248.963-248.965h529.22h253.479v-340.092l-979.051,0.001l-289.912-502.147L1807.395,1497.856z"
            />
            <polygon
              fill="#f5f5f5"
              fillRule="evenodd"
              clipRule="evenodd"
              points="2786.446,2842.236 2786.446,3094.697 2533.984,2842.236 2679.716,2667.595"
            />
            <polygon
              fill="#f5f5f5"
              fillRule="evenodd"
              clipRule="evenodd"
              points="2446.353,1828.203 2446.353,2264.006 2446.353,2572.449 2446.353,2842.236 2786.446,2842.236 2786.443,1828.203"
            />
            <polygon
              fill="#f5f5f5"
              fillRule="evenodd"
              clipRule="evenodd"
              points="2604.145,1828.203 2386.287,1828.203 2232.097,1828.203 2097.233,1828.203 2097.233,2168.296 2604.145,2168.296"
            />
          </motion.svg>
          <motion.div
            className="h-[2px] w-40 overflow-hidden rounded-full bg-zinc-800"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.3 }}
            style={{ transformOrigin: "left" }}
          >
            <motion.div
              className="h-full bg-zinc-100"
              style={{ width: `${progress}%` }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
