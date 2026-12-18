import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blogbeiträge: Markdown- oder MDX-Dateien in src/content/blog/.
const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			titel: z.string(),
			// Ein bis zwei Sätze für Übersicht, Suchmaschinen und RSS.
			beschreibung: z.string(),
			datum: z.coerce.date(),
			aktualisiert: z.coerce.date().optional(),
			autor: z.string().default('Philipp & Timo'),
			themen: z.array(z.string()).default([]),
			// Titelbild: entweder ein Bildplatz aus src/data/fotos.ts …
			titelfoto: z.string().optional(),
			// … oder eine Bilddatei (relativer Pfad) samt Alternativtext.
			titelbild: image().optional(),
			titelbildAlt: z.string().optional(),
			// true: Beitrag ist nur lokal (npm run dev) sichtbar, nicht auf der veröffentlichten Seite.
			entwurf: z.boolean().default(false),
		}),
});

export const collections = { blog };
