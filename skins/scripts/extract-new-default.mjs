/**
 * One-off: extract <svg> pairs from new-default-model.html for Svelte generation.
 */
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const htmlPath = join(root, 'new-default-model.html');
const html = readFileSync(htmlPath, 'utf8');

function extractSvgs(fragment) {
	const svgs = [];
	let i = 0;
	while (i < fragment.length) {
		const start = fragment.indexOf('<svg', i);
		if (start === -1) break;
		const depth = { svg: 1 };
		let j = start + 4;
		while (j < fragment.length && fragment[j] !== '>') j++;
		j++;
		while (j < fragment.length && depth.svg > 0) {
			const open = fragment.indexOf('<svg', j);
			const close = fragment.indexOf('</svg>', j);
			if (close === -1) throw new Error('unclosed svg');
			if (open !== -1 && open < close) {
				depth.svg++;
				j = open + 4;
			} else {
				depth.svg--;
				j = close + 6;
			}
		}
		svgs.push(fragment.slice(start, j));
		i = j;
	}
	return svgs;
}

/** Split on unit starts; each chunk has orientations + label */
const unitRegex = /<div class="unit(?: cp-card)?">/g;
const starts = [];
let m;
while ((m = unitRegex.exec(html)) !== null) {
	starts.push(m.index);
}
starts.push(html.length);

const units = [];
for (let u = 0; u < starts.length - 1; u++) {
	const chunk = html.slice(starts[u], starts[u + 1]);
	const labelMatch = chunk.match(/<div class="label">([^<]*)<\/div>/);
	if (!labelMatch) continue;
	const label = labelMatch[1].trim();
	const svgs = extractSvgs(chunk);
	units.push({ label, svgs, chunkLen: chunk.length });
}

// Debug: print
for (const u of units) {
	console.log(u.label, u.svgs.length);
}

const labelToBase = {
	'CONTROL POINT': null, // skip — use CAPTURE RING art as capture-point
	'CAPTURE RING': 'capture-point',
	DESTROYER: 'destroyer',
	BATTLESHIP: 'battleship',
	SUBMARINE: 'submarine',
	CARRIER: 'carrier',
	CORVETTE: 'corvette',
	'MINE LAYER': 'mine-layer',
	'HACKER SHIP': 'hacker-ship',
	DREADNOUGHT: 'dreadnought',
	TANK: 'tank',
	ARTILLERY: 'artillery',
	RECON: 'recon',
	'LAND HACKER': 'land-hacker',
	'ANTI-AIR': 'anti-air',
	'FLAME TANK': 'flame-tank',
	'COMBAT DRONE': 'combat-drone',
	'MARINE SQUAD': 'marine-squad',
	HOVERCRAFT: 'hovercraft'
};

function normalizeSvg(svg, kind) {
	let s = svg;
	// Unique filter ids from CP / CR sections → standard ids
	s = s.replace(/\bcp-ally-glow\b/g, 'ally-glow');
	s = s.replace(/\bcp-enemy-glow\b/g, 'enemy-glow');
	s = s.replace(/\bcp-neutral-glow\b/g, 'neutral-glow');
	s = s.replace(/\bcr-ally-glow\b/g, 'ally-glow');
	s = s.replace(/\bcr-enemy-glow\b/g, 'enemy-glow');
	s = s.replace(/\bcr-neutral-glow\b/g, 'neutral-glow');
	// Ensure xmlns on root svg for Svelte
	if (!/\bxmlns=/.test(s)) {
		s = s.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
	}
	// Document-level filters: inject defs if using ally-glow and missing defs in this svg
	const needsAllyDefs = /url\(#ally-glow\)/.test(s) && !/<filter[^>]*id="ally-glow"/.test(s);
	const needsEnemyDefs = /url\(#enemy-glow\)/.test(s) && !/<filter[^>]*id="enemy-glow"/.test(s);
	const defsBlock = `<defs>
      <filter id="ally-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/>
        <feFlood flood-color="#2266ff" flood-opacity="0.85" result="color"/>
        <feComposite in="color" in2="blur" operator="in" result="glow"/>
        <feMerge>
          <feMergeNode in="glow"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      <filter id="enemy-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/>
        <feFlood flood-color="#ff3322" flood-opacity="0.85" result="color"/>
        <feComposite in="color" in2="blur" operator="in" result="glow"/>
        <feMerge>
          <feMergeNode in="glow"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>`;
	if (needsAllyDefs || needsEnemyDefs) {
		if (!/<defs>/.test(s)) {
			s = s.replace(/<svg([^>]*)>/, `<svg$1>${defsBlock}`);
		}
	}
	return s;
}

function pascalFromKebab(slug) {
	return slug
		.split('-')
		.map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
		.join('');
}

const outDir = join(root, 'src/lib/new-default');
mkdirSync(outDir, { recursive: true });

const exports = [];
exports.push(`export { default as Banner } from './banner.svelte';`);

const svelteTemplate = (aria, inner) => `<div class="unit-sprite" aria-label="${aria}">
${inner}
</div>

<style>
	.unit-sprite {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 100%;
	}

	.unit-sprite :global(svg) {
		display: block;
		max-width: 100%;
		height: auto;
	}
</style>
`;

for (const u of units) {
	const base = labelToBase[u.label];
	if (!base) continue;
	if (u.svgs.length < 2) {
		console.error('Not enough svgs for', u.label, u.svgs.length);
		process.exit(1);
	}
	const allySvg = normalizeSvg(u.svgs[0], 'ally');
	const enemySvg = normalizeSvg(u.svgs[1], 'enemy');

	const p = pascalFromKebab(base);
	const allyName = `${p}Ally`;
	const enemyName = `${p}Enemy`;

	writeFileSync(join(outDir, `${base}-ally.svelte`), svelteTemplate(`New default ${base.replace(/-/g, ' ')} ally`, allySvg));
	writeFileSync(join(outDir, `${base}-enemy.svelte`), svelteTemplate(`New default ${base.replace(/-/g, ' ')} enemy`, enemySvg));
	exports.push(`export { default as ${allyName} } from './${base}-ally.svelte';`);
	exports.push(`export { default as ${enemyName} } from './${base}-enemy.svelte';`);
}

// Banner: reuse destroyer ally svg from generated file text
const destroyerPath = join(outDir, 'destroyer-ally.svelte');
const destroyerContent = readFileSync(destroyerPath, 'utf8');
const innerMatch = destroyerContent.match(/<div class="unit-sprite"[^>]*>\n([\s\S]*)\n<\/div>\n\n<style>/);
const svgOnly = innerMatch ? innerMatch[1].trim() : '';
writeFileSync(
	join(outDir, 'banner.svelte'),
	`<div class="banner-wrap" aria-label="New default banner">
${svgOnly}
</div>

<style>
	.banner-wrap {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 100%;
	}

	.banner-wrap :global(svg) {
		display: block;
		max-width: 100%;
		height: auto;
	}
</style>
`
);

writeFileSync(join(outDir, 'index.ts'), exports.join('\n') + '\n');

console.log('Wrote', outDir);
