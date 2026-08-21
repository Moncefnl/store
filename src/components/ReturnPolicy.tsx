import { RotateCcw } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function ReturnPolicy() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="surface-card flex w-full items-center gap-3 p-4 text-left">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
            <RotateCcw size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold">Politique de retour & garantie</span>
            <span className="block truncate text-xs text-muted-foreground">Retour sous 7 jours · Garantie 12 mois</span>
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Politique de retour</DialogTitle>
          <DialogDescription>Conditions applicables à toutes les commandes livrées en Algérie.</DialogDescription>
        </DialogHeader>
        <ul className="space-y-3 text-sm text-muted-foreground">
          <li>
            <strong className="text-foreground">Vérification à la livraison :</strong> vous pouvez ouvrir et tester le
            colis devant le livreur avant de payer.
          </li>
          <li>
            <strong className="text-foreground">Retour sous 7 jours :</strong> produit non utilisé, dans son emballage
            d'origine avec tous les accessoires et la facture.
          </li>
          <li>
            <strong className="text-foreground">Garantie 12 mois :</strong> défaut de fabrication pris en charge en
            atelier, prise en charge des frais de retour par nos soins.
          </li>
          <li>
            <strong className="text-foreground">Frais :</strong> le retour pour changement d'avis est à la charge du
            client (tarif transporteur). Aucun frais en cas de produit défectueux.
          </li>
          <li>
            <strong className="text-foreground">Remboursement :</strong> sous 72h après réception et contrôle, par
            virement CCP / BaridiMob ou en espèces au showroom.
          </li>
        </ul>
      </DialogContent>
    </Dialog>
  );
}
