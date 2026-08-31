import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { PROTOCOLS } from '$lib/data/protocols';
import type {
	HexCoord,
	GameState,
	HexTile,
	UnitState,
	FogOfWarState,
	UnitType,
	TerrainType
} from '$lib/engine/state/types';
import { GRID_COLS, GRID_ROWS } from '$lib/engine/state/constants';
import { hexKey, axialToOffset, offsetToAxial } from '$lib/engine/map/HexMath';
import { getTerrainPalette } from '$lib/engine/map/terrainPalette';
import {
	HEX_RADIUS,
	SQRT3,
	createControlPointBeacon,
	createCurrentMesh,
	createHighTerrainGeometry,
	createIslandGeometry,
	createStormMesh,
	createUnitMesh,
	hexBaseGeometry,
	pseudoRandom,
	createProceduralHexTexture
} from './meshFactory';

export interface CameraConfig {
	pitchDeg: number;
	azimuthDeg: number;
	fov: number;
	distance: number;
	polarAngle: number;
	azimuthAngle: number;
}

export interface RendererCallbacks {
	onHexClick?: (q: number, r: number) => void;
	onHexHover?: (q: number, r: number) => void;
	onCameraChange?: (config: CameraConfig) => void;
}

export interface MoveAnimation {
	unitId: string;
	mesh: THREE.Group;
	worldPath: { x: number; z: number }[];
	axialPath: HexCoord[];
	segmentIndex: number;
	segmentT: number;
	segmentDuration: number;
	isStealthed: boolean;
	onComplete?: () => void;
}

export interface WakeParticle {
	mesh: THREE.Mesh;
	createdAt: number;
	lifetime: number;
	initialScale: number;
	targetScale: number;
	initialOpacity: number;
}

export interface ActiveVisualEffect {
	id: string;
	type: string;
	group: THREE.Group;
	startTime: number;
	duration: number;
	update: (delta: number, elapsed: number, progress: number) => void;
	onDispose?: () => void;
}

// ---------------------------------------------------------------------------
// World / Axial Coordinate Transformations (Flat-Topped Layout)
// ---------------------------------------------------------------------------

export const DEFAULT_POLAR_ANGLE = Math.PI * 0.32; // ~57.6° from vertical (32.4° from ground, matching hex-naval-tactics-3d)
export const DEFAULT_AZIMUTH_ANGLE = 0; // 0° (Front-facing tactical view: Blue on Left, Red on Right)
export const DEFAULT_FOV = 42; // 42° vertical FOV
export const DEFAULT_CAMERA_DISTANCE = 24; // 24 units

export function axialToWorld(q: number, r: number, hexRadius = HEX_RADIUS): { x: number; y: number; z: number } {
	const { col, row } = axialToOffset(q, r);
	const hexHeight = SQRT3 * hexRadius;
	const x = col * 1.5 * hexRadius;
	const z = row * hexHeight + (col & 1 ? hexHeight / 2 : 0);

	// Center the 20x14 grid
	const centerX = ((GRID_COLS - 1) * 1.5 * hexRadius) / 2;
	const centerZ = ((GRID_ROWS - 1) * hexHeight + hexHeight / 4) / 2;

	return {
		x: x - centerX,
		y: 0,
		z: z - centerZ
	};
}

export function worldToAxial(worldX: number, worldZ: number, hexRadius = HEX_RADIUS): HexCoord {
	const hexHeight = SQRT3 * hexRadius;
	const centerX = ((GRID_COLS - 1) * 1.5 * hexRadius) / 2;
	const centerZ = ((GRID_ROWS - 1) * hexHeight + hexHeight / 4) / 2;

	const px = worldX + centerX;
	const pz = worldZ + centerZ;

	// Invert flat-top hex coordinate calculations matching HexMath.ts
	const qFrac = ((2 / 3) * px) / hexRadius;
	const rFrac = ((-1 / 3 * px) + ((SQRT3 / 3) * pz)) / hexRadius;
	const yFrac = -qFrac - rFrac;

	let rx = Math.round(qFrac);
	let rz = Math.round(rFrac);
	let ry = Math.round(yFrac);

	const xDiff = Math.abs(rx - qFrac);
	const yDiff = Math.abs(ry - yFrac);
	const zDiff = Math.abs(rz - rFrac);

	if (xDiff > yDiff && xDiff > zDiff) {
		rx = -ry - rz;
	} else if (yDiff > zDiff) {
		ry = -rx - rz;
	} else {
		rz = -rx - ry;
	}

	return { q: rx, r: rz };
}

function isCoordInGrid(coord: HexCoord): boolean {
	const { col, row } = axialToOffset(coord.q, coord.r);
	return col >= 0 && col < GRID_COLS && row >= 0 && row < GRID_ROWS;
}

// ---------------------------------------------------------------------------
// HexNavalRenderer Class
// ---------------------------------------------------------------------------

export class HexNavalRenderer {
	private container: HTMLElement;
	private callbacks: RendererCallbacks;
	private scene: THREE.Scene;
	private camera: THREE.PerspectiveCamera;
	private renderer: THREE.WebGLRenderer;

	// Camera constraints & configuration (True Isometric Default)
	private azimuthAngle = DEFAULT_AZIMUTH_ANGLE;
	private targetAzimuthAngle = DEFAULT_AZIMUTH_ANGLE;
	private polarAngle = DEFAULT_POLAR_ANGLE;
	private targetPolarAngle = DEFAULT_POLAR_ANGLE;
	private cameraDistance = DEFAULT_CAMERA_DISTANCE;
	private targetCameraDistance = DEFAULT_CAMERA_DISTANCE;
	private fov = DEFAULT_FOV;
	private isDragging = false;
	private dragButton = 0;
	private previousMousePosition = { x: 0, y: 0 };
	private cameraTarget = new THREE.Vector3(0, 0, 0);

	// Raycasting & Interaction
	private raycaster = new THREE.Raycaster();
	private mouse = new THREE.Vector2();
	private groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
	private planeIntersectPoint = new THREE.Vector3();
	private hoveredHex: HexCoord | null = null;

	// Scene object registries
	private tileMeshes = new Map<string, THREE.Group>();
	private unitMeshes = new Map<string, THREE.Group>();
	private highlightGroup = new THREE.Group();
	private effectsGroup = new THREE.Group();
	private floatingTextGroup = new THREE.Group();
	private animatedObjects: { object: THREE.Object3D; type: string }[] = [];

	// Flank Commander Pedestals & Characters
	private p1CommanderGroup = new THREE.Group();
	private p2CommanderGroup = new THREE.Group();
	private p1Mixer: THREE.AnimationMixer | null = null;
	private p2Mixer: THREE.AnimationMixer | null = null;
	private currentP1Protocol: string | null = null;
	private currentP2Protocol: string | null = null;
	private fbxLoader = new FBXLoader();

	// Movement animations & Hydrodynamic wake particles
	private activeMoveAnimations = new Map<string, MoveAnimation>();
	private lastKnownUnitCoords = new Map<string, HexCoord>();
	private wakeGroup = new THREE.Group();
	private wakeParticles: WakeParticle[] = [];
	private lastWakeEmitTime = new Map<string, number>();
	private wakeGeometry = new THREE.RingGeometry(0.12, 0.42, 16).rotateX(-Math.PI / 2);
	private wakeMaterial = new THREE.MeshBasicMaterial({
		color: 0xe0f2fe,
		transparent: true,
		opacity: 0.65,
		side: THREE.DoubleSide
	});

	// Materials matching 2D palette & textured finish
	private materialCache = new Map<string, THREE.MeshStandardMaterial>();
	private darkFogMaterial: THREE.MeshBasicMaterial;
	private hexEdgeMaterial: THREE.LineBasicMaterial;

	// Active visual effects & animation loop
	private activeVisualEffects: ActiveVisualEffect[] = [];
	private animationFrameId: number | null = null;
	private clock = new THREE.Clock();
	private currentState: GameState | null = null;

	// Dynamic Weather & Atmospheric Lighting
	private lightningLight!: THREE.PointLight;
	private nextLightningTime = 2.5;
	private isLightningActive = false;
	private lightningEndTime = 0;

	constructor(container: HTMLElement, callbacks: RendererCallbacks = {}) {
		this.container = container;
		this.callbacks = callbacks;

		// 1. Scene
		this.scene = new THREE.Scene();
		this.scene.background = new THREE.Color(0x050b14);
		this.scene.fog = new THREE.FogExp2(0x050b14, 0.018);

		// 2. Camera (Vertical FOV 42° with vertical centering offset)
		const width = Math.max(container.clientWidth, 1);
		const height = Math.max(container.clientHeight, 1);
		const aspect = width / height;
		this.camera = new THREE.PerspectiveCamera(this.fov, aspect, 0.5, 120);
		const yOffset = Math.round(height * 0.12);
		this.camera.setViewOffset(width, height, 0, yOffset, width, height);
		this.updateCameraPosition();
		this.notifyCameraChange();

		// 3. WebGL Renderer
		this.renderer = new THREE.WebGLRenderer({
			antialias: true,
			alpha: false,
			powerPreference: 'high-performance'
		});
		this.renderer.setSize(container.clientWidth, container.clientHeight);
		this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
		this.renderer.shadowMap.enabled = true;
		this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
		this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
		this.renderer.toneMappingExposure = 1.15;
		container.appendChild(this.renderer.domElement);

		// 4. Materials matching 2D palette & textured bevel finish
		this.darkFogMaterial = new THREE.MeshBasicMaterial({
			color: 0x07111e,
			transparent: true,
			opacity: 0.92
		});
		this.hexEdgeMaterial = new THREE.LineBasicMaterial({
			color: 0x38bdf8,
			transparent: true,
			opacity: 0.18
		});

		// 5. Lighting
		this.setupLighting();

		// 6. Layer Groups
		this.scene.add(this.highlightGroup);
		this.scene.add(this.wakeGroup);
		this.scene.add(this.effectsGroup);
		this.scene.add(this.floatingTextGroup);
		this.scene.add(this.p1CommanderGroup);
		this.scene.add(this.p2CommanderGroup);

		// 7. Event Listeners
		this.attachEventListeners();

		// 8. Start Animation Loop
		this.animate = this.animate.bind(this);
		this.animationFrameId = requestAnimationFrame(this.animate);
	}

	private setupLighting(): void {
		const ambientLight = new THREE.HemisphereLight(0xcde3fe, 0x0a1628, 1.25);
		this.scene.add(ambientLight);

		const dirLight = new THREE.DirectionalLight(0xffffff, 1.75);
		dirLight.position.set(15, 32, 20);
		dirLight.castShadow = true;
		dirLight.shadow.mapSize.width = 2048;
		dirLight.shadow.mapSize.height = 2048;
		dirLight.shadow.camera.near = 0.5;
		dirLight.shadow.camera.far = 80;
		dirLight.shadow.camera.left = -25;
		dirLight.shadow.camera.right = 25;
		dirLight.shadow.camera.top = 22;
		dirLight.shadow.camera.bottom = -22;
		dirLight.shadow.bias = -0.0005;
		this.scene.add(dirLight);

		// Blue battlefield fill light
		const bluePoint = new THREE.PointLight(0x38bdf8, 1.4, 50);
		bluePoint.position.set(-18, 12, 10);
		this.scene.add(bluePoint);

		// Red battlefield opposing light
		const redPoint = new THREE.PointLight(0xf87171, 1.4, 50);
		redPoint.position.set(18, 12, -10);
		this.scene.add(redPoint);

		// Dynamic Lightning Flash Light for Storms
		this.lightningLight = new THREE.PointLight(0x7dd3fc, 0, 35);
		this.lightningLight.position.set(0, 6, 0);
		this.scene.add(this.lightningLight);
	}

