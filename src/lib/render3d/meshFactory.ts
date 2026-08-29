import * as THREE from 'three';
import type { Faction, TerrainType, UnitType } from '$lib/engine/state/types';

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
// UNIT 3D MODELS (High-Detail Tactical Warships, Armor & Aircraft)
// ---------------------------------------------------------------------------

export function createUnitMesh(type: UnitType, playerId: number): THREE.Group {
	const group = new THREE.Group();

	// Tactical Naval Haze Grey & Composite Armor Titanium (High-contrast military standard)
	const hullColor = 0x64748b; // Medium-light naval haze slate (crisp against dark water)
	const hullLightColor = 0x94a3b8; // Upper superstructure light titanium alloy
	const darkMetal = 0x1e293b; // Non-skid decks, treads, exhaust grilles
	const gunmetal = 0x334155; // Weapon barrels, machinery, mechanical mounts
	const chromeMetal = 0xe2e8f0; // Polished alloy / optical reflectors

	// Team identification colors (Precision micro-highlights & indicator LEDs only)
	const teamColor = playerId === 0 ? 0x2563eb : 0xdc2626; // Faction Blue vs Crimson Red
	const teamGlow = playerId === 0 ? 0x60a5fa : 0xf87171; // Glowing LED accents

	const hullMat = new THREE.MeshStandardMaterial({
		color: hullColor,
		roughness: 0.45,
		metalness: 0.55,
		flatShading: true
	});

	const upperHullMat = new THREE.MeshStandardMaterial({
		color: hullLightColor,
		roughness: 0.42,
		metalness: 0.6,
		flatShading: true
	});

	const darkMat = new THREE.MeshStandardMaterial({
		color: darkMetal,
		roughness: 0.8,
		metalness: 0.25,
		flatShading: true
	});

	const gunmetalMat = new THREE.MeshStandardMaterial({
		color: gunmetal,
		roughness: 0.5,
		metalness: 0.85,
		flatShading: true
	});

	const chromeMat = new THREE.MeshStandardMaterial({
		color: chromeMetal,
		roughness: 0.25,
		metalness: 0.9,
		flatShading: true
	});

	// Precision Team Micro-Highlights (Thin stripes, visors, LED beacons)
	const teamStripeMat = new THREE.MeshStandardMaterial({
		color: teamColor,
		emissive: teamColor,
		emissiveIntensity: 0.35,
		roughness: 0.3,
		metalness: 0.7,
		flatShading: true
	});

	const teamGlowMat = new THREE.MeshStandardMaterial({
		color: teamGlow,
		emissive: teamGlow,
		emissiveIntensity: 0.95,
		roughness: 0.15,
		metalness: 0.85,
		flatShading: true
	});

	const cyberGlowMat = new THREE.MeshStandardMaterial({
		color: 0x10b981,
		emissive: 0x10b981,
		emissiveIntensity: 0.9,
		roughness: 0.2,
		metalness: 0.8
	});

	const flameGlowMat = new THREE.MeshStandardMaterial({
		color: 0xf97316,
		emissive: 0xf97316,
		emissiveIntensity: 0.95,
		roughness: 0.2,
		metalness: 0.8
	});

	switch (type) {
		// =======================================================================
		// SEA UNITS
		// =======================================================================

		case 'destroyer': {
			// Multi-tiered stealth guided-missile destroyer
			const lowerHull = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 1.2), darkMat);
			lowerHull.position.y = 0.04;
			group.add(lowerHull);

			const mainHull = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 1.15), hullMat);
			mainHull.position.y = 0.12;
			group.add(mainHull);

			// Sharp wave-piercing faceted bow
			const bow = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.44, 4), hullMat);
			bow.rotateX(Math.PI / 2);
			bow.rotateY(Math.PI / 4);
			bow.position.set(0, 0.12, 0.68);
			group.add(bow);

			// Thin waterline team stripe along hull
			const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.015, 0.9), teamStripeMat);
			stripe.position.set(0, 0.12, 0.05);
			group.add(stripe);

			// Faceted stealth deckhouse & bridge
			const deckhouse = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.48), upperHullMat);
			deckhouse.position.set(0, 0.23, -0.02);
			group.add(deckhouse);

			const bridgeTier = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.07, 0.24), upperHullMat);
			bridgeTier.position.set(0, 0.31, 0.04);
			group.add(bridgeTier);

			// Thin panoramic bridge visor slit
			const visor = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.018, 0.02), teamGlowMat);
			visor.position.set(0, 0.32, 0.165);
			group.add(visor);

			// 8-Cell VLS Missile Silo Hatch Grid on foredeck
			const vls = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.22), darkMat);
			vls.position.set(0, 0.19, 0.26);
			group.add(vls);

			// Twin raked stealth exhaust stacks
			const funnel = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.16, 0.14), gunmetalMat);
			funnel.position.set(0, 0.34, -0.2);
			group.add(funnel);

			// Aft Helicopter Landing Deck with 'H' circle
			const helipad = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.015, 0.26), darkMat);
			helipad.position.set(0, 0.19, -0.44);
			group.add(helipad);

			// Aft Phalanx CIWS 20mm defense dome
			const ciws = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.07, 6), chromeMat);
			ciws.position.set(0, 0.23, -0.32);
			group.add(ciws);

			// Stealth Lattice Mast with AESA Phased Array Radar
			const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.025, 0.36, 4), gunmetalMat);
			mast.position.set(0, 0.46, -0.04);
			group.add(mast);

			const radar = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.055, 0.025), upperHullMat);
			radar.position.set(0, 0.64, -0.04);
			radar.name = 'radarDish';
			// Small team beacon on radar apex
			const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), teamGlowMat);
			beacon.position.set(0, 0.035, 0);
			radar.add(beacon);
			group.add(radar);

			// Articulated 5-inch stealth naval gun turret
			const turretGroup = new THREE.Group();
			turretGroup.name = 'weaponTurret';
			turretGroup.position.set(0, 0.2, 0.44);
			const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.075, 6), gunmetalMat);
			turretGroup.add(turret);

			// Turret side team pinstripe
			const turretStripe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.16), teamStripeMat);
			turretStripe.position.set(0, 0.03, 0);
			turretGroup.add(turretStripe);

			const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.28, 4), gunmetalMat);
			barrel.rotation.x = Math.PI / 2;
			barrel.position.set(0, 0.015, 0.15);
			turretGroup.add(barrel);
			group.add(turretGroup);
			break;
		}

		case 'battleship': {
			// Heavy capital dreadnought battleship
			const hull = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.24, 1.48), hullMat);
			hull.position.y = 0.14;
			group.add(hull);

			const bow = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.54, 4), hullMat);
			bow.rotateX(Math.PI / 2);
			bow.rotateY(Math.PI / 4);
			bow.position.set(0, 0.14, 0.88);
			group.add(bow);

			// Thin team sheerline pinstripe
			const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.51, 0.015, 1.2), teamStripeMat);
			stripe.position.set(0, 0.22, 0.1);
			group.add(stripe);

			// Armored Citadel & Tiered Pagoda Mast
			const citadel = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.2, 0.58), upperHullMat);
			citadel.position.set(0, 0.32, 0);
			group.add(citadel);

			const pagoda = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.28), upperHullMat);
			pagoda.position.set(0, 0.48, 0.06);
			group.add(pagoda);

			// Armored bridge visor slit
			const bridgeVisor = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.02, 0.03), teamGlowMat);
			bridgeVisor.position.set(0, 0.54, 0.2);
			group.add(bridgeVisor);

			// Dual smoke stacks
			for (const z of [-0.12, -0.24]) {
				const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.18, 6), gunmetalMat);
				stack.position.set(0, 0.48, z);
				group.add(stack);
			}

			// Broadside Secondary Dual 5-inch Turrets (4 wing turrets)
			for (const xSide of [-0.22, 0.22]) {
				for (const zSide of [0.12, -0.12]) {
					const secTurret = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.055, 0.09), gunmetalMat);
					secTurret.position.set(xSide, 0.28, zSide);
					group.add(secTurret);
				}
			}

			// Rotating search radar on elevated lattice mast
			const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.028, 0.4, 4), gunmetalMat);
			mast.position.set(0, 0.65, 0.06);
			group.add(mast);

			const radar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.065, 0.035), upperHullMat);
			radar.position.set(0, 0.84, 0.06);
			radar.name = 'radarDish';
			const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), teamGlowMat);
			beacon.position.set(0, 0.04, 0);
			radar.add(beacon);
			group.add(radar);

			// Forward & Aft Superfiring Heavy Triple-Barrel Main Turrets
			for (const zPos of [0.48, -0.48]) {
				const turretGroup = new THREE.Group();
				turretGroup.name = 'weaponTurret';
				turretGroup.position.set(0, 0.28, zPos);
				const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.095, 8), gunmetalMat);
				turretGroup.add(turret);

				// Thin team roof chevron band
				const roof = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.012, 0.15), teamStripeMat);
				roof.position.set(0, 0.055, 0);
				turretGroup.add(roof);

				for (const xOff of [-0.05, 0, 0.05]) {
					const b = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.38, 4), gunmetalMat);
					b.rotation.x = zPos > 0 ? Math.PI / 2 : -Math.PI / 2;
					b.position.set(xOff, 0.025, zPos > 0 ? 0.22 : -0.22);
					turretGroup.add(b);
				}
				group.add(turretGroup);
			}
			break;
		}

		case 'submarine': {
			// Nuclear attack submersible with anechoic hull
			const subHullGeo = new THREE.CylinderGeometry(0.18, 0.18, 1.28, 12);
			subHullGeo.rotateX(Math.PI / 2);
			const hull = new THREE.Mesh(subHullGeo, hullMat);
			hull.position.y = 0.1;
			group.add(hull);

			// Hemispherical sonar dome bow
			const bow = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), upperHullMat);
			bow.position.set(0, 0.1, 0.64);
			group.add(bow);

			// Hydrodynamic sail with dive planes
			const sail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.24, 0.32), upperHullMat);
			sail.position.set(0, 0.28, 0.08);
			group.add(sail);

			// Thin team stripe across the sail
			const sailStripe = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.018, 0.3), teamStripeMat);
			sailStripe.position.set(0, 0.35, 0.08);
			group.add(sailStripe);

			const divePlanes = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.02, 0.08), gunmetalMat);
			divePlanes.position.set(0, 0.3, 0.08);
			group.add(divePlanes);

			// Rotating Periscope & Optronic Mast with glowing optic lens
			const peri = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.2, 4), chromeMat);
			peri.position.set(0, 0.44, 0.14);
			peri.name = 'radarDish';
			const lens = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), teamGlowMat);
			lens.position.set(0, 0.1, 0);
			peri.add(lens);
			group.add(peri);

			// Cruciform aft stabilizer fins & shrouded propeller screw
			const finV = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.26, 0.16), gunmetalMat);
			finV.position.set(0, 0.1, -0.62);
			group.add(finV);
			const finH = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.035, 0.16), gunmetalMat);
			finH.position.set(0, 0.1, -0.62);
			group.add(finH);

			const propShroud = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.018, 6, 12), chromeMat);
			propShroud.position.set(0, 0.1, -0.7);
			group.add(propShroud);
			break;
		}

		case 'carrier': {
			// Fleet supercarrier with flight deck & parked aircraft
			const hull = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.2, 1.58), hullMat);
			hull.position.y = 0.12;
			group.add(hull);

			const bow = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.5, 4), hullMat);
			bow.rotateX(Math.PI / 2);
			bow.rotateY(Math.PI / 4);
			bow.position.set(0, 0.12, 0.92);
			group.add(bow);

			// Wide angled flight deck
			const deck = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.05, 1.64), darkMat);
			deck.position.set(0, 0.24, 0);
			group.add(deck);

			// Runway centerline stripes & arrestor wires
			const stripeGeo = new THREE.PlaneGeometry(0.04, 1.48);
			stripeGeo.rotateX(-Math.PI / 2);
			const stripeMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
			const stripe = new THREE.Mesh(stripeGeo, stripeMat);
			stripe.position.set(-0.08, 0.27, 0);
			group.add(stripe);

			for (const z of [-0.35, -0.42, -0.49]) {
				const wire = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.008, 0.012), chromeMat);
				wire.position.set(-0.08, 0.27, z);
				group.add(wire);
			}

			// Starboard Island Superstructure
			const island = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.28, 0.34), upperHullMat);
			island.position.set(0.28, 0.38, 0.12);
			group.add(island);

			// Thin team stripe around island base
			const islandStripe = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.015, 0.35), teamStripeMat);
			islandStripe.position.set(0.28, 0.28, 0.12);
			group.add(islandStripe);

			// Island bridge visor slit
			const islandVisor = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.018, 0.08), teamGlowMat);
			islandVisor.position.set(0.28, 0.46, 0.22);
			group.add(islandVisor);

			// Rotating Radar Mast on Island
			const radar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.045, 0.03), gunmetalMat);
			radar.position.set(0.28, 0.6, 0.12);
			radar.name = 'radarDish';
			const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), teamGlowMat);
			beacon.position.set(0, 0.03, 0);
			radar.add(beacon);
			group.add(radar);

			// 2 Low-Poly Parked Fighter Jets with Thin Team Wingtip Stripes
			for (const fPos of [
				{ x: 0.18, z: -0.42, rot: 0.2 },
				{ x: -0.22, z: -0.54, rot: -0.15 }
			]) {
				const jetGroup = new THREE.Group();
				jetGroup.position.set(fPos.x, 0.28, fPos.z);
				jetGroup.rotation.y = fPos.rot;
				const jetFuselage = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.04, 0.22), gunmetalMat);
				jetGroup.add(jetFuselage);
				const jetWings = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.015, 0.09), upperHullMat);
				jetWings.position.set(0, 0.01, -0.02);
				jetGroup.add(jetWings);
				// Micro wingtip team stripes
				for (const side of [-0.11, 0.11]) {
					const tip = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.018, 0.08), teamStripeMat);
					tip.position.set(side, 0.01, -0.02);
					jetGroup.add(tip);
				}
				const jetCockpit = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.02, 0.05), teamGlowMat);
				jetCockpit.position.set(0, 0.025, 0.04);
				jetGroup.add(jetCockpit);
				group.add(jetGroup);
			}
			break;
		}

		case 'corvette': {
			// Fast attack trimaran hydrofoil
			const hull = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.15, 0.92), hullMat);
			hull.position.y = 0.1;
			group.add(hull);

			const bow = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.38, 4), hullMat);
			bow.rotateX(Math.PI / 2);
			bow.rotateY(Math.PI / 4);
			bow.position.set(0, 0.1, 0.56);
			group.add(bow);

			// Thin team chine stripe
			const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.015, 0.7), teamStripeMat);
			stripe.position.set(0, 0.12, 0.05);
			group.add(stripe);

			const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.28), upperHullMat);
			bridge.position.set(0, 0.22, -0.04);
			group.add(bridge);

			const visor = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.03), teamGlowMat);
			visor.position.set(0, 0.25, 0.105);
			group.add(visor);

			// High-speed spinning scanner dome
			const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.04, 0.06, 8), gunmetalMat);
			dish.position.set(0, 0.34, -0.04);
			dish.name = 'radarDish';
			const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), teamGlowMat);
			beacon.position.set(0, 0.035, 0);
			dish.add(beacon);
			group.add(dish);

			// Aft quad-pack anti-ship missile launcher box
			const missilePod = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.09, 0.2), gunmetalMat);
			missilePod.rotation.x = -Math.PI / 7;
			missilePod.position.set(0, 0.22, -0.3);
			group.add(missilePod);

			// Forward rapid-fire 76mm turret
			const turretGroup = new THREE.Group();
			turretGroup.name = 'weaponTurret';
			turretGroup.position.set(0, 0.2, 0.3);
			const t = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.06, 6), gunmetalMat);
			turretGroup.add(t);
			const b = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.24, 4), gunmetalMat);
			b.rotation.x = Math.PI / 2;
			b.position.set(0, 0.015, 0.13);
			turretGroup.add(b);
			group.add(turretGroup);
			break;
		}

		case 'hacker_ship': {
			// Electronic warfare stealth catamaran
			const hullL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 1.18), hullMat);
			hullL.position.set(-0.2, 0.1, 0);
			group.add(hullL);

			const hullR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 1.18), hullMat);
			hullR.position.set(0.2, 0.1, 0);
			group.add(hullR);

			// Micro team stripes along each pontoon bow
			for (const x of [-0.2, 0.2]) {
				const s = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.015, 0.6), teamStripeMat);
				s.position.set(x, 0.14, 0.1);
				group.add(s);
			}

			// Cross-deck command bridge
			const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.54), upperHullMat);
			bridge.position.set(0, 0.22, 0);
			group.add(bridge);

			// Glowing quantum cyber processing core
			const cyberNode = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.26), cyberGlowMat);
			cyberNode.position.set(0, 0.31, 0);
			group.add(cyberNode);

			// Spinning EW interceptor array ring
			const dish = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 6, 16), cyberGlowMat);
			dish.position.set(0, 0.44, 0);
			dish.name = 'radarDish';
			group.add(dish);
			break;
		}

		case 'dreadnought': {
			// Super-capital Apocalypse Dreadnought
			const hull = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.32, 1.78), hullMat);
			hull.position.y = 0.19;
			group.add(hull);

			const prow = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.68, 4), hullMat);
			prow.rotation.x = Math.PI / 2;
			prow.rotation.y = Math.PI / 4;
			prow.position.set(0, 0.19, 1.08);
			group.add(prow);

			// Thin team sheerline stripe
			const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.63, 0.018, 1.4), teamStripeMat);
			stripe.position.set(0, 0.28, 0);
			group.add(stripe);

			// Fortress Command Citadel
			const citadel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.34, 0.68), upperHullMat);
			citadel.position.set(0, 0.44, 0);
			group.add(citadel);

			const visor = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.02, 0.04), teamGlowMat);
			visor.position.set(0, 0.54, 0.34);
			group.add(visor);

			// Dual heavy search radar array
			const radar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.045), gunmetalMat);
			radar.position.set(0, 0.68, 0);
			radar.name = 'radarDish';
			const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), teamGlowMat);
			beacon.position.set(0, 0.045, 0);
			radar.add(beacon);
			group.add(radar);

			// 3 Colossal Quad-Cannon Apocalypse Turrets
			for (const zPos of [0.6, -0.6]) {
				const turretGroup = new THREE.Group();
				turretGroup.name = 'weaponTurret';
				turretGroup.position.set(0, 0.4, zPos);
				const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.23, 0.13, 8), gunmetalMat);
				turretGroup.add(base);

				// Micro team chevron on turret roof
				const roof = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.012, 0.2), teamStripeMat);
				roof.position.set(0, 0.07, 0);
				turretGroup.add(roof);

				for (const xOff of [-0.085, -0.028, 0.028, 0.085]) {
					const b = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.048, 0.6), gunmetalMat);
					b.position.set(xOff, 0.035, zPos > 0 ? 0.36 : -0.36);
					turretGroup.add(b);
				}
				group.add(turretGroup);
			}
			break;
		}

		// =======================================================================
		// LAND UNITS
		// =======================================================================

		case 'tank': {
			// Main Battle Tank with detailed road wheels & reactive armor
			const treadsL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.76), darkMat);
			treadsL.position.set(-0.22, 0.07, 0);
			group.add(treadsL);

			const treadsR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.76), darkMat);
			treadsR.position.set(0.22, 0.07, 0);
			group.add(treadsR);

			// 10 Road wheels with central chrome hubs
			for (const z of [-0.28, -0.14, 0, 0.14, 0.28]) {
				for (const x of [-0.22, 0.22]) {
					const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.03, 8), gunmetalMat);
					wheel.rotation.z = Math.PI / 2;
					wheel.position.set(x, 0.07, z);
					group.add(wheel);
				}
			}

			// Sloped Glacis Plate Chassis
			const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.15, 0.7), hullMat);
			chassis.position.set(0, 0.15, 0);
			group.add(chassis);

			// Micro team stripe on front glacis
			const glacisStripe = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.015, 0.04), teamStripeMat);
			glacisStripe.position.set(0, 0.21, 0.33);
			group.add(glacisStripe);

			// Articulated Composite Turret with Commander Cupola
			const turretGroup = new THREE.Group();
			turretGroup.name = 'weaponTurret';
			turretGroup.position.set(0, 0.26, -0.04);
			const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.11, 6), upperHullMat);
			turretGroup.add(turret);

			// Thin team stripe around turret ring
			const tStripe = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.012, 0.28), teamStripeMat);
			tStripe.position.set(0, 0.03, 0);
			turretGroup.add(tStripe);

			const cupola = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 6), gunmetalMat);
			cupola.position.set(0.08, 0.075, -0.05);
			turretGroup.add(cupola);

			const optic = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), teamGlowMat);
			optic.position.set(0.08, 0.1, -0.03);
			turretGroup.add(optic);

			// 120mm smoothbore cannon with thermal sleeve & bore evacuator
			const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.54, 6), gunmetalMat);
			barrel.rotation.x = Math.PI / 2;
			barrel.position.set(0, 0.015, 0.34);
			turretGroup.add(barrel);

			const evacuator = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.09, 6), gunmetalMat);
			evacuator.rotation.x = Math.PI / 2;
			evacuator.position.set(0, 0.015, 0.38);
			turretGroup.add(evacuator);

			group.add(turretGroup);
			break;
		}

		case 'flame_tank': {
			// Heavy Siege Flamethrower Tank with front dozer plow & fuel cells
			const treadsL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.76), darkMat);
			treadsL.position.set(-0.22, 0.07, 0);
			group.add(treadsL);

			const treadsR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.76), darkMat);
			treadsR.position.set(0.22, 0.07, 0);
			group.add(treadsR);

			const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.16, 0.7), hullMat);
			chassis.position.set(0, 0.16, 0);
			group.add(chassis);

			// Front reinforced angled dozer plow with hydraulic arms
			const plow = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.16, 0.08), gunmetalMat);
			plow.position.set(0, 0.12, 0.42);
			group.add(plow);

			// Micro team stripe across plow
			const plowStripe = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.015, 0.09), teamStripeMat);
			plowStripe.position.set(0, 0.16, 0.42);
			group.add(plowStripe);

			// Dual rear pressurized napalm tanks
			for (const side of [-0.14, 0.14]) {
				const fuelTank = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.28, 8), darkMat);
				fuelTank.rotation.x = Math.PI / 2;
				fuelTank.position.set(side, 0.26, -0.22);
				group.add(fuelTank);

				// Hazard warning band
				const hazardBand = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.06, 8), flameGlowMat);
				hazardBand.rotation.x = Math.PI / 2;
				hazardBand.position.set(side, 0.26, -0.22);
				group.add(hazardBand);
			}

			// Flamethrower Projector Turret with glowing pilot nozzle
			const turretGroup = new THREE.Group();
			turretGroup.name = 'weaponTurret';
			turretGroup.position.set(0, 0.27, 0.04);
			const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.1, 6), upperHullMat);
			turretGroup.add(turret);

			const flameNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.36, 6), gunmetalMat);
			flameNozzle.rotation.x = Math.PI / 2;
			flameNozzle.position.set(0, 0.015, 0.22);
			turretGroup.add(flameNozzle);

			const pilotFlame = new THREE.Mesh(new THREE.OctahedronGeometry(0.04, 0), flameGlowMat);
			pilotFlame.position.set(0, 0.015, 0.42);
			turretGroup.add(pilotFlame);

			group.add(turretGroup);
			break;
		}

		case 'artillery': {
			// Self-propelled howitzer with rear hydraulic recoil spades
			const base = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.8), hullMat);
			base.position.set(0, 0.09, 0);
			group.add(base);

			// Rear stabilizer recoil spades
			const spade = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.08), gunmetalMat);
			spade.position.set(0, 0.06, -0.44);
			group.add(spade);

			const turretGroup = new THREE.Group();
			turretGroup.name = 'weaponTurret';
			turretGroup.position.set(0, 0.23, -0.06);
			const mount = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.36), upperHullMat);
			turretGroup.add(mount);

			// Micro team stripe on turret side
			const tStripe = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.015, 0.28), teamStripeMat);
			tStripe.position.set(0, 0.04, 0);
			turretGroup.add(tStripe);

			const hatch = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.14), gunmetalMat);
			hatch.position.set(0, 0.12, -0.06);
			turretGroup.add(hatch);

			// Long high-angle 155mm howitzer gun with double-baffle muzzle brake
			const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.044, 0.85, 6), gunmetalMat);
			gun.rotation.x = Math.PI / 3.2; // Elevated ~56 deg
			gun.position.set(0, 0.24, 0.34);
			turretGroup.add(gun);

			const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.055, 0.1), gunmetalMat);
			muzzle.rotation.x = Math.PI / 3.2;
			muzzle.position.set(0, 0.59, 0.55);
			turretGroup.add(muzzle);

			group.add(turretGroup);
			break;
		}

		case 'recon': {
			// High-mobility 6x6 reconnaissance buggy
			const body = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.68), hullMat);
			body.position.set(0, 0.13, 0);
			group.add(body);

			// Micro team hood chevron
			const hoodStripe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.015, 0.12), teamStripeMat);
			hoodStripe.position.set(0, 0.21, 0.2);
			group.add(hoodStripe);

			const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.32), upperHullMat);
			cabin.position.set(0, 0.24, 0.02);
			group.add(cabin);

			const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.03, 0.03), teamGlowMat);
			windshield.position.set(0, 0.27, 0.18);
			group.add(windshield);

			// 6 All-Terrain Rubber Wheels
			for (const z of [-0.22, 0, 0.22]) {
				for (const x of [-0.2, 0.2]) {
					const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.065, 8), darkMat);
					wheel.rotation.z = Math.PI / 2;
					wheel.position.set(x, 0.075, z);
					group.add(wheel);
				}
			}

			// Roof-mounted 360° optic sensor pod with glowing lens
			const sensorPod = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), gunmetalMat);
			sensorPod.position.set(0, 0.38, -0.04);
			sensorPod.name = 'radarDish';
			const lens = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), teamGlowMat);
			lens.position.set(0, 0, 0.06);
			sensorPod.add(lens);
			group.add(sensorPod);
			break;
		}

		case 'land_hacker': {
			// Armored Cyber Warfare Command Unit
			const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.16, 0.76), hullMat);
			chassis.position.set(0, 0.13, 0);
			group.add(chassis);

			const serverShelter = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.18, 0.46), upperHullMat);
			serverShelter.position.set(0, 0.28, -0.08);
			group.add(serverShelter);

			// Micro team stripe along cab side
			const cabStripe = new THREE.Mesh(new THREE.BoxGeometry(0.41, 0.015, 0.2), teamStripeMat);
			cabStripe.position.set(0, 0.22, 0.22);
			group.add(cabStripe);

			// Glowing cyber relay panel
			const cyberRelay = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.03, 0.3), cyberGlowMat);
			cyberRelay.position.set(0, 0.38, -0.08);
			group.add(cyberRelay);

			// Deployable satellite uplink dish
			const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.04, 0.08, 8), cyberGlowMat);
			dish.rotation.x = -Math.PI / 6;
			dish.position.set(0, 0.48, -0.08);
			dish.name = 'radarDish';
			group.add(dish);
			break;
		}

		case 'anti_air': {
			// 8x8 Mobile Air Defense Missile & Flak System
			const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.16, 0.78), hullMat);
			chassis.position.set(0, 0.13, 0);
			group.add(chassis);

			// 8 Rugged Wheels
			for (const z of [-0.28, -0.1, 0.1, 0.28]) {
				for (const x of [-0.22, 0.22]) {
					const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.05, 8), darkMat);
					wheel.rotation.z = Math.PI / 2;
					wheel.position.set(x, 0.07, z);
					group.add(wheel);
				}
			}

			// Articulated 360° Air Defense Turret
			const turretGroup = new THREE.Group();
			turretGroup.name = 'weaponTurret';
			turretGroup.position.set(0, 0.27, -0.02);

			const turretBase = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.34), upperHullMat);
			turretGroup.add(turretBase);

			// Thin team stripe across turret
			const tStripe = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.015, 0.32), teamStripeMat);
			tStripe.position.set(0, 0.04, 0);
			turretGroup.add(tStripe);

			// Dual 35mm Rapid-Fire Flak Cannons
			for (const side of [-0.18, 0.18]) {
				const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.4, 4), gunmetalMat);
				gun.rotation.x = Math.PI / 3; // High angle
				gun.position.set(side, 0.12, 0.15);
				turretGroup.add(gun);
			}

			// Twin SAM Missile Pods with Glowing Team Seeker Tips
			for (const side of [-0.13, 0.13]) {
				const samPod = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.075, 0.26), gunmetalMat);
				samPod.rotation.x = Math.PI / 4;
				samPod.position.set(side, 0.17, 0.02);
				turretGroup.add(samPod);

				const seekerCap = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.03), teamGlowMat);
				seekerCap.rotation.x = Math.PI / 4;
				seekerCap.position.set(side, 0.24, 0.11);
				turretGroup.add(seekerCap);
			}

			// Target Acquisition Search Radar on top
			const radar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.045, 0.03), gunmetalMat);
			radar.position.set(0, 0.29, -0.05);
			radar.name = 'radarDish';
			const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 6), teamGlowMat);
			beacon.position.set(0, 0.03, 0);
			radar.add(beacon);
			turretGroup.add(radar);

			group.add(turretGroup);
			break;
		}

		case 'combat_drone': {
			// VTOL Stealth Combat Drone in flight hover
			const droneGroup = new THREE.Group();
			droneGroup.position.y = 0.35;

			const fuselage = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.46), hullMat);
			droneGroup.add(fuselage);

			const cockpit = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.03, 0.16), teamGlowMat);
			cockpit.position.set(0, 0.05, 0.08);
			droneGroup.add(cockpit);

			// 4 Carbon-composite rotor arms & lift fans
			for (const [rx, rz] of [
				[-0.24, 0.2],
				[0.24, 0.2],
				[-0.24, -0.2],
				[0.24, -0.2]
			]) {
				const arm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.02, 0.18), gunmetalMat);
				arm.position.set(rx * 0.5, 0, rz * 0.5);
				droneGroup.add(arm);

				const rotor = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.015, 6), upperHullMat);
				rotor.position.set(rx, 0.02, rz);
				rotor.name = 'radarDish'; // Spins continuously

				// Rotor tip team dot
				const tip = new THREE.Mesh(new THREE.SphereGeometry(0.015, 4, 4), teamGlowMat);
				tip.position.set(0.07, 0, 0);
				rotor.add(tip);
				droneGroup.add(rotor);
			}

			// Underslung Pulse Laser Turret
			const laserTurret = new THREE.Group();
			laserTurret.name = 'weaponTurret';
			laserTurret.position.set(0, -0.06, 0.15);
			const sensorBall = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 6), gunmetalMat);
			laserTurret.add(sensorBall);
			const laserGun = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.18, 4), chromeMat);
			laserGun.rotation.x = Math.PI / 2;
			laserGun.position.set(0, 0, 0.09);
			laserTurret.add(laserGun);
			droneGroup.add(laserTurret);

			group.add(droneGroup);
			break;
		}

		case 'mine_layer': {
			// Combat Engineering Mine Layer Vehicle
			const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.16, 0.76), hullMat);
			chassis.position.set(0, 0.13, 0);
			group.add(chassis);

			const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.28), upperHullMat);
			cabin.position.set(0, 0.26, 0.18);
			group.add(cabin);

			// Thin team stripe across cab
			const cabStripe = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.015, 0.26), teamStripeMat);
			cabStripe.position.set(0, 0.32, 0.18);
			group.add(cabStripe);

			// Rear angled mine deployment rails
			const chute = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.08, 0.38), gunmetalMat);
			chute.rotation.x = -Math.PI / 6;
			chute.position.set(0, 0.23, -0.2);
			group.add(chute);

			// 3 Magnetic Disk Mines on rack
			for (let i = 0; i < 3; i++) {
				const mine = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.035, 8), darkMat);
				mine.rotation.x = -Math.PI / 6;
				mine.position.set(0, 0.25 + i * 0.04, -0.12 - i * 0.1);
				group.add(mine);

				const armingLed = new THREE.Mesh(new THREE.SphereGeometry(0.018, 4, 4), flameGlowMat);
				armingLed.position.set(0, 0.27 + i * 0.04, -0.12 - i * 0.1);
				group.add(armingLed);
			}
			break;
		}

		// =======================================================================
		// AMPHIBIOUS UNITS
		// =======================================================================

		case 'marine_squad': {
			// Amphibious Assault Vehicle (AAV)
			const hull = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.18, 0.78), hullMat);
			hull.position.y = 0.12;
			group.add(hull);

			// Angular bow wave deflector
			const bow = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.34, 4), hullMat);
			bow.rotateX(Math.PI / 2);
			bow.rotateY(Math.PI / 4);
			bow.position.set(0, 0.12, 0.5);
			group.add(bow);

			// Thin team sheerline stripe
			const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.41, 0.015, 0.6), teamStripeMat);
			stripe.position.set(0, 0.18, 0.05);
			group.add(stripe);

			const troopDeck = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.44), upperHullMat);
			troopDeck.position.set(0, 0.25, -0.06);
			group.add(troopDeck);

			// Top Remote Weapon Station (RWS)
			const rws = new THREE.Group();
			rws.name = 'weaponTurret';
			rws.position.set(0, 0.33, 0.1);
			const cupola = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.06, 6), gunmetalMat);
			rws.add(cupola);
			const mg = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.24, 4), gunmetalMat);
			mg.rotation.x = Math.PI / 2;
			mg.position.set(0, 0.02, 0.12);
			rws.add(mg);
			group.add(rws);
			break;
		}

		case 'hovercraft': {
			// Tactical Amphibious Air-Cushion Hovercraft
			const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.09, 0.9), darkMat);
			skirt.position.y = 0.06;
			group.add(skirt);

			const deck = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.12, 0.8), hullMat);
			deck.position.y = 0.14;
			group.add(deck);

			// Thin team stripe along deck edge
			const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.015, 0.76), teamStripeMat);
			stripe.position.set(0, 0.18, 0);
			group.add(stripe);

			const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.28), upperHullMat);
			cabin.position.set(0, 0.25, 0.12);
			group.add(cabin);

			const visor = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.018, 0.02), teamGlowMat);
			visor.position.set(0, 0.28, 0.265);
			group.add(visor);

			// Dual rear ducted air propulsion lift fans with thin team rudder tips
			for (const side of [-0.15, 0.15]) {
				const duct = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.025, 6, 12), gunmetalMat);
				duct.position.set(side, 0.24, -0.3);
				group.add(duct);

				const rudder = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.15, 0.09), upperHullMat);
				rudder.position.set(side, 0.24, -0.34);
				group.add(rudder);

				const rudderTip = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.025, 0.09), teamStripeMat);
				rudderTip.position.set(side, 0.31, -0.34);
				group.add(rudderTip);
			}

			// Forward light defense turret
			const turretGroup = new THREE.Group();
			turretGroup.name = 'weaponTurret';
			turretGroup.position.set(0, 0.24, 0.34);
			const t = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.05, 6), gunmetalMat);
			turretGroup.add(t);
			const b = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.18, 4), gunmetalMat);
			b.rotation.x = Math.PI / 2;
			b.position.set(0, 0.01, 0.09);
			turretGroup.add(b);
			group.add(turretGroup);
			break;
		}

		default: {
			// Fallback Scout Vehicle
			const body = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.65), hullMat);
			body.position.set(0, 0.1, 0);
			group.add(body);

			const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.28), upperHullMat);
			cabin.position.set(0, 0.22, 0);
			group.add(cabin);

			const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.35, 4), gunmetalMat);
			antenna.position.set(0.08, 0.36, -0.1);
			antenna.name = 'radarDish';
			group.add(antenna);
			break;
		}
	}

	group.traverse((child) => {
		if (child instanceof THREE.Mesh) {
			child.castShadow = true;
			child.receiveShadow = true;
		}
	});

	// Default facing: Player 0 faces East (+X), Player 1 faces West (-X)
	group.rotation.y = playerId === 0 ? Math.PI / 2 : -Math.PI / 2;

	return group;
}
