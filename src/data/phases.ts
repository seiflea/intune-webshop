// Demo-Daten: Zyklusphasen, Nährstoff-Schwerpunkte, Lebensmittel, Rezepte.
// Vereinfachtes 28-Tage-Modell. Werte sind gerundete Demo-Werte, keine
// medizinische oder ernährungsfachliche Beratung.
// Bilder: Lebensmittel/Phasen-Symbole = Fluent Emoji 3D (public/media/emoji),
// Rezeptbilder ebenfalls Fluent Emoji 3D (bewusst keine Fotos).

export type Tint = 'blush' | 'mint' | 'rose' | 'sprout';
export type PhaseId = 'menstruation' | 'follikel' | 'ovulation' | 'luteal';

export interface Nutrient {
  name: string;
  unit: string;
  today: number;   // gemockte heutige Aufnahme
  target: number;  // Referenz (gerundete NRV-Werte bzw. Demo-Ziel)
  why: string;
}

export interface Recipe {
  id: string;
  img: string;     // Fluent-Emoji-Datei (public/media/emoji)
  title: string;
  minutes: number;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  micros: string[];
}

export interface Phase {
  id: PhaseId;
  name: string;
  days: [number, number];
  icon: string;    // Fluent-Emoji-Datei
  tint: Tint;
  ring: string;    // Farbe im Zyklus-Ring
  summary: string;
  foods: { img: string; name: string }[];
  macros: { name: string; value: string }[];
  micros: Nutrient[];
  recipes: Recipe[];
}

export const CYCLE_LENGTH = 28;

