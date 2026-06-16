import AppShell from "@/components/AppShell";
import { Card, Avatar, Button } from "@/components/ui";
import { Check } from "lucide-react";

const STAGES = ["Sourced", "AI Screened", "Shortlisted", "Interviewed", "Decision", "Offer Sent"];

export default function OfferPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <div className="flex flex-col items-center text-center">
          <div className="check-circle">
            <span className="check-mark" />
          </div>
          <h1 className="mt-7 font-display text-4xl font-semibold text-ink animate-fade-up">
            Offer Extended 🎉
          </h1>
          <p className="mt-3 max-w-md text-muted animate-fade-up">
            The offer is on its way to Adaeze. You filled this role in 18 days — 6 days faster than
            your average.
          </p>
        </div>

        {/* Offer card */}
        <Card className="mt-9 p-7 animate-fade-up">
          <div className="flex items-center gap-4">
            <Avatar name="Adaeze Obi" size={56} />
            <div>
              <h2 className="font-display text-xl font-semibold text-ink">Adaeze Obi</h2>
              <p className="text-sm text-muted">Senior Product Designer · Design</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Detail label="Offered salary" value="₦820,000 / mo" />
            <Detail label="Start date" value="July 7, 2026" />
            <Detail label="Employment" value="Full-time" />
          </div>
        </Card>

        {/* Completed stepper */}
        <div className="mt-7 animate-fade-up">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
            Pipeline complete
          </p>
          <div className="flex items-center">
            {STAGES.map((stage, i) => (
              <div key={stage} className="flex flex-1 items-center last:flex-none">
                <div className="flex flex-col items-center gap-1.5">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-white">
                    <Check size={16} />
                  </span>
                  <span className="whitespace-nowrap text-[11px] font-medium text-ink">{stage}</span>
                </div>
                {i < STAGES.length - 1 && (
                  <div className="mx-1 mb-5 h-0.5 flex-1 rounded-full bg-brand" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4 animate-fade-up">
          <Button href="/onboarding" size="lg">
            View Onboarding Checklist →
          </Button>
          <Button href="/dashboard" variant="ghost" size="lg">
            Back to Dashboard
          </Button>
        </div>
      </div>
    </AppShell>
  );
}

function Detail({ label, value }) {
  return (
    <div className="rounded-2xl bg-surface-2 p-4">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 font-display text-base font-semibold text-ink">{value}</p>
    </div>
  );
}
