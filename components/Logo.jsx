import { PixelGlyph } from "./ui";

export function Logo({ size = 32, withText = true, light = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        className="grid place-items-center"
        style={{ width: size, height: size, borderRadius: size * 0.3, background: "var(--color-brand)" }}
      >
        <PixelGlyph size={size * 0.52} tone="onBrand" />
      </span>
      {withText && (
        <span
          className={`font-display text-xl font-semibold ${light ? "text-white" : "text-ink"}`}
        >
          Seepco HR
        </span>
      )}
    </div>
  );
}
