"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

// Grid placements cycled across images — mirrors the scattered layout of the
// reference design (8 columns, one image per row band).
const PLACEMENTS = [
  { r: 1, c: 2 },
  { r: 1, c: 7 },
  { r: 2, c: 5 },
  { r: 2, c: 1 },
  { r: 3, c: 4 },
  { r: 3, c: 8 },
  { r: 4, c: 1 },
  { r: 4, c: 6 },
  { r: 5, c: 3 },
  { r: 5, c: 8 },
  { r: 6, c: 1 },
  { r: 6, c: 7 },
  { r: 7, c: 3 },
  { r: 7, c: 8 },
  { r: 8, c: 4 },
  { r: 8, c: 7 },
];

function GalleryItem({ image, index }) {
  const ref = useRef(null);

  // Deterministic pseudo-random horizontal drift per item (avoids hydration
  // mismatches a real random would cause).
  const xDrift = ((index * 73 + 31) % 200) - 100;
  const origin = xDrift < 0 ? "left center" : "right center";

  const { scrollYProgress: shrink } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(shrink, [0, 1], [1, 0]);

  const { scrollYProgress: drift } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(drift, [0, 1], ["0%", `${xDrift}%`]);

  const placement = PLACEMENTS[index % PLACEMENTS.length];

  return (
    <motion.div
      ref={ref}
      style={{
        x,
        "--r": placement.r,
        "--c-sm": ((placement.c - 1) % 4) + 1,
        "--c-md": placement.c,
      }}
      className="scatter-item"
    >
      <motion.div style={{ scale, transformOrigin: origin }}>
        <Image
          src={image.imageUrl}
          alt={image.alt ?? ""}
          width={300}
          height={400}
          className="w-full h-[30vh] rounded-lg object-cover shadow-lg shadow-black/40"
        />
      </motion.div>
    </motion.div>
  );
}

export default function GalleryScatter({ images, title = "Priyanshu Raj" }) {
  if (!images?.length) return null;

  return (
    <section className="relative overflow-x-clip">
      <div className="pointer-events-none sticky top-0 z-10 flex h-screen items-center justify-center px-4">
        <h2 className="text-gradient text-center mask-radial-from-neutral-900 text-5xl font-light text-5xl font-bold tracking-tight sm:text-7xl lg:text-9xl">
          {title}
        </h2>
      </div>

      <div className="-mt-[100vh] grid grid-cols-4 gap-2 p-20 [grid-auto-rows:minmax(32vh,auto)] md:grid-cols-8 md:[grid-auto-rows:minmax(48vh,auto)]">
        {images.map((image, i) => (
          <GalleryItem key={image.id} image={image} index={i} />
        ))}
      </div>
    </section>
  );
}
