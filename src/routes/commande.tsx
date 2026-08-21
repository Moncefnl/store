import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Banknote, CreditCard, Gift, Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { CARRIERS, WILAYAS, formatDZD, shippingCost } from "@/data/algeria";
import { COUPONS, loyaltyPoints } from "@/data/products";
import { useStore } from "@/lib/store";
import { ReturnPolicy } from "@/components/ReturnPolicy";

export const Route = createFileRoute("/commande")({
  head: () => ({
    meta: [
      { title: "Commande & paiement à la livraison — Nour Tech Algérie" },
      {
        name: "description",
        content:
          "Finalisez votre commande : wilaya et commune, livraison Yalidine, Maystro ou ZR Express, paiement à la livraison ou carte CIB / Edahabia, code promo et points fidélité.",
      },
      { property: "og:title", content: "Commande & paiement à la livraison — Nour Tech" },
      { property: "og:description", content: "Checkout algérien : 69 wilayas, COD, CIB/Edahabia et frais de livraison estimés." },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { cartLines, subtotal, setQty, removeFromCart, clearCart } = useStore();
  const [wilayaCode, setWilayaCode] = useState("16");
  const [commune, setCommune] = useState("Alger Centre");
  const [carrierId, setCarrierId] = useState(CARRIERS[0]!.id);
  const [toHome, setToHome] = useState(true);
  const [payment, setPayment] = useState<"cod" | "card">("cod");
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<{ code: string; rate: number } | null>(null);

  const wilaya = WILAYAS.find((w) => w.code === wilayaCode)!;
  const carrier = CARRIERS.find((c) => c.id === carrierId)!;
  const shipping = useMemo(() => (cartLines.length ? shippingCost(carrier, wilayaCode, toHome) : 0), [carrier, wilayaCode, toHome, cartLines.length]);
  const discount = coupon ? Math.round(subtotal * coupon.rate) : 0;
  const total = Math.max(0, subtotal - discount) + shipping;

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    const rate = COUPONS[code];
    if (!rate) {
      setCoupon(null);
      toast.error("Code promo invalide");
      return;
    }
    setCoupon({ code, rate });
    toast.success(`Code ${code} appliqué : -${Math.round(rate * 100)}%`);
  };

  if (!cartLines.length) {
    return (
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-6">
        <h1 className="text-xl font-bold">Votre panier</h1>
        <p className="surface-card mt-4 p-6 text-center text-sm text-muted-foreground">
          Votre panier est vide.{" "}
          <Link to="/" className="font-semibold text-primary underline">
            Voir le catalogue
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-5">
      <h1 className="text-xl font-bold">Commande</h1>

      <section className="mt-4 space-y-3">
        {cartLines.map(({ product, variant, qty }) => (
          <div key={variant.id} className="surface-card flex gap-3 p-3">
            <img src={product.image} alt="" width={120} height={120} loading="lazy" className="size-16 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                <span className="truncate text-sm font-semibold">{product.name}</span>
                <button onClick={() => removeFromCart(variant.id)} aria-label="Supprimer" className="text-muted-foreground">
                  <Trash2 size={14} />
                </button>
              </div>
              <p className="text-[11px] text-muted-foreground">
                {variant.color} · {variant.storage}
              </p>
              <div className="mt-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button onClick={() => setQty(variant.id, qty - 1)} aria-label="Moins" className="grid size-7 place-items-center rounded-lg border border-border">
                    <Minus size={12} />
                  </button>
                  <span className="w-6 text-center font-mono text-sm">{qty}</span>
                  <button
                    onClick={() => setQty(variant.id, Math.min(variant.stock, qty + 1))}
                    aria-label="Plus"
                    className="grid size-7 place-items-center rounded-lg border border-border"
                  >
                    <Plus size={12} />
                  </button>
                </div>
                <span className="text-sm font-semibold text-primary">{formatDZD(variant.price * qty)}</span>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="surface-card mt-5 space-y-4 p-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Livraison</h2>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Wilaya">
            <select
              value={wilayaCode}
              onChange={(e) => {
                const w = WILAYAS.find((x) => x.code === e.target.value)!;
                setWilayaCode(w.code);
                setCommune(w.communes[0]!);
              }}
              className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary"
            >
              {WILAYAS.map((w) => (
                <option key={w.code} value={w.code}>
                  {w.code} — {w.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Commune">
            <select
              value={commune}
              onChange={(e) => setCommune(e.target.value)}
              className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary"
            >
              {wilaya.communes.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Toggle active={toHome} onClick={() => setToHome(true)} label="À domicile" />
          <Toggle active={!toHome} onClick={() => setToHome(false)} label="Bureau (Stop Desk)" />
        </div>

        <div className="space-y-2">
          {CARRIERS.map((c) => {
            const price = shippingCost(c, wilayaCode, toHome);
            const active = c.id === carrierId;
            return (
              <button
                key={c.id}
                onClick={() => setCarrierId(c.id)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left ${
                  active ? "border-primary bg-primary/5" : "border-border"
                }`}
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">{c.name}</span>
                  <span className="block truncate text-[11px] text-muted-foreground">
                    {c.eta} · {c.note}
                  </span>
                </span>
                <span className="shrink-0 font-mono text-xs font-bold text-primary">+{formatDZD(price)}</span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Nom complet">
            <input placeholder="Ex : Boucheloukh Moncef" className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
          </Field>
          <Field label="Téléphone">
            <input type="tel" placeholder="0770 00 00 00" className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
          </Field>
        </div>
        <Field label="Adresse">
          <input placeholder="Rue, cité, repère" className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
        </Field>
      </section>

      <section className="surface-card mt-4 space-y-3 p-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Paiement</h2>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setPayment("cod")}
            className={`flex flex-col items-center gap-1.5 rounded-xl border p-4 ${
              payment === "cod" ? "border-primary bg-primary/5" : "border-border"
            }`}
          >
            <Banknote size={18} className="text-primary" />
            <span className="text-xs font-semibold">Paiement à la livraison</span>
            <span className="text-[10px] text-muted-foreground">Recommandé</span>
          </button>
          <button
            onClick={() => setPayment("card")}
            className={`flex flex-col items-center gap-1.5 rounded-xl border p-4 ${
              payment === "card" ? "border-primary bg-primary/5" : "border-border"
            }`}
          >
            <CreditCard size={18} className="text-primary" />
            <span className="text-xs font-semibold">Edahabia / CIB</span>
            <span className="text-[10px] text-muted-foreground">Paiement en ligne</span>
          </button>
        </div>

        {payment === "card" && (
          <div className="space-y-2 rounded-xl border border-border bg-elevated p-3">
            <input placeholder="Numéro de carte" inputMode="numeric" className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
            <div className="grid grid-cols-2 gap-2">
              <input placeholder="MM/AA" className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
              <input placeholder="CVV" className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
            </div>
            <p className="text-[10px] text-muted-foreground">
              Interface de démonstration — prête à connecter à la passerelle SATIM / Edahabia.
            </p>
          </div>
        )}

        <div className="flex gap-2">
          <input
            value={couponInput}
            onChange={(e) => setCouponInput(e.target.value)}
            placeholder="Code promo (DZ10, TECH15)"
            className="h-11 min-w-0 flex-1 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary"
          />
          <button onClick={applyCoupon} className="h-11 shrink-0 rounded-xl border border-primary px-4 text-sm font-semibold text-primary">
            Appliquer
          </button>
        </div>
      </section>

      <section className="surface-card mt-4 space-y-2 p-4 text-sm">
        <Row label="Sous-total" value={formatDZD(subtotal)} />
        {coupon && <Row label={`Réduction ${coupon.code}`} value={`-${formatDZD(discount)}`} accent />}
        <Row label={`Livraison ${carrier.name}`} value={formatDZD(shipping)} />
        <div className="flex items-baseline justify-between border-t border-border pt-3">
          <span className="font-display text-base font-bold">Total à payer</span>
          <span className="font-display text-xl font-bold text-primary">{formatDZD(total)}</span>
        </div>
        <p className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Gift size={12} className="text-primary" /> Vous gagnez {loyaltyPoints(total)} points fidélité (1 point = 10 DA).
        </p>
      </section>

      <div className="mt-4">
        <ReturnPolicy />
      </div>

      <button
        onClick={() => {
          toast.success(
            payment === "cod"
              ? `Commande confirmée · ${formatDZD(total)} à payer à la livraison (${wilaya.name})`
              : `Paiement carte simulé · ${formatDZD(total)}`,
          );
          clearCart();
        }}
        className="mt-4 h-14 w-full rounded-2xl bg-primary text-sm font-bold uppercase tracking-wide text-primary-foreground active:scale-[0.99]"
      >
        Confirmer la commande — {formatDZD(total)}
      </button>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block min-w-0">
      <span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

function Toggle({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`h-11 rounded-xl border text-xs font-semibold ${
        active ? "border-primary bg-primary/5 text-foreground" : "border-border text-muted-foreground"
      }`}
    >
      {label}
    </button>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-baseline justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className={accent ? "font-semibold text-success" : "font-semibold"}>{value}</span>
    </div>
  );
}
