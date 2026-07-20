import Image from "next/image";

export default function MarqueeSkills({ categories }) {
  const skills = categories.flatMap((c) => c.skills);
  if (!skills.length) return null;

  const track = [...skills, ...skills];

  return (
    <div className="no-scrollbar relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[var(--color-bg)] to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[var(--color-bg)] to-transparent sm:w-32" />

      <div className="animate-marquee flex w-max gap-10">
        {track.map((skill, i) => (
          <div key={`${skill.id}-${i}`} className="flex shrink-0 items-center gap-2.5 text-[var(--color-muted)]">
            {skill.iconUrl && (
              <Image
                src={skill.iconUrl}
                alt={skill.name}
                width={24}
                height={24}
                className="h-6 w-6 rounded object-contain"
              />
            )}
            <span className="whitespace-nowrap text-sm font-medium">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
