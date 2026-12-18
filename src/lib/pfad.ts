const basis = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** Interner Link, der auch unter einem Unterpfad funktioniert (GitHub Pages: /<repository>/…). */
export function pfad(ziel: string): string {
	return basis + (ziel.startsWith('/') ? ziel : '/' + ziel);
}

/** Ist die Seite `aktuell` die Zielseite oder eine ihrer Unterseiten? */
export function istAktiv(aktuell: string, ziel: string): boolean {
	const voll = pfad(ziel);
	const norm = (s: string) => (s.endsWith('/') ? s : s + '/');
	return norm(aktuell).startsWith(norm(voll));
}

const datumLang = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const monatJahr = new Intl.DateTimeFormat('de-DE', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export const formatDatum = (d: Date) => datumLang.format(d);
export const formatMonat = (d: Date) => monatJahr.format(d);
