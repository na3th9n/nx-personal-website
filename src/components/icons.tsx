// Inline SVG icons (no icon library). All decorative: aria-hidden.
const base = {
  "aria-hidden": true,
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
} as const;

export function PanelIcon({ open }: { open: boolean }) {
  return (
    <svg {...base} width={18} height={18} strokeWidth={1.6}>
      <rect x="3" y="4" width="18" height="16" rx="1" />
      <path d={open ? "M9 4v16M16 10l-2 2 2 2" : "M9 4v16M14 10l2 2-2 2"} />
    </svg>
  );
}

export function ChevronIcon({ dir }: { dir: "left" | "right" }) {
  return (
    <svg {...base} width={14} height={14} strokeWidth={2}>
      <path d={dir === "left" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
    </svg>
  );
}
