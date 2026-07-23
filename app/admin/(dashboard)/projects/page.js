import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold">Projects</h1>
        <Link
          href="/admin/projects/new"
          className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
        >
          + New project
        </Link>
      </div>

      <div className="mt-8 space-y-3">
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/admin/projects/${project.id}`}
            className="glass flex items-center gap-4 rounded-2xl p-4 transition-colors hover:bg-white/[0.06]"
          >
            {project.imageUrl ? (
              <Image
                src={project.imageUrl}
                alt={project.title}
                width={64}
                height={48}
                className="h-12 w-16 rounded-lg object-cover"
              />
            ) : (
              <div className="h-12 w-16 rounded-lg bg-white/10" />
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{project.title}</p>
              <p className="truncate text-sm text-[var(--color-muted)]">{project.subtitle}</p>
            </div>
          </Link>
        ))}

        {projects.length === 0 && (
          <p className="text-sm text-[var(--color-muted)]">No projects yet. Add your first one above.</p>
        )}
      </div>
    </div>
  );
}
