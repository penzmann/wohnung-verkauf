# St. Valentin · 72 m² — Verkaufs-Website (v3, Apple-inspired)

Eine Premium-Website für den **Privatverkauf einer 3-Zimmer-Eigentumswohnung
in 4300 St. Valentin**. Komplett neu im Design — minimal, präzise und an
die Apple-Homepage angelehnt: viel Whitespace, klare Hierarchie, große
Typografie, ruhige Farbpalette, ein Sandwich-Menü.

Statisches HTML/CSS/JS. Keine Frameworks, kein Build. Hochladen, fertig.

---

## Was diese v3 ausmacht

**Apple-Designsprache.** Ruhige weiße und schwarze Sektionen wechseln sich ab.
Die Typografie ist groß, präzise und in Inter / SF-Pro-Optik gesetzt.
Buttons sind Pill-shaped, Links sind dezent blau, Icons sind Lucide.
Sticky-Nav mit Backdrop-Blur. Bento-Grid für die Übersicht.

**Sandwich-Menü.** Schmale Nav-Bar mit Logo und Hamburger.
Klick öffnet ein full-screen Overlay mit großen, nummerierten Sektions-Links.

**Klare Sektionen statt visueller Überladung:**

1. Hero — großzügig zentriert, Akzent-Headline mit Gradient
2. Übersicht — Bento-Grid (4 Kacheln + große schwarze Hero-Kachel + Wide-Kachel)
3. Countdown — schwarze Sektion, riesige Zahl, gradient-text
4. Story — drei ruhige Absätze, drei Pillars
5. Galerie — asymmetrisches Grid, Lightbox
6. Highlights — eine große schwarze Karte + fünf Standardkarten
7. Lage — schwarze Sektion, OpenStreetMap-Karte + POI-Liste
8. Eckdaten — präzise Definitionsliste + schwarze Kaffee-CTA
9. Flexibilität — drei Karten
10. Preisvergleich — zwei Spalten (dunkel/hell)
11. FAQ — Plus-/Minus-Akkordeon
12. Kontakt — drei Kanäle + Formular
13. Footer — vier-Spalten-Layout, mini-Typo

**Übergabedatum korrigiert auf 01. Mai 2027.**
Alle Vorkommen in HTML, JS-Countdown, Schema.org-Markup und Strukturierten Daten.

---

## Struktur

```
wohnung-st-valentin-v3/
├── index.html
├── styles.css
├── script.js
├── README.md
└── images/
    ├── Wohnzimmer.jpg     (Hero + Galerie #1)
    ├── Küche.jpg          (Galerie #2)
    ├── Laubengang.jpg     (Galerie #3 — Highlight)
    ├── Wohnzimmerverbau.jpg (Galerie #4)
    ├── Schlafzimmer.jpg   (Galerie #5)
    ├── Vorraum.jpg        (Galerie #6)
    ├── Bad.jpg            (Galerie #7)
    ├── Küche 1.jpg        (Galerie #8)
    ├── Tiefgarage.jpg     (Galerie #9)
    ├── Kellerabteil.jpg   (Galerie #10)
    └── Grundriss.jpg      (eigene Section)
```

---

## Deployment auf GitHub Pages

1. Repo `wohnung-st-valentin` anlegen (Public)
2. Alle Dateien hochladen (Drag & Drop in der Web-UI)
3. **Settings → Pages**: Source = `main` branch, Folder = `/ (root)`, Save
4. Nach 1–2 Min live unter `https://<user>.github.io/wohnung-st-valentin/`

**Custom Domain (empfohlen):**

```
DNS:
  Typ:  CNAME
  Name: wohnung
  Wert: <user>.github.io

GitHub Settings → Pages → Custom domain: wohnung.daniel.gmbh
```
→ Seite läuft unter `https://wohnung.daniel.gmbh`

---

## Platzhalter ersetzen

In `index.html` (Strg+F & Ersetzen):

| Platzhalter | Beispiel |
| --- | --- |
| `[TELEFON]` | `+436641902024` |
| `[EMAIL]` | `daniel@aufnahmezustand.at` |
| `[WHATSAPP-NUMMER]` | `436641902024` (ohne + oder 00) |
| `[VORNAME NACHNAME]` | `Daniel Penzendorfer` |
| `[STRASSE HAUSNUMMER]` | `Siegfriedstraße 3` |

---

## Bilder ersetzen

```
Fotos in /images/ — Originalgrößen ~4–5 MB pro Bild.
Vor dem Live-Gang **dringend** komprimieren auf max 250 KB pro Bild
(empfohlen: 1600 × 1200 px, JPEG-Qualität 80).
images/og-image.jpg      1200 × 630    ≤ 150 KB
```

→ Optimieren mit [Squoosh.app](https://squoosh.app) oder [TinyJPG](https://tinypng.com).

`alt`-Texte in `index.html` aktualisieren — wichtig für SEO und Screen Reader.

---

## Countdown anpassen

`script.js`, Zeile mit `TARGET_DATE`:
```js
const TARGET_DATE = new Date("2027-05-01T00:00:00+02:00");
```

---

## Farben anpassen

Alle Farben stehen am Anfang von `styles.css`:
```css
--white:    #ffffff;
--paper:    #fbfbfd;
--gray-50:  #f5f5f7;   /* Apple-Sekundärbackground */
--ink:      #1d1d1f;   /* Apple-Textfarbe */
--gray-500: #6e6e73;   /* Sekundärtext */
--accent:   #C8612E;   /* Warmer Kupfer-Akzent, sehr sparsam eingesetzt */
--link:     #0066cc;   /* Apple-Blau */
```

---

## Lokal testen

```bash
cd wohnung-st-valentin-v3
python3 -m http.server 8000
# Browser: http://localhost:8000
```

---

## DSGVO & Rechtliches

- **Kein Tracking** — kein Google Analytics, Facebook Pixel, Cookies
- **OpenStreetMap** statt Google Maps → keine Einwilligung nötig
- **Google Fonts via CDN** — für strenge DSGVO-Compliance lokal hosten
  ([google-webfonts-helper](https://gwfh.mranftl.com))
- **Impressum** im Footer als ausklappbares `<details>` — bitte mit deinen Daten füllen
- **HWB 54 / fGEE 1,15 / Klasse C** — bereits eingetragen (EAVG-Pflicht)

---

## Vor dem Live-Gang

- [ ] Alle `[PLATZHALTER]` ersetzt
- [ ] Echte Fotos hochgeladen
- [ ] Impressum gefüllt
- [ ] `og:url` auf finale Domain angepasst
- [ ] Mobile getestet (Sandwich-Menü)
- [ ] FAQ-Antworten durchgelesen
- [ ] Preisvergleich-Werte verifiziert (450k € Neubau)

---

*Made with care for Daniel Penzendorfer · 4300 St. Valentin · 2026*
