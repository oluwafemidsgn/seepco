"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppShell from "@/components/AppShell";
import { Card, Avatar, Button } from "@/components/ui";
import { getCandidate } from "@/lib/data";
import {
  Briefcase,
  Users,
  GraduationCap,
  ShieldCheck,
  Check,
  Loader,
  Clock,
  Send,
  ArrowRight,
} from "lucide-react";

const c = getCandidate("adaeze-obi");

const statusCls = {
  Cleared: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "In Progress": "bg-blue-50 text-blue-700 ring-blue-200",
  Pending: "bg-amber-50 text-amber-700 ring-amber-200",
};
const statusIcon = { Cleared: Check, "In Progress": Loader, Pending: Clock };

function StatusPill({ status }) {
  const Icon = statusIcon[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusCls[status]}`}
    >
      <Icon size={12} /> {status}
    </span>
  );
}

const CHECKS = [
  {
    id: "employment",
    name: "Employment History Verification",
    desc: "Confirming roles at Paystack and prior employers.",
    icon: Briefcase,
    status: "Cleared",
  },
  {
    id: "reference",
    name: "Reference Check",
    desc: "Two professional references requested.",
    icon: Users,
    status: "Pending",
    action: true,
  },
  {
    id: "credential",
    name: "Credential Check",
    desc: "Verifying degree and design certifications.",
    icon: GraduationCap,
    status: "In Progress",
  },
  {
    id: "compliance",
    name: "Right to Work / Compliance",
    desc: "Eligibility and statutory compliance review.",
    icon: ShieldCheck,
    status: "Cleared",
  },
];

export default function BackgroundChecksPage() {
  const router = useRouter();
  const [refSent, setRefSent] = useState(false);

  return (
    <AppShell title="Background Checks" back="/stages">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          Stage 8 · Reference & Background
        </p>
        <div className="mt-2 flex items-center gap-3">
          <Avatar name={c.name} size={46} />
          <div>
            <h1 className="font-display text-xl font-semibold text-ink">{c.name}</h1>
            <p className="text-sm text-muted">{c.role} · pre-offer verification</p>
          </div>
        </div>

        <Card className="mt-6 overflow-hidden">
          {CHECKS.map((item, i) => {
            const status =
              item.id === "reference" && refSent ? "In Progress" : item.status;
            return (
              <div
                key={item.id}
                className={`flex items-start gap-4 p-5 ${
                  i < CHECKS.length - 1 ? "border-b border-line/70" : ""
                }`}
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface-2 text-slate-500">
                  <item.icon size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-medium text-ink">{item.name}</h3>
                    <StatusPill status={status} />
                  </div>
                  <p className="mt-0.5 text-sm text-muted">{item.desc}</p>
                  {item.action && (
                    <div className="mt-3">
                      {refSent ? (
                        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                          <Check size={15} /> Reference request sent
                        </span>
                      ) : (
                        <Button variant="ghost" size="sm" onClick={() => setRefSent(true)}>
                          <Send size={15} /> Send Reference Request
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </Card>

        <Button onClick={() => router.push("/offer/extend")} size="lg" className="mt-6">
          Proceed to Offer <ArrowRight size={18} />
        </Button>
      </div>
    </AppShell>
  );
}
