export type Wilaya = { code: string; name: string; communes: string[] };

const c = (...names: string[]) => names;

export const WILAYAS: Wilaya[] = [
  { code: "01", name: "Adrar", communes: c("Adrar", "Reggane", "Timimoun", "Aoulef") },
  { code: "02", name: "Chlef", communes: c("Chlef", "Ténès", "Ouled Fares", "Boukadir") },
  { code: "03", name: "Laghouat", communes: c("Laghouat", "Aflou", "Ksar El Hirane") },
  { code: "04", name: "Oum El Bouaghi", communes: c("Oum El Bouaghi", "Aïn Beïda", "Aïn M'lila") },
  { code: "05", name: "Batna", communes: c("Batna", "Barika", "Merouana", "Arris") },
  { code: "06", name: "Béjaïa", communes: c("Béjaïa", "Akbou", "Kherrata", "El Kseur") },
  { code: "07", name: "Biskra", communes: c("Biskra", "Tolga", "Ouled Djellal", "Sidi Okba") },
  { code: "08", name: "Béchar", communes: c("Béchar", "Kenadsa", "Abadla") },
  { code: "09", name: "Blida", communes: c("Blida", "Boufarik", "Larbaa", "Ouled Yaïch") },
  { code: "10", name: "Bouira", communes: c("Bouira", "Lakhdaria", "Sour El Ghouzlane", "M'Chedallah") },
  { code: "11", name: "Tamanrasset", communes: c("Tamanrasset", "In Salah", "Abalessa") },
  { code: "12", name: "Tébessa", communes: c("Tébessa", "Bir El Ater", "Cheria") },
  { code: "13", name: "Tlemcen", communes: c("Tlemcen", "Maghnia", "Ghazaouet", "Remchi") },
  { code: "14", name: "Tiaret", communes: c("Tiaret", "Frenda", "Sougueur") },
  { code: "15", name: "Tizi Ouzou", communes: c("Tizi Ouzou", "Azazga", "Draa Ben Khedda", "Boghni") },
  { code: "16", name: "Alger", communes: c("Alger Centre", "Hydra", "Bab Ezzouar", "Dely Brahim", "Birtouta", "El Harrach") },
  { code: "17", name: "Djelfa", communes: c("Djelfa", "Aïn Oussera", "Messaad") },
  { code: "18", name: "Jijel", communes: c("Jijel", "Taher", "El Milia") },
  { code: "19", name: "Sétif", communes: c("Sétif", "El Eulma", "Aïn Oulmene", "Bougaa") },
  { code: "20", name: "Saïda", communes: c("Saïda", "Aïn El Hadjar", "Ouled Brahim") },
  { code: "21", name: "Skikda", communes: c("Skikda", "Collo", "Azzaba") },
  { code: "22", name: "Sidi Bel Abbès", communes: c("Sidi Bel Abbès", "Telagh", "Sfisef") },
  { code: "23", name: "Annaba", communes: c("Annaba", "El Bouni", "El Hadjar", "Berrahal") },
  { code: "24", name: "Guelma", communes: c("Guelma", "Oued Zenati", "Bouchegouf") },
  { code: "25", name: "Constantine", communes: c("Constantine", "El Khroub", "Hamma Bouziane", "Didouche Mourad") },
  { code: "26", name: "Médéa", communes: c("Médéa", "Berrouaghia", "Ksar El Boukhari") },
  { code: "27", name: "Mostaganem", communes: c("Mostaganem", "Aïn Tédelès", "Hassi Mameche") },
  { code: "28", name: "M'Sila", communes: c("M'Sila", "Bou Saâda", "Sidi Aïssa") },
  { code: "29", name: "Mascara", communes: c("Mascara", "Sig", "Mohammadia") },
  { code: "30", name: "Ouargla", communes: c("Ouargla", "Hassi Messaoud", "Touggourt") },
  { code: "31", name: "Oran", communes: c("Oran", "Bir El Djir", "Es Sénia", "Arzew", "Aïn El Turk") },
  { code: "32", name: "El Bayadh", communes: c("El Bayadh", "Bougtoub", "Brezina") },
  { code: "33", name: "Illizi", communes: c("Illizi", "Djanet", "In Amenas") },
  { code: "34", name: "Bordj Bou Arreridj", communes: c("Bordj Bou Arreridj", "Ras El Oued", "Mansoura") },
  { code: "35", name: "Boumerdès", communes: c("Boumerdès", "Boudouaou", "Dellys", "Bordj Menaïel") },
  { code: "36", name: "El Tarf", communes: c("El Tarf", "El Kala", "Bouhadjar") },
  { code: "37", name: "Tindouf", communes: c("Tindouf", "Oum El Assel") },
  { code: "38", name: "Tissemsilt", communes: c("Tissemsilt", "Theniet El Had", "Bordj Bounaama") },
  { code: "39", name: "El Oued", communes: c("El Oued", "Guemar", "Debila") },
  { code: "40", name: "Khenchela", communes: c("Khenchela", "Kais", "Chechar") },
  { code: "41", name: "Souk Ahras", communes: c("Souk Ahras", "Sedrata", "M'Daourouch") },
  { code: "42", name: "Tipaza", communes: c("Tipaza", "Cherchell", "Koléa", "Hadjout") },
  { code: "43", name: "Mila", communes: c("Mila", "Chelghoum Laïd", "Ferdjioua") },
  { code: "44", name: "Aïn Defla", communes: c("Aïn Defla", "Khemis Miliana", "Miliana") },
  { code: "45", name: "Naâma", communes: c("Naâma", "Mécheria", "Aïn Sefra") },
  { code: "46", name: "Aïn Témouchent", communes: c("Aïn Témouchent", "Hammam Bou Hadjar", "Beni Saf") },
  { code: "47", name: "Ghardaïa", communes: c("Ghardaïa", "Metlili", "Berriane") },
  { code: "48", name: "Relizane", communes: c("Relizane", "Oued Rhiou", "Mazouna") },
  { code: "49", name: "Timimoun", communes: c("Timimoun", "Ouled Saïd", "Aougrout") },
  { code: "50", name: "Bordj Badji Mokhtar", communes: c("Bordj Badji Mokhtar", "Timiaouine") },
  { code: "51", name: "Ouled Djellal", communes: c("Ouled Djellal", "Sidi Khaled", "Doucen") },
  { code: "52", name: "Béni Abbès", communes: c("Béni Abbès", "Igli", "Kerzaz") },
  { code: "53", name: "In Salah", communes: c("In Salah", "Foggaret Ezzoua") },
  { code: "54", name: "In Guezzam", communes: c("In Guezzam", "Tin Zaouatine") },
  { code: "55", name: "Touggourt", communes: c("Touggourt", "Témacine", "Megarine") },
  { code: "56", name: "Djanet", communes: c("Djanet", "Bordj El Haouas") },
  { code: "57", name: "El M'Ghair", communes: c("El M'Ghair", "Djamaa", "Sidi Khelil") },
  { code: "58", name: "El Meniaa", communes: c("El Meniaa", "Hassi Gara", "Hassi Fehal") },
  { code: "59", name: "Bou Saâda", communes: c("Bou Saâda", "Ouled Sidi Brahim", "El Hamel") },
  { code: "60", name: "Aïn Oussera", communes: c("Aïn Oussera", "Hassi Bahbah", "Birine") },
  { code: "61", name: "Messaad", communes: c("Messaad", "Guettara", "Selmana") },
  { code: "62", name: "El Milia", communes: c("El Milia", "Sidi Maarouf", "Settara") },
  { code: "63", name: "Akbou", communes: c("Akbou", "Seddouk", "Tazmalt") },
  { code: "64", name: "Aïn Beïda", communes: c("Aïn Beïda", "Meskiana", "Berriche") },
  { code: "65", name: "Maghnia", communes: c("Maghnia", "Hammam Boughrara", "Bab El Assa") },
  { code: "66", name: "Barika", communes: c("Barika", "Bitam", "M'Doukal") },
  { code: "67", name: "Sig", communes: c("Sig", "Zahana", "Oggaz") },
  { code: "68", name: "Ksar El Boukhari", communes: c("Ksar El Boukhari", "Chahbounia", "Boughezoul") },
  { code: "69", name: "Reggane", communes: c("Reggane", "Sali", "Zaouiet Kounta") },
];

