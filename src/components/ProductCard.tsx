import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { GitCompareArrows } from "lucide-react";
import { avgRating, totalStock, type Product } from "@/data/products";
import { formatDZD } from "@/data/algeria";
import { StarRating } from "./StarRating";
import { StockBadge } from "./StockBadge";
import { useStore } from "@/lib/store";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { compare, toggleCompare } = useStore();
  const selected = compare.includes(product.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3), ease: [0.32, 0.72, 0, 1] }}
      className="surface-card group relative overflow-hidden"
    >
      <button
        type="button"
        onClick={() => toggleCompare(product.id)}
        aria-label={selected ? "Retirer du comparateur" : "Ajouter au comparateur"}
        className={`absolute right-2 top-2 z-10 grid size-8 place-items-center rounded-full border backdrop-blur transition-colors ${
          selected
            ? "border-primary bg-primary text-primary-foreground"
            : "border-border bg-background/70 text-muted-foreground hover:text-foreground"
        }`}
      >
        <GitCompareArrows size={15} />
      </button>

      <Link to="/produit/$id" params={{ id: product.id }} className="block">
        <div className="aspect-square overflow-hidden bg-elevated">
          <img
            src={product.image}
            alt={`${product.brand} ${product.name}`}
            width={800}
            height={800}
            loading={index < 2 ? "eager" : "lazy"}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="space-y-2 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              {product.brand}
            </span>
            <StockBadge units={totalStock(product)} />
          </div>
          <h3 className="truncate text-sm font-semibold">{product.name}</h3>
          <p className="line-clamp-2 text-xs text-muted-foreground">{product.tagline}</p>
          <div className="flex items-center gap-1.5">
            <StarRating value={avgRating(product)} size={12} />
            <span className="text-[11px] text-muted-foreground">({product.reviews.length})</span>
          </div>
          <div className="flex items-baseline gap-2 pt-1">
            <span className="font-display text-base font-bold text-primary">{formatDZD(product.basePrice)}</span>
            {product.oldPrice ? (
              <span className="text-xs text-muted-foreground line-through">{formatDZD(product.oldPrice)}</span>
            ) : null}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
