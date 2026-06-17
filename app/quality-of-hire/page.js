"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import { Card, Avatar, Button, PixelGlyph } from "@/components/ui";
import { getCandidate } from "@/lib/data";
import { Star, CheckCircle2, CalendarDays, Check } from "lucide-react";

const c = getCandidate("adaeze-obi");
const RATING = 5;

function Stars({ value }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={22}
          className={n <= value ? "fill-amber-400 text-amber-400" : "text-slate-300"}
        />
      ))}
    </div>
  );
}

export default function QualityOfHirePage() {
  const [closed, setClosed] = useState(false);

  return (
    <AppShell title="Quality of Hire" back="/stages">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          Stage 11 · Post-Hire Review
        </p>

        {/* Hired candidate */}
        <Card className="mt-2 p-6">
          <div className="flex items-center gap-4">
            <Avatar name={c.name} size={56} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h1 className="font-display text-xl font-semibold text-ink">{c.name}</h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 size={12} /> Hired
                </span>
              </div>
              <p className="flex items-center gap-1.5 text-sm text-muted">
                {c.role} · <CalendarDays size={13} /> Started July 7, 2026
              </p>
            </div>
          </div>
        </Card>

        <div className="mt-5 space-y-4">
          {/* Probation review */}
          <Card className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              Probation Review Status
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                <CheckCircle2 size={15} /> On Track
              </span>
              <span className="text-sm text-muted">90-day milestone reached</span>
            </div>
          </Card>

          {/* New hire feedback */}
          <Card className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              New Hire Feedback
            </p>
            <div className="mt-3 flex items-center justify-between">
              <div>
                <Stars value={RATING} />
                <p className="mt-1.5 text-sm text-muted">
                  Onboarding satisfaction · self-reported
                </p>
              </div>
              <span className="font-display text-2xl font-semibold text-ink">{RATING}.0</span>
            </div>
          </Card>

          {/* Hiring quality score */}
          <Card className="bg-ai p-5 ring-brand-100">
            <div className="flex items-center gap-2 text-ai-ink">
              <PixelGlyph size={14} />
              <p className="text-xs font-semibold uppercase tracking-wide">Hiring Quality Score</p>
            </div>
            <div className="mt-3 flex items-center gap-4">
              <span className="font-display text-4xl font-semibold text-ai-ink">92</span>
              <p className="text-sm leading-relaxed text-slate-600">
                This hire matched <span className="font-semibold text-ink">4 of 5</span> scorecard
                criteria at the 90-day mark — outperforming the role benchmark.
              </p>
            </div>
          </Card>
        </div>

        {closed ? (
          <div className="mt-6 flex items-center gap-3 rounded-card bg-emerald-50 px-5 py-4 ring-1 ring-emerald-200 animate-fade-up">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-600 text-white">
              <Check size={18} />
            </span>
            <p className="text-sm font-semibold text-emerald-800">
              Requisition closed — the full hiring cycle is complete. 🎉
            </p>
          </div>
        ) : (
          <Button onClick={() => setClosed(true)} size="lg" className="mt-6">
            <Check size={18} /> Close Requisition
          </Button>
        )}
      </div>
    </AppShell>
  );
}
