import ProjectCard from "@/components/project-card";
import Reveal from "@/components/motion/reveal";
import ParallaxBlob from "@/components/motion/parallax-blob";
import { getProjects } from "@/lib/data";

export const metadata = { title: "Work — Priyanshu Raj" };
export const dynamic = "force-dynamic";

export default async function WorkPage() {
  const projects = await getProjects();

  return (
    <section className="container-page relative overflow-hidden py-20">
      <ParallaxBlob className="-top-24 right-0 h-80 w-80 translate-x-1/3 bg-[var(--color-accent-2)]/20" />
      <ParallaxBlob className="top-1/2 left-0 h-72 w-72 -translate-x-1/3 bg-[var(--color-accent)]/15" strength={90} />

      <Reveal>
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">Portfolio</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-semibold sm:text-6xl">
          Things I&apos;ve built
        </h1>
        <p className="mt-4 max-w-xl text-sm text-[var(--color-muted)] sm:text-base">
          A selection of products and platforms I&apos;ve designed and shipped end to end.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      {projects.length === 0 && (
        <p className="mt-10 text-sm text-[var(--color-muted)]">No projects added yet.</p>
      )}
    </section>
  );
}
