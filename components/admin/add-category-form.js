"use client";

import { useActionState } from "react";
import { createSkillCategory } from "@/lib/actions/about";

const initialState = { error: null };

export default function AddCategoryForm() {
  const [state, formAction, pending] = useActionState(createSkillCategory, initialState);

  return (
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      <input
        name="name"
        required
        placeholder="New category name"
        className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-[var(--color-accent)]"
      />
      <button
        type="submit"
        disabled={pending}
        className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium hover:bg-white/5 disabled:opacity-60"
      >
        {pending ? "Adding..." : "Add category"}
      </button>
      {state.error && <span className="text-sm text-[var(--color-rose)]">{state.error}</span>}
    </form>
  );
}
