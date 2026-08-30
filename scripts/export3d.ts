import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { createUnitMesh } from '../src/lib/render3d/meshFactory';
import { UNIT_DEFINITIONS } from '../src/lib/engine/units/UnitDefinitions';
import fs from 'fs';
import path from 'path';

// Node.js FileReader Polyfill for Three.js GLTFExporter
class NodeFileReader {
	onload: any = null;
	onloadend: any = null;
	onerror: any = null;
	result: any = null;
	readAsArrayBuffer(blob: any) {
		blob
			.arrayBuffer()
			.then((buf: ArrayBuffer) => {
				this.result = buf;
				if (this.onload) this.onload({ target: this });
				if (this.onloadend) this.onloadend({ target: this });
			})
			.catch((err: any) => {
				if (this.onerror) this.onerror(err);
			});
	}
	readAsDataURL(blob: any) {
		blob
			.arrayBuffer()
			.then((buf: ArrayBuffer) => {
				const base64 = Buffer.from(buf).toString('base64');
				this.result = `data:${blob.type || 'application/octet-stream'};base64,${base64}`;
				if (this.onload) this.onload({ target: this });
				if (this.onloadend) this.onloadend({ target: this });
			})
			.catch((err: any) => {
				if (this.onerror) this.onerror(err);
			});
	}
}
(globalThis as any).FileReader = NodeFileReader;

export async function exportAll3DModels(outputDir = './exported_3d_models') {
	const exporter = new GLTFExporter();
	const resolvedDir = path.resolve(outputDir);
	fs.mkdirSync(resolvedDir, { recursive: true });

	const types = Object.keys(UNIT_DEFINITIONS);
	console.log(`Exporting all ${types.length} high-detail units to .GLB files in ${resolvedDir}...`);

	for (const type of types) {
		// Faction 0 (Blue)
		const meshBlue = createUnitMesh(type as any, 0);
		const glbBlue: any = await exporter.parseAsync(meshBlue, { binary: true });
		fs.writeFileSync(path.join(resolvedDir, `${type}_blue.glb`), Buffer.from(glbBlue as ArrayBuffer));

		// Faction 1 (Red)
		const meshRed = createUnitMesh(type as any, 1);
		const glbRed: any = await exporter.parseAsync(meshRed, { binary: true });
		fs.writeFileSync(path.join(resolvedDir, `${type}_red.glb`), Buffer.from(glbRed as ArrayBuffer));

		console.log(`  ✓ Exported ${type.padEnd(14)} -> ${type}_blue.glb & ${type}_red.glb`);
	}

	console.log(`\n🎉 Successfully exported all ${types.length * 2} .GLB models to ${resolvedDir}!\n`);
}

exportAll3DModels().catch(console.error);
