import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, X } from "lucide-react";
import { PRODUCTS, avgRating, getProduct, totalStock, type Product } from "@/data/products";
import { formatDZD } from "@/data/algeria";
import { useStore } from "@/lib/store";
import { StarRating } from "@/components/StarRating";
import { StockBadge } from "@/components/StockBadge";

export const Route = createFileRoute("/comparateur")({
  head: () => ({
    meta: [
      { title: "Comparateur de smartphones — Nour Tech Algérie" },
      {
        name: "description",
        content:
          "Comparez les smartphones côte à côte : prix en DA, processeur, RAM, stockage, caméra, batterie et charge rapide.",
      },
      { property: "og:title", content: "Comparateur de smartphones — Nour Tech" },
      { property: "og:description", content: "Comparaison technique côte à côte : specs, prix, batterie et caméra." },
    ],
  }),
  component: ComparePage,
});

const ROWS: { label: string; get: (p: Product) => string }[] = [
  { label: "Prix", get: (p) => formatDZD(p.basePrice) },
  { label: "Processeur", get: (p) => p.specs.processor },
  { label: "RAM", get: (p) => p.specs.ram },
  { label: "Stockage", get: (p) => p.specs.storage },
  { label: "Écran", get: (p) => p.specs.display },
  { label: "Caméra principale", get: (p) => p.specs.mainCamera },
  { label: "Caméra selfie", get: (p) => p.specs.selfieCamera },
  { label: "Batterie", get: (p) => p.specs.battery },
  { label: "Charge", get: (p) => p.specs.charging },
  { label: "Réseau", get: (p) => p.specs.network },
  { label: "Poids", get: (p) => p.specs.weight },
];

function ComparePage() {
  const { compare, toggleCompare, clearCompare } = useStore();
  const selected = compare.map(getProduct).filter(Boolean) as Product[];
  const rest = PRODUCTS.filter((p) => !compare.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <h1 className="truncate text-xl font-bold">Comparateur</h1>
        {selected.length > 0 && (
          <button onClick={clearCompare} className="shrink-0 text-xs font-semibold text-muted-foreground underline">
            Tout effacer
          </button>
        )}
      </div>
      <p className="mt-1 text-sm text-muted-foreground">Sélectionnez 2 produits ou plus pour comparer les fiches techniques.</p>

      {selected.length === 0 ? (
        <p className="surface-card mt-5 p-6 text-center text-sm text-muted-foreground">
          Aucun produit sélectionné. Ajoutez-en depuis le catalogue.
        </p>
      ) : (
        <div className="mt-5 overflow-x-auto no-scrollbar">
          <table className="w-full min-w-[520px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-border">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 w-28 bg-elevated p-3 text-left text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Critère
                </th>
                {selected.map((p) => (
                  <th key={p.id} className="min-w-[150px] border-l border-border bg-card p-3 text-left align-top">
                    <div className="flex items-start justify-between gap-2">
                      <Link to="/produit/$id" params={{ id: p.id }} className="min-w-0">
                        <img src={p.image} alt="" width={80} height={80} loading="lazy" className="mb-2 size-14 rounded-lg object-cover" />
                        <span className="block truncate text-sm font-semibold">{p.name}</span>
                      </Link>
                      <button onClick={() => toggleCompare(p.id)} aria-label="Retirer" className="text-muted-foreground">
                        <X size={14} />
                      </button>
                    </div>
                    <div className="mt-2 flex flex-col gap-1.5">
                      <StarRating value={avgRating(p)} size={12} />
                      <StockBadge units={totalStock(p)} />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-xs">
              {ROWS.map((row) => (
                <tr key={row.label}>
                  <td className="sticky left-0 z-10 border-t border-border bg-elevated p-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {row.label}
                  </td>
                  {selected.map((p) => (
                    <td key={p.id} className="border-l border-t border-border bg-card p-3 align-top">
                      {row.get(p)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {rest.length > 0 && (
        <>
          <h2 className="mt-8 text-sm font-bold uppercase tracking-wider text-muted-foreground">Ajouter au comparateur</h2>
          <div className="mt-3 flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {rest.map((p) => (
              <button
                key={p.id}
                onClick={() => toggleCompare(p.id)}
                className="surface-card flex w-36 shrink-0 flex-col gap-2 p-3 text-left"
              >
                <img src={p.image} alt="" width={200} height={200} loading="lazy" className="aspect-square w-full rounded-lg object-cover" />
                <span className="truncate text-xs font-semibold">{p.name}</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
                  <Plus size={12} /> Comparer
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
