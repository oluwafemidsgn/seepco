import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Button, PixelGlyph, PixelField } from "@/components/ui";

export default function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      {/* Form side */}
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[380px] animate-fade-up">
          <div className="flex justify-center">
            <Logo size={40} />
          </div>

          <div className="mt-10 text-center">
            <h1 className="font-display text-3xl font-semibold text-ink">Welcome back</h1>
            <p className="mt-2 text-sm text-muted">Sign in to your recruitment workspace</p>
          </div>

          <form className="mt-8 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink">Email</label>
              <input
                type="email"
                defaultValue="tosin@seepco.io"
                className="w-full rounded-btn border-0 bg-surface-2 px-4 py-3 text-sm text-ink ring-1 ring-line outline-none transition-colors placeholder:text-slate-400 focus:bg-surface focus:ring-1 focus:ring-brand-400"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-sm font-medium text-ink">Password</label>
                <Link href="/dashboard" className="text-xs font-medium text-brand hover:underline">
                  Forgot password?
                </Link>
              </div>
              <input
                type="password"
                defaultValue="password"
                className="w-full rounded-btn border-0 bg-surface-2 px-4 py-3 text-sm text-ink ring-1 ring-line outline-none transition-colors focus:bg-surface focus:ring-1 focus:ring-brand-400"
                placeholder="••••••••"
              />
            </div>

            <Button href="/dashboard" size="lg" full className="mt-2">
              Sign in
            </Button>
          </form>

          <p className="mt-8 text-center text-xs text-muted">
            New to Seepco HR?{" "}
            <Link href="/dashboard" className="font-medium text-brand hover:underline">
              Request access
            </Link>
          </p>
        </div>
      </div>

      {/* Brand side */}
      <div className="relative hidden overflow-hidden bg-brand lg:block">
        <PixelField
          tone="onBrand"
          rows={6}
          cols={6}
          cell={15}
          gap={11}
          className="absolute -right-6 -top-6 opacity-90"
        />
        <PixelField
          tone="onBrand"
          rows={5}
          cols={5}
          cell={13}
          gap={10}
          className="absolute -bottom-4 -left-4 opacity-70"
        />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur">
            <PixelGlyph size={13} tone="onBrand" /> AI-Powered Hiring
          </span>
          <div>
            <h2 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight">
              From job brief to signed offer — guided by AI at every step.
            </h2>
            <p className="mt-5 max-w-md text-white/80">
              Seepco HR writes your job descriptions, screens every applicant, ranks your shortlist,
              and helps your team decide together.
            </p>
            <div className="mt-8 flex gap-8">
              <Stat value="47" label="Applicants screened in minutes" />
              <Stat value="18d" label="Average time to hire" />
              <Stat value="3×" label="Faster shortlisting" />
            </div>
          </div>
          <p className="text-sm text-white/60">© 2026 Seepco HR. Proof of concept.</p>
        </div>
      </div>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <p className="font-display text-3xl font-semibold">{value}</p>
      <p className="mt-1 max-w-[120px] text-xs text-white/70">{label}</p>
    </div>
  );
}
