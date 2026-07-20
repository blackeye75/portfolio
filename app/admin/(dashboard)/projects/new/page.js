import ProjectForm from "@/components/admin/project-form";
import { createProject } from "@/lib/actions/projects";

export const dynamic = "force-dynamic";

export default function NewProjectPage() {
  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold">New project</h1>
      <p className="mt-1 text-sm text-[var(--color-muted)]">Add a project to showcase on your work page.</p>

      <div className="mt-8">
        <ProjectForm action={createProject} submitLabel="Create project" />
      </div>
    </div>
  );
}
