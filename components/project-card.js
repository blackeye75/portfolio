"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";

const ACCENTS = {
  violet: "from-[#7c5cff]/25 to-transparent",
  pink: "from-[#ec4899]/25 to-transparent",
  rose: "from-[#fb7185]/25 to-transparent",
  cyan: "from-[#22d3ee]/25 to-transparent",
};

export default function ProjectCard({ project, index = 0 }) {
  const accentClass = ACCENTS[project.accent] ?? ACCENTS.violet;
  const link = project.liveUrl || project.repoUrl;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="glass group relative flex flex-col overflow-hidden rounded-2xl"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${accentClass} opacity-60`} />

      {project.imageUrl && (
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            priority={index === 0}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      <div className="relative flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold">{project.title}</h3>
        <p className="text-sm text-[var(--color-muted)]">{project.subtitle}</p>
        <p className="mt-1 text-sm text-[var(--color-muted)]">{project.description}</p>

        {project.tags?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-[var(--color-muted)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {link && (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="group/link mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-white"
          >
            View project
            <HiArrowUpRight className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </a>
        )}
      </div>
    </motion.article>
  );
}
