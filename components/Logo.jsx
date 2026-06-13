export function Logo({ size = 32, withText = true, light = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <rect width="40" height="40" rx="11" fill="#0f65ef" />
        <path
          d="M12 27V13.5C12 12.7 12.7 12 13.5 12H20c3.6 0 6 2.2 6 5.4 0 2.3-1.3 4-3.4 4.8L26.6 27"
          stroke="#fff"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="27.5" cy="13.5" r="2.3" fill="#d0e1fd" />
      </svg>
      {withText && (
        <span
          className={`font-display text-xl font-semibold tracking-tight ${
            light ? "text-white" : "text-ink"
          }`}
        >
          Talenta
        </span>
      )}
    </div>
  );
}