	private setupOceanPlane(): void {
		const oceanGeo = new THREE.PlaneGeometry(250, 250);
		oceanGeo.rotateX(-Math.PI / 2);
		const oceanMat = new THREE.MeshStandardMaterial({
			color: 0x040e1a,
			roughness: 0.1,
			metalness: 0.9
		});
		const ocean = new THREE.Mesh(oceanGeo, oceanMat);
		ocean.position.y = -0.22;
		ocean.receiveShadow = true;
		this.scene.add(ocean);
	}

	private updateCameraPosition(): void {
		const x = this.cameraTarget.x + this.cameraDistance * Math.sin(this.polarAngle) * Math.sin(this.azimuthAngle);
		const y = this.cameraTarget.y + this.cameraDistance * Math.cos(this.polarAngle);
		const z = this.cameraTarget.z + this.cameraDistance * Math.sin(this.polarAngle) * Math.cos(this.azimuthAngle);
		this.camera.position.set(x, y, z);
		this.camera.lookAt(this.cameraTarget);
	}

	private attachEventListeners(): void {
		const dom = this.renderer.domElement;

		let totalDragDelta = 0;
		let isMouseDown = false;

		const onPointerDown = (e: MouseEvent) => {
			if (e.button === 0 || e.button === 2) {
				this.isDragging = true;
				isMouseDown = true;
				this.dragButton = e.button;
				totalDragDelta = 0;
				this.previousMousePosition = { x: e.clientX, y: e.clientY };
			}
		};

		const onPointerMove = (e: MouseEvent) => {
			const rect = dom.getBoundingClientRect();
			this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
			this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

			if (this.isDragging) {
				const deltaX = e.clientX - this.previousMousePosition.x;
				const deltaY = e.clientY - this.previousMousePosition.y;
				totalDragDelta += Math.hypot(deltaX, deltaY);

				// Rotate azimuth horizontally with Left/Right drag
				this.targetAzimuthAngle -= deltaX * 0.006;

				// Right-click drag or Shift+drag allows smooth pitch tilt (15° to 85°)
				if (this.dragButton === 2 || e.shiftKey) {
					this.targetPolarAngle = THREE.MathUtils.clamp(
						this.targetPolarAngle + deltaY * 0.004,
						15 * (Math.PI / 180),
						85 * (Math.PI / 180)
					);
				}

				this.previousMousePosition = { x: e.clientX, y: e.clientY };
			} else {
				// Raycast hover only when not dragging
				this.raycaster.setFromCamera(this.mouse, this.camera);
				if (this.raycaster.ray.intersectPlane(this.groundPlane, this.planeIntersectPoint)) {
					const axial = worldToAxial(this.planeIntersectPoint.x, this.planeIntersectPoint.z);
					if (isCoordInGrid(axial)) {
						if (!this.hoveredHex || this.hoveredHex.q !== axial.q || this.hoveredHex.r !== axial.r) {
							this.hoveredHex = axial;
							if (this.callbacks.onHexHover) {
								this.callbacks.onHexHover(axial.q, axial.r);
							}
							if (this.currentState) {
								this.updateHighlights(this.currentState);
							}
						}
						return;
					}
				}

				if (this.hoveredHex !== null) {
					this.hoveredHex = null;
					if (this.callbacks.onHexHover) {
						this.callbacks.onHexHover(-999, -999);
					}
					if (this.currentState) {
						this.updateHighlights(this.currentState);
					}
				}
			}
		};

		const onPointerUp = (e: MouseEvent) => {
			if (isMouseDown && this.isDragging) {
				// If moved less than 5px total, treat as clean click
				if (totalDragDelta < 5 && e.button === 0) {
					this.raycaster.setFromCamera(this.mouse, this.camera);
					if (this.raycaster.ray.intersectPlane(this.groundPlane, this.planeIntersectPoint)) {
						const axial = worldToAxial(this.planeIntersectPoint.x, this.planeIntersectPoint.z);
						if (isCoordInGrid(axial)) {
							if (this.callbacks.onHexClick) {
								this.callbacks.onHexClick(axial.q, axial.r);
							}
						}
					}
				}
			}
			this.isDragging = false;
			isMouseDown = false;
		};

		const onWheel = (e: WheelEvent) => {
			e.preventDefault();
			const zoomDelta = e.deltaY * 0.015;
			this.targetCameraDistance = THREE.MathUtils.clamp(this.targetCameraDistance + zoomDelta, 14, 60);
		};

		const onContextMenu = (e: MouseEvent) => e.preventDefault();

		dom.addEventListener('mousedown', onPointerDown);
		window.addEventListener('mousemove', onPointerMove);
		window.addEventListener('mouseup', onPointerUp);
		dom.addEventListener('wheel', onWheel, { passive: false });
		dom.addEventListener('contextmenu', onContextMenu);
		dom.addEventListener('mouseleave', () => {
			if (this.hoveredHex !== null) {
				this.hoveredHex = null;
				if (this.callbacks.onHexHover) {
					this.callbacks.onHexHover(-999, -999);
				}
				if (this.currentState) {
					this.updateHighlights(this.currentState);
				}
			}
		});

		const onResize = () => {
			if (!this.container) return;
			const w = this.container.clientWidth;
			const h = Math.max(this.container.clientHeight, 1);
			this.camera.aspect = w / h;
			const yOffset = Math.round(h * 0.12);
			this.camera.setViewOffset(w, h, 0, yOffset, w, h);
			this.camera.updateProjectionMatrix();
			this.renderer.setSize(w, h);
		};
		window.addEventListener('resize', onResize);
	}

	// ---------------------------------------------------------------------------
	// State Synchronization
	// ---------------------------------------------------------------------------

	public updateState(state: GameState): void {
		this.currentState = state;
		const isLand = state.map.type === 'land';

		// 1. Sync Map Tiles
		const currentTileKeys = new Set<string>();
		state.map.tiles.forEach((tile, key) => {
			currentTileKeys.add(key);
			let tileGroup = this.tileMeshes.get(key);
			if (!tileGroup) {
				tileGroup = this.createTileMesh(tile, isLand);
				this.scene.add(tileGroup);
				this.tileMeshes.set(key, tileGroup);
			} else {
				const worldPos = axialToWorld(tile.q, tile.r);
				tileGroup.position.set(worldPos.x, 0, worldPos.z);
			}
			this.updateTileVisibility(tileGroup, tile, state);
		});

		// 2. Sync Units
		const currentUnitIds = new Set<string>();
		const activePlayer = state.turn.currentPlayer;
		const fog = state.fog;

		state.units.forEach((unit) => {
			currentUnitIds.add(unit.id);
			const key = hexKey(unit.hex.q, unit.hex.r);
			const isVisible =
				state.turn.phase === 'setup'
					? unit.playerId === activePlayer
					: unit.playerId === activePlayer ||
					  (fog.visible[activePlayer].has(key) && !unit.isStealthed);

			let unitGroup = this.unitMeshes.get(unit.id);
			if (!unitGroup) {
				unitGroup = createUnitMesh(unit.type, unit.playerId);
				unitGroup.name = `unit_${unit.id}`;
				// Default resting heading: Blue fleet looks East (+X), Red fleet looks West (-X)
				unitGroup.rotation.y = unit.playerId === 'blue' || unit.playerId === 0 ? Math.PI / 2 : -Math.PI / 2;
				this.scene.add(unitGroup);
				this.unitMeshes.set(unit.id, unitGroup);
				const worldPos = axialToWorld(unit.hex.q, unit.hex.r);
				unitGroup.position.set(worldPos.x, worldPos.y, worldPos.z);
			}

			// Don't override position if currently animating movement
			if (!this.activeMoveAnimations.has(unit.id)) {
				const worldPos = axialToWorld(unit.hex.q, unit.hex.r);
				unitGroup.position.set(worldPos.x, worldPos.y, worldPos.z);
			}

			// Visibility & Stealth
			unitGroup.visible = isVisible;
			if (unit.isStealthed && unit.playerId === activePlayer) {
				unitGroup.traverse((c) => {
					if (c instanceof THREE.Mesh && c.material) {
						c.material.transparent = true;
						c.material.opacity = 0.45;
					}
				});
			} else {
				unitGroup.traverse((c) => {
					if (c instanceof THREE.Mesh && c.material) {
						c.material.transparent = false;
						c.material.opacity = 1.0;
					}
				});
			}
		});

		// Remove destroyed units
		this.unitMeshes.forEach((mesh, id) => {
			if (!currentUnitIds.has(id)) {
				this.scene.remove(mesh);
				this.unitMeshes.delete(id);
			}
		});

		// 3. Update Highlights & Action Range Decals
		this.updateHighlights(state);

		// 4. Sync Flank Commander Pedestals
		const p1Proto = state.players[0]?.protocol || 'blitz';
		const p2Proto = state.players[1]?.protocol || 'rapid_response';
		this.updateCommanders(p1Proto, p2Proto);
	}

	private getTileMaterial(terrain: TerrainType, isLand: boolean): THREE.MeshStandardMaterial {
		const key = `${isLand ? 'land' : 'sea'}_${terrain}`;
		let mat = this.materialCache.get(key);
		if (!mat) {
			const palette = getTerrainPalette(isLand ? 'land' : 'sea');
			const fillColor = palette.fill[terrain] || (isLand ? '#132a18' : '#0a1e30');
			const strokeColor = palette.stroke[terrain] || (isLand ? 'rgba(72,160,88,0.25)' : 'rgba(59,130,246,0.25)');
			const texture = createProceduralHexTexture(fillColor, strokeColor, terrain, isLand);

			const isWater = !isLand && (terrain === 'open' || terrain === 'current');
			mat = new THREE.MeshStandardMaterial({
				map: texture,
				roughness: isWater ? 0.35 : 0.82,
				metalness: isWater ? 0.35 : 0.12,
				side: THREE.DoubleSide
			});
			this.materialCache.set(key, mat);
		}
		return mat;
	}

	private createTileMesh(tile: HexTile, isLand: boolean): THREE.Group {
		const group = new THREE.Group();
		const worldPos = axialToWorld(tile.q, tile.r);
		group.position.set(worldPos.x, 0, worldPos.z);
		group.userData = { q: tile.q, r: tile.r };

		// Base Hex Prism with textured 2D palette face
		const baseMat = this.getTileMaterial(tile.terrain, isLand);
		const base = new THREE.Mesh(hexBaseGeometry, baseMat);
		base.receiveShadow = true;
		base.name = 'baseHex';
		group.add(base);

		// Seed for procedural variations
		const { col, row } = axialToOffset(tile.q, tile.r);
		const seed = col * 31 + row * 17;

		if (tile.terrain === 'island') {
			const island = createIslandGeometry(seed, isLand);
			island.name = 'islandFeature';
			group.add(island);
		} else if (tile.terrain === 'high_terrain') {
			const cliffs = createHighTerrainGeometry(seed);
			cliffs.name = 'cliffFeature';
			group.add(cliffs);
		} else if (tile.terrain === 'storm') {
			const storm = createStormMesh();
			storm.name = 'stormMeshRoot';
			this.animatedObjects.push({ object: storm, type: 'STORM' });
			group.add(storm);
		} else if (tile.terrain === 'current') {
			const current = createCurrentMesh();
			current.name = 'currentFeature';
			this.animatedObjects.push({ object: current, type: 'CURRENT' });
			group.add(current);
		}

		if (tile.isControlPoint) {
			const beacon = createControlPointBeacon(tile.controlPointOwner);
			beacon.name = 'controlBeacon';
			this.animatedObjects.push({ object: beacon, type: 'BEACON' });
			group.add(beacon);
		}

		// Dark Shroud Hex (for Fog of War)
		const shroudMesh = new THREE.Mesh(hexBaseGeometry, this.darkFogMaterial);
		shroudMesh.name = 'shroud';
		shroudMesh.position.y = 0.002;
		shroudMesh.visible = false;
		group.add(shroudMesh);

		// Hex Wireframe Edges on top
		const edges = new THREE.EdgesGeometry(hexBaseGeometry);
		const line = new THREE.LineSegments(edges, this.hexEdgeMaterial);
		line.position.y = 0.004;
		line.renderOrder = 1;
		group.add(line);

		return group;
	}

