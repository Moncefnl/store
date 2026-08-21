import { stockLevel } from "@/data/products";

export function StockBadge({ units }: { units: number }) {
  const level = stockLevel(units);
  const map = {
    in: { label: "En stock", cls: "bg-success/12 text-success border-success/25" },
    low: { label: `Stock faible · ${units}`, cls: "bg-warning/12 text-warning border-warning/25" },
    out: { label: "Rupture", cls: "bg-destructive/12 text-destructive border-destructive/25" },
  } as const;
  const s = map[level];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${s.cls}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {s.label}
    </span>
  );
}
