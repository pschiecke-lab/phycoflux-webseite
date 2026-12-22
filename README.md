# Phycoflux – Webseite

Informationsseite und Blog von Phycoflux. Statische Seite, gebaut mit [Astro](https://astro.build/); Texte liegen als Dateien im Projekt.

## Loslegen

```sh
npm install      # einmalig
npm run dev      # Vorschau unter http://localhost:4321 – aktualisiert sich beim Speichern
npm run build    # fertige Seite nach dist/ bauen
npm run preview  # die gebaute Seite lokal ansehen
```

## Was liegt wo

| Ort | Inhalt |
| --- | --- |
| `src/pages/` | Startseite, Vorhaben, Über uns, Kontakt, Impressum, Datenschutz |
| `src/content/blog/` | Blogbeiträge, je Beitrag eine Datei |
| `src/site.config.ts` | Name, Adresse, E-Mail, Navigation, Angaben fürs Impressum |
| `src/data/fotos.ts` | Liste der Bildplätze (siehe `FOTOS.md`) |
| `src/assets/fotos/` | Fotos – Dateiname = Name des Bildplatzes |
| `src/assets/abbildungen/` | Bilder, Zeichnungen und Renderings für Blogbeiträge |
| `src/styles/global.css` | Farben, Schriften, Grundgestaltung |
| `material/` | Arbeitsmaterial und Entwürfe – wird weder gebaut noch hochgeladen |

## Was die Seite zeigt – und was nicht

Die Seite stellt das Forschungsvorhaben vor: Fragestellung, Ansatz, Arbeitsfelder. Einzelne Projekte haben bewusst keine eigenen Seiten. Was wir zeigen möchten, erscheint als Blogbeitrag – in der Tiefe, die wir für richtig halten.

Ausführlichere Texte zu einzelnen Projekten liegen als Ideensammlung in `material/entwuerfe/`.

## Einen Blogbeitrag schreiben

Neue Datei in `src/content/blog/` anlegen, zum Beispiel `erste-zellen-im-chip.mdx`. Der Dateiname wird zur Adresse: `/blog/erste-zellen-im-chip/`.

```mdx
---
titel: 'Die ersten Zellen im Chip'
beschreibung: 'Ein bis zwei Sätze für Übersicht und Suchmaschinen.'
datum: 2027-01-15
themen: ['Mikrofluidik']
titelbild: ../../assets/abbildungen/mein-titelbild.jpg
titelbildAlt: 'Was auf dem Bild zu sehen ist'
---

Hier beginnt der Text. **Fett**, *kursiv*, [Links](/vorhaben/) – normales Markdown.

## Zwischenüberschrift

![Beschreibung des Bildes](../../assets/abbildungen/mein-bild.png)

*Bildunterschrift: eine kursive Zeile direkt unter dem Bild.*
```

- `entwurf: true` im Kopf: Der Beitrag ist nur in der lokalen Vorschau (`npm run dev`) zu sehen, nicht auf der veröffentlichten Seite.
- `titelbild` ist freiwillig. Es erscheint auch klein in der Beitragsliste; ohne Bild steht dort das Logo-Zeichen. Statt einer Datei kann `titelfoto: <bildplatz>` auf einen Bildplatz aus `src/data/fotos.ts` verweisen.
- Tabellen, Listen und Code funktionieren wie in Markdown üblich.
- In `.mdx`-Dateien müssen die Zeichen `<` und `{` im Fließtext als `&lt;` und `&#123;` geschrieben werden. Wer das vermeiden will, nennt die Datei `.md`.

## Fotos

Wo noch kein Foto vorliegt, zeigt die lokale Vorschau (`npm run dev`) einen Platzhalter; auf der veröffentlichten Seite bleibt der Platz leer. Was zu fotografieren ist und wie die Dateien heißen müssen, steht in [`FOTOS.md`](FOTOS.md).

## Veröffentlichen

Vorgesehen ist GitHub Pages. Der Ablauf liegt in `.github/workflows/deploy.yml`: Jeder Push auf den Zweig `main` baut und veröffentlicht die Seite.

Einmalig im Repository einstellen: **Settings → Pages → Source: „GitHub Actions“**.

Solange die Seite unter `…github.io` läuft, ist sie für Suchmaschinen gesperrt (`noindex`). Sobald `phycoflux.com` als eigene Domain eingetragen ist (Settings → Pages → Custom domain, dazu die DNS-Einträge beim Domain-Anbieter), stimmen Adresse und Pfade automatisch und die Sperre entfällt.

## Vor dem Livegang

- `src/site.config.ts`: Angaben unter `RECHT` ausfüllen (beide Nachnamen, inhaltlich verantwortliche Person, ggf. USt-IdNr. oder Wirtschafts-IdNr.).
- Impressum und Datenschutzerklärung prüfen (lassen).
- Texte gegenlesen.

## Logo

Die Seite verwendet das Primärlogo in Farbe: Φ aus Achse und Linsenbogen, links eine chlorophyllgrüne Sichel. Die Pfade liegen in `src/data/logo.ts`; `src/components/Logo.astro` zeichnet daraus das Logo – Achse und Schriftzug in der jeweiligen Schriftfarbe, die Sichel immer in Grün. Favicon, App-Symbol und Vorschaubild entstehen mit `npm run marke`.

Die Seite hat zwei Akzentfarben aus der Logo-Palette (`src/styles/global.css`): Grün markiert (Etiketten, Nummern, aktive Seite), Türkis führt weiter (Links, Pfeile, Fokus).