	private updateTileVisibility(tileGroup: THREE.Group, tile: HexTile, state: GameState): void {
		const activePlayer = state.turn.currentPlayer;
		const key = hexKey(tile.q, tile.r);
		const { col } = axialToOffset(tile.q, tile.r);

		// In protocol / setup phase, show the active player's territory
		const isInitialPhase = state.turn.phase === 'protocol' || state.turn.phase === 'setup';
		const isPlayerTerritory = isInitialPhase ? (activePlayer === 0 ? col < 10 : col >= 10) : false;

		const isVisible =
			isPlayerTerritory ||
			(state.fog.visible[activePlayer]?.has(key) ?? false);

		const isExplored =
			isVisible ||
			(state.fog.explored[activePlayer]?.has(key) ?? false);

		const shroud = tileGroup.getObjectByName('shroud');
		const island = tileGroup.getObjectByName('islandFeature');
		const cliff = tileGroup.getObjectByName('cliffFeature');
		const storm = tileGroup.getObjectByName('stormFeature');
		const current = tileGroup.getObjectByName('currentFeature');
		const beacon = tileGroup.getObjectByName('controlBeacon');

		if (isVisible) {
			tileGroup.visible = true;
			if (shroud) shroud.visible = false;
			if (island) island.visible = true;
			if (cliff) cliff.visible = true;
			if (storm) storm.visible = true;
			if (current) current.visible = true;
			if (beacon) beacon.visible = true;
		} else if (isExplored) {
			tileGroup.visible = true;
			if (shroud) shroud.visible = false;
			if (island) island.visible = true;
			if (cliff) cliff.visible = true;
			if (storm) storm.visible = true;
			if (current) current.visible = true;
			if (beacon) beacon.visible = true;
		} else {
			// Black fog: shroud covers water and features, but dark base hex and glowing edges remain visible!
			tileGroup.visible = true;
			if (shroud) shroud.visible = true;
			if (island) island.visible = false;
			if (cliff) cliff.visible = false;
			if (storm) storm.visible = false;
			if (current) current.visible = false;
			if (beacon) beacon.visible = false;
		}
	}

	private updateHighlights(state: GameState): void {
		// Clear previous highlight rings
		while (this.highlightGroup.children.length > 0) {
			const obj = this.highlightGroup.children[0];
			this.highlightGroup.remove(obj);
		}

		const { selectedHex, movableHexes, attackableHexes, hoveredHex } = state.ui;

		// 0. Deployment Zone (during SETUP phase)
		if (state.turn.phase === 'setup') {
			const activePlayer = state.turn.currentPlayer;
			const isDeployZone = (col: number) => (activePlayer === 0 ? col >= 0 && col <= 4 : col >= 15 && col <= 19);

			const zoneMat = new THREE.MeshBasicMaterial({
				color: activePlayer === 0 ? 0x3b82f6 : 0xef4444,
				transparent: true,
				opacity: 0.5,
				side: THREE.DoubleSide
			});
			const zoneRingGeo = new THREE.RingGeometry(HEX_RADIUS * 0.78, HEX_RADIUS * 0.92, 6);
			zoneRingGeo.rotateX(-Math.PI / 2);

			state.map.tiles.forEach((tile) => {
				const { col } = axialToOffset(tile.q, tile.r);
				if (isDeployZone(col) && tile.terrain !== 'island' && tile.terrain !== 'high_terrain') {
					const pos = axialToWorld(tile.q, tile.r);
					const zoneMesh = new THREE.Mesh(zoneRingGeo, zoneMat);
					zoneMesh.position.set(pos.x, 0.14, pos.z);
					this.highlightGroup.add(zoneMesh);
				}
			});
		}

		// 1. Movable Hexes (Cyan/Blue Rings & Fill)
		if (movableHexes && movableHexes.size > 0) {
			const moveMat = new THREE.MeshBasicMaterial({
				color: 0x38bdf8,
				transparent: true,
				opacity: 0.65,
				side: THREE.DoubleSide
			});
			const fillMat = new THREE.MeshBasicMaterial({
				color: 0x38bdf8,
				transparent: true,
				opacity: 0.18,
				side: THREE.DoubleSide
			});
			const ringGeo = new THREE.RingGeometry(HEX_RADIUS * 0.68, HEX_RADIUS * 0.88, 6);
			ringGeo.rotateX(-Math.PI / 2);
			const fillGeo = new THREE.CircleGeometry(HEX_RADIUS * 0.68, 6);
			fillGeo.rotateX(-Math.PI / 2);

			movableHexes.forEach((key) => {
				const [q, r] = key.split(',').map(Number);
				const pos = axialToWorld(q, r);

				const ring = new THREE.Mesh(ringGeo, moveMat);
				ring.position.set(pos.x, 0.05, pos.z);
				this.highlightGroup.add(ring);

				const fill = new THREE.Mesh(fillGeo, fillMat);
				fill.position.set(pos.x, 0.04, pos.z);
				this.highlightGroup.add(fill);
			});
		}

		// 2. Attackable Hexes (Crimson/Red Rings & Danger Fill)
		if (attackableHexes && attackableHexes.size > 0) {
			const attackMat = new THREE.MeshBasicMaterial({
				color: 0xf43f5e,
				transparent: true,
				opacity: 0.8,
				side: THREE.DoubleSide
			});
			const fillMat = new THREE.MeshBasicMaterial({
				color: 0xf43f5e,
				transparent: true,
				opacity: 0.25,
				side: THREE.DoubleSide
			});
			const dangerGeo = new THREE.RingGeometry(HEX_RADIUS * 0.68, HEX_RADIUS * 0.88, 6);
			dangerGeo.rotateX(-Math.PI / 2);
			const fillGeo = new THREE.CircleGeometry(HEX_RADIUS * 0.68, 6);
			fillGeo.rotateX(-Math.PI / 2);

			attackableHexes.forEach((key) => {
				const [q, r] = key.split(',').map(Number);
				const pos = axialToWorld(q, r);

				const ring = new THREE.Mesh(dangerGeo, attackMat);
				ring.position.set(pos.x, 0.06, pos.z);
				this.highlightGroup.add(ring);

				const fill = new THREE.Mesh(fillGeo, fillMat);
				fill.position.set(pos.x, 0.05, pos.z);
				this.highlightGroup.add(fill);
			});
		}

		// 3. Selected Hex Ring (Gold)
		if (selectedHex) {
			const selPos = axialToWorld(selectedHex.q, selectedHex.r);
			const selMat = new THREE.MeshBasicMaterial({
				color: 0xfacc15,
				transparent: true,
				opacity: 0.95,
				side: THREE.DoubleSide
			});
			const selRingGeo = new THREE.RingGeometry(HEX_RADIUS * 0.78, HEX_RADIUS * 0.94, 6);
			selRingGeo.rotateX(-Math.PI / 2);
			const selRing = new THREE.Mesh(selRingGeo, selMat);
			selRing.position.set(selPos.x, 0.07, selPos.z);
			this.highlightGroup.add(selRing);
		}

		// 4. Hovered Hex Reticle (Cyan Hexagon Outline + Subtle Inner Glow)
		const activeHover = this.hoveredHex || (hoveredHex && isCoordInGrid(hoveredHex) ? hoveredHex : null);
		if (activeHover && isCoordInGrid(activeHover)) {
			const hovPos = axialToWorld(activeHover.q, activeHover.r);
			const hovRingMat = new THREE.MeshBasicMaterial({
				color: 0x38bdf8,
				transparent: true,
				opacity: 0.95,
				side: THREE.DoubleSide
			});
			const hovRingGeo = new THREE.RingGeometry(HEX_RADIUS * 0.86, HEX_RADIUS * 0.98, 6);
			hovRingGeo.rotateX(-Math.PI / 2);
			const hovRing = new THREE.Mesh(hovRingGeo, hovRingMat);
			hovRing.position.set(hovPos.x, 0.08, hovPos.z);
			this.highlightGroup.add(hovRing);

			const hovFillMat = new THREE.MeshBasicMaterial({
				color: 0x38bdf8,
				transparent: true,
				opacity: 0.22,
				side: THREE.DoubleSide
			});
			const hovFillGeo = new THREE.CircleGeometry(HEX_RADIUS * 0.86, 6);
			hovFillGeo.rotateX(-Math.PI / 2);
			const hovFill = new THREE.Mesh(hovFillGeo, hovFillMat);
			hovFill.position.set(hovPos.x, 0.07, hovPos.z);
			this.highlightGroup.add(hovFill);
		}
	}

	// ---------------------------------------------------------------------------
	// Public Visual Effect & Animation Methods
	// ---------------------------------------------------------------------------

	public startUnitMovement(
		unitId: string,
		path: HexCoord[],
		onComplete?: () => void
	): void {
		const unitMesh = this.unitMeshes.get(unitId);
		if (!unitMesh || path.length < 2) {
			if (onComplete) onComplete();
			return;
		}

		const worldPath = path.map((h) => axialToWorld(h.q, h.r));
		const moveAnim: MoveAnimation = {
			unitId,
			mesh: unitMesh,
			worldPath,
			axialPath: path,
			segmentIndex: 0,
			segmentT: 0,
			segmentDuration: 0.22, // 220ms per hex edge
			isStealthed: false,
			onComplete
		};

		this.activeMoveAnimations.set(unitId, moveAnim);
	}

	// ---------------------------------------------------------------------------
	// High-Detail Cinematic Visual Effects & Unit Abilities Suite
	// ---------------------------------------------------------------------------

