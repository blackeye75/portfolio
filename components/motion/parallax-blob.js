"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ParallaxBlob({ className = "", strength = 260, drift = 80 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength]);
  const x = useTransform(scrollYProgress, [0, 1], [drift, -drift]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.15, 0.8]);

  return (
    <motion.div
      ref={ref}
      aria-hidden
      style={{ y, x, scale }}
      className={`pointer-events-none absolute -z-10 rounded-full blur-[110px] ${className}`}
    />
  );
}
