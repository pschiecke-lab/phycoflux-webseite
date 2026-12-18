import type { ImageMetadata } from 'astro';
import type { FotoId } from '../data/fotos';

// Alle Dateien in src/assets/fotos. Der Dateiname ohne Endung ist der Schlüssel aus src/data/fotos.ts.
const dateien = import.meta.glob<{ default: ImageMetadata }>(
	'../assets/fotos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
	{ eager: true },
);

const vorhanden = new Map<string, ImageMetadata>();
for (const [pfad, modul] of Object.entries(dateien)) {
	const name = pfad.split('/').pop()!.replace(/\.[^.]+$/, '');
	vorhanden.set(name, modul.default);
}

/** Liefert das Foto zu einem Bildplatz – oder undefined, solange noch keine Datei abgelegt ist. */
export function fotoDatei(id: FotoId): ImageMetadata | undefined {
	return vorhanden.get(id);
}
