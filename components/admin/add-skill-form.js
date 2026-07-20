"use client";

import { useActionState } from "react";

const initialState = { error: null };

export default function AddSkillForm({ action }) {
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="grid gap-2 sm:grid-cols-[1fr_1fr_1fr_auto]">
      <input
        name="name"
        required
        placeholder="Skill name"
        className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-[var(--color-accent)]"
      />
      <input
        name="subtitle"
        placeholder="Subtitle (optional)"
        className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-[var(--color-accent)]"
      />
      <input
        name="iconUrl"
        placeholder="/icon.png"
        className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-[var(--color-accent)]"
      />
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg border border-white/10 px-4 py-2 text-sm font-medium hover:bg-white/5 disabled:opacity-60"
      >
        {pending ? "Adding..." : "+ Add"}
      </button>
      {state.error && <p className="text-sm text-[var(--color-rose)] sm:col-span-4">{state.error}</p>}
    </form>
  );
}
