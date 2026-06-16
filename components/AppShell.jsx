"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Workflow,
  Users,
  CalendarDays,
  BarChart3,
  Settings,
  Search,
  Bell,
  ChevronLeft,
} from "lucide-react";
import { Logo } from "./Logo";
import { Avatar } from "./ui";

const NAV = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Jobs", href: "/jobs", icon: Briefcase },
  { label: "Hiring Lifecycle", href: "/stages", icon: Workflow },
  { label: "Candidates", href: "/pipeline", icon: Users },
  { label: "Schedule", href: "/schedule", icon: CalendarDays },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings },
];

function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[252px] flex-col border-r border-line bg-surface px-4 py-6 lg:flex">
      <div className="px-2">
        <Link href="/dashboard">
          <Logo />
        </Link>
      </div>

      <nav className="mt-8 flex flex-1 flex-col gap-1">
        {NAV.map(({ label, href, icon: Icon }) => {
          const active =
            pathname === href ||
            (href === "/jobs" && pathname.startsWith("/jobs")) ||
            (href === "/stages" &&
              (pathname.startsWith("/stages") ||
                pathname.startsWith("/requisitions") ||
                pathname.startsWith("/sourcing") ||
                pathname.startsWith("/assessments") ||
                pathname.startsWith("/background-checks") ||
                pathname.startsWith("/offer") ||
                pathname.startsWith("/onboarding") ||
                pathname.startsWith("/quality-of-hire"))) ||
            (href === "/pipeline" &&
              (pathname.startsWith("/pipeline") || pathname.startsWith("/candidates")));
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-brand-50 text-brand"
                  : "text-slate-500 hover:bg-surface-2 hover:text-ink"
              }`}
            >
              <Icon size={19} strokeWidth={active ? 2.4 : 2} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex items-center gap-3 rounded-2xl bg-surface-2 p-3">
        <Avatar name="Tosin Adeyemi" size={38} />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">Tosin Adeyemi</p>
          <p className="truncate text-xs text-muted">Head of Design</p>
        </div>
      </div>
    </aside>
  );
}

function TopBar({ title, back }) {
  return (
    <header className="sticky top-0 z-20 flex h-[68px] items-center gap-4 border-b border-line bg-canvas/80 px-5 backdrop-blur-md lg:px-8">
      {back && (
        <Link
          href={back}
          className="grid h-9 w-9 place-items-center rounded-full bg-surface text-slate-500 ring-1 ring-line transition-colors hover:text-ink"
          aria-label="Back"
        >
          <ChevronLeft size={18} />
        </Link>
      )}
      {title && (
        <h1 className="font-display text-lg font-semibold text-ink">{title}</h1>
      )}
      <div className="ml-auto flex items-center gap-2">
        <div className="hidden items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm text-muted ring-1 ring-line md:flex">
          <Search size={16} />
          <span className="pr-8">Search candidates, roles…</span>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-full bg-surface text-slate-500 ring-1 ring-line transition-colors hover:text-ink">
          <Bell size={18} />
        </button>
      </div>
    </header>
  );
}

export default function AppShell({ children, title, back, fullBleed }) {
  return (
    <div className="min-h-screen lg:pl-[252px]">
      <Sidebar />
      <TopBar title={title} back={back} />
      <main className={fullBleed ? "" : "mx-auto max-w-[1180px] px-5 py-8 lg:px-8"}>
        {children}
      </main>
    </div>
  );
}
