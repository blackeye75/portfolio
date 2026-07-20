"use client";

import { useActionState } from "react";
import { motion } from "framer-motion";
import { submitMessage } from "@/lib/actions/contact";

const initialState = { error: null, success: false };

const fields = [
  { name: "name", label: "What's your name?", type: "text", placeholder: "Jane Doe" },
  { name: "email", label: "What's your email address?", type: "email", placeholder: "jane@email.com" },
];

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitMessage, initialState);

  if (state.success) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-8 text-center"
      >
        <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold">Message sent 🎉</h3>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          Thanks for reaching out — I&apos;ll get back to you within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      {fields.map((field, i) => (
        <motion.div
          key={field.name}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="glass rounded-2xl p-5"
        >
          <label htmlFor={field.name} className="mb-2 block text-sm font-medium">
            {field.label} <span className="text-[var(--color-rose)]">*</span>
          </label>
          <input
            id={field.name}
            name={field.name}
            type={field.type}
            required
            placeholder={field.placeholder}
            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)]"
          />
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.16 }}
        className="glass rounded-2xl p-5"
      >
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          Tell me about your project <span className="text-[var(--color-rose)]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="A few words about what you're building..."
          className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-[var(--color-muted)] focus:border-[var(--color-accent)]"
        />
      </motion.div>

      {state.error && <p className="text-sm text-[var(--color-rose)]">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.03] disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
