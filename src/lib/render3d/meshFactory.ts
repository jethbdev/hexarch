import * as THREE from 'three';
import type { Faction, TerrainType, UnitType } from '$lib/engine/state/types';
import { buildAegisVanguardVehicle } from './units/aegis/vanguardVehicle';
import { buildAegisBreakerVehicle } from './units/aegis/breakerVehicle';
import { buildAegisMarksmanVehicle } from './units/aegis/marksmanVehicle';
import { buildAegisScoutVehicle } from './units/aegis/scoutVehicle';
import { buildAegisPhantomStealth } from './units/aegis/phantomStealth';
import { buildAegisJammerPlatform } from './units/aegis/jammerPlatform';
import { buildAegisMedicSupport } from './units/aegis/medicSupport';
import { buildAegisSentinelPylon } from './units/aegis/sentinelPylon';
import { buildAegisVindicatorAssault } from './units/aegis/vindicatorAssault';
import { buildAegisSkirmisherJet } from './units/aegis/skirmisherJet';
import { buildAegisSwarmDrone } from './units/aegis/swarmDrone';

import { buildVoidVanguardCrawler } from './units/void/vanguardCrawler';
import { buildVoidBreakerDestroyer } from './units/void/breakerDestroyer';
import { buildVoidMarksmanHover } from './units/void/marksmanHover';
import { buildVoidScoutSkimmer } from './units/void/scoutSkimmer';
import { buildVoidPhantomAssassin } from './units/void/phantomAssassin';
import { buildVoidJammerDisruptor } from './units/void/jammerDisruptor';
import { buildVoidMedicSalvager } from './units/void/medicSalvager';
import { buildVoidSentinelFortress } from './units/void/sentinelFortress';
import { buildVoidVindicatorBattering } from './units/void/vindicatorBattering';
import { buildVoidSkirmisherInterceptor } from './units/void/skirmisherInterceptor';
import { buildVoidSwarmSkimmer } from './units/void/swarmSkimmer';

export const HEX_RADIUS = 1.0;
export const HEX_HEIGHT = 1.5 * HEX_RADIUS;
export const SQRT3 = Math.sqrt(3);
export const HEX_WIDTH = SQRT3 * HEX_RADIUS;

// Seeded pseudo-random generator based on seed integer
export function pseudoRandom(seed: number): number {
	const x = Math.sin(seed++) * 10000;
	return x - Math.floor(x);
}

// Procedural Flat-Top Hex Base Geometry
export const hexBaseGeometry = new THREE.CylinderGeometry(
	HEX_RADIUS,
	HEX_RADIUS * 0.98,
	0.25,
	6,
	1
);
hexBaseGeometry.rotateY(Math.PI / 6);

/**
 * Generates a high-definition procedural texture for a hex tile face matching the 2D version:
 * - 2D terrain palette fill color
 * - 3D top-left to bottom-right bevel gradient (#hex-bevel)
 * - Tactical micro-texture (subtle tech grid scanlines / oceanic flow / stipple noise)
 * - Inset beveled boundary ring and glowing boundary stroke
 */
export function createProceduralHexTexture(
	fillColor: string,
	strokeColor: string,
	terrain: TerrainType,
	isLand = false
): THREE.CanvasTexture {
	if (typeof document === 'undefined') {
		const data = new Uint8Array([10, 30, 48, 255]);
		const texture = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
		texture.needsUpdate = true;
		return texture as unknown as THREE.CanvasTexture;
	}

	const canvas = document.createElement('canvas');
	canvas.width = 256;
	canvas.height = 256;
	const ctx = canvas.getContext('2d')!;

	const cx = 128;
	const cy = 128;
	const radius = 122;

	function makeHexPath(r: number) {
		ctx.beginPath();
		for (let i = 0; i < 6; i++) {
			const angle = (i * Math.PI) / 3;
			const x = cx + r * Math.cos(angle);
			const y = cy - r * Math.sin(angle);
			if (i === 0) ctx.moveTo(x, y);
			else ctx.lineTo(x, y);
		}
		ctx.closePath();
	}

	// 1. Base Fill matching 2D Palette
	makeHexPath(radius);
	ctx.fillStyle = fillColor;
	ctx.fill();

	// 2. Terrain-specific micro-texture & environmental details
	if (terrain === 'storm') {
		// Dark tempest oceanic maelstrom
		const stormGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, radius);
		stormGrad.addColorStop(0, 'rgba(30, 58, 90, 0.45)');
		stormGrad.addColorStop(0.5, 'rgba(15, 30, 50, 0.35)');
		stormGrad.addColorStop(1, 'rgba(6, 14, 24, 0.65)');
		makeHexPath(radius - 2);
		ctx.fillStyle = stormGrad;
		ctx.fill();

		// Electric lightning arcs
		ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
		ctx.lineWidth = 1.8;
		for (let a = 0; a < 3; a++) {
			ctx.beginPath();
			ctx.arc(cx, cy, 32 + a * 28, a * 1.6, a * 1.6 + Math.PI * 0.7);
			ctx.stroke();
		}
	} else if (terrain === 'current') {
		// Ocean current stream texture: Smooth hydrodynamic glow clipped perfectly to hex
		const flowGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, radius);
		flowGrad.addColorStop(0, 'rgba(0, 240, 255, 0.35)');
		flowGrad.addColorStop(0.6, 'rgba(0, 180, 220, 0.18)');
		flowGrad.addColorStop(1, 'rgba(5, 48, 48, 0.05)');
		makeHexPath(radius - 2);
		ctx.fillStyle = flowGrad;
		ctx.fill();
	} else if (isLand || terrain === 'high_terrain') {
		// Earthy / mossy tactile micro stipple pattern
		ctx.save();
		makeHexPath(radius - 3);
		ctx.clip();
		const imgData = ctx.getImageData(0, 0, 256, 256);
		const data = imgData.data;
		for (let p = 0; p < data.length; p += 4) {
			if (data[p + 3] > 0) {
				const n = (Math.sin(p * 12.9898) * 43758.5453) % 1;
				const variation = (n - 0.5) * 26;
				data[p] = Math.max(0, Math.min(255, data[p] + variation));
				data[p + 1] = Math.max(0, Math.min(255, data[p + 1] + variation * 1.2));
				data[p + 2] = Math.max(0, Math.min(255, data[p + 2] + variation * 0.8));
			}
		}
		ctx.putImageData(imgData, 0, 0);
		ctx.restore();
	} else {
		// Sea Open Water: deep oceanic abyss vignette + subtle tactical grid scanlines
		const oceanDepth = ctx.createRadialGradient(cx, cy, 15, cx, cy, radius);
		oceanDepth.addColorStop(0, 'rgba(8, 38, 68, 0.45)');
		oceanDepth.addColorStop(0.65, 'rgba(6, 24, 45, 0.3)');
		oceanDepth.addColorStop(1, 'rgba(3, 12, 22, 0.7)');
		makeHexPath(radius - 2);
		ctx.fillStyle = oceanDepth;
		ctx.fill();

		// Subtle tactical micro grid scanlines
		ctx.save();
		makeHexPath(radius - 4);
		ctx.clip();
		ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
		ctx.lineWidth = 1;
		for (let gy = 20; gy < 240; gy += 14) {
			ctx.beginPath();
			ctx.moveTo(20, gy);
			ctx.lineTo(240, gy);
			ctx.stroke();
		}
		ctx.restore();
	}

	// 3. 3D Bevel Gradient Overlay (matching 2D #hex-bevel)
	const bevelGrad = ctx.createLinearGradient(20, 20, 230, 230);
	bevelGrad.addColorStop(0, 'rgba(255, 255, 255, 0.18)');
	bevelGrad.addColorStop(0.35, 'rgba(255, 255, 255, 0.05)');
	bevelGrad.addColorStop(0.65, 'rgba(0, 0, 0, 0.08)');
	bevelGrad.addColorStop(1, 'rgba(0, 0, 0, 0.45)');
	makeHexPath(radius - 1);
	ctx.fillStyle = bevelGrad;
	ctx.fill();

	// 4. Inset Beveled Rim (inner border highlight)
	makeHexPath(radius - 7);
	ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
	ctx.lineWidth = 1.5;
	ctx.stroke();

	// 5. Outer Crisp Glowing Hex Boundary
	makeHexPath(radius - 1.5);
	ctx.strokeStyle = strokeColor;
	ctx.lineWidth = 3;
	ctx.stroke();

	const texture = new THREE.CanvasTexture(canvas);
	texture.colorSpace = THREE.SRGBColorSpace;
	texture.needsUpdate = true;
	return texture;
}

