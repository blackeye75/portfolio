import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [projectCount, skillCount, unreadCount, testimonialCount, experienceCount, galleryCount] =
    await Promise.all([
      prisma.project.count(),
      prisma.skill.count(),
      prisma.contactMessage.count({ where: { read: false } }),
      prisma.testimonial.count(),
      prisma.experience.count(),
      prisma.galleryImage.count(),
    ]);

  const cards = [
    { label: "Projects", value: projectCount, href: "/admin/projects" },
    { label: "Skills listed", value: skillCount, href: "/admin/about" },
    { label: "Unread messages", value: unreadCount, href: "/admin/messages" },
    { label: "Testimonials", value: testimonialCount, href: "/admin/testimonials" },
    { label: "Experience entries", value: experienceCount, href: "/admin/experience" },
    { label: "Gallery images", value: galleryCount, href: "/admin/gallery" },
  ];

  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold">Dashboard</h1>
      <p className="mt-1 text-sm text-[var(--color-muted)]">Manage everything on your live portfolio from here.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="glass rounded-2xl p-5 transition-colors hover:bg-white/[0.06]"
          >
            <p className="text-3xl font-semibold">{card.value}</p>
            <p className="mt-1 text-sm text-[var(--color-muted)]">{card.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link href="/admin/projects/new" className="glass rounded-2xl p-5 hover:bg-white/[0.06]">
          <p className="font-medium">+ Add a new project</p>
          <p className="mt-1 text-sm text-[var(--color-muted)]">Showcase your latest work.</p>
        </Link>
        <Link href="/admin/settings" className="glass rounded-2xl p-5 hover:bg-white/[0.06]">
          <p className="font-medium">Edit site settings</p>
          <p className="mt-1 text-sm text-[var(--color-muted)]">Name, tagline, socials & resume link.</p>
        </Link>
      </div>
    </div>
  );
}
