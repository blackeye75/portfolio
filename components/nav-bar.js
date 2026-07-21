"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { FaLinkedinIn, FaGithub, FaInstagram } from "react-icons/fa";

const LINKS = [
  { title: "Home", href: "/" },
  { title: "Work", href: "/work" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export default function NavBar({ settings }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const socials = [
    { href: settings?.linkedinUrl, icon: FaLinkedinIn, label: "LinkedIn" },
    { href: settings?.githubUrl, icon: FaGithub, label: "GitHub" },
    { href: settings?.instagramUrl, icon: FaInstagram, label: "Instagram" },
  ].filter((s) => s.href);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav className="container-page glass flex h-16 items-center justify-between rounded-2xl px-4 sm:px-5">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/logo.png"
            alt="Logo"
            width={40}
            height={40}
            priority
            className="h-10 w-10 rounded-full border border-white/15 object-cover"
          />
          <div className="leading-tight">
            <p className="font-[family-name:var(--font-display)] text-sm font-semibold sm:text-base">
              {settings?.name ?? "Priyanshu Raj"}
            </p>
            <p className="text-xs text-[var(--color-muted)]">{settings?.role ?? "Full-Stack Developer"}</p>
          </div>
        </Link>

        <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 lg:flex">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  className="relative z-10 block rounded-full px-4 py-2 text-sm uppercase tracking-wide text-[var(--color-muted)] transition-colors hover:text-white data-[active=true]:text-white"
                  data-active={active}
                >
                  {link.title}
                </Link>
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/10"
                    transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          {socials.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="rounded-full p-2 text-[var(--color-muted)] transition-colors hover:bg-white/10 hover:text-white"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

        <button
          className="grid h-9 w-9 place-items-center rounded-full border border-white/10 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <FiX size={18} /> : <FiMenu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="container-page overflow-hidden lg:hidden"
          >
            <div className="glass mt-2 flex flex-col gap-1 rounded-2xl p-3">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm uppercase tracking-wide ${
                    pathname === link.href ? "bg-white/10 text-white" : "text-[var(--color-muted)]"
                  }`}
                >
                  {link.title}
                </Link>
              ))}
              <div className="mt-1 flex gap-2 px-4 pb-1">
                {socials.map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="rounded-full border border-white/10 p-2 text-[var(--color-muted)] hover:text-white"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
