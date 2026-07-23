import Reveal from "@/components/motion/reveal";

export default function ExperienceTimeline({ experiences }) {
  if (!experiences?.length) return null;

  return (
    <div className="mt-20">
      <Reveal>
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold sm:text-4xl">
          Experience
        </h2>
      </Reveal>

      <div className="relative mt-8 space-y-8 border-l border-white/10 pl-8">
        {experiences.map((exp, i) => (
          <Reveal key={exp.id} delay={i * 0.08} className="relative">
            <span className="absolute -left-[2.4rem] top-1.5 h-3 w-3 rounded-full bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-accent-2)] ring-4 ring-[var(--color-bg)]" />
            <p className="text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">{exp.period}</p>
            <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold">
              {exp.role} <span className="text-[var(--color-accent-2)]">· {exp.company}</span>
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-muted)]">{exp.description}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
