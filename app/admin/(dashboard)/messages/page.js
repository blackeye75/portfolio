import { getMessages } from "@/lib/data";
import { markMessageRead, deleteMessage } from "@/lib/actions/messages";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const messages = await getMessages();

  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold">Messages</h1>
      <p className="mt-1 text-sm text-[var(--color-muted)]">Submissions from your contact form.</p>

      <div className="mt-8 space-y-3">
        {messages.map((msg) => (
          <div key={msg.id} className="glass rounded-2xl p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-medium">
                  {msg.name}{" "}
                  {!msg.read && (
                    <span className="ml-2 rounded-full bg-[var(--color-accent)]/20 px-2 py-0.5 text-xs text-[var(--color-accent-2)]">
                      New
                    </span>
                  )}
                </p>
                <a href={`mailto:${msg.email}`} className="text-sm text-[var(--color-muted)] hover:text-white">
                  {msg.email}
                </a>
              </div>
              <p className="text-xs text-[var(--color-muted)]">
                {new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" }).format(msg.createdAt)}
              </p>
            </div>

            <p className="mt-3 whitespace-pre-wrap text-sm text-[var(--color-muted)]">{msg.message}</p>

            <div className="mt-4 flex gap-2">
              {!msg.read && (
                <form action={markMessageRead.bind(null, msg.id)}>
                  <button
                    type="submit"
                    className="rounded-full border border-white/10 px-4 py-1.5 text-xs font-medium hover:bg-white/5"
                  >
                    Mark as read
                  </button>
                </form>
              )}
              <form action={deleteMessage.bind(null, msg.id)}>
                <button
                  type="submit"
                  className="rounded-full border border-white/10 px-4 py-1.5 text-xs font-medium text-[var(--color-rose)] hover:bg-[var(--color-rose)]/10"
                >
                  Delete
                </button>
              </form>
            </div>
          </div>
        ))}

        {messages.length === 0 && (
          <p className="text-sm text-[var(--color-muted)]">No messages yet.</p>
        )}
      </div>
    </div>
  );
}
