import AppShell from "@/components/AppShell";
import { Card, StatusBadge, Button, AIBadge, PixelGlyph } from "@/components/ui";
import { ACTIVE_JOBS } from "@/lib/data";
import { Plus, ArrowRight, Users, ListChecks, Clock } from "lucide-react";

const PIPELINE = ["Sourcing", "Screening", "Shortlist", "Interview", "Decision"];

export default function JobsPage() {
  return (
    <AppShell title="Jobs" back="/dashboard">
      <div className="flex items-center justify-between">
        <p className="text-muted">8 open roles · 1 actively screening</p>
        <Button href="/jobs/new" size="sm">
          <Plus size={16} /> New Role
        </Button>
      </div>

      {/* Featured role — the one we just posted */}
      <Card className="mt-5 overflow-hidden p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Senior Product Designer
              </h2>
              <AIBadge>AI Active</AIBadge>
            </div>
            <p className="mt-1 text-sm text-muted">Design · Full-time · Lagos (Hybrid) · Posted today</p>
          </div>
          <StatusBadge status="Screening" />
        </div>

        {/* Pipeline progress */}
        <div className="mt-7">
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-muted">
            <span>Sourcing → Screening (AI Active)</span>
            <span>Stage 2 of 5</span>
          </div>
          <div className="flex items-center gap-1.5">
            {PIPELINE.map((stage, i) => (
              <div key={stage} className="flex-1">
                <div
                  className={`h-2 rounded-full ${i <= 1 ? "bg-brand" : "bg-surface-2"}`}
                />
                <span
                  className={`mt-1.5 block text-[11px] ${
                    i <= 1 ? "font-semibold text-brand" : "text-slate-400"
                  }`}
                >
                  {stage}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick stats */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <QuickStat icon={Users} label="Applications" value="47" />
          <QuickStat icon={PixelGlyph} label="AI Screened" value="47" ai />
          <QuickStat icon={ListChecks} label="Shortlisted" value="12" />
          <QuickStat icon={Clock} label="Pending Review" value="5" />
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <Button href="/jobs/shortlist" size="lg">
            View Shortlist <ArrowRight size={18} />
          </Button>
          <Button href="/pipeline" variant="ghost" size="lg">
            Open Pipeline
          </Button>
        </div>
      </Card>

      {/* Other roles */}
      <h3 className="mb-3 mt-9 font-display text-lg font-semibold text-ink">Other open roles</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ACTIVE_JOBS.filter((j) => j.id !== "spd").map((job) => (
          <Card key={job.id} className="p-5">
            <div className="flex items-start justify-between">
              <h4 className="font-display text-base font-semibold text-ink">{job.title}</h4>
              <StatusBadge status={job.status} />
            </div>
            <p className="mt-1 text-sm text-muted">{job.dept}</p>
            <div className="mt-4 flex items-center gap-2 text-sm text-muted">
              <Users size={15} /> {job.applicants} applicants
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
              <div className="h-full rounded-full bg-brand" style={{ width: `${job.stagePct}%` }} />
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}

function QuickStat({ icon: Icon, label, value, ai }) {
  return (
    <div className={`rounded-2xl p-4 ${ai ? "bg-ai ring-1 ring-inset ring-brand-100" : "bg-surface-2"}`}>
      <Icon size={18} className={ai ? "text-ai-ink" : "text-grey-400"} />
      <p className="mt-2 font-display text-2xl font-semibold text-ink">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}
