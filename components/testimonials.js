import Image from "next/image";
import Reveal from "@/components/motion/reveal";

export default function Testimonials({ testimonials }) {
  if (!testimonials?.length) return null;

  return (
    <section className="container-page py-24">
      <Reveal className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">Testimonials</p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold sm:text-4xl">
          What people say
        </h2>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.id} delay={i * 0.08} className="glass flex flex-col rounded-2xl p-6">
            <p className="flex-1 text-sm leading-relaxed text-[var(--color-muted)]">
              <span aria-hidden className="text-gradient mb-2 block font-[family-name:var(--font-display)] text-4xl leading-none">
                &ldquo;
              </span>
              {t.quote}
            </p>
            <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
              {t.avatarUrl ? (
                <Image
                  src={t.avatarUrl}
                  alt={t.name}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover"
                />
              ) : (
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-accent-2)] font-[family-name:var(--font-display)] text-sm font-semibold text-white">
                  {t.name?.charAt(0) ?? "?"}
                </div>
              )}
              <div className="leading-tight">
                <p className="text-sm font-medium">{t.name}</p>
                <p className="text-xs text-[var(--color-muted)]">{t.role}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
