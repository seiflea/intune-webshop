// Statische Klassen-Maps, damit Tailwind sie beim Build findet.
import type { Tint } from './phases';

export const tintBg: Record<Tint, string> = {
  blush: 'bg-blush-soft',
  mint: 'bg-mint',
  rose: 'bg-rose-soft',
  sprout: 'bg-sprout',
};

export const tintTo: Record<Tint, string> = {
  blush: 'to-blush-soft',
  mint: 'to-mint',
  rose: 'to-rose',
  sprout: 'to-sprout',
};

export const tintText: Record<Tint, string> = {
  blush: 'text-blush-ink',
  mint: 'text-leaf',
  rose: 'text-blush-ink',
  sprout: 'text-leaf',
};

/** Hintergrund-Glow hinter dem Phasen-Visual */
export const tintGlow: Record<Tint, string> = {
  blush: 'from-blush/60 via-rose/70',
  mint: 'from-sage/80 via-mint',
  rose: 'from-blush/40 via-rose',
  sprout: 'from-sage/70 via-mint',
};
