import AppShell from "@/components/AppShell";
import { Card, Avatar, Button, AIBadge, PixelGlyph } from "@/components/ui";

export default function SettingsPage() {
  return (
    <AppShell title="Settings" back="/dashboard">
      <h1 className="font-display text-2xl font-semibold text-ink">Settings</h1>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {/* Profile */}
        <Card className="p-6">
          <h2 className="font-display text-lg font-semibold text-ink">Profile</h2>
          <div className="mt-5 flex items-center gap-4">
            <Avatar name="Tosin Adeyemi" size={64} />
            <div>
              <p className="font-semibold text-ink">Tosin Adeyemi</p>
              <p className="text-sm text-muted">Head of Design · tosin@seepco.io</p>
            </div>
          </div>
          <div className="mt-5 space-y-3">
            <Field label="Full name" value="Tosin Adeyemi" />
            <Field label="Email" value="tosin@seepco.io" />
            <Field label="Role" value="Head of Design" />
          </div>
          <Button variant="ghost" size="sm" className="mt-4">
            Save changes
          </Button>
        </Card>

        {/* AI preferences */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">AI preferences</h2>
            <AIBadge>Beta</AIBadge>
          </div>
          <div className="mt-5 space-y-3">
            <Toggle label="Auto-screen new applicants" desc="AI scores every applicant on arrival" on />
            <Toggle label="Generate scorecards" desc="Create a rubric for each new role" on />
            <Toggle label="Suggest shortlists" desc="Surface strong matches for review" on />
            <Toggle label="Email digests" desc="Daily summary of pipeline activity" />
          </div>
          <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-ai p-4 text-sm text-ai-ink ring-1 ring-inset ring-brand-100">
            <PixelGlyph size={15} className="mt-0.5" />
            AI features run on your workspace data only and never train shared models.
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function Field({ label, value }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-muted">{label}</span>
      <input
        defaultValue={value}
        className="w-full rounded-btn border-0 bg-surface-2 px-3.5 py-2.5 text-sm text-ink ring-1 ring-line outline-none focus:bg-surface focus:ring-1 focus:ring-brand-400"
      />
    </label>
  );
}

function Toggle({ label, desc, on }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-ink">{label}</p>
        <p className="text-xs text-muted">{desc}</p>
      </div>
      <span
        className={`flex h-6 w-11 shrink-0 items-center rounded-full px-0.5 transition-colors ${
          on ? "justify-end bg-brand" : "justify-start bg-grey-300"
        }`}
      >
        <span className="h-5 w-5 rounded-full bg-white ring-1 ring-black/5" />
      </span>
    </div>
  );
}
