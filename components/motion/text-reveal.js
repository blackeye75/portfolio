"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: (delay) => ({
    transition: { staggerChildren: 0.045, delayChildren: delay },
  }),
};

const word = {
  hidden: { y: "100%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function TextReveal({ text, className = "", delay = 0 }) {
  const words = text.split(" ");

  return (
    <motion.span
      initial="hidden"
      animate="show"
      custom={delay}
      variants={container}
      className={className}
      style={{ display: "inline" }}
    >
      {words.map((w, i) => (
        <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top" }}>
          <motion.span variants={word} style={{ display: "inline-block" }}>
            {w}
            {i !== words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
