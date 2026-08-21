import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MessageCircle, Phone, Mail, Clock, MapPin } from "lucide-react";
import { toast } from "sonner";
import { ReturnPolicy } from "@/components/ReturnPolicy";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Service client — Nour Tech Algérie (WhatsApp, téléphone, formulaire)" },
      {
        name: "description",
        content:
          "Contactez Nour Tech par WhatsApp, téléphone ou formulaire. Politique de retour 7 jours, garantie 12 mois et suivi de commande.",
      },
      { property: "og:title", content: "Service client — Nour Tech Algérie" },
      { property: "og:description", content: "WhatsApp, téléphone et formulaire de contact, retours sous 7 jours." },
    ],
  }),
  component: SupportPage,
});

function SupportPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-5">
      <h1 className="text-xl font-bold">Service client</h1>
      <p className="mt-1 text-sm text-muted-foreground">Une équipe basée à Alger, disponible 7j/7 de 9h à 20h.</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <a
          href="https://wa.me/213770000000"
          target="_blank"
          rel="noreferrer"
          className="surface-card flex items-center gap-3 p-4"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-success/15 text-success">
            <MessageCircle size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold">WhatsApp</span>
            <span className="block truncate text-xs text-muted-foreground">+213 770 00 00 00</span>
          </span>
        </a>
        <a href="tel:+213770000000" className="surface-card flex items-center gap-3 p-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
            <Phone size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold">Téléphone</span>
            <span className="block truncate text-xs text-muted-foreground">0770 00 00 00</span>
          </span>
        </a>
        <a href="mailto:contact@nourtech.dz" className="surface-card flex items-center gap-3 p-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
            <Mail size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold">E-mail</span>
            <span className="block truncate text-xs text-muted-foreground">contact@nourtech.dz</span>
          </span>
        </a>
      </div>

      <div className="surface-card mt-4 flex flex-wrap gap-4 p-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <Clock size={14} className="text-primary" /> Samedi – Jeudi, 9h – 20h
        </span>
        <span className="inline-flex items-center gap-2">
          <MapPin size={14} className="text-primary" /> Showroom : Bab Ezzouar, Alger
        </span>
      </div>

      <div className="mt-4">
        <ReturnPolicy />
      </div>

      <form
        className="surface-card mt-4 space-y-3 p-4"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
          toast.success("Message envoyé, nous vous rappelons sous 24h.");
        }}
      >
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Formulaire de contact</h2>
        <input required placeholder="Nom complet" className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary" />
        <input
          required
          type="tel"
          placeholder="Téléphone (05/06/07…)"
          className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary"
        />
        <textarea
          required
          rows={4}
          placeholder="Votre message ou numéro de commande"
          className="w-full rounded-xl border border-border bg-background p-3 text-sm outline-none focus:border-primary"
        />
        <button className="h-11 w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground active:scale-[0.99]">
          {sent ? "Message envoyé" : "Envoyer"}
        </button>
      </form>
    </div>
  );
}
