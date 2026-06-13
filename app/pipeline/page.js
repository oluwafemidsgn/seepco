import Link from "next/link";
import AppShell from "@/components/AppShell";
import { Avatar, AIBadge } from "@/components/ui";
import { KANBAN, getCandidate } from "@/lib/data";
import { Sparkles } from "lucide-react";

const COLUMN_ACCENT = {
  Shortlisted: "ring-2 ring-brand/30 bg-brand-50/40",
  Interview: "ring-2 ring-violet-300/50 bg-violet-50/40",
};

export default function PipelinePage() {
  return (
    <AppShell title="Pipeline" back="/jobs" fullBleed>
      <div className="px-5 py-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold text-ink">
              Pipeline — Senior Product Designer
            </h1>
            <p className="mt-1 text-sm text-muted">Drag-free demo board · AI handles the top of funnel</p>
          </div>
          <AIBadge>AI Managed</AIBadge>
        </div>

        <div className="mt-6 flex gap-4 overflow-x-auto pb-4">
          {Object.entries(KANBAN).map(([col, data]) => (
            <div key={col} className="w-[270px] shrink-0">
              <div className="mb-3 flex items-center justify-between px-1">
                <h3 className="text-sm font-semibold text-ink">{col}</h3>
                <span className="rounded-full bg-surface px-2 py-0.5 text-xs font-medium text-muted ring-1 ring-line">
                  {data.count}
                </span>
              </div>

              <div
                className={`min-h-[140px] space-y-3 rounded-card p-3 ${
                  COLUMN_ACCENT[col] || "bg-surface-2/50"
                }`}
              >
                {/* Applied column: greyed stack */}
                {col === "Applied" && (
                  <div className="relative">
                    <div className="absolute inset-x-2 -bottom-1.5 h-full rounded-2xl bg-slate-200/50" />
                    <div className="absolute inset-x-1 -bottom-0.5 h-full rounded-2xl bg-slate-200/70" />
                    <div className="relative rounded-2xl bg-surface p-4 text-center ring-1 ring-line">
                      <Sparkles size={18} className="mx-auto text-ai-ink" />
                      <p className="mt-2 font-display text-2xl font-semibold text-ink">47</p>
                      <p className="text-xs text-muted">applicants auto-handled by AI</p>
                    </div>
                  </div>
                )}

                {data.items.map((id) => {
                  const c = getCandidate(id);
                  return (
                    <Link
                      key={id}
                      href={`/candidates/${id}`}
                      className="block rounded-2xl bg-surface p-3.5 shadow-sm ring-1 ring-line transition-shadow hover:shadow-md"
                    >
                      <div className="flex items-center gap-2.5">
                        <Avatar name={c.name} size={34} />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-ink">{c.name}</p>
                          <p className="truncate text-xs text-muted">{c.role}</p>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                          {c.stage}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-brand to-sky-500 px-2 py-0.5 text-[11px] font-bold text-white">
                          <Sparkles size={10} /> {c.score}
                        </span>
                      </div>
                    </Link>
                  );
                })}

                {data.items.length === 0 && col !== "Applied" && (
                  <div className="grid h-24 place-items-center rounded-2xl border-2 border-dashed border-line text-xs text-slate-400">
                    Empty
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
