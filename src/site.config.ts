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
	adresse: {
		strasse: 'Charlottenstr. 19',
		plz: '30449',
		ort: 'Hannover',
		land: 'Deutschland',
	},
};

// Pflichtangaben fürs Impressum (§ 5 DDG). Leere Felder werden nicht angezeigt –
// vor dem Livegang auf phycoflux.com bitte ausfüllen.
export const RECHT = {
	// Vollständiger Name des Unternehmens mit Rechtsform, z. B. „Phycoflux GbR“ oder „Phycoflux UG (haftungsbeschränkt)“.
	firmierung: '',
	// Vertretungsberechtigte Personen mit Vor- und Nachnamen.
	vertreten: [] as string[],
	// Nur bei eingetragenen Gesellschaften: Registergericht und Nummer, z. B. „Amtsgericht Hannover, HRB 123456“.
	register: '',
	// Umsatzsteuer-Identifikationsnummer, falls vorhanden.
	ustId: '',
	// Verantwortlich für redaktionelle Inhalte (§ 18 Abs. 2 MStV): Name, Anschrift wie oben.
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