export type Carrier = {
  id: string;
  name: string;
  eta: string;
  deskPrice: number;
  homePrice: number;
  note: string;
};

export const CARRIERS: Carrier[] = [
  { id: "yalidine", name: "Yalidine Express", eta: "2–4 jours", deskPrice: 450, homePrice: 800, note: "Réseau national, suivi SMS" },
  { id: "maystro", name: "Maystro Delivery", eta: "2–5 jours", deskPrice: 400, homePrice: 750, note: "Confirmation par appel" },
  { id: "zr", name: "ZR Express", eta: "1–3 jours", deskPrice: 500, homePrice: 900, note: "Livraison rapide grandes villes" },
];

// Zone multiplier: Nord (1), Hauts-Plateaux (1.25), Sud (1.6)
const SOUTH = ["01", "08", "11", "30", "32", "33", "37", "39", "45", "47", "49", "50", "51", "52", "53", "54", "55", "56", "57", "58", "07", "69"];
const HIGHLANDS = ["03", "04", "05", "12", "14", "17", "20", "28", "34", "38", "40", "41", "26", "59", "60", "61", "64", "66", "68"];

export function zoneMultiplier(wilayaCode: string): number {
  if (SOUTH.includes(wilayaCode)) return 1.6;
  if (HIGHLANDS.includes(wilayaCode)) return 1.25;
  return 1;
}

export function shippingCost(carrier: Carrier, wilayaCode: string, toHome: boolean): number {
  const base = toHome ? carrier.homePrice : carrier.deskPrice;
  return Math.round((base * zoneMultiplier(wilayaCode)) / 50) * 50;
}

export const formatDZD = (value: number) =>
  `${new Intl.NumberFormat("fr-DZ").format(Math.round(value))} DA`;
