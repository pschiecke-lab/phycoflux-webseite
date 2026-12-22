// Alle Bildplätze der Seite. Solange zu einem Eintrag keine Datei existiert, zeigt die lokale
// Vorschau (npm run dev) dort einen Platzhalter mit der Beschreibung. Auf der veröffentlichten
// Seite bleibt der Platz leer.
//
// Foto einsetzen: Datei unter src/assets/fotos/<schlüssel>.jpg ablegen
// (auch .png, .webp), z. B. src/assets/fotos/aufbau-gesamt.jpg. Mehr dazu in FOTOS.md.

export type FotoFormat = '16:9' | '3:2' | '4:3' | '1:1' | '4:5';

export interface FotoWunsch {
	/** Kurzer Name des Motivs, steht im Platzhalter. */
	titel: string;
	/** Was auf dem Bild zu sehen sein soll. */
	motiv: string;
	/** Seitenverhältnis des Bildplatzes (Breite:Höhe). Das Bild wird darauf zugeschnitten. */
	format: FotoFormat;
	art: 'Foto' | 'Mikroskopbild' | 'Screenshot';
	/** Alternativtext für das fertige Bild (für Screenreader und Suchmaschinen). */
	alt: string;
}

export const FOTOS = {
	'aufbau-gesamt': {
		titel: 'Der Versuchsaufbau',
		motiv: 'Mikroskop mit eingesetztem Chip, Schläuchen und Beleuchtung in Betrieb',
		format: '16:9',
		art: 'Foto',
		alt: 'Versuchsaufbau: Mikroskop mit Mikrofluidik-Chip, Schläuchen und Beleuchtung',
	},
	'chip-nahaufnahme': {
		titel: 'Mikrofluidik-Chip',
		motiv: 'Der Chip in der Nahaufnahme: Kanäle sichtbar, Schlauchanschlüsse montiert',
		format: '3:2',
		art: 'Foto',
		alt: 'Mikrofluidik-Chip mit Kanälen und Schlauchanschlüssen',
	},
	'zellen-im-chip': {
		titel: 'Chlorella im Chip',
		motiv: 'Einzelne Chlorella-Zellen im Chip, Hellfeld, mit Maßstabsbalken',
		format: '3:2',
		art: 'Mikroskopbild',
		alt: 'Mikroskopbild: einzelne Zellen von Chlorella vulgaris im Mikrofluidik-Chip',
	},
	algenkulturen: {
		titel: 'Algenkulturen',
		motiv: 'Chlorella-Kulturen in Flaschen unter Wachstumslicht',
		format: '3:2',
		art: 'Foto',
		alt: 'Grüne Algenkulturen in Glasflaschen, von hinten beleuchtet',
	},
	'portrait-philipp': {
		titel: 'Philipp',
		motiv: 'Portrait, Brustbild, ruhiger Hintergrund',
		format: '4:5',
		art: 'Foto',
		alt: 'Portrait von Philipp',
	},
	'portrait-timo': {
		titel: 'Timo',
		motiv: 'Portrait, Brustbild, ruhiger Hintergrund',
		format: '4:5',
		art: 'Foto',
		alt: 'Portrait von Timo',
	},
	'team-labor': {
		titel: 'Philipp und Timo im Labor',
		motiv: 'Beide bei der Arbeit am Versuchsaufbau',
		format: '3:2',
		art: 'Foto',
		alt: 'Philipp und Timo bei der Arbeit am Versuchsaufbau',
	},
} satisfies Record<string, FotoWunsch>;

export type FotoId = keyof typeof FOTOS;

export function istFotoId(wert: string): wert is FotoId {
	return wert in FOTOS;
}
