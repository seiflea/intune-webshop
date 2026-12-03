# Phasenteller – Webshop (Praxisbeispiel Daten- und Informatikrecht)

Fiktiver Webshop für eine App, die Ernährung an die Zyklusphase anpasst. Statische Website,
alle Prozesse (Login, Checkout, Kontakt, Analyse) sind simuliert.

**Tech-Stack:** [Astro](https://astro.build) (statische Seiten) · Tailwind CSS v4 · Schrift „Outfit“ lokal über Fontsource (kein Google-Fonts-Request)

## Lokal starten

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # Ausgabe in dist/
```

## Struktur

| Pfad | Inhalt |
|---|---|
| `src/pages/` | Eine Datei pro Seite (Start, Demo-App, Preise, Kasse, Über uns, Kontakt, Rechtliches) |
| `src/components/` | Header, Footer, Cookie-Banner, Rezept-Karten, Lebensmittel-Kugeln … |
| `src/data/phases.ts` | Demo-Daten: Phasen, Lebensmittel, Nährstoffe, Rezepte |
| `src/data/site.ts` | Firmenname, Navigation |
| `src/styles/global.css` | Farben, Schrift, Basis-Stile |
| `public/` | Statische Dateien (Favicon, später Medien unter `public/media/`) |

## Deployment

Jeder Push auf `main` baut die Seite per GitHub Actions und veröffentlicht sie auf GitHub Pages
(Repo → Settings → Pages → Source: „GitHub Actions“).

## KI-Verwendung

Siehe [KI-Verwendung.md](KI-Verwendung.md).
