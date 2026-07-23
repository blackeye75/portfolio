import Link from "next/link";
import Hero from "@/components/hero";
import MarqueeSkills from "@/components/marquee-skills";
import ProjectCard from "@/components/project-card";
import StatsRow from "@/components/stats-row";
import Testimonials from "@/components/testimonials";
import GalleryScatter from "@/components/gallery-scatter";
import Reveal from "@/components/motion/reveal";
import {
  getSettings,
  getSkillCategories,
  getProjects,
  getStats,
  getTestimonials,
  getGalleryImages,
} from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, categories, projects, stats, testimonials, galleryImages] = await Promise.all([
    getSettings(),
    getSkillCategories(),
    getProjects(),
    getStats(),
    getTestimonials(),
    getGalleryImages(),
  ]);

  const featured = projects.slice(0, 3);

  return (
    <>
      <Hero settings={settings} />

      <MarqueeSkills categories={categories} />

      <StatsRow stats={stats} />

      <section className="container-page py-24">
        <Reveal className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">Selected work</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold sm:text-4xl">
              Recent projects
            </h2>
          </div>
          <Link
            href="/work"
            className="glass rounded-full px-5 py-2.5 text-sm font-medium transition-transform hover:scale-[1.03]"
          >
            View all work
          </Link>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </section>

      {/* <GalleryScatter images={galleryImages} title={settings?.name ?? "Priyanshu Raj"} /> */}
      <GalleryScatter images={galleryImages} title={ "Darkroom Engineer"} />

      <Testimonials testimonials={testimonials} />

      <section className="container-page pb-28">
        <Reveal className="glass flex flex-col items-center gap-6 rounded-3xl px-6 py-14 text-center sm:px-16">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold sm:text-4xl">
            Got a project in mind?
          </h2>
          <p className="max-w-md text-sm text-[var(--color-muted)]">
            I&apos;m currently open to freelance work and full-time roles. Let&apos;s build something great together.
          </p>
          <Link
            href="/contact"
            className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
          >
            Start a conversation
          </Link>
        </Reveal>
      </section>
    </>
  );
}
