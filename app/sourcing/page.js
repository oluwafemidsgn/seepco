"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import { Card, Button, PixelGlyph } from "@/components/ui";
import { Linkedin, Globe, Users, Briefcase, Building, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

const CHANNELS = [
  { id: "linkedin", name: "LinkedIn", icon: Linkedin, applicants: 21, on: true, hot: true },
  { id: "careers", name: "Company Careers Page", icon: Globe, applicants: 14, on: true },
  { id: "referrals", name: "Referrals", icon: Users, applicants: 9, on: true, hot: true },
  { id: "boards", name: "Job Boards", icon: Briefcase, applicants: 12, on: true },
  { id: "agency", name: "Recruitment Agency", icon: Building, applicants: 3, on: false },
];

export default function SourcingPage() {
  const router = useRouter();
  const [state, setState] = useState(
    Object.fromEntries(CHANNELS.map((c) => [c.id, c.on]))
  );
  const toggle = (id) => setState((s) => ({ ...s, [id]: !s[id] }));
  const total = CHANNELS.filter((c) => state[c.id]).reduce((a, c) => a + c.applicants, 0);

  return (
    <AppShell title="Sourcing Channels" back="/stages">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          Stage 3 · Sourcing
        </p>
        <h1 className="mt-0.5 font-display text-2xl font-semibold text-ink">
          Senior Product Designer
        </h1>
        <p className="mt-1 text-muted">{total} applicants from active channels</p>

        {/* AI tip chip */}
        <div className="mt-5 flex items-start gap-3 rounded-card bg-ai px-5 py-4 ring-1 ring-inset ring-brand-100">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white ring-1 ring-brand-100">
            <PixelGlyph size={15} />
          </span>
          <p className="text-sm text-ai-ink">
            <span className="font-semibold">AI suggests LinkedIn and Referrals</span> are performing
            best for this role type — they convert at 2× the rate of job boards.
          </p>
        </div>

        <div className="mt-5 space-y-3">
          {CHANNELS.map((c) => {
            const on = state[c.id];
            return (
              <Card key={c.id} className="flex items-center gap-4 p-5">
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${
                    on ? "bg-brand-50 text-brand" : "bg-surface-2 text-grey-400"
                  }`}
                >
                  <c.icon size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-base font-semibold text-ink">{c.name}</h3>
                    {c.hot && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand ring-1 ring-inset ring-brand-100">
                        <PixelGlyph size={9} /> Top source
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm text-muted">
                    {c.applicants} applicants from this source
                  </p>
                </div>
                <button
                  onClick={() => toggle(c.id)}
                  aria-pressed={on}
                  className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                    on ? "bg-brand" : "bg-grey-200"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-5 w-5 rounded-full bg-white ring-1 ring-black/5 transition-all ${
                      on ? "left-6" : "left-1"
                    }`}
                  />
                </button>
              </Card>
            );
          })}
        </div>

        <Button onClick={() => router.push("/jobs/shortlist")} size="lg" className="mt-6">
          View AI Shortlist <ArrowRight size={18} />
        </Button>
      </div>
    </AppShell>
  );
}
