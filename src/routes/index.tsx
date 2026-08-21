import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Search, SlidersHorizontal, ShieldCheck, Truck, Banknote, X } from "lucide-react";
import { BRANDS, PRODUCTS, avgRating } from "@/data/products";
import { formatDZD } from "@/data/algeria";
import { ProductCard } from "@/components/ProductCard";
import { StarRating } from "@/components/StarRating";
import heroImage from "@/assets/phone-onyx.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nour Tech — Smartphones et accessoires en Algérie, paiement à la livraison" },
      {
        name: "description",
        content:
          "Achetez des smartphones et accessoires tech en Algérie : fiches techniques détaillées, comparateur, livraison Yalidine, Maystro et ZR Express, paiement à la livraison ou par carte CIB / Edahabia.",
      },
      { property: "og:title", content: "Nour Tech — Smartphones en Algérie, paiement à la livraison" },
      {
        property: "og:description",
        content: "Catalogue de smartphones avec comparateur, stock en temps réel et livraison dans les 69 wilayas.",
      },
    ],
  }),
  component: Home,
});

const PRICE_MAX = 160000;

function Home() {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);
  const [minRam, setMinRam] = useState(0);
  const [minBattery, setMinBattery] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const suggestions = useMemo(() => {
    if (query.trim().length < 1) return [];
    const q = query.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        Object.values(p.specs).some((s) => s.toLowerCase().includes(q)),
    ).slice(0, 5);
  }, [query]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (q && !`${p.brand} ${p.name} ${p.tagline} ${Object.values(p.specs).join(" ")}`.toLowerCase().includes(q))
        return false;
      if (brand && p.brand !== brand) return false;
      if (p.basePrice > maxPrice) return false;
      if (p.ramGb < minRam) return false;
      if (p.batteryMah < minBattery) return false;
      return true;
    });
  }, [query, brand, maxPrice, minRam, minBattery]);

  const hero = PRODUCTS[0]!;

  return (
    <div className="mx-auto max-w-7xl px-4 lg:px-8">
      <section className="pt-4 lg:pt-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
          <img
            src={heroImage}
            alt="Nova X9 Pro sur fond sombre"
            width={1600}
            height={800}
            className="aspect-[4/5] w-full object-cover sm:aspect-[16/9] lg:aspect-[21/9]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent lg:bg-gradient-to-r" />
          <div className="absolute inset-x-0 bottom-0 p-5 lg:inset-y-0 lg:right-auto lg:flex lg:max-w-xl lg:flex-col lg:justify-center lg:p-12">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">Nouveauté 2026</span>
            <h1 className="mt-1 text-2xl font-bold sm:text-3xl lg:text-5xl">{hero.name}</h1>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground lg:mt-3 lg:text-base">{hero.tagline}</p>
            <div className="mt-4 flex items-center gap-3 lg:mt-6">
              <Link
                to="/produit/$id"
                params={{ id: hero.id }}
                className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform active:scale-95 lg:px-7 lg:py-3"
              >
                Commander · {formatDZD(hero.basePrice)}
              </Link>
              <StarRating value={avgRating(hero)} />
            </div>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 lg:mt-6 lg:gap-4">
          {[
            { icon: Banknote, label: "Paiement à la livraison" },
            { icon: Truck, label: "69 wilayas livrées" },
            { icon: ShieldCheck, label: "Garantie 12 mois" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="surface-card flex flex-col items-center gap-1.5 p-3 text-center lg:flex-row lg:justify-center lg:gap-3 lg:p-5"
            >
              <Icon size={16} className="text-primary lg:size-5" />
              <span className="text-[10px] font-medium leading-tight text-muted-foreground lg:text-sm">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="py-3 lg:py-6">

        <div className="flex items-center gap-2">
          <div className="relative min-w-0 flex-1">
            <Search size={16} className="absolute left-3 top-3 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher : Nova, 12 Go, 5000 mAh…"
              className="h-11 w-full rounded-xl border border-border bg-card pl-9 pr-9 text-sm outline-none focus:border-primary"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Effacer"
                className="absolute right-2 top-2.5 grid size-6 place-items-center rounded-full text-muted-foreground"
              >
                <X size={14} />
              </button>
            )}
            {suggestions.length > 0 && query.length > 1 && (
              <div className="absolute inset-x-0 top-12 z-50 overflow-hidden rounded-xl border border-border bg-popover shadow-glow">
                {suggestions.map((s) => (
                  <Link
                    key={s.id}
                    to="/produit/$id"
                    params={{ id: s.id }}
                    onClick={() => setQuery("")}
                    className="flex items-center gap-3 px-3 py-2 hover:bg-accent"
                  >
                    <img src={s.image} alt="" width={40} height={40} loading="lazy" className="size-9 rounded-lg object-cover" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{s.name}</span>
                      <span className="block truncate text-[11px] text-muted-foreground">{s.tagline}</span>
                    </span>
                    <span className="shrink-0 text-xs font-semibold text-primary">{formatDZD(s.basePrice)}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            aria-label="Filtres"
            className={`grid size-11 shrink-0 place-items-center rounded-xl border ${
              showFilters ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
            }`}
          >
            <SlidersHorizontal size={16} />
          </button>
        </div>

        <div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar">
          <Chip active={brand === null} onClick={() => setBrand(null)} label="Toutes marques" />
          {BRANDS.map((b) => (
            <Chip key={b} active={brand === b} onClick={() => setBrand(b)} label={b} />
          ))}
        </div>

        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="surface-card mt-3 space-y-4 p-4"
          >
            <Range
              label="Prix maximum"
              value={maxPrice}
              min={10000}
              max={PRICE_MAX}
              step={5000}
              display={formatDZD(maxPrice)}
              onChange={setMaxPrice}
            />
            <Range label="RAM minimum" value={minRam} min={0} max={16} step={2} display={`${minRam} Go`} onChange={setMinRam} />
            <Range
              label="Batterie minimum"
              value={minBattery}
              min={0}
              max={6000}
              step={500}
              display={`${minBattery} mAh`}
              onChange={setMinBattery}
            />
          </motion.div>
        )}
      </section>

      <section className="px-4 pb-16">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-lg font-bold">Catalogue</h2>
          <span className="font-mono text-[11px] text-muted-foreground">{results.length} produits</span>
        </div>
        {results.length === 0 ? (
          <p className="surface-card p-6 text-center text-sm text-muted-foreground">
            Aucun produit ne correspond à vos filtres.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {results.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold ${
        active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground"
      }`}
    >
      {label}
    </button>
  );
}

function Range({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
        <span className="font-mono text-foreground">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full accent-[var(--primary)]"
      />
    </label>
  );
}
