import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { pfad } from '../lib/pfad';
import { SEITE } from '../site.config';

export async function GET(context) {
	const beitraege = (await getCollection('blog', ({ data }) => !data.entwurf)).sort(
		(a, b) => b.data.datum.valueOf() - a.data.datum.valueOf() || a.id.localeCompare(b.id),
	);

	return rss({
		title: `${SEITE.name} – Blog`,
		description: 'Aktuelles aus dem Forschungsvorhaben von Phycoflux.',
		// Adresse der Startseite – samt Unterpfad, falls die Seite unter einem läuft.
		site: new URL(pfad('/'), context.site),
		items: beitraege.map((beitrag) => ({
			title: beitrag.data.titel,
			description: beitrag.data.beschreibung,
			pubDate: beitrag.data.datum,
			categories: beitrag.data.themen,
			link: pfad(`/blog/${beitrag.id}/`),
		})),
		customData: '<language>de-de</language>',
	});
}
