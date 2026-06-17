"use client";

import { use, useState } from "react";
import AppShell from "@/components/AppShell";
import { Card, Avatar, AIBadge, Button, ScoreBar, ScorePill, PixelGlyph } from "@/components/ui";
import { getCandidate, SCORECARD } from "@/lib/data";
import { MapPin, Mail, Building2, CalendarPlus, Briefcase } from "lucide-react";

const TABS = ["AI Assessment", "Overview", "CV Summary", "Notes"];

export default function CandidateProfile({ params }) {
  const { id } = use(params);
  const c = getCandidate(id);
  const [tab, setTab] = useState("AI Assessment");
  const [stage, setStage] = useState(c.stage);

  return (
    <AppShell title="Candidate Profile" back="/jobs/shortlist">
      <div className="grid gap-6 lg:grid-cols-[300px_1fr_280px]">
        {/* Left — identity */}
        <Card className="h-fit p-6 text-center">
          <div className="flex justify-center">
            <Avatar name={c.name} size={88} />
          </div>
          <h2 className="mt-4 font-display text-xl font-semibold text-ink">{c.name}</h2>
          <p className="text-sm text-muted">{c.role}</p>
          <div className="mt-3 flex justify-center">
            <ScorePill score={c.score} />
          </div>

          <div className="mt-6 space-y-2.5 text-left text-sm text-slate-600">
            <Info icon={Building2}>{c.company}</Info>
            <Info icon={MapPin}>{c.location}</Info>
            <Info icon={Mail}>{c.email}</Info>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-1.5">
            {c.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-medium text-slate-600"
              >
                {t}
              </span>
            ))}
          </div>
        </Card>

        {/* Center — tabbed content */}
        <Card className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    tab === t ? "bg-brand-50 text-brand" : "text-muted hover:text-ink"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <AIBadge>AI Assessed</AIBadge>
          </div>

          <div className="mt-6">
            {tab === "AI Assessment" && <AIAssessment c={c} />}
            {tab === "Overview" && <Overview c={c} />}
            {tab === "CV Summary" && <CVSummary c={c} />}
            {tab === "Notes" && <Notes c={c} />}
          </div>
        </Card>

        {/* Right — action panel */}
        <Card className="h-fit p-5">
          <h3 className="font-display text-base font-semibold text-ink">Actions</h3>

          <label className="mt-4 block text-xs font-medium text-muted">Stage</label>
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            className="mt-1.5 w-full rounded-btn border-0 bg-surface-2 px-3 py-2.5 text-sm font-medium text-ink ring-1 ring-line outline-none focus:bg-surface focus:ring-1 focus:ring-brand-400"
          >
            {["Shortlisted", "Interview", "Offer", "Rejected"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <Button href="/schedule" full size="md" className="mt-4">
            <CalendarPlus size={17} /> Schedule Interview
          </Button>

          <label className="mt-5 block text-xs font-medium text-muted">Add a note</label>
          <textarea
            rows={3}
            placeholder="Share your impressions with the team…"
            className="mt-1.5 w-full resize-none rounded-btn border-0 bg-surface-2 px-3 py-2.5 text-sm text-ink ring-1 ring-line outline-none focus:bg-surface focus:ring-1 focus:ring-brand-400"
          />
          <Button variant="ghost" full size="sm" className="mt-2">
            Save note
          </Button>
        </Card>
      </div>
    </AppShell>
  );
}

function Info({ icon: Icon, children }) {
  return (
    <p className="flex items-center gap-2.5">
      <Icon size={16} className="shrink-0 text-slate-400" />
      <span className="truncate">{children}</span>
    </p>
  );
}

function AIAssessment({ c }) {
  return (
    <div>
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-wide text-muted">
        Scorecard breakdown
      </h3>
      <div className="space-y-4">
        {SCORECARD.map((crit) => (
          <ScoreBar
            key={crit.key}
            label={crit.label}
            value={c.scores[crit.key]}
            comment={c.comments[crit.key]}
          />
        ))}
      </div>

      <div className="mt-7 rounded-2xl bg-ai p-5 ring-1 ring-inset ring-brand-100">
        <div className="flex items-center gap-2 text-ai-ink">
          <PixelGlyph size={15} />
          <span className="text-sm font-semibold">AI recommendation</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{c.summary}</p>
      </div>
    </div>
  );
}

function Overview({ c }) {
  return (
    <div className="space-y-4 text-sm leading-relaxed text-slate-600">
      <p>
        <span className="font-semibold text-ink">{c.name}</span> is currently a {c.role} at{" "}
        {c.company}, based in {c.location}. They were sourced through Seepco HR's applicant pool and
        automatically screened against the Senior Product Designer scorecard.
      </p>
      <div className="grid grid-cols-2 gap-3">
        <Fact icon={Briefcase} label="Current role" value={c.role} />
        <Fact icon={Building2} label="Company" value={c.company} />
        <Fact icon={MapPin} label="Location" value={c.location} />
        <Fact icon={PixelGlyph} label="AI match" value={`${c.score} / 100`} />
      </div>
    </div>
  );
}

function Fact({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl bg-surface-2 p-3.5">
      <Icon size={16} className="text-slate-400" />
      <p className="mt-1.5 text-xs text-muted">{label}</p>
      <p className="text-sm font-semibold text-ink">{value}</p>
    </div>
  );
}

function CVSummary({ c }) {
  return (
    <div className="space-y-4 text-sm leading-relaxed text-slate-600">
      <p className="rounded-xl bg-ai px-4 py-3 text-ai-ink ring-1 ring-inset ring-brand-100">
        <PixelGlyph size={13} className="mr-1.5" />
        AI-summarised from a 3-page CV.
      </p>
      <div>
        <h4 className="font-semibold text-ink">Experience</h4>
        <p className="mt-1">
          {c.role} at {c.company}, leading design for core product surfaces. Previously held product
          design roles across fintech and B2B SaaS.
        </p>
      </div>
      <div>
        <h4 className="font-semibold text-ink">Key skills</h4>
        <p className="mt-1">{c.tags.join(", ")}</p>
      </div>
      <div>
        <h4 className="font-semibold text-ink">Highlights</h4>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          <li>Owned and scaled a multi-product design system.</li>
          <li>Shipped flows used by hundreds of thousands of users.</li>
          <li>Partnered cross-functionally with product and engineering.</li>
        </ul>
      </div>
    </div>
  );
}

function Notes({ c }) {
  const notes = c.notes || [];
  return (
    <div className="space-y-3">
      {notes.length === 0 && (
        <p className="rounded-xl bg-surface-2 px-4 py-6 text-center text-sm text-muted">
          No notes yet. Add the first one from the panel on the right.
        </p>
      )}
      {notes.map((n, i) => (
        <div key={i} className="rounded-xl bg-surface-2 p-4">
          <p className="text-sm text-slate-700">{n.text}</p>
          <p className="mt-2 text-xs font-medium text-muted">— {n.author}</p>
        </div>
      ))}
    </div>
  );
}
