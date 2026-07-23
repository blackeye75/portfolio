import { getStats } from "@/lib/data";
import AddItemForm from "@/components/admin/add-item-form";
import { createStat, deleteStat } from "@/lib/actions/content";

export const dynamic = "force-dynamic";

export default async function AdminStatsPage() {
  const stats = await getStats();

  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold">Stats</h1>
      <p className="mt-1 text-sm text-[var(--color-muted)]">
        Highlight numbers shown on the home page (e.g. years of experience, projects shipped).
      </p>

      <div className="mt-8">
        <AddItemForm
          action={createStat}
          submitLabel="+ Add stat"
          fields={[
            { name: "value", placeholder: "Value (e.g. 12+)", required: true },
            { name: "label", placeholder: "Label (e.g. Projects shipped)", required: true },
          ]}
        />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.id} className="glass flex items-center justify-between gap-2 rounded-2xl p-4">
            <div>
              <p className="text-gradient font-[family-name:var(--font-display)] text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-[var(--color-muted)]">{stat.label}</p>
            </div>
            <form action={deleteStat.bind(null, stat.id)}>
              <button type="submit" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-rose)]">
                ✕
              </button>
            </form>
          </div>
        ))}
        {stats.length === 0 && <p className="text-sm text-[var(--color-muted)]">No stats yet.</p>}
      </div>
    </div>
  );
}
