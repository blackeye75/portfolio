import Image from "next/image";
import Reveal from "@/components/motion/reveal";
import ParallaxBlob from "@/components/motion/parallax-blob";
import SkillBadge from "@/components/skill-badge";
import ExperienceTimeline from "@/components/experience-timeline";
import { getAbout, getSkillCategories, getSettings, getExperiences } from "@/lib/data";

export const metadata = { title: "About — Priyanshu Raj" };
export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const [about, categories, settings, experiences] = await Promise.all([
    getAbout(),
    getSkillCategories(),
    getSettings(),
    getExperiences(),
  ]);

  const sections = Array.isArray(about?.sections) ? about.sections : [];

  return (
    <section className="container-page relative overflow-hidden py-20">
      <ParallaxBlob className="-top-24 left-1/2 h-80 w-80 -translate-x-[80%] bg-[var(--color-accent)]/20" />
      <ParallaxBlob className="top-40 right-0 h-72 w-72 translate-x-1/3 bg-[var(--color-accent-2)]/15" strength={80} />

      <Reveal className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <Image
          src="/logo.png"
          alt={settings?.name ?? "Priyanshu Raj"}
          width={96}
          height={96}
          priority
          className="h-20 w-20 rounded-full border-2 border-[var(--color-accent)] object-cover sm:h-24 sm:w-24"
        />
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold uppercase leading-tight sm:text-5xl">
          {about?.heading ?? "From passion to a developer"}
        </h1>
      </Reveal>

      <Reveal delay={0.1} className="mt-8 max-w-3xl text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
        <p>{about?.intro}</p>
      </Reveal>

      {sections.length > 0 && (
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {sections.map((section, i) => (
            <Reveal key={section.title} delay={i * 0.08} className="glass rounded-2xl p-6">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-accent-2)]">
                {section.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">{section.body}</p>
            </Reveal>
          ))}
        </div>
      )}

      <ExperienceTimeline experiences={experiences} />

      <div className="mt-20">
        <Reveal>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold sm:text-4xl">
            Tech stack
          </h2>
        </Reveal>

        <div className="mt-8 space-y-10">
          {categories.map((category) => (
            <div key={category.id}>
              <Reveal as="h3" className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[var(--color-muted)]">
                {category.name}
              </Reveal>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {category.skills.map((skill) => (
                  <SkillBadge key={skill.id} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
