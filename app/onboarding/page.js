"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppShell from "@/components/AppShell";
import { Card, Avatar, Button } from "@/components/ui";
import { getCandidate } from "@/lib/data";
import { Check, CalendarDays, ArrowRight } from "lucide-react";

const c = getCandidate("adaeze-obi");

const ownerCls = {
  HR: "bg-violet-50 text-violet-700",
  IT: "bg-blue-50 text-blue-700",
  Manager: "bg-amber-50 text-amber-700",
};

const SECTIONS = [
  {
    title: "Pre-boarding",
    items: [
      { label: "Contract Signed", owner: "HR", done: true },
      { label: "Welcome Email Sent", owner: "HR", done: true },
      { label: "Equipment Requested", owner: "IT", done: true },
    ],
  },
  {
    title: "Day One",
    items: [
      { label: "Access Provisioned", owner: "IT", done: false },
      { label: "Buddy Assigned", owner: "Manager", done: true },
      { label: "Orientation Scheduled", owner: "HR", done: false },
    ],
  },
  {
    title: "First 30 Days",
    items: [
      { label: "Training Assigned", owner: "Manager", done: false },
      { label: "Manager Check-in Scheduled", owner: "Manager", done: false },
    ],
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [state, setState] = useState(
    SECTIONS.flatMap((s) => s.items).reduce(
      (acc, it) => ({ ...acc, [it.label]: it.done }),
      {}
    )
  );
  const toggle = (label) => setState((s) => ({ ...s, [label]: !s[label] }));

  const all = Object.keys(state);
  const done = all.filter((k) => state[k]).length;

  return (
    <AppShell title="Onboarding" back="/stages">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          Stage 10 · Onboarding
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar name={c.name} size={46} />
            <div>
              <h1 className="font-display text-xl font-semibold text-ink">{c.name}</h1>
              <p className="flex items-center gap-1.5 text-sm text-muted">
                <CalendarDays size={14} /> Starts July 7, 2026
              </p>
            </div>
          </div>
          <span className="rounded-full bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand">
            {done}/{all.length} complete
          </span>
        </div>

        <div className="mt-6 space-y-5">
          {SECTIONS.map((section) => (
            <div key={section.title}>
              <h2 className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-muted">
                {section.title}
              </h2>
              <Card className="overflow-hidden">
                {section.items.map((it, i) => {
                  const checked = state[it.label];
                  return (
                    <button
                      key={it.label}
                      onClick={() => toggle(it.label)}
                      className={`flex w-full items-center gap-3 p-4 text-left transition-colors hover:bg-surface-2/50 ${
                        i < section.items.length - 1 ? "border-b border-line/70" : ""
                      }`}
                    >
                      <span
                        className={`grid h-5 w-5 shrink-0 place-items-center rounded-md transition-colors ${
                          checked ? "bg-brand text-white" : "ring-1 ring-line"
                        }`}
                      >
                        {checked && <Check size={13} />}
                      </span>
                      <span
                        className={`flex-1 text-sm font-medium ${
                          checked ? "text-muted line-through" : "text-ink"
                        }`}
                      >
                        {it.label}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${ownerCls[it.owner]}`}
                      >
                        {it.owner}
                      </span>
                    </button>
                  );
                })}
              </Card>
            </div>
          ))}
        </div>

        <Button onClick={() => router.push("/quality-of-hire")} size="lg" className="mt-6">
          Go to Post-Hire Review <ArrowRight size={18} />
        </Button>
      </div>
    </AppShell>
  );
}
