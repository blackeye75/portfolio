"use client";

import { useActionState } from "react";
import { updateSettings } from "@/lib/actions/settings";

const initialState = { error: null, success: false };

const FIELDS = [
  { name: "name", label: "Full name", required: true },
  { name: "role", label: "Role / title", required: true },
  { name: "tagline", label: "Tagline (shown as hero pill)", required: true },
  { name: "location", label: "Location" },
  { name: "email", label: "Contact email" },
  { name: "linkedinUrl", label: "LinkedIn URL" },
  { name: "githubUrl", label: "GitHub URL" },
  { name: "instagramUrl", label: "Instagram URL" },
  { name: "resumeUrl", label: "Resume URL" },
];

export default function SettingsForm({ defaultValues }) {
  const [state, formAction, pending] = useActionState(updateSettings, initialState);

  return (
    <form action={formAction} className="glass space-y-5 rounded-2xl p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        {FIELDS.map((field) => (
          <div key={field.name}>
            <label className="mb-1.5 block text-sm font-medium">{field.label}</label>
            <input
              name={field.name}
              defaultValue={defaultValues?.[field.name] ?? ""}
              required={field.required}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
            />
          </div>
        ))}
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium">Hero subtitle</label>
        <textarea
          name="heroSubtitle"
          rows={3}
          defaultValue={defaultValues?.heroSubtitle ?? ""}
          className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
        />
      </div>

      {state.error && <p className="text-sm text-[var(--color-rose)]">{state.error}</p>}
      {state.success && <p className="text-sm text-emerald-400">Saved.</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-white px-6 py-2.5 text-sm font-medium text-black transition-transform hover:scale-[1.03] disabled:opacity-60"
      >
        {pending ? "Saving..." : "Save settings"}
      </button>
    </form>
  );
}
