import Link from "next/link";
import { FaLinkedinIn, FaGithub, FaInstagram } from "react-icons/fa";

export default function Footer({ settings }) {
  const year = new Date().getFullYear();
  const socials = [
    { href: settings?.linkedinUrl, icon: FaLinkedinIn, label: "LinkedIn" },
    { href: settings?.githubUrl, icon: FaGithub, label: "GitHub" },
    { href: settings?.instagramUrl, icon: FaInstagram, label: "Instagram" },
  ].filter((s) => s.href);

  return (
    <footer className="mt-24 border-t border-white/10 px-3 pb-6 sm:px-5">
      <div className="container-page glass mt-6 flex flex-col items-center gap-4 rounded-2xl px-6 py-6 text-sm sm:flex-row sm:justify-between">
        <p className="text-[var(--color-muted)]">
          © {year} {settings?.name ?? "Priyanshu Raj"}. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          <Link href="/contact" className="text-[var(--color-muted)] hover:text-white">
            Contact
          </Link>
          {settings?.resumeUrl && (
            <a
              href={settings.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--color-muted)] hover:text-white"
            >
              Resume
            </a>
          )}
        </div>

        <div className="flex items-center gap-2">
          {socials.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="rounded-full border border-white/10 p-2 text-[var(--color-muted)] transition-colors hover:bg-white/10 hover:text-white"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
