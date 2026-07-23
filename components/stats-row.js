import Reveal from "@/components/motion/reveal";

export default function StatsRow({ stats }) {
  if (!stats?.length) return null;

  return (
    <section className="container-page py-16">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.id} delay={i * 0.07} className="glass rounded-2xl p-6 text-center">
            <p className="text-gradient font-[family-name:var(--font-display)] text-4xl font-bold sm:text-5xl">
              {stat.value}
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