// ---------------------------------------------------------------------------
// Procedural Island Geometry: Natural rock peaks, sandy mounds & coastal foliage
// ---------------------------------------------------------------------------
export function createIslandGeometry(seed: number, isLandMatch = false): THREE.Group {
	const group = new THREE.Group();
	group.name = 'islandFeatureRoot';

	if (!isLandMatch) {
		// ==================== TROPICAL OCEAN ATOLL (SEA MATCH) ====================
		// 1. Dual-Tiered Sandy Shoreline Base (Wet sand perimeter + dry sunlit dunes)
		const wetSandGeo = new THREE.CylinderGeometry(HEX_RADIUS * 0.88, HEX_RADIUS * 0.96, 0.12, 6);
		wetSandGeo.rotateY(Math.PI / 6);
		const wetSandMat = new THREE.MeshStandardMaterial({
			color: 0xa89369,
			roughness: 0.92,
			metalness: 0.05,
			flatShading: true
		});
		const wetSand = new THREE.Mesh(wetSandGeo, wetSandMat);
		wetSand.position.y = 0.06;
		wetSand.receiveShadow = true;
		group.add(wetSand);

		const drySandGeo = new THREE.CylinderGeometry(HEX_RADIUS * 0.74, HEX_RADIUS * 0.84, 0.16, 6);
		drySandGeo.rotateY(Math.PI / 6);
		const drySandMat = new THREE.MeshStandardMaterial({
			color: 0xdfce9f,
			roughness: 0.85,
			flatShading: true
		});
		const drySand = new THREE.Mesh(drySandGeo, drySandMat);
		drySand.position.y = 0.14;
		drySand.receiveShadow = true;
		group.add(drySand);

		// 2. Weathered Granite / Basalt Crag Peaks with Moss Caps
		const numPeaks = 3 + Math.floor(pseudoRandom(seed * 11) * 3);
		for (let i = 0; i < numPeaks; i++) {
			const rX = (pseudoRandom(seed * 7 + i * 3) - 0.5) * (HEX_RADIUS * 0.55);
			const rZ = (pseudoRandom(seed * 13 + i * 5) - 0.5) * (HEX_RADIUS * 0.55);
			const height = 0.55 + pseudoRandom(seed * 19 + i * 7) * 0.75;
			const baseRadius = 0.2 + pseudoRandom(seed * 23 + i * 9) * 0.22;

			const coneGeo = new THREE.ConeGeometry(baseRadius, height, 6);
			const posAttr = coneGeo.attributes.position;
			for (let v = 0; v < posAttr.count; v++) {
				const vx = posAttr.getX(v);
				const vy = posAttr.getY(v);
				const vz = posAttr.getZ(v);
				const noise = (pseudoRandom(seed + v * 5 + i * 11) - 0.5) * 0.07;
				posAttr.setXYZ(v, vx + noise, vy, vz + noise);
			}
			coneGeo.computeVertexNormals();

			const rockColors = [0x475569, 0x52525b, 0x64748b, 0x3f3f46];
			const rockMat = new THREE.MeshStandardMaterial({
				color: rockColors[i % rockColors.length],
				roughness: 0.9,
				metalness: 0.1,
				flatShading: true
			});

			const rockMesh = new THREE.Mesh(coneGeo, rockMat);
			rockMesh.position.set(rX, height / 2 + 0.18, rZ);
			rockMesh.rotation.y = pseudoRandom(seed * 31 + i) * Math.PI;
			rockMesh.castShadow = true;
			rockMesh.receiveShadow = true;
			group.add(rockMesh);

			// Moss cap atop the peak
			if (height > 0.7) {
				const mossGeo = new THREE.ConeGeometry(baseRadius * 0.65, height * 0.35, 5);
				const mossMat = new THREE.MeshStandardMaterial({
					color: 0x15803d,
					roughness: 0.85,
					flatShading: true
				});
				const mossMesh = new THREE.Mesh(mossGeo, mossMat);
				mossMesh.position.set(rX, height * 0.85 + 0.18, rZ);
				mossMesh.castShadow = true;
				group.add(mossMesh);
			}
		}

		// 3. Shoreline Coastal Boulders / Pebbles
		for (let b = 0; b < 6; b++) {
			const bAngle = pseudoRandom(seed * 41 + b * 13) * Math.PI * 2;
			const bDist = HEX_RADIUS * 0.72 + pseudoRandom(seed * 47 + b) * (HEX_RADIUS * 0.14);
			const bX = Math.cos(bAngle) * bDist;
			const bZ = Math.sin(bAngle) * bDist;
			const bSize = 0.04 + pseudoRandom(seed * 53 + b) * 0.05;

			const bGeo = new THREE.DodecahedronGeometry(bSize, 0);
			const bMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.95, flatShading: true });
			const bMesh = new THREE.Mesh(bGeo, bMat);
			bMesh.position.set(bX, 0.12 + bSize * 0.5, bZ);
			bMesh.castShadow = true;
			bMesh.receiveShadow = true;
			group.add(bMesh);
		}

		// 4. Procedural Tropical Palm Trees with Tiered Fronds & Curving Trunks
		const foliageGroup = new THREE.Group();
		foliageGroup.name = 'islandFoliage';
		const numTrees = 3 + Math.floor(pseudoRandom(seed * 29) * 2);

		for (let t = 0; t < numTrees; t++) {
			const treeAngle = pseudoRandom(seed * 61 + t * 17) * Math.PI * 2;
			const treeDist = 0.12 + pseudoRandom(seed * 67 + t) * (HEX_RADIUS * 0.45);
			const treeX = Math.cos(treeAngle) * treeDist;
			const treeZ = Math.sin(treeAngle) * treeDist;
			const trunkHeight = 0.38 + pseudoRandom(seed * 71 + t) * 0.18;

			// Curving palm trunk segments
			const trunkSegments = 4;
			const segHeight = trunkHeight / trunkSegments;
			let currX = treeX;
			let currZ = treeZ;
			let currY = 0.18;
			const leanDirX = (pseudoRandom(seed * 73 + t) - 0.5) * 0.12;
			const leanDirZ = (pseudoRandom(seed * 79 + t) - 0.5) * 0.12;

			for (let s = 0; s < trunkSegments; s++) {
				const rBottom = 0.032 - s * 0.004;
				const rTop = 0.028 - s * 0.004;
				const segGeo = new THREE.CylinderGeometry(rTop, rBottom, segHeight, 5);
				const trunkMat = new THREE.MeshStandardMaterial({
					color: s % 2 === 0 ? 0x78350f : 0x92400e,
					roughness: 0.9,
					flatShading: true
				});
				const segMesh = new THREE.Mesh(segGeo, trunkMat);
				segMesh.position.set(currX, currY + segHeight / 2, currZ);
				segMesh.rotation.z = leanDirX * 1.5;
				segMesh.rotation.x = leanDirZ * 1.5;
				segMesh.castShadow = true;
				foliageGroup.add(segMesh);

				currX += leanDirX * segHeight;
				currZ += leanDirZ * segHeight;
				currY += segHeight;
			}

			// Tiered Umbrella Palm Canopy (Layered radial fronds)
			const numFronds = 6;
			for (let f = 0; f < numFronds; f++) {
				const frondAngle = (f * Math.PI * 2) / numFronds + (pseudoRandom(seed + t + f) - 0.5) * 0.2;
				const frondLength = 0.22 + pseudoRandom(seed * 83 + f) * 0.06;

				const frondShape = new THREE.Shape();
				frondShape.moveTo(0, 0);
				frondShape.quadraticCurveTo(frondLength * 0.5, 0.04, frondLength, 0);
				frondShape.quadraticCurveTo(frondLength * 0.5, -0.04, 0, 0);

				const frondGeo = new THREE.ShapeGeometry(frondShape);
				const frondMat = new THREE.MeshStandardMaterial({
					color: f % 2 === 0 ? 0x16a34a : 0x22c55e,
					roughness: 0.65,
					side: THREE.DoubleSide,
					flatShading: true
				});

				const frondMesh = new THREE.Mesh(frondGeo, frondMat);
				frondMesh.position.set(currX, currY + 0.02, currZ);
				frondMesh.rotation.y = frondAngle;
				frondMesh.rotation.z = -0.32 - pseudoRandom(seed + f) * 0.15; // Droop angle
				frondMesh.castShadow = true;
				foliageGroup.add(frondMesh);
			}

			// Coastal shrubbery bush at tree base
			const bushGeo = new THREE.DodecahedronGeometry(0.08, 0);
			const bushMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.8, flatShading: true });
			const bush = new THREE.Mesh(bushGeo, bushMat);
			bush.position.set(treeX + 0.05, 0.22, treeZ + 0.04);
			bush.castShadow = true;
			foliageGroup.add(bush);
		}
		group.add(foliageGroup);

	} else {
		// ==================== JUNGLE RUINS / FOREST CITADEL (LAND MATCH) ====================
		// 1. Earthen Forest Floor Plateau
		const earthGeo = new THREE.CylinderGeometry(HEX_RADIUS * 0.86, HEX_RADIUS * 0.95, 0.18, 6);
		earthGeo.rotateY(Math.PI / 6);
		const earthMat = new THREE.MeshStandardMaterial({
			color: 0x1e3a1e,
			roughness: 0.95,
			flatShading: true
		});
		const earth = new THREE.Mesh(earthGeo, earthMat);
		earth.position.y = 0.09;
		earth.receiveShadow = true;
		group.add(earth);

		// 2. Ancient Weathered Megaliths / Stepped Stone Ruins
		const numMonoliths = 3 + Math.floor(pseudoRandom(seed * 13) * 2);
		for (let m = 0; m < numMonoliths; m++) {
			const mX = (pseudoRandom(seed * 17 + m * 5) - 0.5) * (HEX_RADIUS * 0.5);
			const mZ = (pseudoRandom(seed * 23 + m * 7) - 0.5) * (HEX_RADIUS * 0.5);
			const mWidth = 0.18 + pseudoRandom(seed * 29 + m) * 0.14;
			const mHeight = 0.45 + pseudoRandom(seed * 31 + m) * 0.45;
			const mDepth = 0.18 + pseudoRandom(seed * 37 + m) * 0.14;

			const monoGeo = new THREE.BoxGeometry(mWidth, mHeight, mDepth);
			const monoMat = new THREE.MeshStandardMaterial({
				color: m % 2 === 0 ? 0x374151 : 0x4b5563,
				roughness: 0.95,
				flatShading: true
			});
			const monoMesh = new THREE.Mesh(monoGeo, monoMat);
			monoMesh.position.set(mX, 0.18 + mHeight / 2, mZ);
			monoMesh.rotation.y = pseudoRandom(seed * 43 + m) * Math.PI;
			monoMesh.rotation.z = (pseudoRandom(seed * 47 + m) - 0.5) * 0.12;
			monoMesh.castShadow = true;
			monoMesh.receiveShadow = true;
			group.add(monoMesh);

			// Overgrown climbing vine band
			const vineGeo = new THREE.BoxGeometry(mWidth * 1.05, 0.06, mDepth * 1.05);
			const vineMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.8, flatShading: true });
			const vine = new THREE.Mesh(vineGeo, vineMat);
			vine.position.set(mX, 0.18 + mHeight * 0.6, mZ);
			vine.rotation.y = monoMesh.rotation.y;
			group.add(vine);
		}

		// 3. Giant Ancient Canopy Trees with Buttress Roots
		const jungleGroup = new THREE.Group();
		const numJungleTrees = 3;
		for (let j = 0; j < numJungleTrees; j++) {
			const jX = (pseudoRandom(seed * 51 + j * 9) - 0.5) * (HEX_RADIUS * 0.6);
			const jZ = (pseudoRandom(seed * 59 + j * 11) - 0.5) * (HEX_RADIUS * 0.6);
			const jHeight = 0.55 + pseudoRandom(seed * 67 + j) * 0.25;

			// Trunk with buttress roots
			const trunkGeo = new THREE.CylinderGeometry(0.04, 0.09, jHeight, 6);
			const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3e2723, roughness: 0.9, flatShading: true });
			const trunk = new THREE.Mesh(trunkGeo, trunkMat);
			trunk.position.set(jX, 0.18 + jHeight / 2, jZ);
			trunk.castShadow = true;
			jungleGroup.add(trunk);

			// Dense Tiered Canopy Dome
			for (let layer = 0; layer < 2; layer++) {
				const canopyR = 0.26 - layer * 0.06;
				const canopyGeo = new THREE.DodecahedronGeometry(canopyR, 1);
				const canopyColors = [0x14532d, 0x166534, 0x15803d];
				const canopyMat = new THREE.MeshStandardMaterial({
					color: canopyColors[(j + layer) % canopyColors.length],
					roughness: 0.85,
					flatShading: true
				});
				const canopy = new THREE.Mesh(canopyGeo, canopyMat);
				canopy.position.set(jX, 0.18 + jHeight + layer * 0.14, jZ);
				canopy.castShadow = true;
				jungleGroup.add(canopy);
			}
		}
		group.add(jungleGroup);
	}

	return group;
}

// ---------------------------------------------------------------------------
// Procedural High Terrain Geometry: Jagged rocky cliffs and ridges
// ---------------------------------------------------------------------------
export function createHighTerrainGeometry(seed: number): THREE.Group {
	const group = new THREE.Group();
	group.name = 'cliffFeatureRoot';

	// 1. Stratified Mountain Spires & Ridges
	const numSpires = 5 + Math.floor(pseudoRandom(seed * 17) * 2);
	for (let i = 0; i < numSpires; i++) {
		const rX = (pseudoRandom(seed * 3 + i * 7) - 0.5) * (HEX_RADIUS * 0.72);
		const rZ = (pseudoRandom(seed * 29 + i * 11) - 0.5) * (HEX_RADIUS * 0.72);
		const width = 0.28 + pseudoRandom(seed * 5 + i) * 0.24;
		const height = 0.75 + pseudoRandom(seed * 7 + i * 3) * 0.95;
		const depth = 0.28 + pseudoRandom(seed * 11 + i) * 0.24;

		const spireGeo = new THREE.ConeGeometry(Math.max(width, depth) * 0.75, height, 5);
		const pos = spireGeo.attributes.position;
		for (let v = 0; v < pos.count; v++) {
			const py = pos.getY(v);
			const px = pos.getX(v);
			const pz = pos.getZ(v);
			const noise = (pseudoRandom(seed + v * 3 + i * 7) - 0.5) * 0.08;
			pos.setXYZ(v, px + noise, py, pz + noise);
		}
		spireGeo.computeVertexNormals();

		const rockColors = [0x334155, 0x475569, 0x1e293b, 0x52525b, 0x64748b];
		const rockMat = new THREE.MeshStandardMaterial({
			color: rockColors[i % rockColors.length],
			roughness: 0.92,
			metalness: 0.15,
			flatShading: true
		});

		const spireMesh = new THREE.Mesh(spireGeo, rockMat);
		spireMesh.position.set(rX, height / 2 + 0.12, rZ);
		spireMesh.rotation.y = pseudoRandom(seed * 41 + i) * Math.PI;
		spireMesh.castShadow = true;
		spireMesh.receiveShadow = true;
		group.add(spireMesh);

		// High mountain crest lichen/frost highlight
		if (height > 1.1) {
			const frostGeo = new THREE.ConeGeometry(Math.max(width, depth) * 0.42, height * 0.28, 5);
			const frostMat = new THREE.MeshStandardMaterial({
				color: 0xcfd8dc,
				roughness: 0.8,
				flatShading: true
			});
			const frost = new THREE.Mesh(frostGeo, frostMat);
			frost.position.set(rX, height * 0.88 + 0.12, rZ);
			frost.rotation.y = spireMesh.rotation.y;
			frost.castShadow = true;
			group.add(frost);
		}
	}

	// 2. Talus Scree & Angular Boulders at base
	for (let b = 0; b < 8; b++) {
		const bX = (pseudoRandom(seed * 53 + b * 7) - 0.5) * (HEX_RADIUS * 0.85);
		const bZ = (pseudoRandom(seed * 59 + b * 11) - 0.5) * (HEX_RADIUS * 0.85);
		const bSize = 0.05 + pseudoRandom(seed * 61 + b) * 0.06;

		const bGeo = new THREE.DodecahedronGeometry(bSize, 0);
		const bMat = new THREE.MeshStandardMaterial({
			color: 0x475569,
			roughness: 0.95,
			flatShading: true
		});
		const bMesh = new THREE.Mesh(bGeo, bMat);
		bMesh.position.set(bX, 0.12 + bSize * 0.5, bZ);
		bMesh.castShadow = true;
		bMesh.receiveShadow = true;
		group.add(bMesh);
	}

	return group;
}

