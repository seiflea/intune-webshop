// Statische Klassen-Maps, damit Tailwind sie beim Build findet.
export const tintBg = {
  blush: 'bg-blush-soft',
  mint: 'bg-mint',
  honey: 'bg-honey',
  lilac: 'bg-lilac-soft',
} as const;

export const tintRing = {
  blush: 'ring-blush/40',
  mint: 'ring-sage/60',
  honey: 'ring-honey-ink/20',
  lilac: 'ring-lilac',
} as const;

export const tintTo = {
  blush: 'to-blush-soft',
  mint: 'to-mint',
  honey: 'to-honey',
  lilac: 'to-lilac',
} as const;

export const tintText = {
  blush: 'text-blush-ink',
  mint: 'text-leaf',
  honey: 'text-honey-ink',
  lilac: 'text-ink-soft',
} as const;
