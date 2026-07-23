"use client";

import { useEffect, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

function subscribe(callback) {
  const coarse = window.matchMedia("(pointer: coarse)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  coarse.addEventListener("change", callback);
  reducedMotion.addEventListener("change", callback);
  return () => {
    coarse.removeEventListener("change", callback);
    reducedMotion.removeEventListener("change", callback);
  };
}

function getSnapshot() {
  return (
    !window.matchMedia("(pointer: coarse)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function getServerSnapshot() {
  return false;
}

export default function CursorFollower() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { damping: 25, stiffness: 220, mass: 0.5 });
  const springY = useSpring(y, { damping: 25, stiffness: 220, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return undefined;

    function handleMove(e) {
      x.set(e.clientX);
      y.set(e.clientY);
    }

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x: springX, y: springY, marginLeft: -16, marginTop: -16 }}
      className="pointer-events-none fixed left-0 top-0 z-[70] h-8 w-8 rounded-full bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-accent-2)] opacity-60 mix-blend-screen blur-[3px]"
    />
  );
}