	public triggerAttackEffect(
		attackerCoord: HexCoord,
		targetCoord: HexCoord,
		damage: number
	): void {
		const startWorld = axialToWorld(attackerCoord.q, attackerCoord.r);
		const endWorld = axialToWorld(targetCoord.q, targetCoord.r);
		const effectGroup = new THREE.Group();
		this.effectsGroup.add(effectGroup);

		// 1. Muzzle Blast Flash at Attacker
		const muzzleMat = new THREE.MeshBasicMaterial({ color: 0xffedd5, transparent: true, opacity: 0.95 });
		const muzzleFlash = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), muzzleMat);
		muzzleFlash.position.set(startWorld.x, 0.45, startWorld.z);
		effectGroup.add(muzzleFlash);

		// 2. High-Velocity Tracer Projectile Shell
		const shellMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
		const shell = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), shellMat);
		shell.position.set(startWorld.x, 0.45, startWorld.z);
		effectGroup.add(shell);

		// 3. Glowing Tracer Smoke Tail
		const tailMat = new THREE.MeshBasicMaterial({ color: 0xffedd5, transparent: true, opacity: 0.7 });
		const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.08, 0.35, 6).rotateX(Math.PI / 2), tailMat);
		effectGroup.add(tail);

		const dirVector = new THREE.Vector3(endWorld.x - startWorld.x, 0, endWorld.z - startWorld.z);
		const dist = dirVector.length();
		const arcHeight = Math.min(2.8, Math.max(1.2, dist * 0.45));

		const effect: ActiveVisualEffect = {
			id: `attack_${Date.now()}`,
			type: 'attack',
			group: effectGroup,
			startTime: this.clock.getElapsedTime(),
			duration: 0.48,
			update: (delta, elapsed, progress) => {
				const t = Math.min(1.0, Math.max(0.0, progress));
				const currentX = THREE.MathUtils.lerp(startWorld.x, endWorld.x, t);
				const currentZ = THREE.MathUtils.lerp(startWorld.z, endWorld.z, t);
				const currentY = 0.45 + Math.sin(t * Math.PI) * arcHeight;

				shell.position.set(currentX, currentY, currentZ);

				// Align tracer tail with trajectory vector
				tail.position.set(
					THREE.MathUtils.lerp(startWorld.x, endWorld.x, Math.max(0, t - 0.08)),
					0.45 + Math.sin(Math.max(0, t - 0.08) * Math.PI) * arcHeight,
					THREE.MathUtils.lerp(startWorld.z, endWorld.z, Math.max(0, t - 0.08))
				);
				tail.lookAt(currentX, currentY, currentZ);

				// Fade muzzle flash rapidly
				if (progress < 0.25) {
					muzzleMat.opacity = (1 - progress / 0.25) * 0.95;
					muzzleFlash.scale.setScalar(1.0 + (progress / 0.25) * 1.5);
				} else {
					muzzleFlash.visible = false;
				}

				if (t >= 1.0) {
					shell.visible = false;
					tail.visible = false;
					this.triggerGroundExplosion(endWorld, 0xf97316);
					this.showDamagePopup(endWorld, damage);
				}
			}
		};

		this.activeVisualEffects.push(effect);
	}

	public triggerNavalBarrageEffect(
		attackerCoord: HexCoord,
		targetCoords: HexCoord[]
	): void {
		const startWorld = axialToWorld(attackerCoord.q, attackerCoord.r);

		targetCoords.forEach((tgt, i) => {
			const endWorld = axialToWorld(tgt.q, tgt.r);
			const delay = i * 0.14;
			const effectGroup = new THREE.Group();
			this.effectsGroup.add(effectGroup);

			// Heavy 16-inch artillery shell
			const shellMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
			const shell = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.4, 8).rotateX(Math.PI), shellMat);
			shell.position.set(startWorld.x, 0.6, startWorld.z);
			effectGroup.add(shell);

			const peakHeight = 4.2 + pseudoRandom(i * 13) * 1.4;

			const effect: ActiveVisualEffect = {
				id: `barrage_${Date.now()}_${i}`,
				type: 'barrage',
				group: effectGroup,
				startTime: this.clock.getElapsedTime() + delay,
				duration: 0.72,
				update: (delta, elapsed, progress) => {
					if (progress < 0) return;
					const t = Math.min(1.0, Math.max(0.0, progress));
					const currentX = THREE.MathUtils.lerp(startWorld.x, endWorld.x, t);
					const currentZ = THREE.MathUtils.lerp(startWorld.z, endWorld.z, t);
					const currentY = 0.6 + Math.sin(t * Math.PI) * peakHeight;

					shell.position.set(currentX, currentY, currentZ);

					// Dynamic shell pitch orientation
					const nextY = 0.6 + Math.sin(Math.min(1.0, t + 0.05) * Math.PI) * peakHeight;
					shell.lookAt(
						THREE.MathUtils.lerp(startWorld.x, endWorld.x, Math.min(1.0, t + 0.05)),
						nextY,
						THREE.MathUtils.lerp(startWorld.z, endWorld.z, Math.min(1.0, t + 0.05))
					);

					if (t >= 1.0) {
						shell.visible = false;
						this.triggerGroundExplosion(endWorld, 0xf97316);
					}
				}
			};

			this.activeVisualEffects.push(effect);
		});
	}

	public triggerApocalypseEffect(
		attackerCoord: HexCoord,
		targetCoords: HexCoord[]
	): void {
		const startWorld = axialToWorld(attackerCoord.q, attackerCoord.r);

		targetCoords.forEach((tgt, i) => {
			const endWorld = axialToWorld(tgt.q, tgt.r);
			const delay = i * 0.18;
			const effectGroup = new THREE.Group();
			this.effectsGroup.add(effectGroup);

			// Massive Apocalyptic Plasma Slug
			const slugMat = new THREE.MeshBasicMaterial({ color: 0xdc2626 });
			const slug = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 12), slugMat);
			slug.position.set(startWorld.x, 0.7, startWorld.z);
			effectGroup.add(slug);

			// Surrounding energy sheath
			const sheathMat = new THREE.MeshBasicMaterial({ color: 0xf97316, wireframe: true });
			const sheath = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 1), sheathMat);
			effectGroup.add(sheath);

			const peakHeight = 6.0;

			const effect: ActiveVisualEffect = {
				id: `apocalypse_${Date.now()}_${i}`,
				type: 'apocalypse',
				group: effectGroup,
				startTime: this.clock.getElapsedTime() + delay,
				duration: 0.85,
				update: (delta, elapsed, progress) => {
					if (progress < 0) return;
					const t = Math.min(1.0, Math.max(0.0, progress));
					const currentX = THREE.MathUtils.lerp(startWorld.x, endWorld.x, t);
					const currentZ = THREE.MathUtils.lerp(startWorld.z, endWorld.z, t);
					const currentY = 0.7 + Math.sin(t * Math.PI) * peakHeight;

					slug.position.set(currentX, currentY, currentZ);
					sheath.position.set(currentX, currentY, currentZ);
					sheath.rotation.y += delta * 8;
					sheath.rotation.x += delta * 6;

					if (t >= 1.0) {
						slug.visible = false;
						sheath.visible = false;
						this.triggerGroundExplosion(endWorld, 0xdc2626);
						// Secondary concussive shockwave
						setTimeout(() => this.triggerGroundExplosion(endWorld, 0xf97316), 120);
					}
				}
			};

			this.activeVisualEffects.push(effect);
		});
	}

	public triggerClusterEffect(
		attackerCoord: HexCoord,
		targetCoords: HexCoord[]
	): void {
		const startWorld = axialToWorld(attackerCoord.q, attackerCoord.r);

		targetCoords.forEach((tgt, i) => {
			const endWorld = axialToWorld(tgt.q, tgt.r);
			const delay = 0.35 + i * 0.08;
			const effectGroup = new THREE.Group();
			this.effectsGroup.add(effectGroup);

			// Submunition bomblet
			const bombletMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
			const bomblet = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 6), bombletMat);
			const midX = (startWorld.x + endWorld.x) * 0.5;
			const midZ = (startWorld.z + endWorld.z) * 0.5;
			bomblet.position.set(midX, 3.8, midZ);
			effectGroup.add(bomblet);

			const effect: ActiveVisualEffect = {
				id: `cluster_${Date.now()}_${i}`,
				type: 'cluster',
				group: effectGroup,
				startTime: this.clock.getElapsedTime() + delay,
				duration: 0.45,
				update: (delta, elapsed, progress) => {
					if (progress < 0) return;
					const t = Math.min(1.0, Math.max(0.0, progress));
					const currentX = THREE.MathUtils.lerp(midX, endWorld.x, t);
					const currentZ = THREE.MathUtils.lerp(midZ, endWorld.z, t);
					const currentY = THREE.MathUtils.lerp(3.8, 0.2, t * t);

					bomblet.position.set(currentX, currentY, currentZ);

					if (t >= 1.0) {
						bomblet.visible = false;
						this.triggerGroundExplosion(endWorld, 0xf59e0b);
					}
				}
			};

			this.activeVisualEffects.push(effect);
		});
	}

	public triggerSonarSweepEffect(origin: HexCoord, radius = 3): void {
		const originWorld = axialToWorld(origin.q, origin.r);
		const effectGroup = new THREE.Group();
		this.effectsGroup.add(effectGroup);

		// 3 Concentric Expanding Acoustic Rings
		const ringColors = [0x38bdf8, 0x00f0ff, 0x0284c7];
		const rings: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; delay: number }[] = [];

		ringColors.forEach((col, idx) => {
			const waveMat = new THREE.MeshBasicMaterial({
				color: col,
				transparent: true,
				opacity: 0.85,
				side: THREE.DoubleSide
			});
			const wave = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.38, 36).rotateX(-Math.PI / 2), waveMat);
			wave.position.set(originWorld.x, 0.12, originWorld.z);
			effectGroup.add(wave);
			rings.push({ mesh: wave, mat: waveMat, delay: idx * 0.15 });
		});

		// Sweeping radial sonar ping line
		const lineGeo = new THREE.BufferGeometry().setFromPoints([
			new THREE.Vector3(0, 0, 0),
			new THREE.Vector3(radius * 1.8, 0, 0)
		]);
		const lineMat = new THREE.LineBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.8 });
		const scanLine = new THREE.Line(lineGeo, lineMat);
		scanLine.position.set(originWorld.x, 0.13, originWorld.z);
		effectGroup.add(scanLine);

		const maxScale = radius * 2.4;

		const effect: ActiveVisualEffect = {
			id: `sonar_${Date.now()}`,
			type: 'sonar',
			group: effectGroup,
			startTime: this.clock.getElapsedTime(),
			duration: 1.3,
			update: (delta, elapsed, progress) => {
				scanLine.rotation.y += delta * 6.5;
				lineMat.opacity = (1 - progress) * 0.8;

				rings.forEach((r) => {
					const ringElapsed = elapsed - r.delay;
					if (ringElapsed > 0) {
						const ringProg = Math.min(1.0, ringElapsed / 1.0);
						const scale = THREE.MathUtils.lerp(1, maxScale, ringProg);
						r.mesh.scale.set(scale, 1, scale);
						r.mat.opacity = (1 - ringProg) * 0.85;
					} else {
						r.mesh.scale.set(0.01, 1, 0.01);
					}
				});
			}
		};

		this.activeVisualEffects.push(effect);
	}

	public triggerEmpPulseEffect(origin: HexCoord, target: HexCoord): void {
		const startWorld = axialToWorld(origin.q, origin.r);
		const endWorld = axialToWorld(target.q, target.r);
		const effectGroup = new THREE.Group();
		this.effectsGroup.add(effectGroup);

		// High-voltage electromagnetic plasma orb
		const orbMat = new THREE.MeshBasicMaterial({ color: 0xa855f7 });
		const orb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), orbMat);
		orb.position.set(startWorld.x, 0.45, startWorld.z);
		effectGroup.add(orb);

		// Outer crackling ion cage
		const cageMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true });
		const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 1), cageMat);
		effectGroup.add(cage);

		const effect: ActiveVisualEffect = {
			id: `emp_${Date.now()}`,
			type: 'emp',
			group: effectGroup,
			startTime: this.clock.getElapsedTime(),
			duration: 0.52,
			update: (delta, elapsed, progress) => {
				const t = Math.min(1.0, Math.max(0.0, progress));
				const currentPos = new THREE.Vector3().lerpVectors(
					new THREE.Vector3(startWorld.x, 0.45, startWorld.z),
					new THREE.Vector3(endWorld.x, 0.45, endWorld.z),
					t
				);
				orb.position.copy(currentPos);
				cage.position.copy(currentPos);
				cage.rotation.y += delta * 12;
				cage.rotation.x += delta * 8;
				cage.scale.setScalar(1.0 + Math.sin(t * Math.PI) * 1.8);

				if (t >= 1.0) {
					orb.visible = false;
					cage.visible = false;
					this.triggerGroundExplosion(endWorld, 0xa855f7);
				}
			}
		};

		this.activeVisualEffects.push(effect);
	}

	public triggerAirstrikeEffect(carrierCoord: HexCoord, targetCoord: HexCoord): void {
		const startWorld = axialToWorld(carrierCoord.q, carrierCoord.r);
		const endWorld = axialToWorld(targetCoord.q, targetCoord.r);
		const effectGroup = new THREE.Group();
		this.effectsGroup.add(effectGroup);

		// Twin Strike Fighter Formation
		const jetMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.3 });
		const thrusterMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });

		const jets: THREE.Group[] = [];
		[-0.35, 0.35].forEach((offsetZ) => {
			const jetGroup = new THREE.Group();
			const fuselage = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.6, 4).rotateX(Math.PI / 2), jetMat);
			jetGroup.add(fuselage);

			const wings = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.02, 0.25), jetMat);
			wings.position.set(0, 0, -0.05);
			jetGroup.add(wings);

			const thruster = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.02, 0.15, 6).rotateX(Math.PI / 2), thrusterMat);
			thruster.position.set(0, 0, -0.32);
			jetGroup.add(thruster);

			jetGroup.position.set(0, 0, offsetZ);
			effectGroup.add(jetGroup);
			jets.push(jetGroup);
		});

		const flyVector = new THREE.Vector3(endWorld.x - startWorld.x, 0, endWorld.z - startWorld.z).normalize();
		const flyStart = new THREE.Vector3(startWorld.x - flyVector.x * 8, 3.6, startWorld.z - flyVector.z * 8);
		const flyEnd = new THREE.Vector3(endWorld.x + flyVector.x * 12, 3.6, endWorld.z + flyVector.z * 12);

		let bombDropped = false;

		const effect: ActiveVisualEffect = {
			id: `airstrike_${Date.now()}`,
			type: 'airstrike',
			group: effectGroup,
			startTime: this.clock.getElapsedTime(),
			duration: 1.5,
			update: (delta, elapsed, progress) => {
				effectGroup.position.lerpVectors(flyStart, flyEnd, progress);
				effectGroup.lookAt(flyEnd.x, 3.6, flyEnd.z);

				if (progress >= 0.52 && !bombDropped) {
					bombDropped = true;
					this.triggerGroundExplosion(endWorld, 0xf97316);
					setTimeout(() => this.triggerGroundExplosion(endWorld, 0xfbbf24), 100);
				}
			}
		};

		this.activeVisualEffects.push(effect);
	}

	public triggerDroneReconEffect(carrierCoord: HexCoord, targetCoord: HexCoord): void {
		const startWorld = axialToWorld(carrierCoord.q, carrierCoord.r);
		const endWorld = axialToWorld(targetCoord.q, targetCoord.r);
		const effectGroup = new THREE.Group();
		this.effectsGroup.add(effectGroup);

		// Flying Stealth Recon Drone
		const droneMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.9, flatShading: true });
		const drone = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.08, 6), droneMat);
		drone.position.set(endWorld.x, 3.2, endWorld.z);
		effectGroup.add(drone);

		// Holographic Scanning Laser Cone projecting down to the ground
		const scanConeGeo = new THREE.ConeGeometry(HEX_RADIUS * 1.8, 3.2, 16, 1, true);
		const scanConeMat = new THREE.MeshBasicMaterial({
			color: 0x10b981,
			transparent: true,
			opacity: 0.35,
			side: THREE.DoubleSide
		});
		const scanCone = new THREE.Mesh(scanConeGeo, scanConeMat);
		scanCone.position.set(endWorld.x, 1.6, endWorld.z);
		effectGroup.add(scanCone);

		const effect: ActiveVisualEffect = {
			id: `drone_recon_${Date.now()}`,
			type: 'drone_recon',
			group: effectGroup,
			startTime: this.clock.getElapsedTime(),
			duration: 1.2,
			update: (delta, elapsed, progress) => {
				drone.rotation.y += delta * 4;
				scanCone.rotation.y -= delta * 3;
				scanConeMat.opacity = (1 - progress) * 0.35;
			}
		};

		this.activeVisualEffects.push(effect);
	}

	public triggerNapalmEffect(attackerCoord: HexCoord, targetCoord: HexCoord): void {
		const startWorld = axialToWorld(attackerCoord.q, attackerCoord.r);
		const endWorld = axialToWorld(targetCoord.q, targetCoord.r);
		const effectGroup = new THREE.Group();
		this.effectsGroup.add(effectGroup);

		// Stream of 10 incandescent fiery flame orbs
		const numFlames = 10;
		for (let i = 0; i < numFlames; i++) {
			const delay = i * 0.035;
			const flameMat = new THREE.MeshBasicMaterial({
				color: i % 2 === 0 ? 0xf97316 : 0xef4444,
				transparent: true,
				opacity: 0.95
			});
			const flame = new THREE.Mesh(new THREE.SphereGeometry(0.12 + (i / numFlames) * 0.16, 8, 8), flameMat);
			flame.position.set(startWorld.x, 0.4, startWorld.z);
			effectGroup.add(flame);

			const effect: ActiveVisualEffect = {
				id: `napalm_${Date.now()}_${i}`,
				type: 'napalm',
				group: effectGroup,
				startTime: this.clock.getElapsedTime() + delay,
				duration: 0.42,
				update: (delta, elapsed, progress) => {
					if (progress < 0) return;
					const t = Math.min(1.0, Math.max(0.0, progress));
					const currentX = THREE.MathUtils.lerp(startWorld.x, endWorld.x, t);
					const currentZ = THREE.MathUtils.lerp(startWorld.z, endWorld.z, t);
					const currentY = 0.4 + Math.sin(t * Math.PI) * 1.4;

					flame.position.set(currentX, currentY, currentZ);
					flameMat.opacity = (1 - progress) * 0.95;

					if (t >= 1.0 && i === numFlames - 1) {
						this.triggerGroundExplosion(endWorld, 0xf97316);
					}
				}
			};

			this.activeVisualEffects.push(effect);
		}
	}

	public triggerDiveEffect(coord: HexCoord): void {
		const pos = axialToWorld(coord.q, coord.r);
		const effectGroup = new THREE.Group();
		this.effectsGroup.add(effectGroup);

		// Swirling water cavitation foam ring
		const foamMat = new THREE.MeshBasicMaterial({
			color: 0x38bdf8,
			transparent: true,
			opacity: 0.85,
			side: THREE.DoubleSide
		});
		const foam = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.55, 24).rotateX(-Math.PI / 2), foamMat);
		foam.position.set(pos.x, 0.11, pos.z);
		effectGroup.add(foam);

		const effect: ActiveVisualEffect = {
			id: `dive_${Date.now()}`,
			type: 'dive',
			group: effectGroup,
			startTime: this.clock.getElapsedTime(),
			duration: 0.9,
			update: (delta, elapsed, progress) => {
				const scale = 1.0 + progress * 2.8;
				foam.scale.set(scale, 1, scale);
				foam.rotation.z += delta * 4;
				foamMat.opacity = (1 - progress) * 0.85;
			}
		};

		this.activeVisualEffects.push(effect);
	}

	public triggerRadarBreachEffect(origin: HexCoord, target: HexCoord): void {
		const startWorld = axialToWorld(origin.q, origin.r);
		const endWorld = axialToWorld(target.q, target.r);
		const effectGroup = new THREE.Group();
		this.effectsGroup.add(effectGroup);

		// Streaming digital beam
		const beamGeo = new THREE.BufferGeometry().setFromPoints([
			new THREE.Vector3(startWorld.x, 0.6, startWorld.z),
			new THREE.Vector3(endWorld.x, 0.6, endWorld.z)
		]);
		const beamMat = new THREE.LineBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.9 });
		const beam = new THREE.Line(beamGeo, beamMat);
		effectGroup.add(beam);

		// Target Glitch Matrix Ring
		const matrixMat = new THREE.MeshBasicMaterial({ color: 0x10b981, wireframe: true });
		const matrix = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 1), matrixMat);
		matrix.position.set(endWorld.x, 0.6, endWorld.z);
		effectGroup.add(matrix);

		const effect: ActiveVisualEffect = {
			id: `radar_breach_${Date.now()}`,
			type: 'radar_breach',
			group: effectGroup,
			startTime: this.clock.getElapsedTime(),
			duration: 0.8,
			update: (delta, elapsed, progress) => {
				matrix.rotation.y += delta * 8;
				matrix.rotation.x += delta * 5;
				beamMat.opacity = Math.sin(progress * Math.PI * 6) * 0.9;
				if (progress >= 1.0) {
					this.triggerGroundExplosion(endWorld, 0x10b981);
				}
			}
		};

		this.activeVisualEffects.push(effect);
	}

	public triggerDroneJamEffect(origin: HexCoord, affectedHexes: HexCoord[]): void {
		const startWorld = axialToWorld(origin.q, origin.r);

		affectedHexes.forEach((hex, i) => {
			const endWorld = axialToWorld(hex.q, hex.r);
			const delay = i * 0.12;
			const effectGroup = new THREE.Group();
			this.effectsGroup.add(effectGroup);

			// Flak burst smoke cloud at altitude
			const flakMat = new THREE.MeshBasicMaterial({ color: 0x1e293b, transparent: true, opacity: 0.85 });
			const flak = new THREE.Mesh(new THREE.DodecahedronGeometry(0.35, 1), flakMat);
			flak.position.set(endWorld.x, 2.8, endWorld.z);
			effectGroup.add(flak);

			// Flak flash
			const flashMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.95 });
			const flash = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), flashMat);
			flash.position.set(endWorld.x, 2.8, endWorld.z);
			effectGroup.add(flash);

			const effect: ActiveVisualEffect = {
				id: `flak_${Date.now()}_${i}`,
				type: 'flak',
				group: effectGroup,
				startTime: this.clock.getElapsedTime() + delay,
				duration: 0.6,
				update: (delta, elapsed, progress) => {
					if (progress < 0) return;
					flak.scale.setScalar(1.0 + progress * 2.2);
					flakMat.opacity = (1 - progress) * 0.85;
					flashMat.opacity = Math.max(0, (1 - progress * 3) * 0.95);
				}
			};

			this.activeVisualEffects.push(effect);
		});
	}

	public triggerArmorPushEffect(attackerCoord: HexCoord, targetCoord: HexCoord): void {
		const targetWorld = axialToWorld(targetCoord.q, targetCoord.r);
		this.triggerGroundExplosion(targetWorld, 0x94a3b8);
	}

	public triggerDefendShieldEffect(coord: HexCoord): void {
		const pos = axialToWorld(coord.q, coord.r);
		const effectGroup = new THREE.Group();
		this.effectsGroup.add(effectGroup);

		// Hexagonal forcefield dome
		const shieldMat = new THREE.MeshStandardMaterial({
			color: 0x38bdf8,
			emissive: 0x0284c7,
			emissiveIntensity: 0.8,
			transparent: true,
			opacity: 0.65,
			roughness: 0.2,
			wireframe: true
		});
		const shield = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 2), shieldMat);
		shield.position.set(pos.x, 0.4, pos.z);
		effectGroup.add(shield);

		// Ground pulse deflection ring
		const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7, side: THREE.DoubleSide });
		const ring = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.6, 24).rotateX(-Math.PI / 2), ringMat);
		ring.position.set(pos.x, 0.12, pos.z);
		effectGroup.add(ring);

		const effect: ActiveVisualEffect = {
			id: `shield_${Date.now()}`,
			type: 'shield',
			group: effectGroup,
			startTime: this.clock.getElapsedTime(),
			duration: 0.95,
			update: (delta, elapsed, progress) => {
				shieldMat.opacity = (1 - progress) * 0.65;
				shield.scale.setScalar(1.0 + Math.sin(progress * Math.PI) * 0.15);
				shield.rotation.y += delta * 2;

				const rScale = 1.0 + progress * 2.2;
				ring.scale.set(rScale, 1, rScale);
				ringMat.opacity = (1 - progress) * 0.7;
			}
		};

		this.activeVisualEffects.push(effect);
	}

	private triggerGroundExplosion(worldPos: { x: number; z: number }, colorHex = 0xf97316): void {
		const effectGroup = new THREE.Group();
		this.effectsGroup.add(effectGroup);

		// 1. Expanding primary shockwave ring
		const ringMat = new THREE.MeshBasicMaterial({
			color: colorHex,
			transparent: true,
			opacity: 0.95,
			side: THREE.DoubleSide
		});
		const ring = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.38, 24).rotateX(-Math.PI / 2), ringMat);
		ring.position.set(worldPos.x, 0.12, worldPos.z);
		effectGroup.add(ring);

		// 2. Secondary water wake ripple
		const rippleMat = new THREE.MeshBasicMaterial({
			color: 0x38bdf8,
			transparent: true,
			opacity: 0.65,
			side: THREE.DoubleSide
		});
		const ripple = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.48, 24).rotateX(-Math.PI / 2), rippleMat);
		ripple.position.set(worldPos.x, 0.11, worldPos.z);
		effectGroup.add(ripple);

		// 3. Vertical Blast Splash Plume
		const splashMat = new THREE.MeshBasicMaterial({
			color: colorHex === 0xf97316 || colorHex === 0xdc2626 ? 0xffedd5 : 0xe0f2fe,
			transparent: true,
			opacity: 0.85
		});
		const splash = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.4, 8), splashMat);
		splash.position.set(worldPos.x, 0.7, worldPos.z);
		effectGroup.add(splash);

		// 4. Shrapnel Spark Fragments (8 particles flying radially)
		const sparks: { mesh: THREE.Mesh; vx: number; vz: number; vy: number }[] = [];
		const sparkMat = new THREE.MeshBasicMaterial({ color: colorHex });
		for (let s = 0; s < 8; s++) {
			const sMesh = new THREE.Mesh(new THREE.SphereGeometry(0.035, 4, 4), sparkMat);
			sMesh.position.set(worldPos.x, 0.3, worldPos.z);
			effectGroup.add(sMesh);
			const sAngle = (s * Math.PI * 2) / 8 + (Math.random() - 0.5) * 0.3;
			const speed = 1.8 + Math.random() * 1.5;
			sparks.push({
				mesh: sMesh,
				vx: Math.cos(sAngle) * speed,
				vz: Math.sin(sAngle) * speed,
				vy: 2.2 + Math.random() * 1.5
			});
		}

		const effect: ActiveVisualEffect = {
			id: `explosion_${Date.now()}`,
			type: 'explosion',
			group: effectGroup,
			startTime: this.clock.getElapsedTime(),
			duration: 0.58,
			update: (delta, elapsed, progress) => {
				const scale = 1.0 + progress * 3.8;
				ring.scale.set(scale, 1, scale);
				ringMat.opacity = (1 - progress) * 0.95;

				const rippleScale = 1.0 + progress * 4.8;
				ripple.scale.set(rippleScale, 1, rippleScale);
				rippleMat.opacity = (1 - progress) * 0.65;

				splash.scale.set(1.0 + progress * 0.6, Math.sin(progress * Math.PI) * 1.5, 1.0 + progress * 0.6);
				splashMat.opacity = (1 - progress) * 0.85;

				// Update shrapnel sparks with gravity physics
				sparks.forEach((sp) => {
					sp.mesh.position.x += sp.vx * delta;
					sp.mesh.position.z += sp.vz * delta;
					sp.mesh.position.y += sp.vy * delta;
					sp.vy -= 9.8 * delta;
					if (sp.mesh.position.y < 0.1) sp.mesh.visible = false;
				});
			}
		};

		this.activeVisualEffects.push(effect);
	}

	private showDamagePopup(worldPos: { x: number; z: number }, damage: number): void {
		const canvas = document.createElement('canvas');
		canvas.width = 128;
		canvas.height = 64;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		ctx.font = 'bold 36px sans-serif';
		ctx.fillStyle = '#ef4444';
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';
		ctx.shadowColor = '#000000';
		ctx.shadowBlur = 6;
		ctx.fillText(`-${damage}`, 64, 32);

		const texture = new THREE.CanvasTexture(canvas);
		const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true });
		const sprite = new THREE.Sprite(spriteMat);
		sprite.scale.set(1.4, 0.7, 1.0);
		sprite.position.set(worldPos.x, 0.8, worldPos.z);
		this.floatingTextGroup.add(sprite);

		const startY = 0.8;
		const effect: ActiveVisualEffect = {
			id: `damage_text_${Date.now()}`,
			type: 'damage_text',
			group: this.floatingTextGroup,
			startTime: this.clock.getElapsedTime(),
			duration: 0.8,
			update: (delta, elapsed, progress) => {
				sprite.position.y = startY + progress * 0.9;
				spriteMat.opacity = 1 - progress;
				if (progress >= 1.0) {
					this.floatingTextGroup.remove(sprite);
				}
			}
		};

		this.activeVisualEffects.push(effect);
	}

	private emitWakeParticle(x: number, z: number): void {
		const mesh = new THREE.Mesh(this.wakeGeometry, this.wakeMaterial.clone());
		mesh.position.set(x, 0.02, z);
		this.wakeGroup.add(mesh);

		this.wakeParticles.push({
			mesh,
			createdAt: this.clock.getElapsedTime(),
			lifetime: 0.8,
			initialScale: 0.5,
			targetScale: 1.6,
			initialOpacity: 0.65
		});
	}

	// ---------------------------------------------------------------------------
	// Animation Loop
	// ---------------------------------------------------------------------------

	private animate(): void {
		this.animationFrameId = requestAnimationFrame(this.animate);

		const delta = this.clock.getDelta();
		const elapsed = this.clock.getElapsedTime();

		// 1. Smooth Camera Damping
		const prevAzimuth = this.azimuthAngle;
		const prevDistance = this.cameraDistance;
		const prevPolar = this.polarAngle;

		this.azimuthAngle = THREE.MathUtils.lerp(this.azimuthAngle, this.targetAzimuthAngle, 0.12);
		this.cameraDistance = THREE.MathUtils.lerp(this.cameraDistance, this.targetCameraDistance, 0.12);
		this.polarAngle = THREE.MathUtils.lerp(this.polarAngle, this.targetPolarAngle, 0.12);
		this.updateCameraPosition();

		if (
			Math.abs(prevAzimuth - this.azimuthAngle) > 0.0005 ||
			Math.abs(prevDistance - this.cameraDistance) > 0.005 ||
			Math.abs(prevPolar - this.polarAngle) > 0.0005
		) {
			this.notifyCameraChange();
		}

		// 2. Dynamic Atmospheric Weather (Procedural Lightning Strikes & Cloud Illumination)
		if (!this.isLightningActive && elapsed > this.nextLightningTime) {
			const stormTiles: THREE.Group[] = [];
			this.tileMeshes.forEach((group) => {
				if (group.getObjectByName('stormMeshRoot')) {
					stormTiles.push(group);
				}
			});

			if (stormTiles.length > 0) {
				const randomStorm = stormTiles[Math.floor(Math.random() * stormTiles.length)];
				const stormRoot = randomStorm.getObjectByName('stormMeshRoot');
				if (stormRoot) {
					const lightning = stormRoot.getObjectByName('stormLightning');
					if (lightning) {
						lightning.visible = true;
						const bolt = lightning.getObjectByName('boltLine') as THREE.Line;
						if (bolt) {
							const p0 = new THREE.Vector3((Math.random() - 0.5) * 0.4, 0.74, (Math.random() - 0.5) * 0.4);
							const p1 = new THREE.Vector3(p0.x + (Math.random() - 0.5) * 0.22, 0.55, p0.z + (Math.random() - 0.5) * 0.22);
							const p2 = new THREE.Vector3(p1.x + (Math.random() - 0.5) * 0.26, 0.38, p1.z + (Math.random() - 0.5) * 0.26);
							const p3 = new THREE.Vector3(p2.x + (Math.random() - 0.5) * 0.2, 0.22, p2.z + (Math.random() - 0.5) * 0.2);
							const p4 = new THREE.Vector3(p3.x + (Math.random() - 0.5) * 0.15, 0.08, p3.z + (Math.random() - 0.5) * 0.15);
							bolt.geometry.setFromPoints([p0, p1, p2, p3, p4]);
						}
					}

					// Flash cloud puffs with intense electrical illumination
					const clouds = stormRoot.getObjectByName('stormClouds');
					if (clouds) {
						clouds.children.forEach((puff) => {
							if (puff instanceof THREE.Mesh && puff.material && 'emissiveIntensity' in puff.material) {
								(puff.material as THREE.MeshStandardMaterial).emissiveIntensity = 2.5;
							}
						});
					}
				}

				this.lightningLight.position.set(randomStorm.position.x, 4.5, randomStorm.position.z);
				this.lightningLight.intensity = 5.0;
				this.isLightningActive = true;
				this.lightningEndTime = elapsed + 0.12;
			}
			this.nextLightningTime = elapsed + 2.5 + Math.random() * 3.5;
		}

		if (this.isLightningActive && elapsed >= this.lightningEndTime) {
			this.lightningLight.intensity = 0;
			this.tileMeshes.forEach((group) => {
				const lightning = group.getObjectByName('stormLightning');
				if (lightning) lightning.visible = false;
			});
			this.isLightningActive = false;
		}

		// 3. Animate Scene Features (Dynamic Storms, Currents, Beacons, Radars)
		for (const item of this.animatedObjects) {
			if (item.type === 'STORM') {
				const clouds = item.object.getObjectByName('stormClouds');
				if (clouds) {
					clouds.children.forEach((child) => {
						if (child instanceof THREE.Mesh && child.userData.speed) {
							const { baseY, phase, speed } = child.userData as { baseY: number; phase: number; speed: number };
							child.position.y = baseY + Math.sin(elapsed * speed + phase) * 0.035;
							const s = 1.0 + Math.sin(elapsed * (speed * 0.8) + phase) * 0.08;
							child.scale.set(s, s, s);

							if (child.material && 'emissiveIntensity' in child.material) {
								const mat = child.material as THREE.MeshStandardMaterial;
								if (mat.emissiveIntensity > 0) {
									mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, 0, 0.18);
									if (mat.emissiveIntensity < 0.01) mat.emissiveIntensity = 0;
								}
							}
						}
					});
				}

				const rain = item.object.getObjectByName('stormRain');
				if (rain) {
					rain.position.y = ((elapsed * 2.2) % 0.2) - 0.1;
				}
			} else if (item.type === 'RADAR') {
				item.object.rotation.y += delta * 1.6;
			} else if (item.type === 'BEACON') {
				item.object.rotation.y += delta * 0.6;
				const beam = item.object.getObjectByName('beaconBeam');
				if (beam) {
					beam.rotation.y -= delta * 0.9;
				}
				const ring1 = item.object.getObjectByName('beaconHarmonic1');
				if (ring1) {
					ring1.position.y = 0.5 + ((elapsed * 0.6) % 1.4);
					ring1.rotation.z += delta * 1.5;
				}
				const ring2 = item.object.getObjectByName('beaconHarmonic2');
				if (ring2) {
					ring2.position.y = 0.5 + (((elapsed * 0.6) + 0.7) % 1.4);
					ring2.rotation.z -= delta * 1.5;
				}
				const crystal = item.object.getObjectByName('beaconCrystal');
				if (crystal) {
					crystal.rotation.y += delta * 2.2;
					crystal.position.y = 1.15 + Math.sin(elapsed * 2.8) * 0.09;
				}
			} else if (item.type === 'CURRENT') {
				const streamLanes = item.object.getObjectByName('streamLanes');
				if (streamLanes) {
					streamLanes.children.forEach((child) => {
						if (child instanceof THREE.Mesh) {
							const { laneZ, phaseOffset } = child.userData as { laneZ: number; phaseOffset: number };
							const t = ((elapsed * 0.7 + phaseOffset) % 1.0);
							const posX = THREE.MathUtils.lerp(-0.52, 0.52, t);
							const posY = 0.12 + Math.sin(t * Math.PI) * 0.025;
							child.position.set(posX, posY, laneZ);

							const alpha = Math.sin(t * Math.PI);
							if (child.material && 'opacity' in child.material) {
								child.material.opacity = alpha * 0.85;
							}
						}
					});
				}

				const wakeRibbons = item.object.getObjectByName('wakeRibbons');
				if (wakeRibbons) {
					wakeRibbons.children.forEach((ribbon, rIdx) => {
						ribbon.position.x = ((elapsed * (0.15 + rIdx * 0.04)) % 0.16) - 0.08;
						ribbon.position.y = 0.11 + Math.sin(elapsed * 2.5 + rIdx) * 0.008;
					});
				}
			}
		}

		// 4. Unit Marine Physics (Buoyancy Swell, Rotating Radars & Smooth Turret Aiming)
		this.unitMeshes.forEach((unitMesh, unitId) => {
			unitMesh.traverse((child) => {
				if (child.name === 'radarDish') {
					child.rotation.y += delta * 2.5;
				}
			});

			if (!this.activeMoveAnimations.has(unitId)) {
				const swellY = Math.sin(elapsed * 2.0 + unitMesh.position.x * 0.4 + unitMesh.position.z * 0.4) * 0.02;
				const swellPitch = Math.sin(elapsed * 1.7 + unitMesh.position.z * 0.5) * 0.024;
				const swellRoll = Math.cos(elapsed * 2.1 + unitMesh.position.x * 0.5) * 0.03;

				unitMesh.position.y = swellY;
				unitMesh.rotation.z = THREE.MathUtils.lerp(unitMesh.rotation.z, swellRoll, 0.1);
				unitMesh.rotation.x = THREE.MathUtils.lerp(unitMesh.rotation.x, swellPitch, 0.1);

				if (this.hoveredHex && this.currentState) {
					const hovWorld = axialToWorld(this.hoveredHex.q, this.hoveredHex.r);
					const dirX = hovWorld.x - unitMesh.position.x;
					const dirZ = hovWorld.z - unitMesh.position.z;
					const dist = Math.hypot(dirX, dirZ);
					if (dist > 0.5 && dist < 8.0) {
						const targetAngle = Math.atan2(dirX, dirZ) - unitMesh.rotation.y;
						unitMesh.traverse((child) => {
							if (child.name === 'weaponTurret') {
								child.rotation.y = THREE.MathUtils.lerp(child.rotation.y, targetAngle, 0.08);
							}
						});
					}
				}
			}
		});

		// 5. Update Unit Movement Animations
		this.activeMoveAnimations.forEach((anim, unitId) => {
			anim.segmentT += delta / anim.segmentDuration;

			const from = anim.worldPath[anim.segmentIndex];
			const to = anim.worldPath[anim.segmentIndex + 1];

			if (from && to) {
				const currentX = THREE.MathUtils.lerp(from.x, to.x, Math.min(1.0, anim.segmentT));
				const currentZ = THREE.MathUtils.lerp(from.z, to.z, Math.min(1.0, anim.segmentT));

				// Gentle ship roll and tilt
				const tilt = Math.sin(anim.segmentT * Math.PI) * 0.08;
				anim.mesh.rotation.z = tilt;

				// Heading orientation
				const dirX = to.x - from.x;
				const dirZ = to.z - from.z;
				const targetRotY = Math.atan2(dirX, dirZ);
				anim.mesh.rotation.y = THREE.MathUtils.lerp(anim.mesh.rotation.y, targetRotY, 0.2);

				anim.mesh.position.set(currentX, 0, currentZ);

				// Hydrodynamic wake emission
				const lastEmit = this.lastWakeEmitTime.get(unitId) || 0;
				if (elapsed - lastEmit > 0.08) {
					this.emitWakeParticle(currentX, currentZ);
					this.lastWakeEmitTime.set(unitId, elapsed);
				}
			}

			if (anim.segmentT >= 1.0) {
				anim.segmentIndex++;
				anim.segmentT = 0;

				if (anim.segmentIndex >= anim.worldPath.length - 1) {
					// Movement completed
					anim.mesh.rotation.z = 0;
					if (anim.onComplete) anim.onComplete();
					this.activeMoveAnimations.delete(unitId);
				}
			}
		});

		// 4. Update Wake Particles
		for (let i = this.wakeParticles.length - 1; i >= 0; i--) {
			const p = this.wakeParticles[i];
			const age = elapsed - p.createdAt;
			const progress = age / p.lifetime;

			if (progress >= 1.0) {
				this.wakeGroup.remove(p.mesh);
				this.wakeParticles.splice(i, 1);
			} else {
				const scale = THREE.MathUtils.lerp(p.initialScale, p.targetScale, progress);
				p.mesh.scale.set(scale, 1, scale);
				(p.mesh.material as THREE.MeshBasicMaterial).opacity = p.initialOpacity * (1 - progress);
			}
		}

		// 5. Update Active Visual Effects
		for (let i = this.activeVisualEffects.length - 1; i >= 0; i--) {
			const fx = this.activeVisualEffects[i];
			const totalElapsed = elapsed - fx.startTime;
			const progress = totalElapsed / fx.duration;

			fx.update(delta, totalElapsed, progress);

			if (progress >= 1.0) {
				if (fx.onDispose) fx.onDispose();
				if (fx.group && fx.group.parent) {
					fx.group.parent.remove(fx.group);
				}
				this.activeVisualEffects.splice(i, 1);
			}
		}

		// 6. Update Flank Commander Character Animations
		if (this.p1Mixer) this.p1Mixer.update(delta);
		if (this.p2Mixer) this.p2Mixer.update(delta);

		// 7. Render Frame
		this.renderer.render(this.scene, this.camera);
	}

	// ---------------------------------------------------------------------------
	// Flank Commander Pedestals
	// ---------------------------------------------------------------------------

	public updateCommanders(p1Protocol: string, p2Protocol: string): void {
		if (p1Protocol !== this.currentP1Protocol) {
			this.currentP1Protocol = p1Protocol;
			this.buildFlankCommanderDais('p1', p1Protocol);
		}
		if (p2Protocol !== this.currentP2Protocol) {
			this.currentP2Protocol = p2Protocol;
			this.buildFlankCommanderDais('p2', p2Protocol);
		}
	}

	private buildFlankCommanderDais(side: 'p1' | 'p2', protocolId: string): void {
		const isP1 = side === 'p1';
		const targetGroup = isP1 ? this.p1CommanderGroup : this.p2CommanderGroup;

		// Clear previous children
		while (targetGroup.children.length > 0) {
			const obj = targetGroup.children[0];
			targetGroup.remove(obj);
		}
		if (isP1) {
			this.p1Mixer = null;
		} else {
			this.p2Mixer = null;
		}

		const commanderInfo = PROTOCOLS.find((p) => p.id === protocolId) || (isP1 ? PROTOCOLS[0] : PROTOCOLS[1]);
		const themeGlow = isP1 ? '#38bdf8' : '#f87171';
		const glowColorObj = new THREE.Color(themeGlow);

		// Opposing Corner Position & Orientation (Generous Clearance from Hex Grid)
		// Player 1 (User Commander on Left Side) at X = +19.5, Z = +12.5 (facing Northwest towards center)
		// Player 2 (Opponent Commander on Right Side) at X = -19.5, Z = -12.5 (facing Southeast towards center)
		targetGroup.position.set(isP1 ? 19.5 : -19.5, -0.22, isP1 ? 12.5 : -12.5);
		targetGroup.rotation.y = isP1 ? Math.PI * 0.78 : -Math.PI * 0.22;

		// 1. Tier 1: Heavy Armor Outer Plinth
		const tier1Geo = new THREE.CylinderGeometry(2.0, 2.2, 0.22, 6);
		const tier1Mat = new THREE.MeshStandardMaterial({
			color: 0x090e18,
			roughness: 0.45,
			metalness: 0.85
		});
		const tier1Mesh = new THREE.Mesh(tier1Geo, tier1Mat);
		tier1Mesh.position.y = 0.11;
		tier1Mesh.receiveShadow = true;
		targetGroup.add(tier1Mesh);

		const tier1Edges = new THREE.LineSegments(
			new THREE.EdgesGeometry(tier1Geo),
			new THREE.LineBasicMaterial({ color: glowColorObj, transparent: true, opacity: 0.85 })
		);
		tier1Edges.position.y = 0.11;
		targetGroup.add(tier1Edges);

		// 2. Tier 2: Raised Mid Deck
		const tier2Geo = new THREE.CylinderGeometry(1.7, 1.85, 0.18, 6);
		const tier2Mat = new THREE.MeshStandardMaterial({
			color: 0x111a28,
			roughness: 0.35,
			metalness: 0.75
		});
		const tier2Mesh = new THREE.Mesh(tier2Geo, tier2Mat);
		tier2Mesh.position.y = 0.29;
		tier2Mesh.receiveShadow = true;
		targetGroup.add(tier2Mesh);

		const tier2Edges = new THREE.LineSegments(
			new THREE.EdgesGeometry(tier2Geo),
			new THREE.LineBasicMaterial({ color: new THREE.Color(0xfacc15), transparent: true, opacity: 0.8 })
		);
		tier2Edges.position.y = 0.29;
		targetGroup.add(tier2Edges);

		// 3. Tier 3: Standing Obsidian Deck
		const tier3Geo = new THREE.CylinderGeometry(1.45, 1.55, 0.10, 6);
		const tier3Mat = new THREE.MeshStandardMaterial({
			color: 0x05080f,
			roughness: 0.15,
			metalness: 0.95
		});
		const tier3Mesh = new THREE.Mesh(tier3Geo, tier3Mat);
		tier3Mesh.position.y = 0.41;
		tier3Mesh.receiveShadow = true;
		targetGroup.add(tier3Mesh);

		// 4. 6 Corner Power Emitter Nodes
		for (let i = 0; i < 6; i++) {
			const a = (i * Math.PI) / 3;
			const rad = 1.95;
			const px = Math.cos(a) * rad;
			const pz = Math.sin(a) * rad;

			const pylonGeo = new THREE.BoxGeometry(0.18, 0.16, 0.18);
			const pylonMesh = new THREE.Mesh(
				pylonGeo,
				new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.9 })
			);
			pylonMesh.position.set(px, 0.20, pz);
			pylonMesh.rotation.y = -a;
			targetGroup.add(pylonMesh);

			const crystalMesh = new THREE.Mesh(
				new THREE.BoxGeometry(0.09, 0.22, 0.09),
				new THREE.MeshBasicMaterial({ color: glowColorObj })
			);
			crystalMesh.position.set(px, 0.23, pz);
			crystalMesh.rotation.y = -a;
			targetGroup.add(crystalMesh);
		}

		// 5. Holographic Deck Overlay Canvas
		const deckCanvas = document.createElement('canvas');
		deckCanvas.width = 256;
		deckCanvas.height = 256;
		const dCtx = deckCanvas.getContext('2d');
		if (dCtx) {
			const cx = 128;
			const cy = 128;
			const radGlow = dCtx.createRadialGradient(cx, cy, 10, cx, cy, 120);
			radGlow.addColorStop(0, `${themeGlow}55`);
			radGlow.addColorStop(1, 'rgba(0,0,0,0)');
			dCtx.fillStyle = radGlow;
			dCtx.beginPath();
			dCtx.arc(cx, cy, 120, 0, Math.PI * 2);
			dCtx.fill();

			// Outer Hexagon
			dCtx.strokeStyle = themeGlow;
			dCtx.lineWidth = 3;
			dCtx.beginPath();
			for (let i = 0; i < 6; i++) {
				const a = (i * Math.PI) / 3;
				const x = cx + Math.cos(a) * 115;
				const y = cy + Math.sin(a) * 115;
				if (i === 0) dCtx.moveTo(x, y);
				else dCtx.lineTo(x, y);
			}
			dCtx.closePath();
			dCtx.stroke();

			// Tactical Ticks
			dCtx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
			dCtx.lineWidth = 1.5;
			for (let i = 0; i < 18; i++) {
				const a = (i * Math.PI) / 9;
				dCtx.beginPath();
				dCtx.moveTo(cx + Math.cos(a) * 105, cy + Math.sin(a) * 105);
				dCtx.lineTo(cx + Math.cos(a) * 115, cy + Math.sin(a) * 115);
				dCtx.stroke();
			}
		}

		const deckTex = new THREE.CanvasTexture(deckCanvas);
		const deckOverlayMesh = new THREE.Mesh(
			new THREE.PlaneGeometry(2.9, 2.9),
			new THREE.MeshBasicMaterial({ map: deckTex, transparent: true, opacity: 0.95, depthWrite: false })
		);
		deckOverlayMesh.rotation.x = -Math.PI / 2;
		deckOverlayMesh.position.y = 0.47;
		targetGroup.add(deckOverlayMesh);

		// 6. Dedicated 3-Point Studio Lighting for Commander
		// A. Front Key Light (Illuminates face and body)
		const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
		keyLight.position.set(0, 4.5, 3.5);
		targetGroup.add(keyLight);

		// B. Upward Floor Glow Light
		const spotUplight = new THREE.SpotLight(glowColorObj, 3.5, 10, Math.PI / 3, 0.4, 1);
		spotUplight.position.set(0, 0.5, 0.5);
		spotUplight.target.position.set(0, 2.0, 0);
		targetGroup.add(spotUplight);
		targetGroup.add(spotUplight.target);

		// C. Soft Front Fill
		const fillLight = new THREE.PointLight(0xffffff, 1.8, 8);
		fillLight.position.set(0, 2.0, 2.2);
		targetGroup.add(fillLight);

		// D. Dramatic Silhouette Rim Backlight
		const rimBacklight = new THREE.PointLight(glowColorObj, 4.5, 12);
		rimBacklight.position.set(0, 2.5, -2.5);
		targetGroup.add(rimBacklight);

		// 7. Floating Hologram Commander Label Billboard
		const labelCanvas = document.createElement('canvas');
		labelCanvas.width = 256;
		labelCanvas.height = 64;
		const lCtx = labelCanvas.getContext('2d');
		if (lCtx) {
			lCtx.fillStyle = 'rgba(10, 16, 26, 0.85)';
			lCtx.fillRect(10, 10, 236, 44);
			lCtx.strokeStyle = themeGlow;
			lCtx.lineWidth = 2;
			lCtx.strokeRect(10, 10, 236, 44);

			lCtx.fillStyle = '#ffffff';
			lCtx.font = 'bold 16px monospace';
			lCtx.textAlign = 'center';
			lCtx.fillText(`CDR. ${commanderInfo.commanderName.toUpperCase()}`, 128, 32);

			lCtx.fillStyle = themeGlow;
			lCtx.font = '10px monospace';
			lCtx.fillText(isP1 ? 'PACIFIC FLEET' : 'IRON FLEET', 128, 46);
		}
		const labelTex = new THREE.CanvasTexture(labelCanvas);
		const labelSprite = new THREE.Sprite(
			new THREE.SpriteMaterial({ map: labelTex, transparent: true })
		);
		labelSprite.position.set(0, 3.3, 0);
		labelSprite.scale.set(3.4, 0.85, 1);
		targetGroup.add(labelSprite);

		// 8. Load FBX Animated Commander Model
		const modelUrl = commanderInfo.modelUrl || (isP1 ? '/models/commanders/vale/idle.fbx' : '/models/commanders/rurik/idle.fbx');
		this.fbxLoader.load(
			modelUrl,
			(fbx) => {
				fbx.traverse((child) => {
					if ((child as THREE.Mesh).isMesh) {
						const mesh = child as THREE.Mesh;
						mesh.castShadow = true;
						mesh.receiveShadow = true;
						if (mesh.material) {
							const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
							mats.forEach((m) => {
								if (m instanceof THREE.MeshStandardMaterial || m instanceof THREE.MeshPhongMaterial) {
									m.side = THREE.DoubleSide;
								}
							});
						}
					}
				});

				const rawBox = new THREE.Box3().setFromObject(fbx);
				const rawSize = rawBox.getSize(new THREE.Vector3());
				const targetHeight = 2.5;
				const scaleFactor = rawSize.y > 0 ? targetHeight / rawSize.y : 0.02;
				fbx.scale.setScalar(scaleFactor);
				fbx.position.set(0, 0.46, 0);

				if (fbx.animations && fbx.animations.length > 0) {
					const mixer = new THREE.AnimationMixer(fbx);
					const action = mixer.clipAction(fbx.animations[0]);
					action.play();
					mixer.update(0.016);
					if (isP1) {
						this.p1Mixer = mixer;
					} else {
						this.p2Mixer = mixer;
					}
				}

				targetGroup.add(fbx);
			},
			undefined,
			(err) => {
				console.warn('Failed to load flank commander model:', modelUrl, err);
			}
		);
	}

	// ---------------------------------------------------------------------------
	// Camera Control & Telemetry Methods
	// ---------------------------------------------------------------------------

	public getCameraConfig(): CameraConfig {
		const pitchDeg = Math.round(((this.polarAngle * 180) / Math.PI) * 10) / 10;
		let azimuthDeg = Math.round(((this.azimuthAngle * 180) / Math.PI) * 10) / 10;
		azimuthDeg = ((azimuthDeg % 360) + 360) % 360;
		return {
			pitchDeg,
			azimuthDeg,
			fov: Math.round(this.fov * 10) / 10,
			distance: Math.round(this.cameraDistance * 10) / 10,
			polarAngle: this.polarAngle,
			azimuthAngle: this.azimuthAngle
		};
	}

	public notifyCameraChange(): void {
		if (this.callbacks.onCameraChange) {
			this.callbacks.onCameraChange(this.getCameraConfig());
		}
	}

	public setPolarAngle(rad: number): void {
		this.polarAngle = THREE.MathUtils.clamp(rad, 15 * (Math.PI / 180), 85 * (Math.PI / 180));
		this.targetPolarAngle = this.polarAngle;
		this.updateCameraPosition();
		this.notifyCameraChange();
	}

	public setPitchDeg(deg: number): void {
		this.setPolarAngle(deg * (Math.PI / 180));
	}

	public setPolarAngleDelta(delta: number): void {
		this.setPolarAngle(this.polarAngle + delta);
	}

	public setAzimuthAngle(rad: number): void {
		this.azimuthAngle = rad;
		this.targetAzimuthAngle = rad;
		this.updateCameraPosition();
		this.notifyCameraChange();
	}

	public setAzimuthDeg(deg: number): void {
		this.setAzimuthAngle(deg * (Math.PI / 180));
	}

	public setAzimuthRotation(delta: number): void {
		this.targetAzimuthAngle += delta;
		this.notifyCameraChange();
	}

	public setFov(newFov: number): void {
		this.fov = THREE.MathUtils.clamp(newFov, 20, 75);
		this.camera.fov = this.fov;
		if (this.container) {
			const w = this.container.clientWidth;
			const h = Math.max(this.container.clientHeight, 1);
			const yOffset = Math.round(h * 0.12);
			this.camera.setViewOffset(w, h, 0, yOffset, w, h);
		}
		this.camera.updateProjectionMatrix();
		this.notifyCameraChange();
	}

	public setCameraDistance(distance: number): void {
		this.targetCameraDistance = THREE.MathUtils.clamp(distance, 10, 60);
		this.cameraDistance = this.targetCameraDistance;
		this.updateCameraPosition();
		this.notifyCameraChange();
	}

	public zoom(delta: number): void {
		this.targetCameraDistance = THREE.MathUtils.clamp(this.targetCameraDistance + delta, 10, 60);
		this.notifyCameraChange();
	}

	public resetCamera(): void {
		this.targetAzimuthAngle = DEFAULT_AZIMUTH_ANGLE;
		this.polarAngle = DEFAULT_POLAR_ANGLE;
		this.targetPolarAngle = DEFAULT_POLAR_ANGLE;
		this.targetCameraDistance = DEFAULT_CAMERA_DISTANCE;
		this.cameraDistance = DEFAULT_CAMERA_DISTANCE;
		this.fov = DEFAULT_FOV;
		this.camera.fov = DEFAULT_FOV;
		if (this.container) {
			const w = this.container.clientWidth;
			const h = Math.max(this.container.clientHeight, 1);
			const yOffset = Math.round(h * 0.12);
			this.camera.setViewOffset(w, h, 0, yOffset, w, h);
		}
		this.camera.updateProjectionMatrix();
		this.cameraTarget.set(0, 0, 0);
		this.updateCameraPosition();
		this.notifyCameraChange();
	}

	public destroy(): void {
		if (this.animationFrameId !== null) {
			cancelAnimationFrame(this.animationFrameId);
		}
		this.animatedObjects = [];
		this.activeMoveAnimations.clear();
		this.activeVisualEffects = [];
		this.wakeParticles = [];
		this.materialCache.forEach((mat) => {
			if (mat.map) mat.map.dispose();
			mat.dispose();
		});
		this.materialCache.clear();
		this.renderer.dispose();
		if (this.renderer.domElement.parentElement) {
			this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
		}
	}
}