// ---------------------------------------------------------------------------
// Procedural Storm Volume: Organic Tempest Clouds & Lightning Arcs (No Circles/Funnels)
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// Procedural Storm Volume: Dynamic Billowing Clouds, Rain Downpour & Lightning
// ---------------------------------------------------------------------------
export function createStormMesh(): THREE.Group {
	const group = new THREE.Group();
	group.name = 'stormMeshRoot';

	// 1. Dynamic Billowing Thundercloud Canopy (11 Organic morphing cloud puffs)
	const cloudGroup = new THREE.Group();
	cloudGroup.name = 'stormClouds';

	const puffConfigs = [
		{ x: 0, y: 0.74, z: 0, r: 0.54, phase: 0.0, speed: 1.8 }, // Central Anvil Dome
		{ x: 0, y: 0.68, z: -0.48, r: 0.44, phase: 1.2, speed: 2.1 }, // North
		{ x: 0, y: 0.68, z: 0.48, r: 0.44, phase: 2.4, speed: 1.9 }, // South
		{ x: 0.48, y: 0.66, z: -0.26, r: 0.45, phase: 3.6, speed: 2.3 }, // North-East
		{ x: 0.48, y: 0.66, z: 0.26, r: 0.45, phase: 4.8, speed: 2.0 }, // South-East
		{ x: -0.48, y: 0.66, z: -0.26, r: 0.45, phase: 5.2, speed: 2.2 }, // North-West
		{ x: -0.48, y: 0.66, z: 0.26, r: 0.45, phase: 0.7, speed: 1.7 }, // South-West
		{ x: 0.24, y: 0.82, z: 0.14, r: 0.4, phase: 1.9, speed: 2.4 }, // Upper Crest East
		{ x: -0.2, y: 0.8, z: -0.16, r: 0.38, phase: 3.1, speed: 2.5 }, // Upper Crest West
		{ x: 0.15, y: 0.58, z: 0.42, r: 0.32, phase: 4.1, speed: 2.2 }, // Lower Shelf South
		{ x: -0.15, y: 0.58, z: -0.42, r: 0.32, phase: 0.5, speed: 2.0 } // Lower Shelf North
	];

	puffConfigs.forEach((p, idx) => {
		const puffGeo = new THREE.DodecahedronGeometry(p.r, 1);
		const puffMat = new THREE.MeshStandardMaterial({
			color: idx === 0 ? 0x1e293b : idx % 2 === 0 ? 0x0f172a : 0x182434,
			emissive: 0x0284c7,
			emissiveIntensity: 0.0,
			roughness: 0.9,
			metalness: 0.15,
			transparent: true,
			opacity: 0.88,
			flatShading: true
		});
		const puff = new THREE.Mesh(puffGeo, puffMat);
		puff.position.set(p.x, p.y, p.z);
		puff.userData = {
			baseX: p.x,
			baseY: p.y,
			baseZ: p.z,
			baseR: p.r,
			phase: p.phase,
			speed: p.speed,
			idx
		};
		puff.castShadow = true;
		cloudGroup.add(puff);
	});
	group.add(cloudGroup);

	// 2. Animated Downpour Rain Streaks (Translucent falling rain veil)
	const rainGroup = new THREE.Group();
	rainGroup.name = 'stormRain';

	const rainPositions: number[] = [];
	const rainCount = 48;
	for (let i = 0; i < rainCount; i++) {
		const rx = (pseudoRandom(i * 17) - 0.5) * 1.15;
		const rz = (pseudoRandom(i * 29) - 0.5) * 1.15;
		const ry = 0.15 + pseudoRandom(i * 41) * 0.5;
		const len = 0.14 + pseudoRandom(i * 53) * 0.09;
		rainPositions.push(rx + 0.035, ry + len, rz);
		rainPositions.push(rx, ry, rz);
	}
	const rainGeo = new THREE.BufferGeometry();
	rainGeo.setAttribute('position', new THREE.Float32BufferAttribute(rainPositions, 3));
	const rainMat = new THREE.LineBasicMaterial({
		color: 0x38bdf8,
		transparent: true,
		opacity: 0.5
	});
	const rainLines = new THREE.LineSegments(rainGeo, rainMat);
	rainGroup.add(rainLines);
	group.add(rainGroup);

	// 3. Dynamic Branching Lightning Bolt Array
	const lightningGroup = new THREE.Group();
	lightningGroup.name = 'stormLightning';
	lightningGroup.visible = false;

	const boltMat = new THREE.LineBasicMaterial({
		color: 0xffffff,
		transparent: true,
		opacity: 0.95
	});
	// Main bolt
	const boltGeo = new THREE.BufferGeometry();
	boltGeo.setFromPoints([
		new THREE.Vector3(0, 0.78, 0),
		new THREE.Vector3(-0.09, 0.58, 0.05),
		new THREE.Vector3(0.13, 0.38, -0.04),
		new THREE.Vector3(-0.06, 0.2, 0.08),
		new THREE.Vector3(0.06, 0.08, 0.0)
	]);
	const boltLine = new THREE.Line(boltGeo, boltMat);
	boltLine.name = 'boltLine';
	lightningGroup.add(boltLine);

	// Branch bolt
	const branchGeo = new THREE.BufferGeometry();
	branchGeo.setFromPoints([
		new THREE.Vector3(0.13, 0.38, -0.04),
		new THREE.Vector3(0.24, 0.24, 0.02),
		new THREE.Vector3(0.18, 0.1, 0.06)
	]);
	const branchLine = new THREE.Line(branchGeo, boltMat);
	lightningGroup.add(branchLine);

	group.add(lightningGroup);

	return group;
}

// ---------------------------------------------------------------------------
// Procedural Current Tile: Bioluminescent Ocean Rapids & Hydrodynamic Flow
// ---------------------------------------------------------------------------
export function createCurrentMesh(): THREE.Group {
	const group = new THREE.Group();
	group.name = 'currentMeshRoot';

	// 1. Aerodynamic Hydrodynamic Stream Gliders (Swept-back fluid profile)
	const hydrofoilShape = new THREE.Shape();
	hydrofoilShape.moveTo(-0.24, 0.08);
	hydrofoilShape.quadraticCurveTo(-0.04, 0.06, 0.18, 0);
	hydrofoilShape.quadraticCurveTo(-0.04, -0.06, -0.24, -0.08);
	hydrofoilShape.quadraticCurveTo(-0.12, 0, -0.24, 0.08);
	hydrofoilShape.closePath();

	const extrudeSettings = {
		depth: 0.025,
		bevelEnabled: true,
		bevelSegments: 2,
		steps: 1,
		bevelSize: 0.01,
		bevelThickness: 0.01
	};

	const hydrofoilGeo = new THREE.ExtrudeGeometry(hydrofoilShape, extrudeSettings);
	hydrofoilGeo.rotateX(-Math.PI / 2);

	const streamMat = new THREE.MeshStandardMaterial({
		color: 0x00f0ff,
		emissive: 0x00b4d8,
		emissiveIntensity: 0.95,
		metalness: 0.9,
		roughness: 0.1,
		transparent: true,
		opacity: 0.85
	});

	// 3 graceful stream lanes (North, Center Main Surge, South)
	const lanes = [
		{ z: -0.25, phaseOffset: 0.0, scale: 0.85 },
		{ z: 0.0, phaseOffset: 0.38, scale: 1.15 },
		{ z: 0.25, phaseOffset: 0.72, scale: 0.85 }
	];

	const streamGroup = new THREE.Group();
	streamGroup.name = 'streamLanes';

	lanes.forEach((lane, idx) => {
		const mesh = new THREE.Mesh(hydrofoilGeo, streamMat.clone());
		mesh.scale.set(lane.scale, lane.scale, lane.scale);
		mesh.position.set(0, 0.12, lane.z);
		mesh.userData = { laneZ: lane.z, phaseOffset: lane.phaseOffset, idx };
		streamGroup.add(mesh);
	});
	group.add(streamGroup);

	// 2. Bioluminescent Curved Surface Wake Ribbons (Horizontal wave trails)
	const wakeGroup = new THREE.Group();
	wakeGroup.name = 'wakeRibbons';

	const ribbonMat = new THREE.MeshBasicMaterial({
		color: 0x38bdf8,
		transparent: true,
		opacity: 0.45,
		side: THREE.DoubleSide
	});

	for (const zOff of [-0.3, -0.1, 0.1, 0.3]) {
		const ribbonShape = new THREE.Shape();
		ribbonShape.moveTo(-0.55, -0.025);
		ribbonShape.quadraticCurveTo(0, 0.03, 0.55, -0.015);
		ribbonShape.quadraticCurveTo(0, 0.05, -0.55, -0.005);
		ribbonShape.closePath();

		const ribbonGeo = new THREE.ShapeGeometry(ribbonShape);
		ribbonGeo.rotateX(-Math.PI / 2);
		const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
		ribbonMesh.position.set(0, 0.11, zOff);
		wakeGroup.add(ribbonMesh);
	}
	group.add(wakeGroup);

	return group;
}

// ---------------------------------------------------------------------------
// Procedural Control Point Beacon: Holographic Vertical Energy Column & Rings
// ---------------------------------------------------------------------------
export function createControlPointBeacon(owner?: number | null): THREE.Group {
	const group = new THREE.Group();
	group.name = 'beaconRoot';
	const color = owner === 0 ? 0x3b82f6 : owner === 1 ? 0xef4444 : 0x38bdf8;

	// 1. Base pedestal
	const pedestalGeo = new THREE.CylinderGeometry(0.24, 0.36, 0.22, 6);
	pedestalGeo.rotateY(Math.PI / 6);
	const pedestalMat = new THREE.MeshStandardMaterial({
		color: 0x0f172a,
		metalness: 0.9,
		roughness: 0.2,
		flatShading: true
	});
	const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
	pedestal.position.y = 0.11;
	pedestal.receiveShadow = true;
	group.add(pedestal);

	// 2. Base Energy Ring
	const ringGeo = new THREE.TorusGeometry(HEX_RADIUS * 0.6, 0.045, 8, 24);
	const ringMat = new THREE.MeshStandardMaterial({
		color,
		emissive: color,
		emissiveIntensity: 0.75,
		metalness: 0.8,
		roughness: 0.1
	});
	const ring = new THREE.Mesh(ringGeo, ringMat);
	ring.rotation.x = Math.PI / 2;
	ring.position.y = 0.14;
	group.add(ring);

	// 3. Towering Holographic Vertical Beam
	const beamGeo = new THREE.CylinderGeometry(0.08, 0.22, 2.4, 12, 1, true);
	const beamMat = new THREE.MeshBasicMaterial({
		color,
		transparent: true,
		opacity: 0.35,
		side: THREE.DoubleSide
	});
	const beam = new THREE.Mesh(beamGeo, beamMat);
	beam.name = 'beaconBeam';
	beam.position.y = 1.35;
	group.add(beam);

	// 4. Ascending Harmonic Light Rings
	const harmonicRingGeo = new THREE.TorusGeometry(0.22, 0.02, 6, 16);
	const harmonicRingMat = new THREE.MeshBasicMaterial({
		color: 0xffffff,
		transparent: true,
		opacity: 0.75
	});
	const ring1 = new THREE.Mesh(harmonicRingGeo, harmonicRingMat);
	ring1.name = 'beaconHarmonic1';
	ring1.rotation.x = Math.PI / 2;
	ring1.position.y = 0.7;
	group.add(ring1);

	const ring2 = new THREE.Mesh(harmonicRingGeo, harmonicRingMat);
	ring2.name = 'beaconHarmonic2';
	ring2.rotation.x = Math.PI / 2;
	ring2.position.y = 1.3;
	group.add(ring2);

	// 5. Floating Apex Crystal
	const crystalGeo = new THREE.OctahedronGeometry(0.18, 0);
	const crystalMat = new THREE.MeshStandardMaterial({
		color,
		emissive: color,
		emissiveIntensity: 1.2,
		roughness: 0.1
	});
	const crystal = new THREE.Mesh(crystalGeo, crystalMat);
	crystal.position.y = 1.15;
	crystal.name = 'beaconCrystal';
	group.add(crystal);

	return group;
}

