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
export const RECHT = {
	anbieter: [
		// idNr: Umsatzsteuer-ID (DE + 9 Ziffern) oder Wirtschafts-ID (mit Anhang wie -00001), nicht die Steuernummer.
		{ name: 'Philipp Schiecke', strasse: 'Spannhagenstr. 24', plz: '30655', ort: 'Hannover', idNr: 'DE343603491' },
		{ name: 'Timo Wöltje', strasse: 'Charlottenstr. 19', plz: '30449', ort: 'Hannover', idNr: 'DE357195293' },
	],
	// Verantwortlich für redaktionelle Inhalte (§ 18 Abs. 2 MStV): eine der beiden Personen.
	inhaltlichVerantwortlich: 'Philipp Schiecke',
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
