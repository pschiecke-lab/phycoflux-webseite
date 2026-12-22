// Zentrale Angaben zur Seite. Was hier steht, erscheint in Kopf- und Fußzeile,
// auf der Kontaktseite, im Impressum und in den Metadaten.

export const SEITE = {
	name: 'Phycoflux',
	untertitel: 'Einzelzellanalyse für Mikroalgen',
	beschreibung:
		'Phycoflux arbeitet an einem Forschungsvorhaben zur automatisierten Wachstumsanalyse von Mikroalgen auf Einzelzellebene – in einer mikrofluidischen Kultivierungsplattform mit präziser Licht- und Pumpensteuerung.',
	vorhaben:
		'Automatisierte Wachstumsanalyse auf Einzelzellebene in einer mikrofluidischen Kultivierungsplattform für Chlorella vulgaris mit präziser Licht- und Pumpensteuerung',
	domain: 'phycoflux.com',

	email: 'info@phycoflux.com',
	// Leer lassen, wenn keine Telefonnummer auf der Seite stehen soll.
	telefon: '+49 176 74722447',
	// Fußzeile und Kontaktseite nennen nur den Ort. Die Anschriften stehen allein in Impressum und Datenschutz (RECHT).
	ort: 'Hannover',
};

// Pflichtangaben fürs Impressum (§ 5 DDG) und die Datenschutzseite.
// Phycoflux ist keine Gesellschaft, sondern der gemeinsame Auftritt zweier Selbstständiger.
// Solange ein Nachname oder eine Anschrift fehlt, bleibt auf der veröffentlichten Seite die bisherige Angabe stehen;
// die lokale Vorschau (npm run dev) zeigt, was noch fehlt.
export const RECHT = {
	anbieter: [
		// ustId: Umsatzsteuer- oder Wirtschafts-Identifikationsnummer, falls vorhanden (nicht die Steuernummer).
		{ vorname: 'Philipp', nachname: '', strasse: '', plz: '', ort: '', ustId: '' },
		{ vorname: 'Timo', nachname: '', strasse: 'Charlottenstr. 19', plz: '30449', ort: 'Hannover', ustId: '' },
	],
	// Bisherige Angabe, nur solange oben etwas fehlt.
	uebergang: { strasse: 'Charlottenstr. 19', plz: '30449', ort: 'Hannover', land: 'Deutschland' },
	// Verantwortlich für redaktionelle Inhalte (§ 18 Abs. 2 MStV): voller Name einer der beiden Personen.
	inhaltlichVerantwortlich: '',
};

export const NAVIGATION = [
	{ titel: 'Vorhaben', pfad: '/vorhaben/' },
	{ titel: 'Blog', pfad: '/blog/' },
	{ titel: 'Über uns', pfad: '/ueber-uns/' },
	{ titel: 'Kontakt', pfad: '/kontakt/' },
];

export const TEAM = [
	{
		name: 'Philipp',
		foto: 'portrait-philipp',
		abschluss: 'M. Sc. Pflanzenbiotechnologie',
	},
	{
		name: 'Timo',
		foto: 'portrait-timo',
		abschluss: 'M. Sc. Pflanzenbiotechnologie',
	},
] as const;
