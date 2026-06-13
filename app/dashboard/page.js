import Link from "next/link";
import AppShell from "@/components/AppShell";
import { Card, StatusBadge, Button } from "@/components/ui";
import { STATS, ACTIVE_JOBS } from "@/lib/data";
import { Plus, ArrowUpRight, ArrowDownRight, Minus, Sparkles } from "lucide-react";

export default function DashboardPage() {
  return (
    <AppShell>
      {/* Greeting */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Good morning, Tosin</h1>
          <p className="mt-1.5 text-muted">Here's what's happening across your pipeline today.</p>
        </div>
        <Button href="/jobs/new" size="md">
          <Plus size={18} /> New Role
        </Button>
      </div>

      {/* Stats */}
      <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-sm text-muted">{s.label}</p>
            <p className="mt-2 font-display text-3xl font-semibold text-ink">{s.value}</p>
            <span
              className={`mt-3 inline-flex items-center gap-1 text-xs font-semibold ${
                s.trend === "up"
                  ? "text-emerald-600"
                  : s.trend === "down"
                  ? "text-emerald-600"
                  : "text-slate-400"
              }`}
            >
              {s.trend === "up" && <ArrowUpRight size={14} />}
              {s.trend === "down" && <ArrowDownRight size={14} />}
              {s.trend === "flat" && <Minus size={14} />}
              {s.delta}
            </span>
          </Card>
        ))}
      </div>

      {/* AI insight strip */}
      <div className="mt-4 flex items-center gap-3 rounded-card bg-ai/60 px-5 py-4 ring-1 ring-blue-200">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-ai-ink shadow-sm">
          <Sparkles size={17} />
        </span>
        <p className="text-sm text-ai-ink">
          <span className="font-semibold">AI screened 47 new applicants overnight</span> for Senior
          Product Designer — 12 strong matches are ready for your review.
        </p>
        <Button href="/jobs/shortlist" variant="soft" size="sm" className="ml-auto shrink-0">
          Review shortlist
        </Button>
      </div>

      {/* Active jobs */}
      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-ink">Active Jobs</h2>
          <Link href="/jobs" className="text-sm font-medium text-brand hover:underline">
            View all
          </Link>
        </div>
        <Card className="overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wide text-muted">
                <th className="px-6 py-4 font-medium">Role</th>
                <th className="px-6 py-4 font-medium">Department</th>
                <th className="px-6 py-4 font-medium">Applicants</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Pipeline</th>
              </tr>
            </thead>
            <tbody>
              {ACTIVE_JOBS.map((job) => (
                <tr
                  key={job.id}
                  className="border-b border-line/60 last:border-0 transition-colors hover:bg-surface-2/60"
                >
                  <td className="px-6 py-4">
                    <Link href="/jobs" className="font-semibold text-ink hover:text-brand">
                      {job.title}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-muted">{job.dept}</td>
                  <td className="px-6 py-4 font-medium text-ink">{job.applicants}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={job.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-1.5 w-28 overflow-hidden rounded-full bg-surface-2">
                        <div
                          className="h-full rounded-full bg-brand"
                          style={{ width: `${job.stagePct}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted">{job.stagePct}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      {/* Floating new role button */}
      <Link
        href="/jobs/new"
        className="fixed bottom-7 right-7 z-30 flex items-center gap-2 rounded-full bg-brand px-5 py-3.5 font-semibold text-white shadow-lg shadow-brand/40 transition-transform hover:scale-105"
      >
        <Plus size={20} /> New Role
      </Link>
    </AppShell>
  );
}
