import AppShell from "@/components/AppShell";
import { Card, Avatar, Button, AIBadge, PixelGlyph } from "@/components/ui";
import { TOP_THREE, getCandidate, SCORECARD, TEAM_SCORES, INTERVIEWERS } from "@/lib/data";
import { Check } from "lucide-react";

const RECOMMENDED = "adaeze-obi";

function teamAvg(id, key) {
  const vals = INTERVIEWERS.map((iv) => TEAM_SCORES[id][iv.id][key]);
  return (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1);
}

export default function DecisionPage() {
  return (
    <AppShell title="Selection & Decision" back="/evaluate">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-display text-2xl font-semibold text-ink">Make Your Decision</h1>
        <span className="flex items-center gap-1.5 rounded-full bg-ai px-3 py-1 text-xs font-semibold text-ai-ink ring-1 ring-inset ring-brand-100">
          <PixelGlyph size={12} /> AI Recommendation: Adaeze Obi
        </span>
      </div>
      <p className="mt-1.5 text-muted">
        Top 3 candidates, side by side — combining AI scores and your team's evaluations.
      </p>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {TOP_THREE.map((id) => {
          const c = getCandidate(id);
          const rec = id === RECOMMENDED;
          return (
            <Card
              key={id}
              className={`overflow-hidden ${rec ? "ring-2 ring-brand" : ""}`}
            >
              {rec && (
                <div className="flex items-center justify-center gap-1.5 bg-brand py-1.5 text-xs font-semibold text-white">
                  <PixelGlyph size={12} tone="onBrand" /> AI Recommended Pick
                </div>
              )}

              <div className="p-5">
                <div className="flex items-center gap-3">
                  <Avatar name={c.name} size={48} />
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-lg font-semibold text-ink">
                      {c.name}
                    </h3>
                    <p className="truncate text-sm text-muted">{c.company}</p>
                  </div>
                </div>

                {/* Overall AI score */}
                <div className="mt-4 flex items-center justify-between rounded-xl bg-ai px-4 py-3 ring-1 ring-inset ring-brand-100">
                  <span className="text-sm font-medium text-ai-ink">Overall AI score</span>
                  <span className="font-display text-2xl font-semibold text-ai-ink">{c.score}</span>
                </div>

                {/* Per-criterion team scores */}
                <div className="mt-5 space-y-3">
                  {SCORECARD.map((crit) => (
                    <div key={crit.key}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">{crit.label}</span>
                        <span className="font-semibold text-ink">{teamAvg(id, crit.key)}</span>
                      </div>
                      <div className="mt-1.5 flex gap-1">
                        {INTERVIEWERS.map((iv) => (
                          <div
                            key={iv.id}
                            className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2"
                            title={`${iv.name}: ${TEAM_SCORES[id][iv.id][crit.key]}/5`}
                          >
                            <div
                              className="h-full rounded-full bg-brand"
                              style={{ width: `${TEAM_SCORES[id][iv.id][crit.key] * 20}%` }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-[11px] text-slate-400">
                  Three bars = {INTERVIEWERS.map((i) => i.name.split(" ")[0]).join(", ")}
                </p>

                {/* AI synthesized summary */}
                <div className="mt-5 rounded-xl bg-surface-2 p-4">
                  <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ai-ink">
                    <PixelGlyph size={11} /> AI synthesis
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {twoSentences(c.summary)}
                  </p>
                </div>

                <Button
                  href="/background-checks"
                  full
                  size="md"
                  variant={rec ? "primary" : "ghost"}
                  className="mt-5"
                >
                  {rec && <Check size={16} />} Select {c.name.split(" ")[0]}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}

function twoSentences(text) {
  const parts = text.split(". ");
  return parts.slice(0, 2).join(". ") + (parts.length > 1 ? "." : "");
}
