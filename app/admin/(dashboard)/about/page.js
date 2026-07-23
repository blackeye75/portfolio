import Image from "next/image";
import { getAbout, getSkillCategories } from "@/lib/data";
import AboutForm from "@/components/admin/about-form";
import AddCategoryForm from "@/components/admin/add-category-form";
import AddSkillForm from "@/components/admin/add-skill-form";
import DeleteButton from "@/components/admin/delete-button";
import { createSkill, deleteSkill, deleteSkillCategory } from "@/lib/actions/about";

export const dynamic = "force-dynamic";

export default async function AdminAboutPage() {
  const [about, categories] = await Promise.all([getAbout(), getSkillCategories()]);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold">About page</h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Edit your bio, philosophy sections, and tech stack shown on the About page.
        </p>
      </div>

      <AboutForm key={about?.updatedAt?.toString()} defaultValues={about} />

      <div>
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold">Tech stack</h2>
        <div className="mt-4">
          <AddCategoryForm />
        </div>

        <div className="mt-6 space-y-6">
          {categories.map((category) => (
            <div key={category.id} className="glass rounded-2xl p-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-medium">{category.name}</h3>
                <DeleteButton
                  action={deleteSkillCategory.bind(null, category.id)}
                  label="Delete category"
                  confirmText={`Delete "${category.name}" and all its skills?`}
                />
              </div>

              <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2"
                  >
                    {skill.iconUrl && (
                      <Image src={skill.iconUrl} alt={skill.name} width={20} height={20} className="h-5 w-5 object-contain" />
                    )}
                    <span className="flex-1 truncate text-sm">{skill.name}</span>
                    <form action={deleteSkill.bind(null, skill.id)}>
                      <button type="submit" className="text-xs text-[var(--color-muted)] hover:text-[var(--color-rose)]">
                        ✕
                      </button>
                    </form>
                  </div>
                ))}
                {category.skills.length === 0 && (
                  <p className="col-span-full text-sm text-[var(--color-muted)]">No skills yet.</p>
                )}
              </div>

              <AddSkillForm action={createSkill.bind(null, category.id)} />
            </div>
          ))}

          {categories.length === 0 && (
            <p className="text-sm text-[var(--color-muted)]">No categories yet. Add one above.</p>
          )}
        </div>
      </div>
    </div>
  );
}
