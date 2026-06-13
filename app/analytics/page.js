import AppShell from "@/components/AppShell";
import { Card, AIBadge } from "@/components/ui";
import { ArrowUpRight, ArrowDownRight, Sparkles } from "lucide-react";

const KPIS = [
  { label: "Time to Hire", value: "18 days", delta: "−6 days", good: true },
  { label: "Offer Accept Rate", value: "84%", delta: "+9%", good: true },
  { label: "AI Screen Accuracy", value: "92%", delta: "+3%", good: true },
  { label: "Cost per Hire", value: "₦142k", delta: "−18%", good: true },
];

const FUNNEL = [
  { stage: "Applied", value: 47, pct: 100 },
  { stage: "AI Screened", value: 47, pct: 100 },
  { stage: "Shortlisted", value: 12, pct: 26 },
  { stage: "Interviewed", value: 5, pct: 11 },
  { stage: "Offer", value: 1, pct: 2 },
];

const BARS = [
  { m: "Jan", v: 40 }, { m: "Feb", v: 55 }, { m: "Mar", v: 48 },
  { m: "Apr", v: 70 }, { m: "May", v: 62 }, { m: "Jun", v: 85 },
];

export default function AnalyticsPage() {
  return (
    <AppShell title="Analytics" back="/dashboard">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">Hiring Analytics</h1>
        <AIBadge>AI Insights</AIBadge>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {KPIS.map((k) => (
          <Card key={k.label} className="p-5">
            <p className="text-sm text-muted">{k.label}</p>
            <p className="mt-2 font-display text-3xl font-semibold text-ink">{k.value}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
              {k.delta.startsWith("−") || k.delta.startsWith("-") ? (
                <ArrowDownRight size={14} />
              ) : (
                <ArrowUpRight size={14} />
              )}
              {k.delta}
            </span>
          </Card>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        {/* Hires over time */}
        <Card className="p-6">
          <h2 className="font-display text-lg font-semibold text-ink">Candidates screened by AI</h2>
          <p className="text-sm text-muted">Last 6 months</p>
          <div className="mt-8 flex h-48 items-end gap-4">
            {BARS.map((b) => (
              <div key={b.m} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-brand to-sky-400"
                  style={{ height: `${b.v}%` }}
                />
                <span className="text-xs text-muted">{b.m}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Funnel */}
        <Card className="p-6">
          <h2 className="font-display text-lg font-semibold text-ink">Pipeline funnel</h2>
          <p className="text-sm text-muted">Senior Product Designer</p>
          <div className="mt-6 space-y-3">
            {FUNNEL.map((f) => (
              <div key={f.stage}>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">{f.stage}</span>
                  <span className="font-semibold text-ink">{f.value}</span>
                </div>
                <div className="mt-1.5 h-3 w-full overflow-hidden rounded-full bg-surface-2">
                  <div className="h-full rounded-full bg-brand" style={{ width: `${f.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="mt-4 flex items-start gap-3 bg-ai/40 p-5 ring-1 ring-blue-200">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-ai-ink shadow-sm">
          <Sparkles size={17} />
        </span>
        <p className="text-sm text-ai-ink">
          <span className="font-semibold">AI insight:</span> Your shortlist-to-offer conversion is
          22% above benchmark. Roles with AI-generated scorecards are filling 31% faster than those
          without.
        </p>
      </Card>
    </AppShell>
  );
}
