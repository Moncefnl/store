import phoneOnyx from "@/assets/phone-onyx.jpg";
import phoneTitan from "@/assets/phone-titan.jpg";
import phoneBlue from "@/assets/phone-blue.jpg";
import accessories from "@/assets/accessories.jpg";

export type StockLevel = "in" | "low" | "out";

export type Variant = {
  id: string;
  color: string;
  swatch: string;
  storage: string;
  price: number;
  stock: number;
};

export type Review = {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  body: string;
  media?: { type: "image" | "video"; src: string }[];
};

export type Specs = {
  processor: string;
  ram: string;
  storage: string;
  display: string;
  mainCamera: string;
  selfieCamera: string;
  battery: string;
  charging: string;
  network: string;
  os: string;
  weight: string;
  sim: string;
};

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: "smartphone" | "accessory";
  tagline: string;
  image: string;
  basePrice: number;
  oldPrice?: number;
  variants: Variant[];
  specs: Specs;
  ramGb: number;
  batteryMah: number;
  highlights: string[];
  reviews: Review[];
};

const rev = (
  id: string,
  author: string,
  city: string,
  rating: number,
  date: string,
  body: string,
  media?: Review["media"],
): Review => ({ id, author, city, rating, date, body, ...(media ? { media } : {}) });

export const PRODUCTS: Product[] = [
  {
    id: "nova-x9-pro",
    name: "Nova X9 Pro",
    brand: "Nova",
    category: "smartphone",
    tagline: "Photographie 200MP et charge 120W",
    image: phoneOnyx,
    basePrice: 128900,
    oldPrice: 142000,
    ramGb: 12,
    batteryMah: 5400,
    variants: [
      { id: "x9-onyx-256", color: "Onyx", swatch: "#1b1b1b", storage: "256 Go", price: 128900, stock: 14 },
      { id: "x9-onyx-512", color: "Onyx", swatch: "#1b1b1b", storage: "512 Go", price: 141900, stock: 3 },
      { id: "x9-titan-512", color: "Titane", swatch: "#b8bcc0", storage: "512 Go", price: 144900, stock: 0 },
    ],
    specs: {
      processor: "Octa-core 3.3 GHz — 4 nm",
      ram: "12 Go LPDDR5X",
      storage: "256 / 512 Go UFS 4.0",
      display: "6.78\" AMOLED LTPO 120 Hz, 2600 nits",
      mainCamera: "200 MP OIS + 50 MP ultra grand-angle + 12 MP télé 3x",
      selfieCamera: "32 MP f/2.2",
      battery: "5400 mAh Si/C",
      charging: "120 W filaire, 50 W sans fil",
      network: "5G / 4G LTE, Dual SIM",
      os: "Android 15",
      weight: "204 g",
      sim: "Nano SIM + eSIM",
    },
    highlights: ["Garantie 12 mois", "Version globale", "Facture officielle"],
    reviews: [
      rev("r1", "Yacine B.", "Alger", 5, "2026-07-14", "Livré à Hydra en 2 jours avec Yalidine. La charge 120W est incroyable, 0 à 100% en 20 minutes.", [{ type: "image", src: phoneOnyx }]),
      rev("r2", "Amina K.", "Oran", 4, "2026-06-30", "Photos superbes de nuit. Un peu lourd mais la batterie tient 2 jours."),
      rev("r3", "Sofiane M.", "Constantine", 5, "2026-06-02", "Paiement à la livraison sans problème, emballage nickel.", [{ type: "video", src: phoneOnyx }]),
    ],
  },
  {
    id: "titan-s7-ultra",
    name: "Titan S7 Ultra",
    brand: "Titan",
    category: "smartphone",
    tagline: "Châssis titane, autonomie 2 jours",
    image: phoneTitan,
    basePrice: 96500,
    ramGb: 8,
    batteryMah: 5000,
    variants: [
      { id: "s7-silver-128", color: "Argent", swatch: "#c9ccd1", storage: "128 Go", price: 96500, stock: 22 },
      { id: "s7-silver-256", color: "Argent", swatch: "#c9ccd1", storage: "256 Go", price: 104900, stock: 9 },
      { id: "s7-graph-256", color: "Graphite", swatch: "#3a3d42", storage: "256 Go", price: 106900, stock: 2 },
    ],
    specs: {
      processor: "Octa-core 2.9 GHz — 5 nm",
      ram: "8 Go LPDDR5",
      storage: "128 / 256 Go UFS 3.1",
      display: "6.6\" AMOLED 120 Hz, 1800 nits",
      mainCamera: "108 MP OIS + 8 MP ultra grand-angle",
      selfieCamera: "16 MP f/2.4",
      battery: "5000 mAh",
      charging: "67 W filaire",
      network: "5G / 4G LTE, Dual SIM",
      os: "Android 15",
      weight: "189 g",
      sim: "Dual Nano SIM",
    },
    highlights: ["Garantie 12 mois", "Coque + verre trempé offerts"],
    reviews: [
      rev("r1", "Nadir T.", "Sétif", 5, "2026-07-02", "Rapport qualité/prix excellent, écran très lumineux en plein soleil."),
      rev("r2", "Lilia H.", "Béjaïa", 4, "2026-05-21", "Bonne autonomie, la caméra ultra grand-angle est moyenne."),
    ],
  },
  {
    id: "aura-z5",
    name: "Aura Z5",
    brand: "Aura",
    category: "smartphone",
    tagline: "Le milieu de gamme le plus vendu en Algérie",
    image: phoneBlue,
    basePrice: 54900,
    oldPrice: 59900,
    ramGb: 6,
    batteryMah: 6000,
    variants: [
      { id: "z5-blue-128", color: "Bleu nuit", swatch: "#1f3a93", storage: "128 Go", price: 54900, stock: 40 },
      { id: "z5-blue-256", color: "Bleu nuit", swatch: "#1f3a93", storage: "256 Go", price: 61900, stock: 12 },
      { id: "z5-black-128", color: "Noir", swatch: "#131313", storage: "128 Go", price: 54900, stock: 0 },
    ],
    specs: {
      processor: "Octa-core 2.4 GHz — 6 nm",
      ram: "6 Go (+6 Go virtuel)",
      storage: "128 / 256 Go",
      display: "6.7\" AMOLED 90 Hz, 1000 nits",
      mainCamera: "64 MP OIS + 8 MP ultra grand-angle",
      selfieCamera: "16 MP f/2.0",
      battery: "6000 mAh",
      charging: "45 W filaire",
      network: "4G LTE / 5G, Dual SIM",
      os: "Android 15",
      weight: "196 g",
      sim: "Dual Nano SIM + microSD",
    },
    highlights: ["Autonomie 2 jours", "Garantie 12 mois"],
    reviews: [
      rev("r1", "Walid A.", "Blida", 5, "2026-07-19", "Batterie monstrueuse, parfait pour le travail sur route."),
      rev("r2", "Rania D.", "Tlemcen", 4, "2026-06-11", "Très bon pour le prix, chauffe un peu en jeu."),
      rev("r3", "Karim S.", "Ouargla", 5, "2026-04-28", "Reçu à Ouargla en 4 jours, paiement cash à la livraison."),
    ],
  },
  {
    id: "pulse-buds-pro",
    name: "Pulse Buds Pro + Powerbank 20K",
    brand: "Pulse",
    category: "accessory",
    tagline: "Pack écouteurs ANC et batterie externe 20 000 mAh",
    image: accessories,
    basePrice: 12900,
    ramGb: 0,
    batteryMah: 20000,
    variants: [
      { id: "pack-black", color: "Noir", swatch: "#111111", storage: "Pack complet", price: 12900, stock: 31 },
      { id: "pack-buds", color: "Noir", swatch: "#111111", storage: "Écouteurs seuls", price: 7900, stock: 5 },
    ],
    specs: {
      processor: "—",
      ram: "—",
      storage: "—",
      display: "—",
      mainCamera: "—",
      selfieCamera: "—",
      battery: "20 000 mAh / 6 h par écouteur",
      charging: "22.5 W PD + USB-C",
      network: "Bluetooth 5.3",
      os: "iOS / Android",
      weight: "340 g (pack)",
      sim: "—",
    },
    highlights: ["Réduction de bruit active", "Garantie 6 mois"],
    reviews: [rev("r1", "Imane G.", "Annaba", 5, "2026-07-05", "Le powerbank charge mon téléphone 4 fois, super pack.")],
  },
];

export function stockLevel(units: number): StockLevel {
  if (units <= 0) return "out";
  if (units <= 5) return "low";
  return "in";
}

export function totalStock(p: Product): number {
  return p.variants.reduce((s, v) => s + v.stock, 0);
}

export function avgRating(p: Product): number {
  if (!p.reviews.length) return 0;
  return p.reviews.reduce((s, r) => s + r.rating, 0) / p.reviews.length;
}

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export const BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand)));

export const COUPONS: Record<string, number> = {
  DZ10: 0.1,
  RENTREE: 0.05,
  TECH15: 0.15,
};

export const loyaltyPoints = (amount: number) => Math.floor(amount / 1000) * 5;
