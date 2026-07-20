import Image from "next/image";

export default function SkillBadge({ skill }) {
  return (
    <div className="glass flex items-center gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-white/[0.06]">
      {skill.iconUrl && (
        <Image
          src={skill.iconUrl}
          alt={skill.name}
          width={32}
          height={32}
          className="h-8 w-8 rounded object-contain"
        />
      )}
      <div className="leading-tight">
        <p className="text-sm font-medium">{skill.name}</p>
        {skill.subtitle && <p className="text-xs text-[var(--color-muted)]">{skill.subtitle}</p>}
      </div>
    </div>
  );
}
