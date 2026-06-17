import AppShell from "@/components/AppShell";
import { Card, AIBadge, PixelGlyph } from "@/components/ui";
import {
  ClipboardList,
  FileText,
  Radar,
  ClipboardCheck,
  CalendarDays,
  Scale,
  ShieldCheck,
  Mail,
  UserPlus,
  Award,
  ArrowRight,
  Check,
} from "lucide-react";
import Link from "next/link";

const LIFECYCLE = [
  {
    n: 1,
    name: "Workforce Planning",
    desc: "Raise and approve a new requisition.",
    icon: ClipboardList,
    href: "/requisitions/new",
    status: "Complete",
  },
  {
    n: 2,
    name: "Role Definition",
    desc: "AI drafts the JD, requirements, and scorecard.",
    icon: FileText,
    href: "/jobs/new",
    status: "Complete",
  },
  {
    n: 3,
    name: "Sourcing",
    desc: "Turn channels on and track applicants by source.",
    icon: Radar,
    href: "/sourcing",
    status: "Complete",
  },
  {
    n: 4,
    name: "Screening",
    desc: "AI ranks and shortlists every applicant.",
    icon: PixelGlyph,
    href: "/jobs/shortlist",
    status: "Active",
    ai: true,
  },
  {
    n: 5,
    name: "Assessment",
    desc: "Send skills tests, take-homes, and aptitude checks.",
    icon: ClipboardCheck,
    href: "/assessments",
    status: "Upcoming",
  },
  {
    n: 6,
    name: "Interviewing",
    desc: "Schedule rounds, panels, and interviewers.",
    icon: CalendarDays,
    href: "/schedule",
    status: "Upcoming",
  },
  {
    n: 7,
    name: "Selection & Decision",
    desc: "Compare finalists with AI and team scores.",
    icon: Scale,
    href: "/decision",
    status: "Upcoming",
  },
  {
    n: 8,
    name: "Reference & Background",
    desc: "Run verification and compliance checks.",
    icon: ShieldCheck,
    href: "/background-checks",
    status: "Upcoming",
  },
  {
    n: 9,
    name: "Offer & Negotiation",
    desc: "Extend the offer and track the response.",
    icon: Mail,
    href: "/offer/extend",
    status: "Upcoming",
  },
  {
    n: 10,
    name: "Onboarding",
    desc: "Pre-boarding, day one, and first 30 days.",
    icon: UserPlus,
    href: "/onboarding",
    status: "Upcoming",
  },
  {
    n: 11,
    name: "Post-Hire Review",
    desc: "Quality of hire and close the requisition.",
    icon: Award,
    href: "/quality-of-hire",
    status: "Upcoming",
  },
];

const statusCls = {
  Complete: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Active: "bg-brand-50 text-brand ring-brand-100",
  Upcoming: "bg-surface-2 text-grey-500 ring-line",
};

export default function StagesPage() {
  const complete = LIFECYCLE.filter((s) => s.status === "Complete").length;
  return (
    <AppShell title="Hiring Lifecycle">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">
            The full hiring journey
          </h1>
          <p className="mt-1.5 text-muted">
            Eleven stages, one platform — from requisition to quality of hire.
          </p>
        </div>
        <AIBadge>AI assists every stage</AIBadge>
      </div>

      {/* Progress strip */}
      <div className="mt-6 flex items-center gap-3 rounded-card bg-surface px-5 py-4 ring-1 ring-inset ring-line">
        <span className="font-display text-2xl font-semibold text-brand">
          {complete}/{LIFECYCLE.length}
        </span>
        <p className="text-sm text-muted">
          stages complete for the active{" "}
          <span className="font-semibold text-ink">Senior Product Designer</span> role.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LIFECYCLE.map((s) => (
          <Link key={s.n} href={s.href} className="group">
            <Card className="h-full p-5 transition-colors group-hover:ring-brand-100">
              <div className="flex items-start justify-between">
                <span
                  className={`grid h-11 w-11 place-items-center rounded-2xl ${
                    s.ai ? "bg-ai text-ai-ink" : "bg-brand-50 text-brand"
                  }`}
                >
                  <s.icon size={20} />
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusCls[s.status]}`}
                >
                  {s.status === "Complete" && <Check size={12} />}
                  {s.status}
                </span>
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted">
                Stage {s.n}
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-ink">
                {s.name}
              </h3>
              <p className="mt-1 text-sm text-muted">{s.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                Open <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Card>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
