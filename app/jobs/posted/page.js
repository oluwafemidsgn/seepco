import AppShell from "@/components/AppShell";
import { Button } from "@/components/ui";
import { SCORECARD } from "@/lib/data";

export default function RolePostedPage() {
  return (
    <AppShell>
      <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
        <div className="check-circle">
          <span className="check-mark" />
        </div>

        <h1 className="mt-8 font-display text-4xl font-semibold text-ink animate-fade-up">
          Your role is live.
        </h1>
        <p className="mt-3 max-w-md text-muted animate-fade-up">
          AI is already sourcing and will begin screening applicants the moment they apply.
        </p>

        <div className="mt-8 grid w-full max-w-md grid-cols-3 gap-3 animate-fade-up">
          <Meta label="Role" value="Senior Product Designer" />
          <Meta label="Department" value="Design" />
          <Meta label="Scorecard" value={`${SCORECARD.length} criteria`} />
        </div>

        <div className="mt-9 flex flex-wrap justify-center gap-3 animate-fade-up">
          <Button href="/jobs" size="lg">
            View Role Dashboard
          </Button>
          <Button href="/jobs/new" variant="ghost" size="lg">
            Post Another Role
          </Button>
        </div>
      </div>
    </AppShell>
  );
}

function Meta({ label, value }) {
  return (
    <div className="rounded-2xl bg-surface px-3 py-4 ring-1 ring-inset ring-line">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 text-sm font-semibold leading-snug text-ink">{value}</p>
    </div>
  );
}
