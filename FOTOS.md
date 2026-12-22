# Fotoliste

Diese Liste beschreibt, welche Fotos auf der Seite vorgesehen sind und was jeweils zu sehen sein soll. Solange ein Foto fehlt, zeigt die lokale Vorschau (`npm run dev`) an der Stelle einen Platzhalter. Auf der veröffentlichten Seite bleibt der Platz leer.

**So kommt ein Foto auf die Seite:** Datei unter dem angegebenen Namen in `src/assets/fotos/` ablegen, zum Beispiel `src/assets/fotos/aufbau-gesamt.jpg`. Das Foto erscheint dann von selbst. Die Seite verkleinert das Bild und schneidet es auf das angegebene Format zu – ihr müsst nichts vorbereiten.

## Für alle Fotos

- **Querformat**, außer bei den Portraits. Handy oder Kamera aufstützen oder aufs Stativ, Linse vorher putzen.
- **Originaldatei** verwenden: kein Filter, kein Digitalzoom, nicht aus einem Messenger zurückladen. Mindestens 2400 Pixel breit (schafft jedes aktuelle Handy).
- **Licht:** Tageslicht vom Fenster oder eine weiche Lampe von der Seite. Kein Blitz.
- **Leuchtende LEDs:** Raum abdunkeln, aber nicht ganz – mit etwas Restlicht bleiben die Geräte erkennbar. Am Handy auf die helle Stelle tippen und die Belichtung herunterziehen, bis die LED nicht mehr ausfrisst.
- **Aufräumen:** Nur was zum Motiv gehört. Kabel bündeln; Tassen, Zettel, Verpackungen und unbenutztes Werkzeug weg.
- **Diskret bleiben:** Nichts im Bild, was nicht gezeigt werden soll – andere Geräte und Projekte im Hintergrund, Typenschilder, Notizen, Bildschirminhalte.
- **Bildschirme im Bild:** aus oder mit passendem Inhalt. Keine privaten Fenster, keine Dateipfade mit Namen.
- **Hintergrund ruhig:** weiße Wand, freie Tischfläche, dunkle Matte.
- **Luft lassen:** Das Motiv in die Mitte, rundherum etwas Rand. Die Seite schneidet auf das Format zu.
- **Gleicher Stil:** am selben Tag und beim selben Licht fotografieren, die beiden Portraits am selben Ort.
- **Mikroskopbilder:** mit Maßstabsbalken; Objektiv und Kontrastverfahren notieren (kommt in die Bildunterschrift). Verlustfrei exportieren (PNG oder TIFF).
- **Nur eigene Bilder.** Personen nur mit deren Einverständnis.

## Die sieben Bildplätze

| Datei | Motiv | Format | Hinweise | Erscheint auf |
| --- | --- | --- | --- | --- |
| `aufbau-gesamt` | Der Versuchsaufbau in Betrieb: Mikroskop mit eingesetztem Chip, Schläuche, Beleuchtung an | 16:9 | Das wichtigste Bild der Seite. Leicht schräg von vorn. Raum halb abgedunkelt, damit das Licht am Chip sichtbar ist. Sehr breit – oben und unten wird beschnitten. | Startseite |
| `chip-nahaufnahme` | Der Chip allein: Kanäle sichtbar, Anschlüsse montiert | 3:2 | Auf dunkler Unterlage, Licht flach von der Seite oder von hinten, damit die Kanäle hervortreten. Makro-Modus. Fingerabdrücke und Staub vorher entfernen. | Vorhaben (Abschnitt „Stand“) |
| `zellen-im-chip` | Einzelne *Chlorella*-Zellen im Chip, Hellfeld | 3:2 | Direkt aus der Mikroskopkamera, nicht vom Bildschirm abfotografiert. Ausschnitt mit gut getrennten Zellen. Maßstabsbalken. | Vorhaben |
| `algenkulturen` | *Chlorella*-Kulturen in Flaschen unter Wachstumslicht | 3:2 | Flaschen in einer Reihe, sauber, Etiketten nach hinten. Licht von hinten oder von der Seite lässt das Grün leuchten. | Vorhaben (Abschnitt „Worum es geht“) – derzeit mit einem Foto der alten Seite belegt |
| `portrait-philipp` | Portrait, Brustbild | 4:5 (hoch) | Hintergrund unscharf und ruhig. Licht vom Fenster, auf Augenhöhe. Beide Portraits am selben Ort, im selben Abstand. | Über uns |
| `portrait-timo` | Portrait, Brustbild | 4:5 (hoch) | Wie oben. | Über uns |
| `team-labor` | Ihr beide bei der Arbeit am Aufbau | 3:2 | Nicht gestellt: einer am Mikroskop, einer am Rechner. Selbstauslöser mit Stativ oder jemanden bitten. | Über uns |

## Fotos von der alten Seite

Die fünf eigenen Fotos der bisherigen Seite liegen in `material/alte-seite/` (dieser Ordner wird nicht veröffentlicht).

| Vorhandenes Foto | Verwendung |
| --- | --- |
| `algenkulturen.jpg` | Als Ausschnitt auf dem Bildplatz `algenkulturen` eingesetzt. Ein neues Foto wäre ruhiger – ohne Wanne und Folie im Hintergrund. |
| `lasermodul.jpg`, `objektive.jpg`, `axiovert-fluoreszenz.jpg`, `lsm5-pascal-und-axiovert.jpg` | Kein fester Platz auf der Seite. Eignen sich für Blogbeiträge. |

## Bilder in Blogbeiträgen

Blogbeiträge brauchen keinen Bildplatz aus dieser Liste. Ein Bild einfach nach `src/assets/abbildungen/` legen und im Beitrag einbinden (siehe `README.md`).

Soll ein Beitrag einen Platzhalter bekommen, bis das Foto da ist: Bildplatz in `src/data/fotos.ts` eintragen und im Text mit `<Foto id="mein-bild" />` verwenden.
