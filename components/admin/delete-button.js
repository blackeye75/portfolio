"use client";

export default function DeleteButton({ action, label = "Delete", confirmText = "Are you sure?" }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(confirmText)) e.preventDefault();
      }}
    >
      <button
        type="submit"
        className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-[var(--color-rose)] transition-colors hover:bg-[var(--color-rose)]/10"
      >
        {label}
      </button>
    </form>
  );
}
