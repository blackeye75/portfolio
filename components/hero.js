"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";
import { FiChevronDown } from "react-icons/fi";
import TextReveal from "@/components/motion/text-reveal";

export default function Hero({ settings }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const blobY1 = useTransform(scrollYProgress, [0, 1], [0, 480]);
  const blobX1 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const blobY2 = useTransform(scrollYProgress, [0, 1], [0, -420]);
  const blobX2 = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const blobScale = useTransform(scrollYProgress, [0, 1], [1, 1.6]);
  const contentY = useTransform(scrollYProgress, [0, 0.9], [0, 260]);
  const contentScale = useTransform(scrollYProgress, [0, 0.9], [1, 0.92]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  const name = settings?.name ?? "Priyanshu Raj";
  const tagline = settings?.tagline ?? "Software Developer";
  const role = settings?.role ?? "Full-Stack Web Developer";
  const subtitle =
    settings?.heroSubtitle ??
    "I build fast, polished web products with the MERN stack — from idea to a shipped, working product.";

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[calc(100vh-6rem)] flex-col items-center justify-center overflow-hidden px-4 pt-16 pb-10 text-center"
    >
      <motion.div
        style={{ y: gridY }}
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_60%,transparent_100%)]"
      />

      <motion.div
        aria-hidden
        style={{ y: blobY1, x: blobX1, scale: blobScale }}
        className="pointer-events-none absolute -top-32 left-1/2 h-[28rem] w-[28rem] -translate-x-[70%] rounded-full bg-[var(--color-accent)]/25 blur-[110px]"
      />
      <motion.div
        aria-hidden
        style={{ y: blobY2, x: blobX2, scale: blobScale }}
        className="pointer-events-none absolute -top-20 left-1/2 h-[24rem] w-[24rem] translate-x-[10%] rounded-full bg-[var(--color-accent-2)]/20 blur-[110px]"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
        className="relative flex flex-col items-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]"
        >
          {tagline}
        </motion.p>

        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
          <TextReveal text="Hi, I'm" /> <TextReveal text={name} className="text-gradient" delay={0.18} />
          <br />
          <TextReveal text={role} delay={0.38} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-6 max-w-xl text-balance text-sm text-[var(--color-muted)] sm:text-base"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
          >
            View my work
            <HiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="/contact"
            className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-transform hover:scale-[1.03]"
          >
            Let&apos;s talk
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="absolute bottom-4 text-[var(--color-muted)]"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <FiChevronDown size={22} />
        </motion.div>
      </motion.div>
    </section>
  );
}
