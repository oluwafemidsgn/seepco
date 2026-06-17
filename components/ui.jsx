import Link from "next/link";
import { initials, colorFor } from "@/lib/data";

/* ---- Pixel grid: the signature brand motif ----
   A 3×3 grid of small rounded squares stands in for AI/agent iconography
   (replaces the old Sparkles glitter). Re-colors automatically from the
   brand ramp, so the whole system re-skins from one accent. */
const PIXEL_PATTERN = [1, 2, 0, 2, 1, 1, 0, 1, 2]; // 1=brand, 2=light, 0=grey
const PIXEL_TONES = {
  brand: { 0: "var(--color-line)", 1: "var(--color-brand)", 2: "var(--color-brand-100)" },
  onBrand: { 0: "rgba(255,255,255,0.22)", 1: "#ffffff", 2: "rgba(255,255,255,0.55)" },
};

export function PixelGlyph({ size = 14, tone = "brand", className = "", style }) {
  const tones = PIXEL_TONES[tone] || PIXEL_TONES.brand;
  const gap = Math.max(1, size * 0.12);
  const cell = (size - gap * 2) / 3;
  return (
    <span
      className={`inline-grid shrink-0 align-middle ${className}`}
      style={{ width: size, height: size, gridTemplateColumns: `repeat(3, ${cell}px)`, gap, ...style }}
      aria-hidden="true"
    >
      {PIXEL_PATTERN.map((t, i) => (
        <span key={i} style={{ width: cell, height: cell, borderRadius: Math.max(1, cell * 0.22), background: tones[t] }} />
      ))}
    </span>
  );
}

/* Larger decorative grid that bleeds off a corner / edge. Deterministic
   pattern so it renders identically on server and client. */
export function PixelField({ rows = 6, cols = 6, cell = 13, gap = 9, tone = "brand", className = "", style }) {
  const tones = PIXEL_TONES[tone] || PIXEL_TONES.brand;
  const total = rows * cols;
  const cells = Array.from({ length: total }, (_, i) => {
    const r = (i * 7 + 3) % 5;
    return r === 0 ? 1 : r === 1 ? 2 : 0;
  });
  return (
    <div
      className={className}
      style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${cell}px)`, gap: `${gap}px`, ...style }}
      aria-hidden="true"
    >
      {cells.map((t, i) => (
        <span key={i} style={{ width: cell, height: cell, borderRadius: 2, background: tones[t] }} />
      ))}
    </div>
  );
}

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
      className={`inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand ring-1 ring-inset ring-brand-100 ${className}`}
    >
      <PixelGlyph size={12} />
      {children}
    </span>
  );
}

const statusStyles = {
  Sourcing: "bg-surface-2 text-grey-600 ring-line",
  Screening: "bg-brand-50 text-brand ring-brand-100",
  Interviewing: "bg-surface-2 text-grey-700 ring-line",
  Shortlisted: "bg-brand-50 text-brand ring-brand-100",
  Interview: "bg-surface-2 text-grey-700 ring-line",
  Offer: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Rejected: "bg-rose-50 text-rose-700 ring-rose-200",
  "AI Screened": "bg-brand-50 text-brand ring-brand-100",
};

export function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
        statusStyles[status] || "bg-surface-2 text-grey-600 ring-line"
      }`}
    >
      {status}
    </span>
  );
}

export function ScorePill({ score }) {
  const strong = score >= 85;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
        strong ? "bg-brand-50 text-brand ring-brand-100" : "bg-surface-2 text-grey-600 ring-line"
      }`}
    >
      <PixelGlyph size={11} />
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
    primary: "bg-brand text-white hover:bg-brand-600",
    ghost: "bg-surface text-ink ring-1 ring-inset ring-line hover:bg-surface-2",
    soft: "bg-brand-50 text-brand hover:bg-brand-100",
    dark: "bg-ink text-white hover:bg-grey-800",
  };
  const cls = `inline-flex items-center justify-center gap-2 rounded-btn font-semibold transition-colors ${sizes[size]} ${variants[variant]} ${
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
    <Tag className={`rounded-card bg-surface ring-1 ring-inset ring-line ${className}`}>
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
        <div className="h-full rounded-full bg-brand" style={{ width: `${value}%` }} />
      </div>
      {comment && <p className="mt-1.5 text-sm text-muted">{comment}</p>}
    </div>
  );
}