// ---------------------------------------------------------------------------
// PROCEDURAL PARAMETRIC GEOMETRY BUILDERS (Continuous, Seamless Mesh Topology)
// ---------------------------------------------------------------------------

/**
 * Generates an authentic continuous tank track assembly with looped tread band,
 * track cleats (grousers), double-dish road wheels, elevated idler, toothed sprocket, and return rollers.
 */
function createTankTrackAssembly(
	trackWidth = 0.12,
	trackHeight = 0.18,
	trackLength = 0.82,
	wheelRadius = 0.065,
	numRoadWheels = 5,
	darkMat: THREE.Material,
	metalMat: THREE.Material,
	chromeMat: THREE.Material
): THREE.Group {
	const group = new THREE.Group();

	const zF = trackLength * 0.5 - 0.06;
	const zR = -trackLength * 0.5 + 0.06;
	const yBot = 0.02;
	const yTop = trackHeight;
	const yMid = (yBot + yTop) * 0.5;

	// 1. Continuous Track Tread Loop Geometry
	const shape = new THREE.Shape();
	shape.moveTo(0.04, zF - 0.04);
	shape.quadraticCurveTo(yMid, zF + 0.04, yTop, zF - 0.04);
	shape.lineTo(yTop, zR + 0.04);
	shape.quadraticCurveTo(yMid, zR - 0.04, yBot, zR + 0.04);
	shape.lineTo(yBot, zF - 0.04);

	const extrudeSettings = {
		steps: 1,
		depth: trackWidth,
		bevelEnabled: true,
		bevelThickness: 0.008,
		bevelSize: 0.006,
		bevelSegments: 2
	};

	const trackGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
	trackGeo.rotateY(Math.PI / 2);
	trackGeo.translate(-trackWidth * 0.5, 0, 0);

	const trackMesh = new THREE.Mesh(trackGeo, darkMat);
	group.add(trackMesh);

	// 2. Individual Track Cleat Shoes (Grousers) along top and bottom runs
	const numCleats = 12;
	for (let i = 0; i <= numCleats; i++) {
		const z = zR + (zF - zR) * (i / numCleats);
		// Top Cleat
		const cleatTop = new THREE.Mesh(new THREE.BoxGeometry(trackWidth * 1.05, 0.012, 0.024), metalMat);
		cleatTop.position.set(0, yTop + 0.008, z);
		group.add(cleatTop);

		// Bottom Cleat (Grip ridges on ground)
		const cleatBot = new THREE.Mesh(new THREE.BoxGeometry(trackWidth * 1.05, 0.008, 0.024), metalMat);
		cleatBot.position.set(0, yBot - 0.004, z);
		group.add(cleatBot);
	}

	// 3. Road Wheels (Bottom row touching ground)
	const wheelSpacing = (zF - zR - 0.08) / (numRoadWheels - 1);
	for (let i = 0; i < numRoadWheels; i++) {
		const z = zR + 0.04 + i * wheelSpacing;
		const wheelY = wheelRadius + 0.01;

		const wheel = new THREE.Mesh(new THREE.CylinderGeometry(wheelRadius, wheelRadius, trackWidth * 0.75, 14), metalMat);
		wheel.rotation.z = Math.PI / 2;
		wheel.position.set(0, wheelY, z);
		group.add(wheel);

		const rubberRim = new THREE.Mesh(new THREE.CylinderGeometry(wheelRadius, wheelRadius, trackWidth * 0.2, 14), darkMat);
		rubberRim.rotation.z = Math.PI / 2;
		rubberRim.position.set(0, wheelY, z);
		group.add(rubberRim);

		const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, trackWidth * 0.85, 8), chromeMat);
		hub.rotation.z = Math.PI / 2;
		hub.position.set(0, wheelY, z);
		group.add(hub);
	}

	// 4. Front Idler Wheel (Elevated for obstacle climbing)
	const idler = new THREE.Mesh(new THREE.CylinderGeometry(wheelRadius * 0.85, wheelRadius * 0.85, trackWidth * 0.7, 12), metalMat);
	idler.rotation.z = Math.PI / 2;
	idler.position.set(0, yMid + 0.01, zF);
	group.add(idler);

	// 5. Rear Drive Sprocket (with Drive Cogs)
	const sprocket = new THREE.Mesh(new THREE.CylinderGeometry(wheelRadius * 0.9, wheelRadius * 0.9, trackWidth * 0.7, 10), metalMat);
	sprocket.rotation.z = Math.PI / 2;
	sprocket.position.set(0, yMid + 0.01, zR);
	group.add(sprocket);

	// 6. Top Return Rollers
	for (const z of [zR + (zF - zR) * 0.33, zR + (zF - zR) * 0.67]) {
		const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, trackWidth * 0.6, 8), metalMat);
		roller.rotation.z = Math.PI / 2;
		roller.position.set(0, yTop - 0.025, z);
		group.add(roller);
	}

	return group;
}

/**
 * Generates a continuous, flared, wave-piercing warship hull with smooth bow-to-stern lofting
 */
function createWarshipHullGeo(
	wDeck: number,
	wKeel: number,
	hHull: number,
	lenTotal: number,
	bowFraction = 0.38,
	sternFraction = 0.22,
	bowSheer = 1.2
): THREE.BufferGeometry {
	const geo = new THREE.BufferGeometry();

	const zBow = lenTotal * 0.5;
	const zFore = lenTotal * (0.5 - bowFraction * 0.5);
	const zMidF = lenTotal * 0.15;
	const zMidR = -lenTotal * 0.15;
	const zQtr = -lenTotal * (0.5 - sternFraction * 0.5);
	const zStern = -lenTotal * 0.5;

	const stations = [
		{ z: zBow, wD: 0.02, wK: 0.01, yD: hHull * bowSheer, yK: 0.02 },
		{ z: zFore, wD: wDeck * 0.72, wK: wKeel * 0.45, yD: hHull * (1.0 + (bowSheer - 1.0) * 0.4), yK: 0 },
		{ z: zMidF, wD: wDeck, wK: wKeel, yD: hHull, yK: 0 },
		{ z: zMidR, wD: wDeck, wK: wKeel, yD: hHull, yK: 0 },
		{ z: zQtr, wD: wDeck * 0.9, wK: wKeel * 0.75, yD: hHull, yK: 0.01 },
		{ z: zStern, wD: wDeck * 0.78, wK: wKeel * 0.65, yD: hHull, yK: 0.03 }
	];

	const positions: number[] = [];
	const indices: number[] = [];

	stations.forEach((st) => {
		positions.push(
			-st.wD * 0.5,
			st.yD,
			st.z, // 0: Port Deck
			st.wD * 0.5,
			st.yD,
			st.z, // 1: Starboard Deck
			-st.wK * 0.5,
			st.yK,
			st.z, // 2: Port Keel
			st.wK * 0.5,
			st.yK,
			st.z // 3: Starboard Keel
		);
	});

	for (let i = 0; i < stations.length - 1; i++) {
		const s0 = i * 4;
		const s1 = (i + 1) * 4;

		// Top Deck Face
		indices.push(s0 + 0, s1 + 0, s1 + 1);
		indices.push(s0 + 0, s1 + 1, s0 + 1);

		// Port Freeboard Flank
		indices.push(s0 + 0, s0 + 2, s1 + 2);
		indices.push(s0 + 0, s1 + 2, s1 + 0);

		// Starboard Freeboard Flank
		indices.push(s0 + 1, s1 + 1, s1 + 3);
		indices.push(s0 + 1, s1 + 3, s0 + 3);

		// Bottom Keel
		indices.push(s0 + 2, s1 + 3, s1 + 2);
		indices.push(s0 + 2, s0 + 3, s1 + 3);
	}

	// Bow Cap (Knife Edge)
	indices.push(0, 2, 3);
	indices.push(0, 3, 1);

	// Stern Transom Cap
	const last = (stations.length - 1) * 4;
	indices.push(last + 0, last + 1, last + 3);
	indices.push(last + 0, last + 3, last + 2);

	geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
	geo.setIndex(indices);
	geo.computeVertexNormals();

	return geo;
}

/**
 * Generates a continuous, sloped armored vehicle chassis with upper/lower glacis and engine deck
 */
function createArmoredChassisGeo(
	wDeck: number,
	wLower: number,
	hTotal: number,
	hGround: number,
	lenTotal: number,
	glacisLen = 0.24,
	rearSlopeLen = 0.16
): THREE.BufferGeometry {
	const geo = new THREE.BufferGeometry();

	const zNose = lenTotal * 0.5;
	const zGlacis = lenTotal * 0.5 - glacisLen;
	const zDeckRear = -lenTotal * 0.5 + rearSlopeLen;
	const zTail = -lenTotal * 0.5;

	const stations = [
		{ z: zNose, wT: wDeck * 0.82, wB: wLower * 0.72, yT: hGround + hTotal * 0.45, yB: hGround + hTotal * 0.2 },
		{ z: zGlacis, wT: wDeck, wB: wLower, yT: hGround + hTotal, yB: hGround },
		{ z: 0, wT: wDeck, wB: wLower, yT: hGround + hTotal, yB: hGround },
		{ z: zDeckRear, wT: wDeck, wB: wLower, yT: hGround + hTotal, yB: hGround },
		{ z: zTail, wT: wDeck * 0.9, wB: wLower * 0.85, yT: hGround + hTotal * 0.72, yB: hGround + hTotal * 0.15 }
	];

	const positions: number[] = [];
	const indices: number[] = [];

	stations.forEach((st) => {
		positions.push(
			-st.wT * 0.5,
			st.yT,
			st.z, // 0: Port Top
			st.wT * 0.5,
			st.yT,
			st.z, // 1: Starboard Top
			-st.wB * 0.5,
			st.yB,
			st.z, // 2: Port Bottom
			st.wB * 0.5,
			st.yB,
			st.z // 3: Starboard Bottom
		);
	});

	for (let i = 0; i < stations.length - 1; i++) {
		const s0 = i * 4;
		const s1 = (i + 1) * 4;

		// Top Deck
		indices.push(s0 + 0, s1 + 0, s1 + 1);
		indices.push(s0 + 0, s1 + 1, s0 + 1);

		// Port Flank
		indices.push(s0 + 0, s0 + 2, s1 + 2);
		indices.push(s0 + 0, s1 + 2, s1 + 0);

		// Starboard Flank
		indices.push(s0 + 1, s1 + 1, s1 + 3);
		indices.push(s0 + 1, s1 + 3, s0 + 3);

		// Bottom Belly
		indices.push(s0 + 2, s1 + 3, s1 + 2);
		indices.push(s0 + 2, s0 + 3, s1 + 3);
	}

	// Front Lower Glacis Cap
	indices.push(0, 2, 3);
	indices.push(0, 3, 1);

	// Rear Engine Plate Cap
	const last = (stations.length - 1) * 4;
	indices.push(last + 0, last + 1, last + 3);
	indices.push(last + 0, last + 3, last + 2);

	geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
	geo.setIndex(indices);
	geo.computeVertexNormals();

	return geo;
}

/**
 * Generates a faceted tumblehome deckhouse / citadel with radar-deflecting sloped walls
 */
