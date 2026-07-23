"use client";

import { useActionState, useState } from "react";
import Image from "next/image";

const initialState = { error: null };

const ACCENTS = ["violet", "pink", "rose", "cyan"];

export default function ProjectForm({ action, defaultValues = {}, submitLabel = "Save project" }) {
  const [state, formAction, pending] = useActionState(action, initialState);
  const [imageUrl, setImageUrl] = useState(defaultValues.imageUrl ?? "");
  const [filePreview, setFilePreview] = useState(null);

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    setFilePreview(file ? URL.createObjectURL(file) : null);
  }

  const previewSrc = filePreview || imageUrl;

  return (
    <form action={formAction} className="glass space-y-5 rounded-2xl p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Title</label>
          <input
            name="title"
            defaultValue={defaultValues.title}
            required
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Subtitle</label>
          <input
            name="subtitle"
            defaultValue={defaultValues.subtitle}
            required
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium">Description</label>
        <textarea
          name="description"
          rows={3}
          defaultValue={defaultValues.description}
          required
          className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Tags (comma separated)</label>
          <input
            name="tags"
            defaultValue={defaultValues.tags?.join(", ")}
            placeholder="React Js, Appwrite"
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Accent color</label>
          <select
            name="accent"
            defaultValue={defaultValues.accent ?? "violet"}
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
          >
            {ACCENTS.map((a) => (
              <option key={a} value={a} className="bg-[#0f0f18]">
                {a}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Live URL</label>
          <input
            name="liveUrl"
            defaultValue={defaultValues.liveUrl ?? ""}
            placeholder="https://..."
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Repo URL</label>
          <input
            name="repoUrl"
            defaultValue={defaultValues.repoUrl ?? ""}
            placeholder="https://github.com/..."
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium">Display order</label>
        <input
          type="number"
          name="order"
          defaultValue={defaultValues.order ?? 0}
          className="w-32 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
        />
      </div>

      <div className="border-t border-white/10 pt-5">
        <label className="mb-1.5 block text-sm font-medium">Project image</label>
        <p className="mb-2 text-xs text-[var(--color-muted)]">
          Upload an image, or paste an image URL below. Uploading replaces the URL field.
        </p>

        {previewSrc && (
          <div className="relative mb-3 aspect-[16/9] w-full max-w-xs overflow-hidden rounded-lg border border-white/10 bg-white/5">
            <Image src={previewSrc} alt="Preview" fill unoptimized className="object-cover" />
          </div>
        )}

        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleFileChange}
          className="block w-full text-sm text-[var(--color-muted)] file:mr-3 file:rounded-full file:border-0 file:bg-white file:px-4 file:py-2 file:text-xs file:font-medium file:text-black"
        />
        <input
          name="imageUrl"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="/fnj.png or https://..."
          className="mt-3 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent)]"
        />
      </div>

      {state.error && <p className="text-sm text-[var(--color-rose)]">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-white px-6 py-2.5 text-sm font-medium text-black transition-transform hover:scale-[1.03] disabled:opacity-60"
      >
        {pending ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
