// Erzeugt Favicon, App-Symbol und Vorschaubild (für geteilte Links) aus den Logo-Pfaden
// in src/data/logo.ts – Primärlogo, hell auf Tiefsee mit chlorophyllgrüner Sichel.
// Aufruf: npm run marke   (nur nötig, wenn sich das Logo ändert)

import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import {
	ACHSE,
	ACHSE_KLEIN,
	CHLOROPHYLL,
	FLUX,
	LOGO_FELD,
	MARKE_LAGE,
	PHYCO,
	SCHRIFT_LAGE,
	SICHEL,
	SICHEL_KLEIN,
} from '../src/data/logo.ts';

const TIEFSEE = '#0B3540';
const NEBEL = '#F3FBF7';
const ziel = fileURLToPath(new URL('../public/', import.meta.url));

/** Die beiden Teile der Bildmarke: Achse hell, Sichel grün. */
const marke = (achse, sichel) => `<path d="${achse}" fill="${NEBEL}"/><path d="${sichel}" fill="${CHLOROPHYLL}"/>`;

/**
 * Quadratisches Symbol im Raster 200 × 200.
 * `rund` = Eckenradius, `klein` = kräftigere Bildmarke für sehr kleine Größen.
 */
const symbol = (rund, klein) =>
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">` +
	`<rect width="200" height="200" rx="${rund}" fill="${TIEFSEE}"/>` +
	`<g transform="translate(100 100) scale(${klein ? 0.8 : 0.74}) translate(-100 -100)">` +
	(klein ? marke(ACHSE_KLEIN, SICHEL_KLEIN) : marke(ACHSE, SICHEL)) +
	`</g></svg>`;

/** Vorschaubild 1200 × 630: Logo mittig auf Tiefsee, dahinter ein feines Raster. */
const vorschau = () => {
	const linien = [];
	for (let x = 0; x <= 1200; x += 40) linien.push(`M${x} 0V630`);
	for (let y = 30; y <= 630; y += 40) linien.push(`M0 ${y}H1200`);
	const breite = 720;
	const massstab = breite / LOGO_FELD.breite;
	const links = (1200 - breite) / 2;
	const oben = (630 - LOGO_FELD.hoehe * massstab) / 2;
	return (
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">` +
		`<rect width="1200" height="630" fill="${TIEFSEE}"/>` +
		`<path d="${linien.join('')}" stroke="${NEBEL}" stroke-opacity="0.06" stroke-width="1" fill="none"/>` +
		`<g transform="translate(${links} ${oben.toFixed(2)}) scale(${massstab}) translate(${-LOGO_FELD.x} ${-LOGO_FELD.y})">` +
		`<g transform="${MARKE_LAGE}">${marke(ACHSE, SICHEL)}</g>` +
		`<g transform="${SCHRIFT_LAGE}" fill="${NEBEL}"><path d="${PHYCO}"/><path d="${FLUX}"/></g>` +
		`</g></svg>`
	);
};

const png = (svg, breite, hoehe = breite) =>
	sharp(Buffer.from(svg), { density: 384 }).resize(breite, hoehe).png({ compressionLevel: 9 });

await mkdir(ziel, { recursive: true });
await writeFile(ziel + 'favicon.svg', symbol(44, true) + '\n');
await png(symbol(44, true), 32).toFile(ziel + 'favicon-32.png');
await png(symbol(0, false), 180).toFile(ziel + 'apple-touch-icon.png');
await png(vorschau(), 1200, 630).toFile(ziel + 'og.png');

console.log('Geschrieben nach public/: favicon.svg, favicon-32.png, apple-touch-icon.png, og.png');
