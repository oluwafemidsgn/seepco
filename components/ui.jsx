import Link from "next/link";
import { Sparkles } from "lucide-react";
import { initials, colorFor } from "@/lib/data";

export function Avatar({ name, size = 40 }) {
  return (
    <div
      className="grid place-items-center rounded-full font-semibold text-white shrink-0"
      style={{
        width: size,
        height: size,
        background: colorFor(name),
        fontSize: size * 0.36,
      }}
    >
      {initials(name)}
    </div>
  );
}

export function AIBadge({ children = "AI Generated", className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-ai px-3 py-1 text-xs font-semibold text-ai-ink ${className}`}
    >
      <Sparkles size={13} strokeWidth={2.5} />
      {children}
    </span>
  );
}

const statusStyles = {
  Sourcing: "bg-amber-50 text-amber-700 ring-amber-200",
  Screening: "bg-blue-50 text-blue-700 ring-blue-200",
  Interviewing: "bg-violet-50 text-violet-700 ring-violet-200",
  Shortlisted: "bg-blue-50 text-blue-700 ring-blue-200",
  Interview: "bg-violet-50 text-violet-700 ring-violet-200",
  Offer: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Rejected: "bg-rose-50 text-rose-700 ring-rose-200",
  "AI Screened": "bg-ai text-ai-ink ring-blue-200",
};

export function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
        statusStyles[status] || "bg-slate-100 text-slate-600 ring-slate-200"
      }`}
    >
      {status}
    </span>
  );
}

export function ScorePill({ score }) {
  const strong = score >= 85;
  const good = score >= 75 && score < 85;
  const grad = strong
    ? "from-emerald-500 to-brand"
    : good
    ? "from-brand to-sky-500"
    : "from-slate-400 to-slate-500";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-gradient-to-r ${grad} px-3 py-1 text-xs font-bold text-white shadow-sm`}
    >
      <Sparkles size={12} strokeWidth={2.5} />
      {score} Match
    </span>
  );
}

export function Button({ href, onClick, children, variant = "primary", size = "md", className = "", type, full }) {
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  };
  const variants = {
    primary: "bg-brand text-white hover:bg-brand-700 shadow-sm shadow-brand/30",
    ghost: "bg-white text-ink ring-1 ring-inset ring-line hover:bg-surface-2",
    soft: "bg-brand-50 text-brand hover:bg-blue-100",
    dark: "bg-ink text-white hover:bg-slate-800",
  };
  const cls = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors ${sizes[size]} ${variants[variant]} ${
    full ? "w-full" : ""
  } ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type || "button"} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

export function Card({ children, className = "", as: Tag = "div" }) {
  return (
    <Tag className={`rounded-card bg-surface shadow-sm ring-1 ring-line/70 ${className}`}>
      {children}
    </Tag>
  );
}

export function ScoreBar({ value, label, comment }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-ink">{label}</span>
        <span className="font-display font-semibold text-ink">{value}</span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface-2">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand to-sky-400"
          style={{ width: `${value}%` }}
        />
      </div>
      {comment && <p className="mt-1.5 text-sm text-muted">{comment}</p>}
    </div>
  );
}
