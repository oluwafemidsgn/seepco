"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppShell from "@/components/AppShell";
import { Card, AIBadge, Button, PixelGlyph } from "@/components/ui";
import { SCORECARD } from "@/lib/data";
import { Check, CircleDot } from "lucide-react";

const GENERATED = {
  title: "Senior Product Designer",
  summary:
    "We're looking for a Senior Product Designer to own the end-to-end design of our core financial products. You'll partner closely with product and engineering to turn complex problems into intuitive, beautiful experiences — and help mature our design system as we scale.",
  must: [
    "5+ years designing digital products, ideally in fintech or regulated industries",
    "Mastery of Figma, prototyping, and modern design-system practices",
    "Proven track record shipping B2B or B2C products at scale",
    "Strong portfolio demonstrating measurable product outcomes",
    "Excellent communication and cross-functional collaboration skills",
  ],
  nice: [
    "Experience contributing to or owning a design system",
    "Familiarity with front-end fundamentals (HTML/CSS)",
    "Mentorship or design-leadership experience",
  ],
  salary: "₦650,000 – ₦850,000 / month",
};

export default function NewRolePage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "Senior Product Designer",
    department: "Design",
    seniority: "Senior",
    notes:
      "Owns design for our payments product. Needs strong systems thinking, fintech context, and the ability to mentor juniors.",
  });
  const [state, setState] = useState("idle"); // idle | loading | done

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  function generate() {
    setState("loading");
    setTimeout(() => setState("done"), 1500);
  }

  return (
    <AppShell title="Create a New Role" back="/dashboard">
      <div className="grid gap-6 lg:grid-cols-[440px_1fr]">
        {/* Left — form */}
        <Card className="h-fit p-6">
          <h2 className="font-display text-lg font-semibold text-ink">Role details</h2>
          <p className="mt-1 text-sm text-muted">
            Give the basics and a rough description — AI handles the rest.
          </p>

          <div className="mt-6 space-y-4">
            <Field label="Job title">
              <input value={form.title} onChange={set("title")} className={inputCls} />
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Department">
                <select value={form.department} onChange={set("department")} className={inputCls}>
                  {["Design", "Engineering", "Product", "Marketing", "Operations"].map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </Field>
              <Field label="Seniority">
                <select value={form.seniority} onChange={set("seniority")} className={inputCls}>
                  {["Junior", "Mid", "Senior", "Lead", "Principal"].map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Describe what this person will do">
              <textarea
                value={form.notes}
                onChange={set("notes")}
                rows={5}
                placeholder="Rough notes are fine — bullet points, a sentence, anything."
                className={`${inputCls} resize-none leading-relaxed`}
              />
            </Field>

            <Button onClick={generate} full size="lg" className="mt-2">
              <PixelGlyph size={16} tone="onBrand" />
              {state === "loading" ? "Generating…" : "Generate with AI"}
            </Button>
          </div>
        </Card>

        {/* Right — AI output */}
        <div>
          {state === "idle" && <EmptyState />}
          {state === "loading" && <LoadingState />}
          {state === "done" && <Output router={router} />}
        </div>
      </div>
    </AppShell>
  );
}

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

function EmptyState() {
  return (
    <div className="flex h-full min-h-[480px] flex-col items-center justify-center rounded-card border-2 border-dashed border-line bg-surface/50 p-10 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ai ring-1 ring-inset ring-brand-100">
        <PixelGlyph size={26} />
      </span>
      <h3 className="mt-4 font-display text-lg font-semibold text-ink">
        AI will generate your job description here
      </h3>
      <p className="mt-1.5 max-w-sm text-sm text-muted">
        Fill in the details and hit “Generate with AI”. You'll get a full JD, requirements, salary
        band, and a scoring rubric.
      </p>
    </div>
  );
}

function LoadingState() {
  return (
    <Card className="min-h-[480px] p-8">
      <div className="flex items-center gap-2 text-ai-ink">
        <PixelGlyph size={16} className="animate-pulse" />
        <span className="text-sm font-semibold">AI is writing your job description…</span>
      </div>
      <div className="mt-8 space-y-3">
        {[90, 70, 80, 60, 75, 50, 85, 65].map((w, i) => (
          <div key={i} className="shimmer h-4 rounded-full" style={{ width: `${w}%` }} />
        ))}
      </div>
    </Card>
  );
}

function Output({ router }) {
  return (
    <Card className="animate-fade-up p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">{GENERATED.title}</h2>
          <p className="mt-1 text-sm text-muted">Design · Full-time · Lagos (Hybrid)</p>
        </div>
        <AIBadge />
      </div>

      <Section title="Role summary">
        <p className="text-sm leading-relaxed text-slate-600">{GENERATED.summary}</p>
      </Section>

      <div className="grid gap-6 sm:grid-cols-2">
        <Section title="Must-have requirements">
          <ul className="space-y-2">
            {GENERATED.must.map((m) => (
              <li key={m} className="flex gap-2 text-sm text-slate-600">
                <Check size={16} className="mt-0.5 shrink-0 text-brand" />
                {m}
              </li>
            ))}
          </ul>
        </Section>
        <Section title="Nice-to-have">
          <ul className="space-y-2">
            {GENERATED.nice.map((m) => (
              <li key={m} className="flex gap-2 text-sm text-slate-600">
                <CircleDot size={15} className="mt-0.5 shrink-0 text-slate-400" />
                {m}
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <Section title="Suggested salary band">
        <div className="flex items-center gap-3 rounded-xl bg-brand-50 px-4 py-3">
          <span className="font-display text-lg font-semibold text-brand">{GENERATED.salary}</span>
          <span className="text-xs text-muted">Based on 240+ comparable roles</span>
        </div>
      </Section>

      <Section title="Evaluation scorecard">
        <div className="overflow-hidden rounded-xl ring-1 ring-line">
          {SCORECARD.map((c, i) => (
            <div
              key={c.key}
              className={`flex items-center gap-4 px-4 py-3 ${
                i % 2 ? "bg-surface-2/40" : "bg-white"
              }`}
            >
              <span className="flex-1 text-sm font-medium text-ink">{c.label}</span>
              <div className="h-1.5 w-32 overflow-hidden rounded-full bg-surface-2">
                <div className="h-full rounded-full bg-brand" style={{ width: `${c.weight * 3.3}%` }} />
              </div>
              <span className="w-10 text-right text-sm font-semibold text-ink">{c.weight}%</span>
            </div>
          ))}
        </div>
      </Section>

      <div className="mt-7 flex flex-wrap gap-3">
        <Button onClick={() => router.push("/jobs/posted")} size="lg">
          Looks good — Post this Role
        </Button>
        <Button variant="ghost" size="lg" onClick={() => router.refresh()}>
          Regenerate
        </Button>
      </div>
    </Card>
  );
}

function Section({ title, children }) {
  return (
    <div className="mt-6">
      <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-muted">{title}</h3>
      {children}
    </div>
  );
}
