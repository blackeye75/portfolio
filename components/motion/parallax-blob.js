"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ParallaxBlob({ className = "", strength = 120 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength]);

  return (
    <motion.div
      ref={ref}
      aria-hidden
      style={{ y }}
      className={`pointer-events-none absolute -z-10 rounded-full blur-[110px] ${className}`}
    />
  );
}