function createTaperedDeckhouseGeo(
	wBottom: number,
	wTop: number,
	lenBottom: number,
	lenTop: number,
	height: number,
	zOffsetTop = -0.02
): THREE.BufferGeometry {
	const geo = new THREE.BufferGeometry();

	const hwB = wBottom * 0.5;
	const hwT = wTop * 0.5;
	const hlB = lenBottom * 0.5;
	const hlT = lenTop * 0.5;

	const positions = [
		// Top 4 vertices
		-hwT,
		height,
		hlT + zOffsetTop, // 0: Top FL
		hwT,
		height,
		hlT + zOffsetTop, // 1: Top FR
		hwT,
		height,
		-hlT + zOffsetTop, // 2: Top RR
		-hwT,
		height,
		-hlT + zOffsetTop, // 3: Top RL

		// Bottom 4 vertices
		-hwB,
		0,
		hlB, // 4: Bot FL
		hwB,
		0,
		hlB, // 5: Bot FR
		hwB,
		0,
		-hlB, // 6: Bot RR
		-hwB,
		0,
		-hlB // 7: Bot RL
	];

	const indices = [
		// Top Face
		0, 1, 2, 0, 2, 3,
		// Front Face
		4, 5, 1, 4, 1, 0,
		// Right Face
		5, 6, 2, 5, 2, 1,
		// Rear Face
		6, 7, 3, 6, 3, 2,
		// Left Face
		7, 4, 0, 7, 0, 3,
		// Bottom Face
		7, 6, 5, 7, 5, 4
	];

	geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
	geo.setIndex(indices);
	geo.computeVertexNormals();
	return geo;
}

// ---------------------------------------------------------------------------
// UNIT 3D MODELS (High-Detail Tactical Warships, Armor & Aircraft)
// ---------------------------------------------------------------------------
// COMIC-STYLE CEL SHADING & TOON GRADIENT MAP
// ---------------------------------------------------------------------------

export function createComicToonGradientMap(): THREE.CanvasTexture {
	if (typeof document === 'undefined') {
		const data = new Uint8Array([35, 100, 190, 255]);
		const tex = new THREE.DataTexture(data, 4, 1, THREE.RGBAFormat);
		tex.needsUpdate = true;
		return tex as unknown as THREE.CanvasTexture;
	}
	const canvas = document.createElement('canvas');
	canvas.width = 4;
	canvas.height = 1;
	const ctx = canvas.getContext('2d')!;
	// 4 discrete comic cel steps: Deep Inked Shadow -> Mid Shadow -> Vibrant Midtone -> Specular Highlight
	ctx.fillStyle = '#1e2430';
	ctx.fillRect(0, 0, 1, 1);
	ctx.fillStyle = '#475569';
	ctx.fillRect(1, 0, 1, 1);
	ctx.fillStyle = '#94a3b8';
	ctx.fillRect(2, 0, 1, 1);
	ctx.fillStyle = '#ffffff';
	ctx.fillRect(3, 0, 1, 1);

	const texture = new THREE.CanvasTexture(canvas);
	texture.minFilter = THREE.NearestFilter;
	texture.magFilter = THREE.NearestFilter;
	return texture;
}

let cachedToonMap: THREE.CanvasTexture | null = null;
function getToonMap(): THREE.CanvasTexture {
	if (!cachedToonMap) {
		cachedToonMap = createComicToonGradientMap();
	}
	return cachedToonMap;
}

// ---------------------------------------------------------------------------
// UNIT 3D MODELS (Comic-Tech Cel-Shaded Warships, Armor & Aircraft)
// ---------------------------------------------------------------------------

