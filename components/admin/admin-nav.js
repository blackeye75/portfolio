"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HiOutlineHome,
  HiOutlineRectangleStack,
  HiOutlineUser,
  HiOutlineCog6Tooth,
  HiOutlineEnvelope,
  HiOutlineArrowRightOnRectangle,
  HiOutlineChartBar,
  HiOutlineChatBubbleLeftRight,
  HiOutlineBriefcase,
  HiOutlinePhoto,
} from "react-icons/hi2";
import { logout } from "@/lib/actions/auth";

const LINKS = [
  { href: "/admin", label: "Dashboard", icon: HiOutlineHome },
  { href: "/admin/projects", label: "Projects", icon: HiOutlineRectangleStack },
  { href: "/admin/about", label: "About & skills", icon: HiOutlineUser },
  { href: "/admin/experience", label: "Experience", icon: HiOutlineBriefcase },
  { href: "/admin/stats", label: "Stats", icon: HiOutlineChartBar },
  { href: "/admin/testimonials", label: "Testimonials", icon: HiOutlineChatBubbleLeftRight },
  { href: "/admin/gallery", label: "Gallery", icon: HiOutlinePhoto },
  { href: "/admin/messages", label: "Messages", icon: HiOutlineEnvelope },
  { href: "/admin/settings", label: "Site settings", icon: HiOutlineCog6Tooth },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <aside className="border-b border-white/10 bg-white/[0.02] lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between px-6 py-5 lg:block">
        <div>
          <p className="font-[family-name:var(--font-display)] text-lg font-semibold">Admin Panel</p>
          <p className="text-xs text-[var(--color-muted)]">Manage your portfolio</p>
        </div>
      </div>

      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:px-3 lg:pb-6">
        {LINKS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex shrink-0 items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm transition-colors ${
                active ? "bg-white/10 text-white" : "text-[var(--color-muted)] hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      <form action={logout} className="hidden px-3 pb-6 lg:block">
        <button
          type="submit"
          className="flex w-full items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm text-[var(--color-muted)] hover:bg-white/5 hover:text-white"
        >
          <HiOutlineArrowRightOnRectangle size={18} />
          Sign out
        </button>
      </form>
    </aside>
  );
}