export const phases: Phase[] = [
  {
    id: 'menstruation',
    name: 'Menstruation',
    days: [1, 5],
    icon: 'rose',
    tint: 'blush',
    ring: '#e86394',
    summary: 'Energie ist oft niedriger. Eisenreiche, wärmende Mahlzeiten unterstützen dich jetzt.',
    foods: [
      { img: 'leafy-green', name: 'Spinat' },
      { img: 'beans', name: 'Linsen & Bohnen' },
      { img: 'fish', name: 'Lachs' },
      { img: 'chocolate-bar', name: 'Dunkle Schokolade' },
      { img: 'tangerine', name: 'Orange' },
      { img: 'teacup-without-handle', name: 'Ingwertee' },
      { img: 'cut-of-meat', name: 'Rindfleisch' },
      { img: 'pot-of-food', name: 'Eintopf' },
      { img: 'chestnut', name: 'Nüsse' },
      { img: 'bowl-with-spoon', name: 'Haferflocken' },
    ],
    macros: [
      { name: 'Energie', value: '≈ 2000 kcal' },
      { name: 'Protein', value: '≈ 75 g' },
      { name: 'Kohlenhydrate', value: '≈ 240 g' },
      { name: 'Fett', value: '≈ 70 g' },
    ],
    micros: [
      { name: 'Eisen', unit: 'mg', today: 8.4, target: 14, why: 'gleicht Verluste aus' },
      { name: 'Vitamin C', unit: 'mg', today: 62, target: 80, why: 'verbessert Eisenaufnahme' },
      { name: 'Magnesium', unit: 'mg', today: 210, target: 375, why: 'kann Krämpfe lindern' },
      { name: 'Omega-3', unit: 'mg', today: 150, target: 250, why: 'entzündungshemmend' },
    ],
    recipes: [
      { id: 'dal', img: 'pot-of-food', title: 'Rote-Linsen-Dal mit Spinat', minutes: 25, kcal: 520, protein: 24, carbs: 68, fat: 14, micros: ['Eisen 6 mg', 'Folat'] },
      { id: 'salmon', img: 'fish', title: 'Ofenlachs mit Gemüse', minutes: 30, kcal: 580, protein: 38, carbs: 22, fat: 34, micros: ['Omega-3', 'Vitamin D'] },
      { id: 'hummus', img: 'flatbread', title: 'Rote-Bete-Hummus', minutes: 15, kcal: 460, protein: 18, carbs: 52, fat: 18, micros: ['Eisen 4 mg', 'Vitamin C'] },
      { id: 'porridge-cocoa', img: 'bowl-with-spoon', title: 'Kakao-Haferporridge', minutes: 10, kcal: 410, protein: 16, carbs: 58, fat: 12, micros: ['Magnesium', 'Eisen 3 mg'] },
      { id: 'smoothie', img: 'cup-with-straw', title: 'Grüner Spinat-Smoothie', minutes: 5, kcal: 240, protein: 6, carbs: 44, fat: 4, micros: ['Vitamin C 90 mg', 'Folat'] },
    ],
  },
  {
    id: 'follikel',
    name: 'Follikelphase',
    days: [6, 13],
    icon: 'seedling',
    tint: 'mint',
    ring: '#a9d3a0',
    summary: 'Östrogen steigt, Energie kommt zurück. Frische, proteinreiche Küche passt jetzt gut.',
    foods: [
      { img: 'egg', name: 'Eier' },
      { img: 'broccoli', name: 'Brokkoli' },
      { img: 'avocado', name: 'Avocado' },
      { img: 'strawberry', name: 'Erdbeeren' },
      { img: 'lemon', name: 'Zitrone' },
      { img: 'green-salad', name: 'Blattsalat' },
      { img: 'kiwi-fruit', name: 'Kiwi' },
      { img: 'poultry-leg', name: 'Hähnchen' },
      { img: 'green-apple', name: 'Apfel' },
      { img: 'glass-of-milk', name: 'Kefir' },
    ],
    macros: [
      { name: 'Energie', value: '≈ 1950 kcal' },
      { name: 'Protein', value: '≈ 85 g' },
      { name: 'Kohlenhydrate', value: '≈ 220 g' },
      { name: 'Fett', value: '≈ 65 g' },
    ],
    micros: [
      { name: 'Vitamin B12', unit: 'µg', today: 1.9, target: 2.5, why: 'Energiestoffwechsel' },
      { name: 'Zink', unit: 'mg', today: 7.2, target: 10, why: 'Zellteilung & Haut' },
      { name: 'Folat', unit: 'µg', today: 140, target: 200, why: 'Zellneubildung' },
      { name: 'Ballaststoffe', unit: 'g', today: 19, target: 30, why: 'Darm & Hormonabbau' },
    ],
    recipes: [
      { id: 'avotoast', img: 'sandwich', title: 'Avocado-Ei-Toast', minutes: 10, kcal: 430, protein: 18, carbs: 32, fat: 26, micros: ['B12', 'Folat'] },
      { id: 'chicken-quinoa', img: 'poultry-leg', title: 'Quinoa-Bowl', minutes: 30, kcal: 560, protein: 42, carbs: 54, fat: 16, micros: ['Zink 4 mg', 'B6'] },
      { id: 'skyr', img: 'strawberry', title: 'Erdbeer-Joghurt-Bowl', minutes: 5, kcal: 320, protein: 24, carbs: 38, fat: 8, micros: ['Vitamin C', 'Calcium'] },
      { id: 'chickpea-pan', img: 'broccoli', title: 'Brokkoli-Kichererbsen-Pfanne', minutes: 20, kcal: 480, protein: 22, carbs: 50, fat: 18, micros: ['Folat', 'Ballaststoffe 12 g'] },
      { id: 'wrap', img: 'burrito', title: 'Grüner Tofu-Wrap', minutes: 15, kcal: 450, protein: 26, carbs: 44, fat: 17, micros: ['Zink', 'Calcium'] },
    ],
  },
  {
    id: 'ovulation',
    name: 'Ovulation',
    days: [14, 16],
    icon: 'cherry-blossom',
    tint: 'rose',
    ring: '#f4a9c4',
    summary: 'Hoch-Energie-Phase. Viel Gemüse und Ballaststoffe unterstützen den Hormonhaushalt.',
    foods: [
      { img: 'cherries', name: 'Kirschen' },
      { img: 'tomato', name: 'Tomate' },
      { img: 'bell-pepper', name: 'Paprika' },
      { img: 'carrot', name: 'Karotte' },
      { img: 'grapes', name: 'Trauben' },
      { img: 'cucumber', name: 'Gurke' },
      { img: 'blueberries', name: 'Heidelbeeren' },
      { img: 'watermelon', name: 'Wassermelone' },
      { img: 'ear-of-corn', name: 'Mais' },
      { img: 'mango', name: 'Mango' },
    ],
    macros: [
      { name: 'Energie', value: '≈ 2000 kcal' },
      { name: 'Protein', value: '≈ 80 g' },
      { name: 'Kohlenhydrate', value: '≈ 230 g' },
      { name: 'Fett', value: '≈ 65 g' },
    ],
    micros: [
      { name: 'Ballaststoffe', unit: 'g', today: 22, target: 30, why: 'Östrogen-Abbau' },
      { name: 'Vitamin C', unit: 'mg', today: 70, target: 80, why: 'Antioxidans' },
      { name: 'Vitamin B6', unit: 'mg', today: 0.9, target: 1.4, why: 'Hormonbalance' },
      { name: 'Zink', unit: 'mg', today: 6.8, target: 10, why: 'Immunsystem' },
    ],
    recipes: [
      { id: 'couscous', img: 'green-salad', title: 'Bunter Couscous-Salat', minutes: 20, kcal: 470, protein: 16, carbs: 70, fat: 13, micros: ['Vitamin C 120 mg', 'Ballaststoffe'] },
      { id: 'oats', img: 'blueberries', title: 'Overnight-Oats mit Beeren', minutes: 5, kcal: 380, protein: 17, carbs: 56, fat: 10, micros: ['Antioxidantien', 'Ballaststoffe 9 g'] },
      { id: 'shakshuka', img: 'shallow-pan-of-food', title: 'Shakshuka', minutes: 25, kcal: 450, protein: 26, carbs: 36, fat: 20, micros: ['B6', 'Zink'] },
      { id: 'carrot-soup', img: 'steaming-bowl', title: 'Karotten-Ingwer-Suppe', minutes: 30, kcal: 290, protein: 8, carbs: 38, fat: 11, micros: ['Vitamin A', 'Ballaststoffe'] },
      { id: 'edamame', img: 'leafy-green', title: 'Edamame-Salat', minutes: 10, kcal: 340, protein: 20, carbs: 22, fat: 18, micros: ['Folat', 'Vitamin K'] },
    ],
  },
  {
    id: 'luteal',
    name: 'Lutealphase',
    days: [17, 28],
    icon: 'herb',
    tint: 'sprout',
    ring: '#5f9e7a',
    summary: 'Der Energiebedarf steigt leicht. Magnesium und komplexe Kohlenhydrate halten dich stabil.',
    foods: [
      { img: 'roasted-sweet-potato', name: 'Süßkartoffel' },
      { img: 'banana', name: 'Banane' },
      { img: 'peanuts', name: 'Erdnüsse' },
      { img: 'bowl-with-spoon', name: 'Haferflocken' },
      { img: 'glass-of-milk', name: 'Joghurt & Milch' },
      { img: 'cheese-wedge', name: 'Käse' },
      { img: 'bread', name: 'Vollkornbrot' },
      { img: 'chocolate-bar', name: 'Kakao' },
      { img: 'chestnut', name: 'Kerne & Nüsse' },
      { img: 'potato', name: 'Kartoffel' },
    ],
    macros: [
      { name: 'Energie', value: '≈ 2150 kcal' },
      { name: 'Protein', value: '≈ 80 g' },
      { name: 'Kohlenhydrate', value: '≈ 260 g' },
      { name: 'Fett', value: '≈ 75 g' },
    ],
    micros: [
      { name: 'Magnesium', unit: 'mg', today: 240, target: 375, why: 'kann PMS mildern' },
      { name: 'Vitamin B6', unit: 'mg', today: 1.0, target: 1.4, why: 'Stimmung & Serotonin' },
      { name: 'Calcium', unit: 'mg', today: 560, target: 800, why: 'kann PMS mildern' },
      { name: 'Tryptophan', unit: 'mg', today: 210, target: 280, why: 'Schlaf & Stimmung' },
    ],
    recipes: [
      { id: 'curry', img: 'curry-rice', title: 'Süßkartoffel-Curry', minutes: 35, kcal: 590, protein: 20, carbs: 82, fat: 18, micros: ['Magnesium 110 mg', 'B6'] },
      { id: 'banana-porridge', img: 'banana', title: 'Bananen-Porridge', minutes: 10, kcal: 470, protein: 17, carbs: 64, fat: 16, micros: ['Magnesium', 'Tryptophan'] },
      { id: 'pesto', img: 'spaghetti', title: 'Pesto-Pasta', minutes: 20, kcal: 620, protein: 22, carbs: 74, fat: 25, micros: ['Zink', 'Magnesium 150 mg'] },
      { id: 'granola', img: 'glass-of-milk', title: 'Joghurt mit Granola', minutes: 5, kcal: 360, protein: 18, carbs: 42, fat: 13, micros: ['Calcium 300 mg', 'Magnesium'] },
      { id: 'ofengemuese', img: 'roasted-sweet-potato', title: 'Ofengemüse', minutes: 40, kcal: 510, protein: 19, carbs: 46, fat: 27, micros: ['Calcium', 'B6'] },
    ],
  },
];

export const phaseForDay = (day: number) =>
  phases.find((p) => day >= p.days[0] && day <= p.days[1]) ?? phases[0];
