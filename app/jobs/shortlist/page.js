"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import { Card, Avatar, ScorePill, Button, AIBadge } from "@/components/ui";
import { CANDIDATES } from "@/lib/data";
import { ArrowRight, Sparkles } from "lucide-react";

const FILTERS = ["All", "Strong Match", "Good Match", "Possible"];

export default function ShortlistPage() {
  const [filter, setFilter] = useState("All");
  const list =
    filter === "All" ? CANDIDATES : CANDIDATES.filter((c) => c.band === filter);

  return (
    <AppShell title="AI Shortlist" back="/jobs">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-display text-2xl font-semibold text-ink">
              AI Shortlist — Senior Product Designer
            </h1>
            <AIBadge>AI Ranked</AIBadge>
          </div>
          <p className="mt-1 text-sm text-muted">47 screened · 12 shortlisted</p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const count =
            f === "All" ? CANDIDATES.length : CANDIDATES.filter((c) => c.band === f).length;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                filter === f
                  ? "bg-ink text-white"
                  : "bg-surface text-muted ring-1 ring-line hover:text-ink"
              }`}
            >
              {f}
              <span className={`ml-1.5 ${filter === f ? "text-white/60" : "text-slate-400"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Candidate list */}
      <div className="mt-5 space-y-3">
        {list.map((c) => (
          <Card key={c.id} className="p-5 transition-shadow hover:shadow-md">
            <div className="flex flex-wrap items-start gap-4">
              <Avatar name={c.name} size={52} />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display text-lg font-semibold text-ink">{c.name}</h3>
                  <ScorePill score={c.score} />
                </div>
                <p className="text-sm text-muted">
                  {c.role} · {c.company}
                </p>

                <p className="mt-2.5 flex items-start gap-1.5 text-sm text-slate-600">
                  <Sparkles size={15} className="mt-0.5 shrink-0 text-ai-ink" />
                  {c.reason}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-medium text-slate-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 gap-2 max-sm:w-full">
                <Button href={`/candidates/${c.id}`} variant="ghost" size="sm">
                  View Profile
                </Button>
                <Button href="/schedule" size="sm">
                  Move to Interview <ArrowRight size={15} />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
