import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  GitCompareArrows,
  Headphones,
  Menu,
  Minus,
  Moon,
  Plus,
  Search,
  ShoppingBag,
  Smartphone,
  Sun,
  Trash2,
  X,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { PRODUCTS } from "@/data/products";
import { formatDZD } from "@/data/algeria";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const NAV = [
  { to: "/", label: "Boutique" },
  { to: "/comparateur", label: "Comparateur" },
  { to: "/commande", label: "Commande" },
  { to: "/support", label: "Support" },
] as const;

export function SiteHeader() {
  const { cartCount, compare, theme, toggleTheme } = useStore();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 lg:gap-6 lg:px-8">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
            className="grid size-9 shrink-0 place-items-center rounded-xl border border-border text-muted-foreground lg:hidden"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>

          <Link to="/" className="flex min-w-0 shrink-0 items-center gap-2">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Smartphone size={18} />
            </span>
            <span className="hidden min-w-0 sm:block">
              <span className="block truncate font-display text-base font-bold leading-none">NOUR TECH</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Smartphones DZ
              </span>
            </span>
          </Link>

          <div className="min-w-0 flex-1">
            <HeaderSearch />
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <CurrencySwitcher />
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Changer le thème"
              className="grid size-9 place-items-center rounded-xl border border-border text-muted-foreground hover:text-foreground"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link
              to="/comparateur"
              aria-label="Comparateur"
              className="relative hidden size-9 place-items-center rounded-xl border border-border text-muted-foreground hover:text-foreground sm:grid"
            >
              <GitCompareArrows size={16} />
              {compare.length > 0 && <Dot value={compare.length} />}
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Panier"
              className="relative grid size-9 place-items-center rounded-xl border border-border text-muted-foreground hover:text-foreground"
            >
              <ShoppingBag size={16} />
              {cartCount > 0 && <Dot value={cartCount} />}
            </button>
          </div>
        </div>

        <nav className="hidden border-t border-border/60 lg:block">
          <ul className="mx-auto flex max-w-7xl items-center gap-1 px-8 py-2">
            {NAV.map(({ to, label }) => {
              const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
              return (
                <li key={to}>
                  <Link
                    to={to}
                    className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                      active ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            <li className="ml-auto flex items-center gap-2 text-[11px] font-medium text-muted-foreground">
              <Headphones size={13} className="text-primary" />
              Support 7j/7 · Paiement à la livraison
            </li>
          </ul>
        </nav>

        {menuOpen && (
          <nav className="border-t border-border lg:hidden">
            <ul className="mx-auto max-w-7xl px-4 py-2">
              {NAV.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="block rounded-lg px-2 py-2 text-sm font-semibold text-muted-foreground">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
}

function Dot({ value }: { value: number }) {
  return (
    <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
      {value}
    </span>
  );
}

function CurrencySwitcher() {
  const [currency, setCurrency] = useState("DZD");
  return (
    <label className="hidden items-center rounded-xl border border-border md:flex">
      <span className="sr-only">Devise</span>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        className="h-9 rounded-xl bg-transparent px-2 font-mono text-xs font-semibold text-muted-foreground outline-none"
      >
        <option value="DZD">DZD</option>
        <option value="EUR">EUR</option>
        <option value="USD">USD</option>
      </select>
    </label>
  );
}

function HeaderSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 1) return [];
    return PRODUCTS.filter((p) =>
      `${p.brand} ${p.name} ${p.tagline} ${Object.values(p.specs).join(" ")}`.toLowerCase().includes(q),
    ).slice(0, 6);
  }, [query]);

  return (
    <div ref={boxRef} className="relative">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setOpen(false);
          navigate({ to: "/" });
        }}
      >
        <Search size={16} className="pointer-events-none absolute left-3 top-2.5 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Rechercher un smartphone, une marque, une spec…"
          className="h-9 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm outline-none focus:border-primary"
        />
      </form>
      {open && suggestions.length > 0 && (
        <div className="absolute inset-x-0 top-11 z-50 overflow-hidden rounded-xl border border-border bg-popover shadow-glow">
          {suggestions.map((s) => (
            <Link
              key={s.id}
              to="/produit/$id"
              params={{ id: s.id }}
              onClick={() => {
                setQuery("");
                setOpen(false);
              }}
              className="flex items-center gap-3 px-3 py-2 hover:bg-accent"
            >
              <img src={s.image} alt="" width={36} height={36} loading="lazy" className="size-9 rounded-lg object-cover" />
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
  );
}

function CartDrawer({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const { cartLines, subtotal, setQty, removeFromCart } = useStore();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Votre panier</SheetTitle>
          <SheetDescription>
            {cartLines.length === 0 ? "Panier vide pour le moment." : `${cartLines.length} article(s)`}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-2">
          {cartLines.map(({ product, variant, qty }) => (
            <div key={variant.id} className="surface-card flex gap-3 p-3">
              <img
                src={product.image}
                alt={product.name}
                width={64}
                height={64}
                loading="lazy"
                className="size-16 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{product.name}</p>
                <p className="truncate text-[11px] text-muted-foreground">
                  {variant.color} · {variant.storage}
                </p>
                <p className="mt-1 text-sm font-bold text-primary">{formatDZD(variant.price * qty)}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Diminuer"
                    onClick={() => setQty(variant.id, qty - 1)}
                    className="grid size-7 place-items-center rounded-lg border border-border"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="font-mono text-sm">{qty}</span>
                  <button
                    type="button"
                    aria-label="Augmenter"
                    onClick={() => setQty(variant.id, qty + 1)}
                    className="grid size-7 place-items-center rounded-lg border border-border"
                  >
                    <Plus size={12} />
                  </button>
                  <button
                    type="button"
                    aria-label="Retirer"
                    onClick={() => removeFromCart(variant.id)}
                    className="ml-auto grid size-7 place-items-center rounded-lg border border-border text-muted-foreground"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-border p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Sous-total</span>
            <span className="font-bold">{formatDZD(subtotal)}</span>
          </div>
          <Link
            to="/commande"
            onClick={() => onOpenChange(false)}
            className="mt-3 block rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
          >
            Passer la commande
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-display text-base font-bold">NOUR TECH</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Smartphones et accessoires tech livrés dans les 69 wilayas d'Algérie.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Navigation</p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="text-muted-foreground hover:text-foreground">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Livraison</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Yalidine Express</li>
            <li>Maystro Delivery</li>
            <li>ZR Express</li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Paiement</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Paiement à la livraison (COD)</li>
            <li>Carte CIB / Edahabia</li>
            <li>Garantie 12 mois</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        <p>{'©'} 2026 Nour Tech — Alger, Alg{"\u00e9"}rie | Created By Moncef Boucheloukh</p>
      </div>
    </footer>
  );
}
