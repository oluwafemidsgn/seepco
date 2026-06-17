"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppShell from "@/components/AppShell";
import { Card, Button } from "@/components/ui";
import { Clock, Send, Check, ArrowRight } from "lucide-react";

const inputCls =
  "w-full rounded-btn border-0 bg-surface-2 px-4 py-2.5 text-sm text-ink ring-1 ring-line outline-none transition-colors focus:bg-surface focus:ring-1 focus:ring-brand-400";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      {children}
    </label>
  );
}

export default function NewRequisitionPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    department: "Design",
    title: "Senior Product Designer",
    reason: "New Headcount",
    start: "2026-07-07",
    budget: "₦650,000 – ₦850,000 / month",
    notes:
      "Backfill not required — this is net-new headcount to support our payments roadmap for H2.",
  });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  if (sent) {
    return (
      <AppShell title="New Requisition" back="/stages">
        <div className="mx-auto max-w-xl">
          <Card className="p-8 text-center animate-fade-up">
            <div className="flex justify-center">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
                <Check size={28} />
              </span>
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold text-ink">
              Requisition sent for approval
            </h2>
            <p className="mt-2 text-sm text-muted">
              Routed to{" "}
              <span className="font-semibold text-ink">Kemi Salami</span> (Engineering Lead) for
              sign-off. You'll be notified once it's approved.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-left">
              <div className="rounded-2xl bg-surface-2 p-4">
                <p className="text-xs text-muted">Role</p>
                <p className="mt-1 text-sm font-semibold text-ink">{form.title}</p>
              </div>
              <div className="rounded-2xl bg-surface-2 p-4">
                <p className="text-xs text-muted">Reason</p>
                <p className="mt-1 text-sm font-semibold text-ink">{form.reason}</p>
              </div>
            </div>
            <Button onClick={() => router.push("/jobs/new")} size="lg" className="mt-7">
              Define the Role with AI <ArrowRight size={18} />
            </Button>
          </Card>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title="New Requisition" back="/stages">
      <div className="mx-auto max-w-xl">
        {/* Status row */}
        <div className="flex items-center justify-between rounded-card bg-surface px-5 py-4 ring-1 ring-inset ring-line">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              Stage 1 · Workforce Planning
            </p>
            <h1 className="mt-0.5 font-display text-xl font-semibold text-ink">
              Open a Requisition
            </h1>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 ring-1 ring-inset ring-amber-200">
            <Clock size={13} /> Pending Approval
          </span>
        </div>

        <Card className="mt-5 p-6">
          <div className="space-y-4">
            <Field label="Department">
              <select value={form.department} onChange={set("department")} className={inputCls}>
                {["Design", "Engineering", "Product", "Marketing", "Operations"].map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </Field>

            <Field label="Role title">
              <input value={form.title} onChange={set("title")} className={inputCls} />
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Reason for hire">
                <select value={form.reason} onChange={set("reason")} className={inputCls}>
                  {["New Headcount", "Backfill", "Contractor to Perm"].map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </Field>
              <Field label="Estimated start date">
                <input type="date" value={form.start} onChange={set("start")} className={inputCls} />
              </Field>
            </div>

            <Field label="Budget range">
              <input value={form.budget} onChange={set("budget")} className={inputCls} />
            </Field>

            <Field label="Notes">
              <textarea
                value={form.notes}
                onChange={set("notes")}
                rows={4}
                placeholder="Context for the approver — headcount justification, urgency, etc."
                className={`${inputCls} resize-none leading-relaxed`}
              />
            </Field>

            <Button onClick={() => setSent(true)} full size="lg" className="mt-2">
              <Send size={17} /> Submit for Approval
            </Button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
