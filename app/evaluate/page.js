"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppShell from "@/components/AppShell";
import { Card, Avatar, Button } from "@/components/ui";
import { SCORECARD } from "@/lib/data";
import { Star } from "lucide-react";

export default function EvaluatePage() {
  const router = useRouter();
  const [ratings, setRatings] = useState({
    communication: 5,
    technical: 5,
    experience: 4,
    culture: 4,
    leadership: 4,
  });

  const avg = (
    Object.values(ratings).reduce((a, b) => a + b, 0) / SCORECARD.length
  ).toFixed(1);

  return (
    <AppShell title="Evaluate Candidate" back="/schedule">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <Card className="flex items-center justify-between p-5">
          <div className="flex items-center gap-3">
            <Avatar name="Adaeze Obi" size={48} />
            <div>
              <h1 className="font-display text-xl font-semibold text-ink">
                Evaluate Candidate — Adaeze Obi
              </h1>
              <p className="text-sm text-muted">Senior Product Designer · Video interview</p>
            </div>
          </div>
          <div className="hidden text-right sm:block">
            <p className="text-xs text-muted">Your average</p>
            <p className="font-display text-2xl font-semibold text-brand">{avg}</p>
          </div>
        </Card>

        <div className="mt-3 flex items-center gap-2 rounded-xl bg-surface-2 px-4 py-2.5 text-sm">
          <span className="text-muted">Scoring as:</span>
          <span className="flex items-center gap-2 font-medium text-ink">
            <Avatar name="Tosin Adeyemi" size={22} /> Tosin Adeyemi
          </span>
        </div>

        {/* Scoring form */}
        <Card className="mt-4 p-6">
          <div className="space-y-6">
            {SCORECARD.map((crit) => (
              <div key={crit.key}>
                <div className="flex items-center justify-between">
                  <label className="font-medium text-ink">{crit.label}</label>
                  <Stars
                    value={ratings[crit.key]}
                    onChange={(v) => setRatings({ ...ratings, [crit.key]: v })}
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder={`Notes on ${crit.label.toLowerCase()}…`}
                  className="mt-2.5 w-full resize-none rounded-btn border-0 bg-surface-2 px-3.5 py-2.5 text-sm text-ink ring-1 ring-line outline-none transition-colors focus:bg-surface focus:ring-1 focus:ring-brand-400"
                />
              </div>
            ))}
          </div>

          <Button onClick={() => router.push("/decision")} full size="lg" className="mt-7">
            Submit Evaluation
          </Button>
        </Card>
      </div>
    </AppShell>
  );
}

function Stars({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => {
        const active = n <= (hover || value);
        return (
          <button
            key={n}
            onMouseEnter={() => setHover(n)}
            onMouseLeave={() => setHover(0)}
            onClick={() => onChange(n)}
            className="transition-transform hover:scale-110"
            aria-label={`${n} star`}
          >
            <Star
              size={22}
              className={active ? "fill-amber-400 text-amber-400" : "text-slate-300"}
            />
          </button>
        );
      })}
    </div>
  );
}
