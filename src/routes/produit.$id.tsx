import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Check, GitCompareArrows, Play, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { toast } from "sonner";
import { avgRating, getProduct, loyaltyPoints, stockLevel } from "@/data/products";
import { formatDZD } from "@/data/algeria";
import { StarRating } from "@/components/StarRating";
import { StockBadge } from "@/components/StockBadge";
import { ReturnPolicy } from "@/components/ReturnPolicy";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/produit/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Produit indisponible — Nour Tech" }, { name: "robots", content: "noindex" }] };
    }
    const p = loaderData.product;
    const title = `${p.name} — ${formatDZD(p.basePrice)} en Algérie | Nour Tech`;
    const description = `${p.name} : ${p.specs.processor}, ${p.specs.ram}, ${p.specs.mainCamera}, ${p.specs.battery}. Paiement à la livraison dans les 69 wilayas.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { addToCart, compare, toggleCompare } = useStore();
  const [variantId, setVariantId] = useState(product.variants[0]!.id);
  const variant = product.variants.find((v) => v.id === variantId)!;
  const out = stockLevel(variant.stock) === "out";
  const colors = Array.from(new Set(product.variants.map((v) => v.color)));

  return (
    <div className="mx-auto max-w-7xl pb-16">
      <div className="px-4 pt-4">
        <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
          <ArrowLeft size={14} /> Retour au catalogue
        </Link>
      </div>

      <div className="mt-3 px-4">
        <div className="overflow-hidden rounded-3xl border border-border bg-card">
          <img src={product.image} alt={product.name} width={800} height={800} className="aspect-square w-full object-cover" />
        </div>
      </div>

      <section className="px-4 pt-4">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">{product.brand}</span>
          <StockBadge units={variant.stock} />
        </div>
        <h1 className="mt-1 text-2xl font-bold">{product.name}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{product.tagline}</p>
        <div className="mt-2 flex items-center gap-2">
          <StarRating value={avgRating(product)} />
          <span className="text-xs text-muted-foreground">{avgRating(product).toFixed(1)} · {product.reviews.length} avis</span>
        </div>

        <div className="mt-4 flex items-baseline gap-3">
          <span className="font-display text-3xl font-bold text-primary">{formatDZD(variant.price)}</span>
          {product.oldPrice ? (
            <span className="text-sm text-muted-foreground line-through">{formatDZD(product.oldPrice)}</span>
          ) : null}
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Vous gagnez <strong className="text-foreground">{loyaltyPoints(variant.price)} points fidélité</strong> sur cette commande.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Couleur</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {colors.map((color) => {
                const first = product.variants.find((v) => v.color === color)!;
                const active = variant.color === color;
                return (
                  <button
                    key={color}
                    onClick={() => setVariantId(first.id)}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${
                      active ? "border-primary bg-primary/10" : "border-border bg-card text-muted-foreground"
                    }`}
                  >
                    <span className="size-4 rounded-full border border-border" style={{ backgroundColor: first.swatch }} />
                    {color}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Capacité</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.variants
                .filter((v) => v.color === variant.color)
                .map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setVariantId(v.id)}
                    disabled={v.stock === 0}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold disabled:opacity-40 ${
                      v.id === variantId ? "border-primary bg-primary/10" : "border-border bg-card text-muted-foreground"
                    }`}
                  >
                    {v.storage} · {formatDZD(v.price)}
                  </button>
                ))}
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {product.highlights.map((h) => (
            <span key={h} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-[11px] text-muted-foreground">
              <Check size={12} className="text-success" /> {h}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-8 px-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Fiche technique</h2>
        <div className="mt-3 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {[
            ["Processeur", product.specs.processor],
            ["RAM", product.specs.ram],
            ["Stockage", product.specs.storage],
            ["Écran", product.specs.display],
            ["Caméra arrière", product.specs.mainCamera],
            ["Caméra avant", product.specs.selfieCamera],
            ["Batterie", product.specs.battery],
            ["Charge", product.specs.charging],
            ["Réseau", product.specs.network],
            ["Système", product.specs.os],
            ["Poids", product.specs.weight],
            ["SIM", product.specs.sim],
          ].map(([label, value]) => (
            <div key={label} className="grid grid-cols-[110px_minmax(0,1fr)] gap-3 px-4 py-3">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
              <span className="text-xs">{value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8 px-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Avis clients</h2>
        <div className="mt-3 space-y-3">
          {product.reviews.map((r) => (
            <motion.article
              key={r.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="surface-card p-4"
            >
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">{r.author}</span>
                  <span className="block truncate text-[11px] text-muted-foreground">
                    {r.city} · {new Date(r.date).toLocaleDateString("fr-DZ")}
                  </span>
                </span>
                <StarRating value={r.rating} size={12} />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{r.body}</p>
              {r.media?.length ? (
                <div className="mt-3 flex gap-2">
                  {r.media.map((m, i) => (
                    <span key={i} className="relative size-16 overflow-hidden rounded-lg border border-border">
                      <img src={m.src} alt="Photo client" width={120} height={120} loading="lazy" className="size-full object-cover" />
                      {m.type === "video" && (
                        <span className="absolute inset-0 grid place-items-center bg-background/50 text-foreground">
                          <Play size={16} />
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              ) : null}
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mt-8 space-y-3 px-4">
        <div className="surface-card flex items-center gap-3 p-4">
          <Truck size={18} className="shrink-0 text-primary" />
          <p className="text-xs text-muted-foreground">
            Livraison Yalidine, Maystro ou ZR Express dans les 69 wilayas — frais estimés au moment de la commande.
          </p>
        </div>
        <div className="surface-card flex items-center gap-3 p-4">
          <ShieldCheck size={18} className="shrink-0 text-primary" />
          <p className="text-xs text-muted-foreground">Paiement à la livraison : vous payez après vérification du colis.</p>
        </div>
        <ReturnPolicy />
      </section>

      <div className="fixed inset-x-0 bottom-[57px] z-40 border-t border-border bg-background/95 px-4 py-3 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-2">
          <button
            onClick={() => toggleCompare(product.id)}
            aria-label="Comparer"
            className={`grid size-11 shrink-0 place-items-center rounded-xl border ${
              compare.includes(product.id) ? "border-primary bg-primary text-primary-foreground" : "border-border"
            }`}
          >
            <GitCompareArrows size={16} />
          </button>
          <button
            disabled={out}
            onClick={() => {
              addToCart(product.id, variant.id);
              toast.success(`${product.name} (${variant.storage}) ajouté au panier`);
            }}
            className="inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-40"
          >
            <ShoppingBag size={16} />
            {out ? "Rupture de stock" : "Ajouter au panier"}
          </button>
        </div>
      </div>
    </div>
  );
}
