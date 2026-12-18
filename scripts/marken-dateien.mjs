// Erzeugt Favicon, App-Symbol und Vorschaubild (für geteilte Links) aus den Logo-Pfaden
// in src/data/logo.ts – einfarbig, hell auf Tiefsee.
// Aufruf: npm run marke   (nur nötig, wenn sich das Logo ändert)

import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { ACHSE, ACHSE_KLEIN, FLUX, PHYCO, SICHEL, SICHEL_KLEIN } from '../src/data/logo.ts';

const TIEFSEE = '#0B3540';
const NEBEL = '#F3FBF7';
const ziel = fileURLToPath(new URL('../public/', import.meta.url));

/** Quadratisches Symbol; `rund` = Eckenradius im Raster 200 × 200. */
const symbol = (rund) =>
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">` +
	`<rect width="200" height="200" rx="${rund}" fill="${TIEFSEE}"/>` +
	`<g transform="translate(100 100) scale(0.8) translate(-100 -100)" fill="${NEBEL}">` +
	`<path d="${ACHSE_KLEIN}"/><path d="${SICHEL_KLEIN}"/></g></svg>`;

/** Vorschaubild 1200 × 630: Logo mittig auf Tiefsee, dahinter ein feines Raster. */
const vorschau = () => {
	const linien = [];
	for (let x = 0; x <= 1200; x += 40) linien.push(`M${x} 0V630`);
	for (let y = 30; y <= 630; y += 40) linien.push(`M0 ${y}H1200`);
	const massstab = 720 / 570.29;
	return (
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">` +
		`<rect width="1200" height="630" fill="${TIEFSEE}"/>` +
		`<path d="${linien.join('')}" stroke="${NEBEL}" stroke-opacity="0.06" stroke-width="1" fill="none"/>` +
		`<g transform="translate(240 219) scale(${massstab}) translate(6 100.19)" fill="${NEBEL}">` +
		`<g transform="translate(-29.57 -101.97) scale(0.77817)"><path d="${ACHSE}"/><path d="${SICHEL}"/></g>` +
		`<g transform="translate(124.69 0)"><path d="${PHYCO}"/><path d="${FLUX}"/></g>` +
		`</g></svg>`
	);
};

const png = (svg, breite, hoehe = breite) =>
	sharp(Buffer.from(svg), { density: 384 }).resize(breite, hoehe).png({ compressionLevel: 9 });

await mkdir(ziel, { recursive: true });
await writeFile(ziel + 'favicon.svg', symbol(44) + '\n');
await png(symbol(44), 32).toFile(ziel + 'favicon-32.png');
await png(symbol(0), 180).toFile(ziel + 'apple-touch-icon.png');
await png(vorschau(), 1200, 630).toFile(ziel + 'og.png');

console.log('Geschrieben nach public/: favicon.svg, favicon-32.png, apple-touch-icon.png, og.png');
