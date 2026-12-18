// @ts-check

import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// Adresse und Unterpfad der Seite.
// Lokal und auf der eigenen Domain: https://phycoflux.com und "/".
// Auf GitHub Pages setzt der Workflow (.github/workflows/deploy.yml) beide Werte selbst,
// z. B. https://<konto>.github.io und "/<repository>".
// Immer https: Bis das Zertifikat für die eigene Domain ausgestellt ist, meldet GitHub Pages die Adresse noch mit http.
const site = (process.env.SITE_URL || 'https://phycoflux.com').replace(/^http:/, 'https:');
const unterpfad = (process.env.BASE_PATH || '').replace(/^\/+|\/+$/g, '');
const base = unterpfad ? `/${unterpfad}` : '/';

/**
 * Stellt in Markdown-Texten den Unterpfad vor Links, die mit "/" beginnen.
 * So funktionieren Links wie [Projekte](/projekte/) auch unter https://<konto>.github.io/<repository>/.
 */
function unterpfadFuerLinks() {
	const vorsatz = base === '/' ? '' : base;
	return () => ({
		name: 'unterpfad-fuer-links',
		element: {
			filter: ['a'],
			/** @param {any} knoten @param {any} ctx */
			visit(knoten, ctx) {
				const ziel = knoten.properties?.href;
				if (!vorsatz || typeof ziel !== 'string') return;
				if (ziel.startsWith('/') && !ziel.startsWith('//') && !ziel.startsWith(vorsatz + '/')) {
					ctx.setProperty(knoten, 'href', vorsatz + ziel);
				}
			},
		},
	});
}

// https://astro.build/config
export default defineConfig({
	site,
	base,
	trailingSlash: 'always',
	// HTML nicht zusammenstauchen: Dabei gingen Leerzeichen an Zeilenumbrüchen vor Links und kursiven Wörtern verloren.
	compressHTML: false,
	integrations: [mdx(), sitemap()],
	markdown: {
		processor: satteri({ hastPlugins: [unterpfadFuerLinks()] }),
	},
	// Die Schriften werden beim Bauen geladen und mit der Seite ausgeliefert –
	// Besucher rufen nichts von fremden Servern ab.
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'Outfit',
			cssVariable: '--font-outfit',
			weights: ['300 700'],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'Source Serif 4',
			cssVariable: '--font-source-serif',
			weights: ['400 700'],
			styles: ['normal', 'italic'],
			subsets: ['latin'],
			fallbacks: ['Georgia', 'serif'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'IBM Plex Mono',
			cssVariable: '--font-plex-mono',
			weights: [400, 500],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['ui-monospace', 'monospace'],
		},
	],
});
