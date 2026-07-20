"use client";

import { useActionState } from "react";
import { login } from "@/lib/actions/auth";

const initialState = { error: null };

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#07070c] px-4">
      <form action={formAction} className="glass w-full max-w-sm rounded-2xl p-8">
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold">Admin login</h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">Sign in to manage your portfolio content.</p>

        <div className="mt-6">
          <label htmlFor="password" className="mb-2 block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoFocus
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-[var(--color-accent)]"
          />
        </div>

        {state?.error && <p className="mt-3 text-sm text-[var(--color-rose)]">{state.error}</p>}

        <button
          type="submit"
          disabled={pending}
          className="mt-6 w-full rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.02] disabled:opacity-60"
        >
          {pending ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}
