// Demo-Daten: Zyklusphasen, Nährstoff-Schwerpunkte, Lebensmittel, Rezepte.
// Vereinfachtes 28-Tage-Modell. Werte sind gerundete Demo-Werte, keine
// medizinische oder ernährungsfachliche Beratung.

export type PhaseId = 'menstruation' | 'follikel' | 'ovulation' | 'luteal';

export interface Nutrient {
  name: string;
  unit: string;
  today: number;   // gemockte heutige Aufnahme
  target: number;  // Referenz (gerundete NRV-Werte bzw. Demo-Ziel)
  why: string;
}

export interface Recipe {
  title: string;
  emoji: string;
  minutes: number;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  micros: string[]; // hervorgehobene Mikronährstoffe
  tint: 'blush' | 'mint' | 'honey' | 'lilac';
}

export interface Phase {
  id: PhaseId;
  name: string;
  days: [number, number];
  emoji: string;
  tint: 'blush' | 'mint' | 'honey' | 'lilac';
  summary: string;
  foods: { emoji: string; name: string }[];
  macros: { name: string; value: string; note: string }[];
  micros: Nutrient[];
  recipes: Recipe[];
}

export const CYCLE_LENGTH = 28;

export const phases: Phase[] = [
  {
    id: 'menstruation',
    name: 'Menstruation',
    days: [1, 5],
    emoji: '🌙',
    tint: 'blush',
    summary: 'Energie ist oft niedriger. Eisenreiche, wärmende Mahlzeiten unterstützen dich jetzt.',
    foods: [
      { emoji: '🥬', name: 'Spinat' },
      { emoji: '🍲', name: 'Linsen' },
      { emoji: '🐟', name: 'Lachs' },
      { emoji: '🍫', name: 'Dunkle Schokolade' },
      { emoji: '🍊', name: 'Orange' },
      { emoji: '🍵', name: 'Ingwertee' },
    ],
    macros: [
      { name: 'Energie', value: '≈ 2000 kcal', note: 'normaler Bedarf' },
      { name: 'Protein', value: '≈ 75 g', note: 'für Regeneration' },
      { name: 'Kohlenhydrate', value: '≈ 240 g', note: 'komplex, sättigend' },
      { name: 'Fett', value: '≈ 70 g', note: 'Omega-3 bevorzugt' },
    ],
    micros: [
      { name: 'Eisen', unit: 'mg', today: 8.4, target: 14, why: 'gleicht Verluste aus' },
      { name: 'Vitamin C', unit: 'mg', today: 62, target: 80, why: 'verbessert Eisenaufnahme' },
      { name: 'Magnesium', unit: 'mg', today: 210, target: 375, why: 'kann Krämpfe lindern' },
      { name: 'Omega-3', unit: 'mg', today: 150, target: 250, why: 'entzündungshemmend' },
    ],
    recipes: [
      { title: 'Rote-Linsen-Dal mit Spinat', emoji: '🍛', minutes: 25, kcal: 520, protein: 24, carbs: 68, fat: 14, micros: ['Eisen 6 mg', 'Folat'], tint: 'honey' },
      { title: 'Ofenlachs mit Ingwer-Brokkoli', emoji: '🐟', minutes: 30, kcal: 580, protein: 38, carbs: 22, fat: 34, micros: ['Omega-3', 'Vitamin D'], tint: 'blush' },
      { title: 'Rote-Bete-Hummus-Bowl', emoji: '🥗', minutes: 15, kcal: 460, protein: 18, carbs: 52, fat: 18, micros: ['Eisen 4 mg', 'Vitamin C'], tint: 'lilac' },
      { title: 'Kakao-Haferporridge', emoji: '🥣', minutes: 10, kcal: 410, protein: 16, carbs: 58, fat: 12, micros: ['Magnesium', 'Eisen 3 mg'], tint: 'mint' },
      { title: 'Orangen-Spinat-Smoothie', emoji: '🥤', minutes: 5, kcal: 240, protein: 6, carbs: 44, fat: 4, micros: ['Vitamin C 90 mg', 'Folat'], tint: 'honey' },
    ],
  },
  {
    id: 'follikel',
    name: 'Follikelphase',
    days: [6, 13],
    emoji: '🌱',
    tint: 'mint',
    summary: 'Östrogen steigt, Energie kommt zurück. Frische, proteinreiche Küche passt jetzt gut.',
    foods: [
      { emoji: '🥚', name: 'Eier' },
      { emoji: '🥦', name: 'Brokkoli' },
      { emoji: '🥑', name: 'Avocado' },
      { emoji: '🍓', name: 'Erdbeeren' },
      { emoji: '🌰', name: 'Nüsse' },
      { emoji: '🍋', name: 'Zitrone' },
    ],
    macros: [
      { name: 'Energie', value: '≈ 1950 kcal', note: 'eher niedriger Bedarf' },
      { name: 'Protein', value: '≈ 85 g', note: 'Muskelaufbau gut möglich' },
      { name: 'Kohlenhydrate', value: '≈ 220 g', note: 'frisch & leicht' },
      { name: 'Fett', value: '≈ 65 g', note: 'ungesättigte Fette' },
    ],
    micros: [
      { name: 'Vitamin B12', unit: 'µg', today: 1.9, target: 2.5, why: 'Energiestoffwechsel' },
      { name: 'Zink', unit: 'mg', today: 7.2, target: 10, why: 'Zellteilung & Haut' },
      { name: 'Folat', unit: 'µg', today: 140, target: 200, why: 'Zellneubildung' },
      { name: 'Ballaststoffe', unit: 'g', today: 19, target: 30, why: 'Darm & Hormonabbau' },
    ],
    recipes: [
      { title: 'Avocado-Ei-Toast', emoji: '🥑', minutes: 10, kcal: 430, protein: 18, carbs: 32, fat: 26, micros: ['B12', 'Folat'], tint: 'mint' },
      { title: 'Zitronen-Hähnchen mit Quinoa', emoji: '🍋', minutes: 30, kcal: 560, protein: 42, carbs: 54, fat: 16, micros: ['Zink 4 mg', 'B6'], tint: 'honey' },
      { title: 'Erdbeer-Skyr-Bowl', emoji: '🍓', minutes: 5, kcal: 320, protein: 24, carbs: 38, fat: 8, micros: ['Vitamin C', 'Calcium'], tint: 'blush' },
      { title: 'Brokkoli-Kichererbsen-Pfanne', emoji: '🥦', minutes: 20, kcal: 480, protein: 22, carbs: 50, fat: 18, micros: ['Folat', 'Ballaststoffe 12 g'], tint: 'lilac' },
      { title: 'Grüner Tofu-Wrap', emoji: '🌯', minutes: 15, kcal: 450, protein: 26, carbs: 44, fat: 17, micros: ['Zink', 'Calcium'], tint: 'mint' },
    ],
  },
  {
    id: 'ovulation',
    name: 'Ovulation',
    days: [14, 16],
    emoji: '☀️',
    tint: 'honey',
    summary: 'Hoch-Energie-Phase. Viel Gemüse und Ballaststoffe unterstützen den Hormonhaushalt.',
    foods: [
      { emoji: '🍒', name: 'Kirschen' },
      { emoji: '🍅', name: 'Tomate' },
      { emoji: '🥝', name: 'Kiwi' },
      { emoji: '🥕', name: 'Karotte' },
      { emoji: '🍇', name: 'Trauben' },
      { emoji: '🥒', name: 'Gurke' },
    ],
    macros: [
      { name: 'Energie', value: '≈ 2000 kcal', note: 'normaler Bedarf' },
      { name: 'Protein', value: '≈ 80 g', note: 'gleichmäßig verteilt' },
      { name: 'Kohlenhydrate', value: '≈ 230 g', note: 'ballaststoffreich' },
      { name: 'Fett', value: '≈ 65 g', note: 'leicht & frisch' },
    ],
    micros: [
      { name: 'Ballaststoffe', unit: 'g', today: 22, target: 30, why: 'Östrogen-Abbau' },
      { name: 'Vitamin C', unit: 'mg', today: 70, target: 80, why: 'Antioxidans' },
      { name: 'Vitamin B6', unit: 'mg', today: 0.9, target: 1.4, why: 'Hormonbalance' },
      { name: 'Zink', unit: 'mg', today: 6.8, target: 10, why: 'Immunsystem' },
    ],
    recipes: [
      { title: 'Bunter Paprika-Couscous', emoji: '🥙', minutes: 20, kcal: 470, protein: 16, carbs: 70, fat: 13, micros: ['Vitamin C 120 mg', 'Ballaststoffe'], tint: 'honey' },
      { title: 'Heidelbeer-Overnight-Oats', emoji: '🥣', minutes: 5, kcal: 380, protein: 17, carbs: 56, fat: 10, micros: ['Antioxidantien', 'Ballaststoffe 9 g'], tint: 'lilac' },
      { title: 'Tomaten-Bohnen-Shakshuka', emoji: '🍳', minutes: 25, kcal: 450, protein: 26, carbs: 36, fat: 20, micros: ['B6', 'Zink'], tint: 'blush' },
      { title: 'Karotten-Ingwer-Suppe', emoji: '🥕', minutes: 30, kcal: 290, protein: 8, carbs: 38, fat: 11, micros: ['Vitamin A', 'Ballaststoffe'], tint: 'honey' },
      { title: 'Gurken-Edamame-Salat', emoji: '🥒', minutes: 10, kcal: 340, protein: 20, carbs: 22, fat: 18, micros: ['Folat', 'Vitamin K'], tint: 'mint' },
    ],
  },
  {
    id: 'luteal',
    name: 'Lutealphase',
    days: [17, 28],
    emoji: '🍂',
    tint: 'lilac',
    summary: 'Der Energiebedarf steigt leicht. Magnesium und komplexe Kohlenhydrate halten dich stabil.',
    foods: [
      { emoji: '🍠', name: 'Süßkartoffel' },
      { emoji: '🎃', name: 'Kürbiskerne' },
      { emoji: '🍌', name: 'Banane' },
      { emoji: '🥜', name: 'Erdnüsse' },
      { emoji: '🌾', name: 'Hafer' },
      { emoji: '🥛', name: 'Joghurt' },
    ],
    macros: [
      { name: 'Energie', value: '≈ 2150 kcal', note: '+100–200 kcal' },
      { name: 'Protein', value: '≈ 80 g', note: 'sättigend' },
      { name: 'Kohlenhydrate', value: '≈ 260 g', note: 'komplex gegen Heißhunger' },
      { name: 'Fett', value: '≈ 75 g', note: 'Nüsse & Samen' },
    ],
    micros: [
      { name: 'Magnesium', unit: 'mg', today: 240, target: 375, why: 'kann PMS mildern' },
      { name: 'Vitamin B6', unit: 'mg', today: 1.0, target: 1.4, why: 'Stimmung & Serotonin' },
      { name: 'Calcium', unit: 'mg', today: 560, target: 800, why: 'kann PMS mildern' },
      { name: 'Tryptophan', unit: 'mg', today: 210, target: 280, why: 'Schlaf & Stimmung' },
    ],
    recipes: [
      { title: 'Süßkartoffel-Kichererbsen-Curry', emoji: '🍠', minutes: 35, kcal: 590, protein: 20, carbs: 82, fat: 18, micros: ['Magnesium 110 mg', 'B6'], tint: 'honey' },
      { title: 'Bananen-Erdnuss-Porridge', emoji: '🍌', minutes: 10, kcal: 470, protein: 17, carbs: 64, fat: 16, micros: ['Magnesium', 'Tryptophan'], tint: 'lilac' },
      { title: 'Kürbiskern-Pesto-Pasta', emoji: '🍝', minutes: 20, kcal: 620, protein: 22, carbs: 74, fat: 25, micros: ['Zink', 'Magnesium 150 mg'], tint: 'mint' },
      { title: 'Joghurt-Granola mit Kakao', emoji: '🥛', minutes: 5, kcal: 360, protein: 18, carbs: 42, fat: 13, micros: ['Calcium 300 mg', 'Magnesium'], tint: 'blush' },
      { title: 'Ofengemüse mit Feta', emoji: '🧀', minutes: 40, kcal: 510, protein: 19, carbs: 46, fat: 27, micros: ['Calcium', 'B6'], tint: 'honey' },
    ],
  },
];

export const phaseForDay = (day: number) =>
  phases.find((p) => day >= p.days[0] && day <= p.days[1]) ?? phases[0];
