"use client";

import { useActionState, useState } from "react";
import { updateAbout } from "@/lib/actions/about";
import { HiOutlineTrash, HiOutlinePlus } from "react-icons/hi2";

const initialState = { error: null, success: false };

export default function AboutForm({ defaultValues }) {
  const [state, formAction, pending] = useActionState(updateAbout, initialState);
  const [sections, setSections] = useState(
    defaultValues?.sections?.length ? defaultValues.sections : [{ title: "", body: "" }]
  );

  function updateSection(index, key, value) {
    setSections((prev) => prev.map((s, i) => (i === index ? { ...s, [key]: value } : s)));
  }

  function addSection() {
    setSections((prev) => [...prev, { title: "", body: "" }]);
  }

  function removeSection(index) {
    setSections((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <form action={formAction} className="glass space-y-5 rounded-2xl p-6">
      <div>
        <label className="mb-1.5 block text-sm font-medium">Heading</label>
        <input
          name="heading"
          defaultValue={defaultValues?.heading}
          required
          className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium">Intro</label>
        <textarea
          name="intro"
          rows={5}
          defaultValue={defaultValues?.intro}
          required
          className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
        />
      </div>

      <div className="border-t border-white/10 pt-5">
        <div className="mb-3 flex items-center justify-between">
          <label className="text-sm font-medium">Philosophy sections</label>
          <button
            type="button"
            onClick={addSection}
            className="flex items-center gap-1 rounded-full border border-white/10 px-3 py-1.5 text-xs text-[var(--color-muted)] hover:text-white"
          >
            <HiOutlinePlus size={14} /> Add section
          </button>
        </div>

        <div className="space-y-4">
          {sections.map((section, i) => (
            <div key={i} className="rounded-xl border border-white/10 p-4">
              <div className="mb-2 flex items-center gap-2">
                <input
                  name="sectionTitle"
                  value={section.title}
                  onChange={(e) => updateSection(i, "title", e.target.value)}
                  placeholder="Section title"
                  className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-[var(--color-accent)]"
                />
                <button
                  type="button"
                  onClick={() => removeSection(i)}
                  className="rounded-full p-2 text-[var(--color-muted)] hover:text-[var(--color-rose)]"
                  aria-label="Remove section"
                >
                  <HiOutlineTrash size={16} />
                </button>
              </div>
              <textarea
                name="sectionBody"
                value={section.body}
                onChange={(e) => updateSection(i, "body", e.target.value)}
                rows={3}
                placeholder="Section body"
                className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-[var(--color-accent)]"
              />
            </div>
          ))}
        </div>
      </div>

      {state.error && <p className="text-sm text-[var(--color-rose)]">{state.error}</p>}
      {state.success && <p className="text-sm text-emerald-400">Saved.</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-white px-6 py-2.5 text-sm font-medium text-black transition-transform hover:scale-[1.03] disabled:opacity-60"
      >
        {pending ? "Saving..." : "Save about page"}
      </button>
    </form>
  );
}
