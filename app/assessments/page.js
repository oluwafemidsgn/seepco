"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppShell from "@/components/AppShell";
import { Card, Avatar, Button } from "@/components/ui";
import { getCandidate } from "@/lib/data";
import {
  Code2,
  FileUp,
  Brain,
  ExternalLink,
  Bell,
  Eye,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const c = getCandidate("chidi-okafor");

const statusCls = {
  Completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Sent: "bg-blue-50 text-blue-700 ring-blue-200",
  Pending: "bg-amber-50 text-amber-700 ring-amber-200",
};

function StatusPill({ status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusCls[status]}`}
    >
      {status}
    </span>
  );
}

export default function AssessmentsPage() {
  const router = useRouter();
  const [uploaded, setUploaded] = useState(false);

  return (
    <AppShell title="Assessments" back="/stages">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          Stage 5 · Assessment
        </p>
        <div className="mt-2 flex items-center gap-3">
          <Avatar name={c.name} size={46} />
          <div>
            <h1 className="font-display text-xl font-semibold text-ink">{c.name}</h1>
            <p className="text-sm text-muted">{c.role} · 3 assessments assigned</p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {/* Skills Test */}
          <Card className="p-5">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand">
                <Code2 size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-ink">Skills Test</h3>
                  <StatusPill status="Completed" />
                </div>
                <p className="mt-0.5 text-sm text-muted">
                  Product design challenge · 60 min · scored 88/100
                </p>
                <Button variant="ghost" size="sm" className="mt-3">
                  <Eye size={15} /> View Result
                </Button>
              </div>
            </div>
          </Card>

          {/* Take-Home Task */}
          <Card className="p-5">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand">
                <FileUp size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-ink">Take-Home Task</h3>
                  <StatusPill status={uploaded ? "Completed" : "Pending"} />
                </div>
                <p className="mt-0.5 text-sm text-muted">
                  Redesign the onboarding flow · due in 3 days
                </p>

                <button
                  onClick={() => setUploaded(true)}
                  className={`mt-3 flex w-full flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed py-6 text-center transition-colors ${
                    uploaded
                      ? "border-emerald-200 bg-emerald-50/50"
                      : "border-line bg-surface-2/50 hover:border-brand/40"
                  }`}
                >
                  {uploaded ? (
                    <>
                      <CheckCircle2 size={22} className="text-emerald-600" />
                      <span className="text-sm font-semibold text-ink">
                        submission-onboarding.fig uploaded
                      </span>
                    </>
                  ) : (
                    <>
                      <FileUp size={22} className="text-slate-400" />
                      <span className="text-sm font-medium text-ink">
                        Drop submission here or click to upload
                      </span>
                      <span className="text-xs text-muted">PDF, Figma link, or ZIP</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </Card>

          {/* Aptitude Assessment */}
          <Card className="p-5">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand">
                <Brain size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-ink">
                    Aptitude Assessment
                  </h3>
                  <StatusPill status="Sent" />
                </div>
                <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
                  Hosted on TestGorilla <ExternalLink size={13} />
                </p>
                <Button variant="ghost" size="sm" className="mt-3">
                  <Bell size={15} /> Send Reminder
                </Button>
              </div>
            </div>
          </Card>
        </div>

        <Button onClick={() => router.push("/schedule")} size="lg" className="mt-6">
          Move to Interview <ArrowRight size={18} />
        </Button>
      </div>
    </AppShell>
  );
}