export function createUnitMesh(type: UnitType, playerId: number): THREE.Group {
	const isPlayer0 = playerId === 0;
	let modelInstance: { root: THREE.Group } | null = null;

	if (isPlayer0) {
		// Aegis Alliance
		switch (type) {
			case 'tank':
				modelInstance = buildAegisVanguardVehicle();
				break;
			case 'artillery':
			case 'battleship':
			case 'dreadnought':
				modelInstance = buildAegisBreakerVehicle();
				break;
			case 'anti_air':
				modelInstance = buildAegisMarksmanVehicle();
				break;
			case 'recon':
			case 'corvette':
				modelInstance = buildAegisScoutVehicle();
				break;
			case 'submarine':
				modelInstance = buildAegisPhantomStealth();
				break;
			case 'land_hacker':
			case 'hacker_ship':
				modelInstance = buildAegisJammerPlatform();
				break;
			case 'hovercraft':
			case 'marine_squad':
				modelInstance = buildAegisMedicSupport();
				break;
			case 'mine_layer':
				modelInstance = buildAegisSentinelPylon();
				break;
			case 'flame_tank':
				modelInstance = buildAegisVindicatorAssault();
				break;
			case 'destroyer':
				modelInstance = buildAegisSkirmisherJet();
				break;
			case 'combat_drone':
			case 'carrier':
			default:
				modelInstance = buildAegisSwarmDrone();
				break;
		}
	} else {
		// Void Dominion
		switch (type) {
			case 'tank':
				modelInstance = buildVoidVanguardCrawler();
				break;
			case 'artillery':
			case 'battleship':
			case 'dreadnought':
				modelInstance = buildVoidBreakerDestroyer();
				break;
			case 'anti_air':
				modelInstance = buildVoidMarksmanHover();
				break;
			case 'recon':
			case 'corvette':
				modelInstance = buildVoidScoutSkimmer();
				break;
			case 'submarine':
				modelInstance = buildVoidPhantomAssassin();
				break;
			case 'land_hacker':
			case 'hacker_ship':
				modelInstance = buildVoidJammerDisruptor();
				break;
			case 'hovercraft':
			case 'marine_squad':
				modelInstance = buildVoidMedicSalvager();
				break;
			case 'mine_layer':
				modelInstance = buildVoidSentinelFortress();
				break;
			case 'flame_tank':
				modelInstance = buildVoidVindicatorBattering();
				break;
			case 'destroyer':
				modelInstance = buildVoidSkirmisherInterceptor();
				break;
			case 'combat_drone':
			case 'carrier':
			default:
				modelInstance = buildVoidSwarmSkimmer();
				break;
		}
	}

	if (modelInstance) {
		const unitGroup = modelInstance.root;
		// Measure unscaled geometry bounding box to fit inside hex tile
		const bbox = new THREE.Box3().setFromObject(unitGroup);
		const size = new THREE.Vector3();
		bbox.getSize(size);
		const maxDim = Math.max(size.x, size.z);

		// Target maximum footprint inside 1.0 hex radius is ~1.15 units (comfortably within 1.73 diameter)
		const targetFootprint = 1.15;
		const scale = maxDim > 0 ? Math.min(0.22, targetFootprint / maxDim) : 0.20;

		unitGroup.scale.set(scale, scale, scale);
		// Default resting heading: Blue fleet looks East (+X), Red fleet looks West (-X)
		unitGroup.rotation.y = playerId === 0 ? Math.PI / 2 : -Math.PI / 2;
		return unitGroup;
	}

	const group = new THREE.Group();
	const toonMap = getToonMap();

	// Comic-Style Saturated & High-Contrast Palettes (Blue Hero Faction vs Crimson Red Faction)
	const hullColor = isPlayer0 ? 0x0284c7 : 0xdc2626; // Saturated Comic Blue vs Crimson Red
	const hullLightColor = isPlayer0 ? 0x38bdf8 : 0xf87171; // Upper Deck Highlight Plate
	const darkMetal = 0x0b1320; // Deep Comic Inked Hull & Underbody
	const gunmetal = 0x1e293b; // Inked Gun Barrels & Machinery
	const chromeMetal = 0xffffff; // Specular Comic Gleam & Muzzle Tips

	// Team identification colors & neon visors
	const teamColor = isPlayer0 ? 0x38bdf8 : 0xef4444;
	const teamGlow = isPlayer0 ? 0x67e8f9 : 0xfca5a5; // High-Intensity Neon Glow

	// Comic Cel-Shaded Materials with 4-Tier Quantized Gradient Map
	const hullMat = new THREE.MeshToonMaterial({
		color: hullColor,
		gradientMap: toonMap
	});

	const upperHullMat = new THREE.MeshToonMaterial({
		color: hullLightColor,
		gradientMap: toonMap
	});

	const darkMat = new THREE.MeshToonMaterial({
		color: darkMetal,
		gradientMap: toonMap
	});

	const gunmetalMat = new THREE.MeshToonMaterial({
		color: gunmetal,
		gradientMap: toonMap
	});

	const chromeMat = new THREE.MeshToonMaterial({
		color: chromeMetal,
		gradientMap: toonMap
	});

	// Precision Team Micro-Highlights & Neon Visors
	const teamStripeMat = new THREE.MeshBasicMaterial({
		color: teamColor
	});

	const teamGlowMat = new THREE.MeshBasicMaterial({
		color: teamGlow
	});

	const cyberGlowMat = new THREE.MeshBasicMaterial({
		color: 0x10b981
	});

	const flameGlowMat = new THREE.MeshBasicMaterial({
		color: 0xf97316
	});

	switch (type) {
		// =======================================================================
		// SEA FLEET (Continuous Flared Hulls & Sloped Superstructures)
		// =======================================================================

		case 'destroyer': {
			// Guided-Missile Stealth Destroyer
			const hullGeo = createWarshipHullGeo(0.38, 0.22, 0.16, 1.28, 0.42, 0.24, 1.25);
			const hull = new THREE.Mesh(hullGeo, hullMat);
			group.add(hull);

			// Bulbous Sonar Bow Dome (Underwater)
			const sonarBow = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), darkMat);
			sonarBow.position.set(0, 0.04, 0.62);
			group.add(sonarBow);

			const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.385, 0.014, 1.18), teamStripeMat);
			stripe.position.set(0, 0.16, 0.06);
			group.add(stripe);

			// Sloped Tumblehome Stealth Deckhouse
			const bridgeGeo = createTaperedDeckhouseGeo(0.28, 0.22, 0.46, 0.34, 0.18, -0.04);
			const bridge = new THREE.Mesh(bridgeGeo, upperHullMat);
			bridge.position.set(0, 0.16, 0.08);
			group.add(bridge);

			const visor = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.016, 0.025), teamGlowMat);
			visor.position.set(0, 0.31, 0.24);
			group.add(visor);

			// 16-Cell VLS Missile Silo Hatch Grid
			const vlsDeck = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.02, 0.22), darkMat);
			vlsDeck.position.set(0, 0.17, 0.44);
			group.add(vlsDeck);

			for (let gx = -0.08; gx <= 0.08; gx += 0.05) {
				for (let gz = -0.06; gz <= 0.06; gz += 0.04) {
					const hatch = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.006, 0.026), gunmetalMat);
					hatch.position.set(gx, 0.183, 0.44 + gz);
					group.add(hatch);
				}
			}

			// Dual Raked Stealth Exhaust Stacks
			for (const z of [-0.16, -0.28]) {
				const stackGeo = createTaperedDeckhouseGeo(0.09, 0.07, 0.1, 0.08, 0.14, -0.02);
				const stack = new THREE.Mesh(stackGeo, gunmetalMat);
				stack.position.set(0, 0.16, z);
				group.add(stack);
			}

			// Aft Helipad Deck with Landing Cross
			const helipad = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.01, 0.28), darkMat);
			helipad.position.set(0, 0.165, -0.46);
			group.add(helipad);

			const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.004, 0.14), chromeMat);
			hBar.position.set(-0.045, 0.172, -0.46);
			group.add(hBar);
			const hBar2 = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.004, 0.14), chromeMat);
			hBar2.position.set(0.045, 0.172, -0.46);
			group.add(hBar2);
			const hCross = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.004, 0.018), chromeMat);
			hCross.position.set(0, 0.172, -0.46);
			group.add(hCross);

			const ciws = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.08, 8), chromeMat);
			ciws.position.set(0, 0.21, -0.22);
			group.add(ciws);

			// Rotating Phased Array Radar Mast
			const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.022, 0.28, 4), gunmetalMat);
			mast.position.set(0, 0.42, 0.04);
			group.add(mast);

			const radar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.03), upperHullMat);
			radar.position.set(0, 0.54, 0.04);
			radar.name = 'radarDish';
			const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), teamGlowMat);
			beacon.position.set(0, 0.035, 0);
			radar.add(beacon);
			group.add(radar);

			// Forward 5-Inch Stealth Gun Turret
			const turretGroup = new THREE.Group();
			turretGroup.name = 'weaponTurret';
			turretGroup.position.set(0, 0.18, 0.24);

			const turretGeo = createTaperedDeckhouseGeo(0.16, 0.12, 0.18, 0.14, 0.08, -0.02);
			const turretHousing = new THREE.Mesh(turretGeo, gunmetalMat);
			turretGroup.add(turretHousing);

			const gunStripe = new THREE.Mesh(new THREE.BoxGeometry(0.165, 0.01, 0.16), teamStripeMat);
			gunStripe.position.y = 0.04;
			turretGroup.add(gunStripe);

			const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.32, 6), gunmetalMat);
			barrel.rotation.x = Math.PI / 2;
			barrel.position.set(0, 0.05, 0.16);
			turretGroup.add(barrel);

			group.add(turretGroup);
			break;
		}

		case 'battleship': {
			// Heavy Dreadnought Battleship
			const hullGeo = createWarshipHullGeo(0.56, 0.38, 0.24, 1.72, 0.38, 0.24, 1.2);
			const hull = new THREE.Mesh(hullGeo, hullMat);
			group.add(hull);

			const sheerStripe = new THREE.Mesh(new THREE.BoxGeometry(0.565, 0.016, 1.58), teamStripeMat);
			sheerStripe.position.set(0, 0.24, 0.08);
			group.add(sheerStripe);

			// Armored Pagoda Mast Citadel
			const citadelGeo = createTaperedDeckhouseGeo(0.4, 0.3, 0.64, 0.48, 0.24, -0.04);
			const citadel = new THREE.Mesh(citadelGeo, upperHullMat);
			citadel.position.set(0, 0.24, 0);
			group.add(citadel);

			const pagodaGeo = createTaperedDeckhouseGeo(0.24, 0.18, 0.32, 0.24, 0.26, -0.02);
			const pagoda = new THREE.Mesh(pagodaGeo, upperHullMat);
			pagoda.position.set(0, 0.48, 0.06);
			group.add(pagoda);

			const visor = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.018, 0.025), teamGlowMat);
			visor.position.set(0, 0.64, 0.18);
			group.add(visor);

			for (const z of [-0.14, -0.28]) {
				const stackGeo = createTaperedDeckhouseGeo(0.12, 0.09, 0.14, 0.11, 0.2, -0.03);
				const stack = new THREE.Mesh(stackGeo, gunmetalMat);
				stack.position.set(0, 0.48, z);
				group.add(stack);
			}

			// 4 Broadside Secondary 5-inch Turrets
			for (const xSide of [-0.24, 0.24]) {
				for (const zSide of [0.14, -0.14]) {
					const secTurret = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.11), gunmetalMat);
					secTurret.position.set(xSide, 0.28, zSide);
					group.add(secTurret);
				}
			}

			const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.028, 0.4, 4), gunmetalMat);
			mast.position.set(0, 0.82, 0.06);
			group.add(mast);

			const radar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.065, 0.035), upperHullMat);
			radar.position.set(0, 1.0, 0.06);
			radar.name = 'radarDish';
			const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.024, 6, 6), teamGlowMat);
			beacon.position.set(0, 0.04, 0);
			radar.add(beacon);
			group.add(radar);

			// Forward & Aft Superfiring Heavy Triple Turrets
			for (const zPos of [0.56, -0.56]) {
				const turretGroup = new THREE.Group();
				turretGroup.name = 'weaponTurret';
				turretGroup.position.set(0, 0.24, zPos);

				const barbette = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.04, 12), darkMat);
				turretGroup.add(barbette);

				const turretGeo = createTaperedDeckhouseGeo(0.28, 0.22, 0.34, 0.26, 0.12, zPos > 0 ? -0.03 : 0.03);
				const turret = new THREE.Mesh(turretGeo, gunmetalMat);
				turret.position.y = 0.04;
				turretGroup.add(turret);

				const roof = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.012, 0.22), teamStripeMat);
				roof.position.set(0, 0.165, 0);
				turretGroup.add(roof);

				for (const xOff of [-0.065, 0, 0.065]) {
					const b = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.48, 6), gunmetalMat);
					b.rotation.x = zPos > 0 ? Math.PI / 2 : -Math.PI / 2;
					b.position.set(xOff, 0.09, zPos > 0 ? 0.28 : -0.28);
					turretGroup.add(b);
				}
				group.add(turretGroup);
			}
			break;
		}

		case 'submarine': {
			// Nuclear Attack Submersible
			const subHullGeo = new THREE.CylinderGeometry(0.19, 0.19, 1.34, 14);
			subHullGeo.rotateX(Math.PI / 2);
			const hull = new THREE.Mesh(subHullGeo, hullMat);
			hull.position.y = 0.11;
			group.add(hull);

			const bow = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 10), upperHullMat);
			bow.position.set(0, 0.11, 0.67);
			group.add(bow);

			const sailGeo = createTaperedDeckhouseGeo(0.14, 0.1, 0.36, 0.26, 0.24, -0.04);
			const sail = new THREE.Mesh(sailGeo, upperHullMat);
			sail.position.set(0, 0.26, 0.08);
			group.add(sail);

			const sailStripe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.016, 0.24), teamStripeMat);
			sailStripe.position.set(0, 0.48, 0.06);
			group.add(sailStripe);

			const divePlanes = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.022, 0.09), gunmetalMat);
			divePlanes.position.set(0, 0.34, 0.08);
			group.add(divePlanes);

			const peri = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.22, 6), chromeMat);
			peri.position.set(0, 0.52, 0.12);
			peri.name = 'radarDish';
			const lens = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), teamGlowMat);
			lens.position.set(0, 0.11, 0);
			peri.add(lens);
			group.add(peri);

			const finV = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.28, 0.18), gunmetalMat);
			finV.position.set(0, 0.11, -0.65);
			group.add(finV);
			const finH = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.036, 0.18), gunmetalMat);
			finH.position.set(0, 0.11, -0.65);
			group.add(finH);

			const propShroud = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.02, 8, 14), chromeMat);
			propShroud.position.set(0, 0.11, -0.74);
			group.add(propShroud);
			break;
		}

		case 'carrier': {
			// Fleet Aircraft Carrier
			const hullGeo = createWarshipHullGeo(0.52, 0.36, 0.24, 1.68, 0.36, 0.22, 1.15);
			const hull = new THREE.Mesh(hullGeo, hullMat);
			group.add(hull);

			const deck = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, 1.7), darkMat);
			deck.position.set(0, 0.26, 0);
			group.add(deck);

			const stripeGeo = new THREE.PlaneGeometry(0.045, 1.54);
			stripeGeo.rotateX(-Math.PI / 2);
			const stripeMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
			const stripe = new THREE.Mesh(stripeGeo, stripeMat);
			stripe.position.set(-0.09, 0.286, 0);
			group.add(stripe);

			for (const z of [-0.36, -0.44, -0.52]) {
				const wire = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.008, 0.012), chromeMat);
				wire.position.set(-0.09, 0.287, z);
				group.add(wire);
			}

			const islandGeo = createTaperedDeckhouseGeo(0.14, 0.1, 0.38, 0.28, 0.26, -0.03);
			const island = new THREE.Mesh(islandGeo, upperHullMat);
			island.position.set(0.28, 0.28, 0.06);
			group.add(island);

			const islandStripe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.016, 0.26), teamStripeMat);
			islandStripe.position.set(0.28, 0.52, 0.04);
			group.add(islandStripe);

			const radar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 0.03), gunmetalMat);
			radar.position.set(0.28, 0.58, 0.04);
			radar.name = 'radarDish';
			const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), teamGlowMat);
			beacon.position.set(0, 0.035, 0);
			radar.add(beacon);
			group.add(radar);

			for (const fZ of [0.42, 0.18]) {
				const f = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 3), upperHullMat);
				f.rotation.x = Math.PI / 2;
				f.position.set(0.18, 0.3, fZ);
				group.add(f);
			}
			break;
		}

		case 'corvette': {
			// Fast Attack Trimaran Corvette
			const hullGeo = createWarshipHullGeo(0.28, 0.16, 0.15, 1.08, 0.44, 0.24, 1.25);
			const centerHull = new THREE.Mesh(hullGeo, hullMat);
			group.add(centerHull);

			for (const side of [-0.24, 0.24]) {
				const pontoonGeo = createWarshipHullGeo(0.1, 0.06, 0.1, 0.74, 0.4, 0.2, 1.1);
				const pontoon = new THREE.Mesh(pontoonGeo, hullMat);
				pontoon.position.set(side, 0, -0.06);
				group.add(pontoon);

				const pStripe = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.014, 0.65), teamStripeMat);
				pStripe.position.set(side, 0.1, -0.06);
				group.add(pStripe);

				const strut = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.024, 0.1), gunmetalMat);
				strut.position.set(side * 0.5, 0.11, -0.06);
				group.add(strut);
			}

			const bridgeGeo = createTaperedDeckhouseGeo(0.22, 0.16, 0.34, 0.24, 0.15, -0.03);
			const bridge = new THREE.Mesh(bridgeGeo, upperHullMat);
			bridge.position.set(0, 0.15, -0.04);
			group.add(bridge);

			const visor = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.018, 0.025), teamGlowMat);
			visor.position.set(0, 0.26, 0.08);
			group.add(visor);

			const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.04, 0.05, 8), gunmetalMat);
			dish.position.set(0, 0.33, -0.04);
			dish.name = 'radarDish';
			const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), teamGlowMat);
			beacon.position.set(0, 0.03, 0);
			dish.add(beacon);
			group.add(dish);

			const missilePod = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.18), gunmetalMat);
			missilePod.rotation.x = -Math.PI / 7;
			missilePod.position.set(0, 0.19, -0.3);
			group.add(missilePod);

			const turretGroup = new THREE.Group();
			turretGroup.name = 'weaponTurret';
			turretGroup.position.set(0, 0.17, 0.28);
			const t = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.06, 6), gunmetalMat);
			turretGroup.add(t);
			const b = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.24, 6), gunmetalMat);
			b.rotation.x = Math.PI / 2;
			b.position.set(0, 0.02, 0.12);
			turretGroup.add(b);
			group.add(turretGroup);
			break;
		}

		case 'hacker_ship': {
			// Electronic Warfare Catamaran
			for (const x of [-0.22, 0.22]) {
				const pontoonGeo = createWarshipHullGeo(0.14, 0.08, 0.18, 1.24, 0.42, 0.22, 1.2);
				const pontoon = new THREE.Mesh(pontoonGeo, hullMat);
				pontoon.position.set(x, 0, 0);
				group.add(pontoon);

				const s = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.014, 0.8), teamStripeMat);
				s.position.set(x, 0.17, 0.1);
				group.add(s);
			}

			const bridgeGeo = createTaperedDeckhouseGeo(0.5, 0.4, 0.58, 0.44, 0.16, -0.03);
			const bridge = new THREE.Mesh(bridgeGeo, upperHullMat);
			bridge.position.set(0, 0.18, 0);
			group.add(bridge);

			const cyberNode = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.26), cyberGlowMat);
			cyberNode.position.set(0, 0.36, 0);
			group.add(cyberNode);

			const dish = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 6, 16), cyberGlowMat);
			dish.position.set(0, 0.48, 0);
			dish.name = 'radarDish';
			group.add(dish);
			break;
		}

		case 'dreadnought': {
			// Super-Capital Apocalypse Dreadnought
			const hullGeo = createWarshipHullGeo(0.68, 0.46, 0.36, 1.88, 0.4, 0.24, 1.2);
			const hull = new THREE.Mesh(hullGeo, hullMat);
			group.add(hull);

			const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.685, 0.018, 1.6), teamStripeMat);
			stripe.position.set(0, 0.34, 0);
			group.add(stripe);

			const citadelGeo = createTaperedDeckhouseGeo(0.5, 0.38, 0.72, 0.54, 0.34, -0.04);
			const citadel = new THREE.Mesh(citadelGeo, upperHullMat);
			citadel.position.set(0, 0.36, 0);
			group.add(citadel);

			const visor = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 0.035), teamGlowMat);
			visor.position.set(0, 0.64, 0.25);
			group.add(visor);

			const radar = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.075, 0.045), gunmetalMat);
			radar.position.set(0, 0.76, 0);
			radar.name = 'radarDish';
			const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 6), teamGlowMat);
			beacon.position.set(0, 0.05, 0);
			radar.add(beacon);
			group.add(radar);

			// 3 Colossal Quad-Cannon Apocalypse Turrets
			for (const zPos of [0.62, -0.62]) {
				const turretGroup = new THREE.Group();
				turretGroup.name = 'weaponTurret';
				turretGroup.position.set(0, 0.36, zPos);
				const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.08, 8), gunmetalMat);
				turretGroup.add(base);

				const turretGeo = createTaperedDeckhouseGeo(0.36, 0.28, 0.42, 0.32, 0.16, zPos > 0 ? -0.04 : 0.04);
				const turret = new THREE.Mesh(turretGeo, gunmetalMat);
				turret.position.y = 0.04;
				turretGroup.add(turret);

				const roof = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.012, 0.28), teamStripeMat);
				roof.position.set(0, 0.205, 0);
				turretGroup.add(roof);

				for (const xOff of [-0.09, -0.03, 0.03, 0.09]) {
					const b = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.05, 0.65), gunmetalMat);
					b.position.set(xOff, 0.1, zPos > 0 ? 0.36 : -0.36);
					turretGroup.add(b);
				}
				group.add(turretGroup);
			}
			break;
		}

		// =======================================================================
		// LAND ARMOR & COMBAT VEHICLES (Continuous Sloped Chassis & Real Tracks)
		// =======================================================================

		case 'anti_air': {
			// 8x8 Mobile Air Defense Missile & Flak System (Pantsir/Tunguska)
			const chassisGeo = createArmoredChassisGeo(0.44, 0.38, 0.18, 0.06, 0.84, 0.26, 0.16);
			const chassis = new THREE.Mesh(chassisGeo, hullMat);
			group.add(chassis);

			const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.022, 0.04), teamGlowMat);
			windshield.position.set(0, 0.21, 0.32);
			group.add(windshield);

			const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.05, 0.06), gunmetalMat);
			bumper.position.set(0, 0.09, 0.43);
			group.add(bumper);

			for (const hx of [-0.18, 0.18]) {
				const light = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 6), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
				light.position.set(hx, 0.09, 0.462);
				group.add(light);
			}

			// Side Fenders with Team Pinstripes
			for (const side of [-0.23, 0.23]) {
				const fender = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 0.8), upperHullMat);
				fender.position.set(side, 0.16, 0);
				group.add(fender);

				const fenderStripe = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.01, 0.78), teamStripeMat);
				fenderStripe.position.set(side, 0.18, 0);
				group.add(fenderStripe);
			}

			// 8 Heavy All-Terrain Road Wheels with Directional Rubber Tires, Steel Rims & Chrome Hubs
			for (const z of [-0.3, -0.1, 0.1, 0.3]) {
				for (const x of [-0.24, 0.24]) {
					const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.06, 14), darkMat);
					tire.rotation.z = Math.PI / 2;
					tire.position.set(x, 0.08, z);
					group.add(tire);

					const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.062, 10), gunmetalMat);
					rim.rotation.z = Math.PI / 2;
					rim.position.set(x, 0.08, z);
					group.add(rim);

					const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.066, 6), chromeMat);
					hub.rotation.z = Math.PI / 2;
					hub.position.set(x, 0.08, z);
					group.add(hub);
				}
			}

			// Articulated 360° Air Defense Weapons Turret
			const turretGroup = new THREE.Group();
			turretGroup.name = 'weaponTurret';
			turretGroup.position.set(0, 0.24, -0.08);

			const barbette = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.03, 12), darkMat);
			turretGroup.add(barbette);

			const turretGeo = createTaperedDeckhouseGeo(0.28, 0.2, 0.32, 0.24, 0.16, -0.03);
			const turretCore = new THREE.Mesh(turretGeo, upperHullMat);
			turretCore.position.y = 0.03;
			turretGroup.add(turretCore);

			const tStripe = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.012, 0.22), teamStripeMat);
			tStripe.position.set(0, 0.195, -0.03);
			turretGroup.add(tStripe);

			// Dual 35mm Rapid-Fire Flak Cannons
			for (const side of [-0.17, 0.17]) {
				const mantlet = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.08), gunmetalMat);
				mantlet.position.set(side, 0.08, 0.06);
				turretGroup.add(mantlet);

				const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.44, 6), gunmetalMat);
				barrel.rotation.x = Math.PI / 3.4;
				barrel.position.set(side, 0.18, 0.2);
				turretGroup.add(barrel);

				const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.05, 6), darkMat);
				muzzle.rotation.x = Math.PI / 3.4;
				muzzle.position.set(side, 0.36, 0.3);
				turretGroup.add(muzzle);
			}

			// Twin SAM Missile Pods
			for (const side of [-0.11, 0.11]) {
				const samBox = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.28), gunmetalMat);
				samBox.rotation.x = Math.PI / 4;
				samBox.position.set(side, 0.18, 0.03);
				turretGroup.add(samBox);

				const seekerCap = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.055, 0.03), teamGlowMat);
				seekerCap.rotation.x = Math.PI / 4;
				seekerCap.position.set(side, 0.27, 0.13);
				turretGroup.add(seekerCap);
			}

			// Rotating Radar Mast
			const radarMast = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.1, 4), gunmetalMat);
			radarMast.position.set(0, 0.22, -0.06);
			turretGroup.add(radarMast);

			const radarDish = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.055, 0.025), upperHullMat);
			radarDish.position.set(0, 0.29, -0.06);
			radarDish.name = 'radarDish';
			const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 6), teamGlowMat);
			beacon.position.set(0, 0.035, 0);
			radarDish.add(beacon);
			turretGroup.add(radarDish);

			group.add(turretGroup);
			break;
		}

		case 'tank': {
			// Main Battle Tank (Continuous Sloped Glacis Chassis + REAL CATERPILLAR TRACKS)
			const chassisGeo = createArmoredChassisGeo(0.44, 0.38, 0.16, 0.06, 0.74, 0.24, 0.14);
			const chassis = new THREE.Mesh(chassisGeo, hullMat);
			group.add(chassis);

			const glacisStripe = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.014, 0.04), teamStripeMat);
			glacisStripe.position.set(0, 0.21, 0.3);
			group.add(glacisStripe);

			// Real Caterpillar Track Assemblies (Left & Right)
			for (const side of [-0.25, 0.25]) {
				const trackAssembly = createTankTrackAssembly(0.1, 0.16, 0.8, 0.06, 5, darkMat, gunmetalMat, chromeMat);
				trackAssembly.position.set(side, 0, 0);
				group.add(trackAssembly);

				// Protective Side Armor Skirt Plate over upper track run
				const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.08, 0.76), upperHullMat);
				skirt.position.set(side > 0 ? side + 0.055 : side - 0.055, 0.14, 0);
				group.add(skirt);
			}

			// Low-Profile Wedge Composite Turret
			const turretGroup = new THREE.Group();
			turretGroup.name = 'weaponTurret';
			turretGroup.position.set(0, 0.22, -0.04);

			const turretGeo = createTaperedDeckhouseGeo(0.34, 0.26, 0.44, 0.34, 0.14, -0.04);
			const turret = new THREE.Mesh(turretGeo, upperHullMat);
			turretGroup.add(turret);

			const tStripe = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.014, 0.32), teamStripeMat);
			tStripe.position.set(0, 0.145, -0.04);
			turretGroup.add(tStripe);

			// Commander Cupola & Panoramic Optic Periscope
			const cupola = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 8), gunmetalMat);
			cupola.position.set(0.09, 0.16, -0.06);
			turretGroup.add(cupola);

			const optic = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), teamGlowMat);
			optic.position.set(0.09, 0.19, -0.04);
			turretGroup.add(optic);

			// Gun Mantlet
			const mantlet = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.08), gunmetalMat);
			mantlet.position.set(0, 0.06, 0.2);
			turretGroup.add(mantlet);

			// 120mm Smoothbore Cannon with Thermal Sleeve & Bore Evacuator
			const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.58, 8), gunmetalMat);
			barrel.rotation.x = Math.PI / 2;
			barrel.position.set(0, 0.06, 0.42);
			turretGroup.add(barrel);

			const evacuator = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.1, 8), gunmetalMat);
			evacuator.rotation.x = Math.PI / 2;
			evacuator.position.set(0, 0.06, 0.4);
			turretGroup.add(evacuator);

			group.add(turretGroup);
			break;
		}

		case 'flame_tank': {
			// Heavy Siege Flamethrower Tank (Heavy Caterpillar Tracks & Hydraulic Dozer)
			const chassisGeo = createArmoredChassisGeo(0.46, 0.4, 0.16, 0.06, 0.76, 0.22, 0.14);
			const chassis = new THREE.Mesh(chassisGeo, hullMat);
			group.add(chassis);

			// Real Caterpillar Tracks
			for (const side of [-0.25, 0.25]) {
				const trackAssembly = createTankTrackAssembly(0.1, 0.16, 0.8, 0.06, 5, darkMat, gunmetalMat, chromeMat);
				trackAssembly.position.set(side, 0, 0);
				group.add(trackAssembly);
			}

			// Heavy Front Dozer Plow with Hydraulic Arms
			const plow = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.18, 0.08), gunmetalMat);
			plow.position.set(0, 0.13, 0.45);
			group.add(plow);

			const plowStripe = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.015, 0.09), teamStripeMat);
			plowStripe.position.set(0, 0.18, 0.45);
			group.add(plowStripe);

			// Dual Rear Pressurized Napalm Tanks
			for (const side of [-0.15, 0.15]) {
				const fuelTank = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.3, 10), darkMat);
				fuelTank.rotation.x = Math.PI / 2;
				fuelTank.position.set(side, 0.25, -0.24);
				group.add(fuelTank);

				const hazardBand = new THREE.Mesh(new THREE.CylinderGeometry(0.073, 0.073, 0.07, 10), flameGlowMat);
				hazardBand.rotation.x = Math.PI / 2;
				hazardBand.position.set(side, 0.25, -0.24);
				group.add(hazardBand);
			}

			// Flamethrower Projector Turret
			const turretGroup = new THREE.Group();
			turretGroup.name = 'weaponTurret';
			turretGroup.position.set(0, 0.22, 0.04);

			const turretGeo = createTaperedDeckhouseGeo(0.3, 0.22, 0.34, 0.26, 0.13, -0.02);
			const turret = new THREE.Mesh(turretGeo, upperHullMat);
			turretGroup.add(turret);

			const flameNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.38, 8), gunmetalMat);
			flameNozzle.rotation.x = Math.PI / 2;
			flameNozzle.position.set(0, 0.06, 0.24);
			turretGroup.add(flameNozzle);

			const pilotFlame = new THREE.Mesh(new THREE.OctahedronGeometry(0.045, 0), flameGlowMat);
			pilotFlame.position.set(0, 0.06, 0.44);
			turretGroup.add(pilotFlame);

			group.add(turretGroup);
			break;
		}

		case 'artillery': {
			// Self-Propelled Howitzer (Tracked Chassis + Hydraulic Recoil Spades)
			const chassisGeo = createArmoredChassisGeo(0.48, 0.4, 0.16, 0.06, 0.84, 0.28, 0.12);
			const chassis = new THREE.Mesh(chassisGeo, hullMat);
			group.add(chassis);

			// Real Caterpillar Tracks
			for (const side of [-0.25, 0.25]) {
				const trackAssembly = createTankTrackAssembly(0.1, 0.16, 0.84, 0.06, 6, darkMat, gunmetalMat, chromeMat);
				trackAssembly.position.set(side, 0, 0);
				group.add(trackAssembly);
			}

			// Rear Hydraulic Recoil Spades
			const spade = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.16, 0.08), gunmetalMat);
			spade.position.set(0, 0.06, -0.46);
			group.add(spade);

			const turretGroup = new THREE.Group();
			turretGroup.name = 'weaponTurret';
			turretGroup.position.set(0, 0.22, -0.06);

			const turretGeo = createTaperedDeckhouseGeo(0.34, 0.28, 0.44, 0.36, 0.22, -0.03);
			const mount = new THREE.Mesh(turretGeo, upperHullMat);
			turretGroup.add(mount);

			const tStripe = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.015, 0.34), teamStripeMat);
			tStripe.position.set(0, 0.225, -0.03);
			turretGroup.add(tStripe);

			const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.048, 0.92, 8), gunmetalMat);
			gun.rotation.x = Math.PI / 3.2;
			gun.position.set(0, 0.26, 0.36);
			turretGroup.add(gun);

			const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.12), gunmetalMat);
			muzzle.rotation.x = Math.PI / 3.2;
			muzzle.position.set(0, 0.63, 0.58);
			turretGroup.add(muzzle);

			group.add(turretGroup);
			break;
		}

		case 'recon': {
			// High-Mobility 6x6 Reconnaissance Buggy
			const frameGeo = createArmoredChassisGeo(0.34, 0.28, 0.14, 0.06, 0.72, 0.26, 0.16);
			const frame = new THREE.Mesh(frameGeo, hullMat);
			group.add(frame);

			const hoodStripe = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.014, 0.14), teamStripeMat);
			hoodStripe.position.set(0, 0.2, 0.2);
			group.add(hoodStripe);

			const cabinGeo = createTaperedDeckhouseGeo(0.26, 0.18, 0.34, 0.22, 0.14, -0.03);
			const cabin = new THREE.Mesh(cabinGeo, upperHullMat);
			cabin.position.set(0, 0.2, 0.02);
			group.add(cabin);

			const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.028, 0.025), teamGlowMat);
			windshield.position.set(0, 0.28, 0.15);
			group.add(windshield);

			for (const z of [-0.24, 0, 0.24]) {
				for (const x of [-0.22, 0.22]) {
					const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.065, 12), darkMat);
					wheel.rotation.z = Math.PI / 2;
					wheel.position.set(x, 0.08, z);
					group.add(wheel);
				}
			}

			const sensorPod = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), gunmetalMat);
			sensorPod.position.set(0, 0.38, -0.04);
			sensorPod.name = 'radarDish';
			const lens = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 6), teamGlowMat);
			lens.position.set(0, 0, 0.07);
			sensorPod.add(lens);
			group.add(sensorPod);
			break;
		}

		case 'land_hacker': {
			// Cyber Warfare Command Truck
			const chassisGeo = createArmoredChassisGeo(0.42, 0.36, 0.16, 0.06, 0.82, 0.24, 0.14);
			const chassis = new THREE.Mesh(chassisGeo, hullMat);
			group.add(chassis);

			const cabGeo = createTaperedDeckhouseGeo(0.38, 0.3, 0.28, 0.2, 0.16, -0.02);
			const cab = new THREE.Mesh(cabGeo, upperHullMat);
			cab.position.set(0, 0.22, 0.22);
			group.add(cab);

			const cabStripe = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.014, 0.18), teamStripeMat);
			cabStripe.position.set(0, 0.385, 0.2);
			group.add(cabStripe);

			const shelter = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.2, 0.46), upperHullMat);
			shelter.position.set(0, 0.28, -0.1);
			group.add(shelter);

			const cyberRelay = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.03, 0.32), cyberGlowMat);
			cyberRelay.position.set(0, 0.39, -0.1);
			group.add(cyberRelay);

			for (const z of [-0.26, -0.05, 0.25]) {
				for (const x of [-0.23, 0.23]) {
					const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.06, 10), darkMat);
					wheel.rotation.z = Math.PI / 2;
					wheel.position.set(x, 0.08, z);
					group.add(wheel);
				}
			}

			const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.04, 0.08, 10), cyberGlowMat);
			dish.rotation.x = -Math.PI / 6;
			dish.position.set(0, 0.5, -0.1);
			dish.name = 'radarDish';
			group.add(dish);
			break;
		}

		case 'combat_drone': {
			// VTOL Stealth Flying-Wing Combat Drone
			const airframe = new THREE.Group();
			airframe.position.y = 0.36;

			const body = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.65, 4), upperHullMat);
			body.rotation.x = Math.PI / 2;
			body.rotation.y = Math.PI / 4;
			airframe.add(body);

			const visor = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), teamGlowMat);
			visor.position.set(0, 0.04, 0.22);
			airframe.add(visor);

			const boomOffsets = [
				{ x: -0.28, z: 0.18 },
				{ x: 0.28, z: 0.18 },
				{ x: -0.32, z: -0.22 },
				{ x: 0.32, z: -0.22 }
			];

			boomOffsets.forEach((bOff) => {
				const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.32, 4), gunmetalMat);
				boom.rotation.z = Math.atan2(bOff.x, 0.1);
				boom.position.set(bOff.x * 0.5, 0.02, bOff.z * 0.5);
				airframe.add(boom);

				const fanDuct = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.04, 10, 1, true), darkMat);
				fanDuct.position.set(bOff.x, 0.04, bOff.z);
				airframe.add(fanDuct);

				const rotor = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.008, 0.02), chromeMat);
				rotor.position.set(bOff.x, 0.04, bOff.z);
				rotor.name = 'radarDish';
				airframe.add(rotor);
			});

			const turretGroup = new THREE.Group();
			turretGroup.name = 'weaponTurret';
			turretGroup.position.set(0, -0.06, 0.1);
			const pod = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), gunmetalMat);
			turretGroup.add(pod);
			const emitter = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.14, 4), teamGlowMat);
			emitter.rotation.x = Math.PI / 2;
			emitter.position.set(0, 0, 0.06);
			turretGroup.add(emitter);
			airframe.add(turretGroup);

			group.add(airframe);
			break;
		}

		case 'mine_layer': {
			// Combat Tracked Minelayer (Caterpillar Tracks + Rear Dispenser)
			const chassisGeo = createArmoredChassisGeo(0.44, 0.38, 0.16, 0.06, 0.8, 0.22, 0.14);
			const chassis = new THREE.Mesh(chassisGeo, hullMat);
			group.add(chassis);

			for (const side of [-0.25, 0.25]) {
				const trackAssembly = createTankTrackAssembly(0.1, 0.16, 0.8, 0.06, 5, darkMat, gunmetalMat, chromeMat);
				trackAssembly.position.set(side, 0, 0);
				group.add(trackAssembly);
			}

			const cabGeo = createTaperedDeckhouseGeo(0.42, 0.34, 0.32, 0.24, 0.16, -0.02);
			const cab = new THREE.Mesh(cabGeo, upperHullMat);
			cab.position.set(0, 0.22, 0.2);
			group.add(cab);

			const cabStripe = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.014, 0.22), teamStripeMat);
			cabStripe.position.set(0, 0.385, 0.18);
			group.add(cabStripe);

			const chute = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.44), gunmetalMat);
			chute.rotation.x = -Math.PI / 7;
			chute.position.set(0, 0.24, -0.16);
			group.add(chute);

			for (let m = 0; m < 3; m++) {
				const mine = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 10), darkMat);
				mine.rotation.x = -Math.PI / 7;
				mine.position.set(0, 0.28 + m * 0.03, -0.1 - m * 0.1);
				group.add(mine);

				const armLed = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 6), flameGlowMat);
				armLed.position.set(0, 0.3 + m * 0.03, -0.1 - m * 0.1);
				group.add(armLed);
			}
			break;
		}

		// =======================================================================
		// AMPHIBIOUS COMBAT UNITS
		// =======================================================================

		case 'marine_squad': {
			// AAV-7 Amphibious Assault Vehicle (Amphibious Caterpillar Tracks)
			const hullGeo = createArmoredChassisGeo(0.44, 0.38, 0.18, 0.06, 0.8, 0.26, 0.14);
			const hull = new THREE.Mesh(hullGeo, hullMat);
			group.add(hull);

			for (const side of [-0.25, 0.25]) {
				const trackAssembly = createTankTrackAssembly(0.09, 0.16, 0.8, 0.06, 5, darkMat, gunmetalMat, chromeMat);
				trackAssembly.position.set(side, 0, 0);
				group.add(trackAssembly);
			}

			const waveDeflector = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.08), gunmetalMat);
			waveDeflector.rotation.x = -Math.PI / 4;
			waveDeflector.position.set(0, 0.14, 0.42);
			group.add(waveDeflector);

			const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.445, 0.015, 0.65), teamStripeMat);
			stripe.position.set(0, 0.22, 0.05);
			group.add(stripe);

			const troopDeckGeo = createTaperedDeckhouseGeo(0.34, 0.28, 0.48, 0.38, 0.12, -0.03);
			const troopDeck = new THREE.Mesh(troopDeckGeo, upperHullMat);
			troopDeck.position.set(0, 0.24, -0.06);
			group.add(troopDeck);

			const rws = new THREE.Group();
			rws.name = 'weaponTurret';
			rws.position.set(0, 0.36, 0.1);
			const cupola = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.065, 8), gunmetalMat);
			rws.add(cupola);
			const mg = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.26, 6), gunmetalMat);
			mg.rotation.x = Math.PI / 2;
			mg.position.set(0, 0.02, 0.14);
			rws.add(mg);
			group.add(rws);
			break;
		}

		case 'hovercraft': {
			// LCAC Tactical Air-Cushion Hovercraft
			const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 0.94), darkMat);
			skirt.position.y = 0.06;
			group.add(skirt);

			const deck = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.13, 0.84), hullMat);
			deck.position.y = 0.14;
			group.add(deck);

			const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.015, 0.8), teamStripeMat);
			stripe.position.set(0, 0.19, 0);
			group.add(stripe);

			const cabinGeo = createTaperedDeckhouseGeo(0.28, 0.22, 0.32, 0.24, 0.15, -0.02);
			const cabin = new THREE.Mesh(cabinGeo, upperHullMat);
			cabin.position.set(0, 0.2, 0.14);
			group.add(cabin);

			const visor = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.018, 0.025), teamGlowMat);
			visor.position.set(0, 0.28, 0.255);
			group.add(visor);

			for (const side of [-0.16, 0.16]) {
				const duct = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.028, 8, 14), gunmetalMat);
				duct.position.set(side, 0.25, -0.32);
				group.add(duct);

				const rudder = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.16, 0.1), upperHullMat);
				rudder.position.set(side, 0.25, -0.36);
				group.add(rudder);

				const rudderTip = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.028, 0.1), teamStripeMat);
				rudderTip.position.set(side, 0.33, -0.36);
				group.add(rudderTip);
			}

			const turretGroup = new THREE.Group();
			turretGroup.name = 'weaponTurret';
			turretGroup.position.set(0, 0.22, 0.36);
			const t = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.055, 8), gunmetalMat);
			turretGroup.add(t);
			const b = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.2, 6), gunmetalMat);
			b.rotation.x = Math.PI / 2;
			b.position.set(0, 0.012, 0.1);
			turretGroup.add(b);
			group.add(turretGroup);
			break;
		}

		default: {
			const bodyGeo = createArmoredChassisGeo(0.34, 0.28, 0.16, 0.06, 0.68, 0.22, 0.14);
			const body = new THREE.Mesh(bodyGeo, hullMat);
			group.add(body);

			const cabinGeo = createTaperedDeckhouseGeo(0.24, 0.18, 0.3, 0.22, 0.14, -0.02);
			const cabin = new THREE.Mesh(cabinGeo, upperHullMat);
			cabin.position.set(0, 0.2, 0);
			group.add(cabin);

			const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.36, 4), gunmetalMat);
			antenna.position.set(0.08, 0.38, -0.1);
			antenna.name = 'radarDish';
			group.add(antenna);
			break;
		}
	}

	// Inked Comic Outlines on Key Geometry
	const comicInkMat = new THREE.LineBasicMaterial({
		color: 0x050a14,
		transparent: true,
		opacity: 0.8
	});

	const meshesToOutline: THREE.Mesh[] = [];
	group.traverse((child) => {
		if (child instanceof THREE.Mesh && child.geometry) {
			child.castShadow = true;
			child.receiveShadow = true;
			if (
				child.material !== teamGlowMat &&
				child.material !== cyberGlowMat &&
				child.material !== flameGlowMat &&
				child.material !== teamStripeMat
			) {
				meshesToOutline.push(child);
			}
		}
	});

	for (const mesh of meshesToOutline) {
		try {
			const edges = new THREE.EdgesGeometry(mesh.geometry, 30);
			if (edges.attributes.position && edges.attributes.position.count > 0) {
				const line = new THREE.LineSegments(edges, comicInkMat);
				line.renderOrder = 1;
				mesh.add(line);
			}
		} catch {
			// Ignore non-indexable geometry
		}
	}

	// Default facing: Player 0 faces East (+X), Player 1 faces West (-X)
	group.scale.set(0.75, 0.75, 0.75);
	group.rotation.y = playerId === 0 ? Math.PI / 2 : -Math.PI / 2;

	return group;
}

