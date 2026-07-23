"use client";

import { useActionState } from "react";

const initialState = { error: null };

export default function AddItemForm({ action, fields, submitLabel = "+ Add" }) {
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="glass space-y-3 rounded-2xl p-5">
      <div className="grid gap-3 sm:grid-cols-2">
        {fields.map((field) =>
          field.type === "textarea" ? (
            <textarea
              key={field.name}
              name={field.name}
              placeholder={field.placeholder}
              required={field.required}
              rows={3}
              className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)] sm:col-span-2"
            />
          ) : (
            <input
              key={field.name}
              name={field.name}
              placeholder={field.placeholder}
              required={field.required}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
            />
          )
        )}
      </div>

      {state.error && <p className="text-sm text-[var(--color-rose)]">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:scale-[1.03] disabled:opacity-60"
      >
        {pending ? "Adding..." : submitLabel}
      </button>
    </form>
  );
}
