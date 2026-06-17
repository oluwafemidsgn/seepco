"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";
import { Card, Avatar, Button, AIBadge } from "@/components/ui";
import { getCandidate } from "@/lib/data";
import { Send, Save, Check, Eye, ArrowRight } from "lucide-react";

const c = getCandidate("adaeze-obi");

const inputCls =
  "w-full rounded-btn border-0 bg-surface-2 px-4 py-2.5 text-sm text-ink ring-1 ring-line outline-none transition-colors focus:bg-surface focus:ring-1 focus:ring-brand-400";

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-2 text-sm font-medium text-ink">
        {label}
        {hint && <span className="text-xs font-normal text-muted">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

const TIMELINE = [
  { label: "Sent", icon: Send, done: true, when: "Just now" },
  { label: "Viewed", icon: Eye, done: false, when: "Awaiting" },
  { label: "Accepted / Declined", icon: Check, done: false, when: "—" },
];

export default function ExtendOfferPage() {
  const [form, setForm] = useState({
    salary: "₦820,000 / month",
    start: "2026-07-07",
    type: "Full-time",
    equity: "10% annual performance bonus",
  });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <AppShell title="Extend Offer" back="/stages">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          Stage 9 · Offer & Negotiation
        </p>
        <div className="mt-2 flex items-center gap-3">
          <Avatar name={c.name} size={46} />
          <div>
            <h1 className="font-display text-xl font-semibold text-ink">{c.name}</h1>
            <p className="text-sm text-muted">{c.role} · Design</p>
          </div>
        </div>

        {sent ? (
          /* Offer sent status */
          <Card className="mt-6 p-7 animate-fade-up">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
                <Send size={20} />
              </span>
              <div>
                <h2 className="font-display text-lg font-semibold text-ink">
                  Offer Sent — Awaiting Response
                </h2>
                <p className="text-sm text-muted">Sent to {c.email}</p>
              </div>
            </div>

            <div className="mt-7 flex items-center">
              {TIMELINE.map((step, i) => (
                <div key={step.label} className="flex flex-1 items-center last:flex-none">
                  <div className="flex flex-col items-center gap-1.5 text-center">
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-full ${
                        step.done ? "bg-brand text-white" : "bg-surface-2 text-slate-400 ring-1 ring-line"
                      }`}
                    >
                      <step.icon size={16} />
                    </span>
                    <span
                      className={`whitespace-nowrap text-[11px] font-medium ${
                        step.done ? "text-ink" : "text-muted"
                      }`}
                    >
                      {step.label}
                    </span>
                    <span className="text-[10px] text-slate-400">{step.when}</span>
                  </div>
                  {i < TIMELINE.length - 1 && (
                    <div
                      className={`mx-1 mb-9 h-0.5 flex-1 rounded-full ${
                        step.done ? "bg-brand" : "bg-surface-2"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/offer" size="lg">
                View Confirmation <ArrowRight size={18} />
              </Button>
              <Button variant="ghost" size="lg" onClick={() => setSent(false)}>
                Edit Offer
              </Button>
            </div>
          </Card>
        ) : (
          <>
            <Card className="mt-6 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Offered salary">
                  <input value={form.salary} onChange={set("salary")} className={inputCls} />
                </Field>
                <Field label="Start date">
                  <input type="date" value={form.start} onChange={set("start")} className={inputCls} />
                </Field>
                <Field label="Contract type">
                  <select value={form.type} onChange={set("type")} className={inputCls}>
                    {["Full-time", "Contract", "Part-time"].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Equity / Bonus" hint="optional">
                  <input value={form.equity} onChange={set("equity")} className={inputCls} />
                </Field>
              </div>
            </Card>

            {/* Offer letter preview */}
            <div className="mt-5">
              <div className="mb-2.5 flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Offer letter preview
                </h3>
                <AIBadge>AI drafted</AIBadge>
              </div>
              <Card className="bg-surface-2/40 p-7">
                <div className="space-y-3 text-sm leading-relaxed text-slate-600">
                  <p>Dear {c.name},</p>
                  <p>
                    We are delighted to offer you the role of{" "}
                    <span className="font-semibold text-ink">{c.role}</span> at Seepco HR. This is a{" "}
                    {form.type.toLowerCase()} position based in Lagos (Hybrid).
                  </p>
                  <p>
                    Your starting compensation will be{" "}
                    <span className="font-semibold text-ink">{form.salary}</span>, with{" "}
                    {form.equity}. We'd love for you to join us on{" "}
                    <span className="font-semibold text-ink">
                      {new Date(form.start).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                    .
                  </p>
                  <p>
                    We were thoroughly impressed throughout the process and can't wait to see the
                    impact you'll make on our product team.
                  </p>
                  <p className="text-ink">
                    Warm regards,
                    <br />
                    Tosin Adeyemi · Head of Design
                  </p>
                </div>
              </Card>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={() => setSent(true)} size="lg">
                <Send size={17} /> Send Offer
              </Button>
              <Button variant="ghost" size="lg">
                <Save size={17} /> Save Draft
              </Button>
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
