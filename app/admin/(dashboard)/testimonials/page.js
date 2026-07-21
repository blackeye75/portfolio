import { getTestimonials } from "@/lib/data";
import AddItemForm from "@/components/admin/add-item-form";
import { createTestimonial, deleteTestimonial } from "@/lib/actions/content";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const testimonials = await getTestimonials();

  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold">Testimonials</h1>
      <p className="mt-1 text-sm text-[var(--color-muted)]">
        Client quotes shown on the home page.
      </p>

      <div className="mt-8">
        <AddItemForm
          action={createTestimonial}
          submitLabel="+ Add testimonial"
          fields={[
            { name: "name", placeholder: "Name", required: true },
            { name: "role", placeholder: "Role (e.g. Founder, EventNest)", required: true },
            { name: "avatarUrl", placeholder: "Avatar URL (optional)" },
            { name: "quote", placeholder: "Quote", required: true, type: "textarea" },
          ]}
        />
      </div>

      <div className="mt-6 space-y-3">
        {testimonials.map((t) => (
          <div key={t.id} className="glass flex items-start justify-between gap-4 rounded-2xl p-5">
            <div>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-2 text-sm font-medium">
                {t.name} <span className="text-xs font-normal text-[var(--color-muted)]">— {t.role}</span>
              </p>
            </div>
            <form action={deleteTestimonial.bind(null, t.id)}>
              <button type="submit" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-rose)]">
                ✕
              </button>
            </form>
          </div>
        ))}
        {testimonials.length === 0 && <p className="text-sm text-[var(--color-muted)]">No testimonials yet.</p>}
      </div>
    </div>
  );
}
