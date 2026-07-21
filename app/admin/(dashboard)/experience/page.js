import { getExperiences } from "@/lib/data";
import AddItemForm from "@/components/admin/add-item-form";
import { createExperience, deleteExperience } from "@/lib/actions/content";

export const dynamic = "force-dynamic";

export default async function AdminExperiencePage() {
  const experiences = await getExperiences();

  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold">Experience</h1>
      <p className="mt-1 text-sm text-[var(--color-muted)]">
        Work history shown as a timeline on the About page.
      </p>

      <div className="mt-8">
        <AddItemForm
          action={createExperience}
          submitLabel="+ Add experience"
          fields={[
            { name: "role", placeholder: "Role (e.g. Full-Stack Developer)", required: true },
            { name: "company", placeholder: "Company", required: true },
            { name: "period", placeholder: "Period (e.g. 2023 — 2024)", required: true },
            { name: "description", placeholder: "What you did there", required: true, type: "textarea" },
          ]}
        />
      </div>

      <div className="mt-6 space-y-3">
        {experiences.map((exp) => (
          <div key={exp.id} className="glass flex items-start justify-between gap-4 rounded-2xl p-5">
            <div>
              <p className="text-xs uppercase tracking-[0.15em] text-[var(--color-muted)]">{exp.period}</p>
              <p className="mt-1 font-medium">
                {exp.role} <span className="text-[var(--color-accent-2)]">· {exp.company}</span>
              </p>
              <p className="mt-1 text-sm text-[var(--color-muted)]">{exp.description}</p>
            </div>
            <form action={deleteExperience.bind(null, exp.id)}>
              <button type="submit" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-rose)]">
                ✕
              </button>
            </form>
          </div>
        ))}
        {experiences.length === 0 && <p className="text-sm text-[var(--color-muted)]">No experience entries yet.</p>}
      </div>
    </div>
  );
}
