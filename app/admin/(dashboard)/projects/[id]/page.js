import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ProjectForm from "@/components/admin/project-form";
import DeleteButton from "@/components/admin/delete-button";
import { updateProject, deleteProject } from "@/lib/actions/projects";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({ params }) {
  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id } });

  if (!project) notFound();

  const boundUpdate = updateProject.bind(null, id);
  const boundDelete = deleteProject.bind(null, id);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold">Edit project</h1>
        <DeleteButton action={boundDelete} confirmText="Delete this project? This can't be undone." />
      </div>

      <div className="mt-8">
        <ProjectForm key={project.id} action={boundUpdate} defaultValues={project} submitLabel="Save changes" />
      </div>
    </div>
  );
}
