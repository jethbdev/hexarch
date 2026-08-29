import * as THREE from 'three';
import {
  AxialCoord,
  GameState,
  HexTile,
  PlayerId,
  UnitState,
  VisibilityState,
} from '../types/game';
import {
  HEX_RADIUS,
  axialToColRow,
  axialToKey,
  axialToWorld,
  colRowToAxial,
  findHexPath,
  hexDistance,
  isCoordInGrid,
  worldToAxial,
} from '../game/hexMath';
import { STATIC_MAP, getHexTile, isDeploymentZone } from '../map/staticMap';
import { TERRAIN_RULES } from '../game/constants';
import {
  createControlPointBeacon,
  createCurrentMesh,
  createHighTerrainGeometry,
  createIslandGeometry,
  createStormMesh,
  createUnitMesh,
  hexBaseGeometry,
} from './meshFactory';
import { isUnitVisibleToPlayer } from '../game/visibility';

export interface RendererCallbacks {
  onHexClick?: (q: number, r: number) => void;
  onHexHover?: (q: number, r: number) => void;
}

export interface MoveAnimation {
  unitId: string;
  mesh: THREE.Group;
  worldPath: { x: number; z: number }[];
  axialPath: AxialCoord[];
  segmentIndex: number;
  segmentT: number;
  segmentDuration: number;
  isStealthed: boolean;
  onComplete?: () => void;
}

export interface WakeParticle {
  mesh: THREE.Mesh;
  createdAt: number;
  lifetime: number; // in seconds
  initialScale: number;
  targetScale: number;
  initialOpacity: number;
}

export interface ActiveVisualEffect {
  id: string;
  type: string;
  group: THREE.Group;
  startTime: number;
  duration: number; // in seconds
  update: (delta: number, elapsed: number, progress: number) => void;
  onDispose?: () => void;
}

export class HexNavalRenderer {
  private container: HTMLElement;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private callbacks: RendererCallbacks;

  // Camera constraints
  private azimuthAngle = 0;
  private targetAzimuthAngle = 0;
  private polarAngle = Math.PI * 0.32; // ~57 degrees from vertical
  private cameraDistance = 24;
  private targetCameraDistance = 24;
  private isDragging = false;
  private previousMousePosition = { x: 0, y: 0 };

  // Raycaster & interaction
  private raycaster = new THREE.Raycaster();
  private mouse = new THREE.Vector2();
  private groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private planeIntersectPoint = new THREE.Vector3();
  private hoveredHex: AxialCoord | null = null;

  // Scene object registries
  private tileMeshes = new Map<string, THREE.Group>();
  private unitMeshes = new Map<string, THREE.Group>();
  private highlightGroup = new THREE.Group();
  private effectsGroup = new THREE.Group();
  private animatedObjects: { object: THREE.Object3D; type: string }[] = [];

  // Movement animations & hydrodynamic wake trails
  private activeMoveAnimations = new Map<string, MoveAnimation>();
  private lastKnownUnitCoords = new Map<string, AxialCoord>();
  private wakeGroup = new THREE.Group();
  private wakeParticles: WakeParticle[] = [];
  private lastWakeEmitTime = new Map<string, number>();
  private wakeGeometry = new THREE.RingGeometry(0.12, 0.42, 16).rotateX(-Math.PI / 2);
  private wakeMaterial = new THREE.MeshBasicMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.65,
    side: THREE.DoubleSide,
  });

  // Reusable materials
  private waterMaterial: THREE.MeshStandardMaterial;
  private currentMaterial: THREE.MeshStandardMaterial;
  private darkFogMaterial: THREE.MeshBasicMaterial;
  private hexEdgeMaterial: THREE.LineBasicMaterial;

  // Active visual effects & animations
  private activeVisualEffects: ActiveVisualEffect[] = [];

  // Animation frame
  private animationFrameId: number | null = null;
  private clock = new THREE.Clock();
  private currentState: GameState | null = null;

  constructor(container: HTMLElement, callbacks: RendererCallbacks = {}) {
    this.container = container;
    this.callbacks = callbacks;

    // 1. Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x050b14); // Deep oceanic night
    this.scene.fog = new THREE.FogExp2(0x050b14, 0.018);

    // 2. Camera
    const aspect = container.clientWidth / Math.max(container.clientHeight, 1);
    this.camera = new THREE.PerspectiveCamera(42, aspect, 0.5, 120);
    this.updateCameraPosition();

    // 3. Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    container.appendChild(this.renderer.domElement);

    // 4. Shared materials
    this.waterMaterial = new THREE.MeshStandardMaterial({
      color: 0x0f3460,
      roughness: 0.15,
      metalness: 0.85,
      flatShading: true,
    });

    this.currentMaterial = new THREE.MeshStandardMaterial({
      color: 0x164e63,
      roughness: 0.2,
      metalness: 0.75,
      flatShading: true,
    });

    this.darkFogMaterial = new THREE.MeshBasicMaterial({
      color: 0x020617,
      transparent: true,
      opacity: 0.92,
    });

    this.hexEdgeMaterial = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
    });

    // 5. Lighting
    this.setupLighting();

    // 6. Build static terrain board
    this.buildStaticBoard();
    this.scene.add(this.wakeGroup);
    this.scene.add(this.highlightGroup);
    this.scene.add(this.effectsGroup);

    // 7. Event listeners
    this.setupEventListeners();

    // 8. Start render loop
    this.animate = this.animate.bind(this);
    this.animate();
  }

  private setupLighting(): void {
    const ambientLight = new THREE.HemisphereLight(0x93c5fd, 0x020617, 0.75);
    this.scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.4);
    dirLight.position.set(15, 30, 20);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    dirLight.shadow.camera.near = 0.5;
    dirLight.shadow.camera.far = 80;
    dirLight.shadow.camera.left = -22;
    dirLight.shadow.camera.right = 22;
    dirLight.shadow.camera.top = 18;
    dirLight.shadow.camera.bottom = -18;
    dirLight.shadow.bias = -0.0005;
    this.scene.add(dirLight);

    // Subtle blue battlefield fill light
    const bluePoint = new THREE.PointLight(0x38bdf8, 0.8, 40);
    bluePoint.position.set(-15, 8, -5);
    this.scene.add(bluePoint);

    // Subtle orange opposing tactical point light
    const redPoint = new THREE.PointLight(0xf87171, 0.8, 40);
    redPoint.position.set(15, 8, 5);
    this.scene.add(redPoint);
  }

  private buildStaticBoard(): void {
    STATIC_MAP.forEach((tile, key) => {
      const pos = axialToWorld(tile.q, tile.r);
      const tileGroup = new THREE.Group();
      tileGroup.position.set(pos.x, pos.y, pos.z);
      tileGroup.userData = { q: tile.q, r: tile.r, col: tile.col, row: tile.row, terrain: tile.terrain };

      // Base water hex
      let baseMat = this.waterMaterial;
      if (tile.terrain === 'CURRENT') baseMat = this.currentMaterial;

      const baseMesh = new THREE.Mesh(hexBaseGeometry, baseMat.clone());
      baseMesh.receiveShadow = true;
      baseMesh.name = 'baseHex';
      tileGroup.add(baseMesh);

      // Hex Wireframe Edges
      const edges = new THREE.EdgesGeometry(hexBaseGeometry);
      const line = new THREE.LineSegments(edges, this.hexEdgeMaterial);
      line.position.y = 0.005;
      tileGroup.add(line);

      // Terrain decorations
      const seed = tile.col * 31 + tile.row * 17;
      if (tile.terrain === 'ISLAND') {
        const island = createIslandGeometry(seed);
        island.name = 'islandFeature';
        tileGroup.add(island);
      } else if (tile.terrain === 'HIGH_TERRAIN') {
        const cliff = createHighTerrainGeometry(seed);
        cliff.name = 'cliffFeature';
        tileGroup.add(cliff);
      } else if (tile.terrain === 'STORM') {
        const storm = createStormMesh();
        storm.name = 'stormFeature';
        this.animatedObjects.push({ object: storm, type: 'STORM' });
        tileGroup.add(storm);
      } else if (tile.terrain === 'CURRENT') {
        const currentMesh = createCurrentMesh();
        currentMesh.name = 'currentFeature';
        this.animatedObjects.push({ object: currentMesh, type: 'CURRENT' });
        tileGroup.add(currentMesh);
      }

      // Control Point Beacons
      if (tile.isControlPoint !== undefined) {
        const beacon = createControlPointBeacon(tile.isControlPoint);
        beacon.name = 'controlPointBeacon';
        this.animatedObjects.push({ object: beacon, type: 'BEACON' });
        tileGroup.add(beacon);
      }

      // Dark Shroud Hex (for Fog of War)
      const shroudMesh = new THREE.Mesh(hexBaseGeometry, this.darkFogMaterial);
      shroudMesh.name = 'shroud';
      shroudMesh.position.y = 0.05;
      shroudMesh.visible = false;
      tileGroup.add(shroudMesh);

      this.scene.add(tileGroup);
      this.tileMeshes.set(key, tileGroup);
    });
  }

  public updateState(state: GameState, isSpectatorFog = false): void {
    this.currentState = state;
    const activePlayer = state.activePlayer;
    const visibility = state.visibility[activePlayer];

    // 1. Update Fog of War on Tiles
    STATIC_MAP.forEach((tile, key) => {
      const group = this.tileMeshes.get(key);
      if (!group) return;

      const visState: VisibilityState = isSpectatorFog ? 'VISIBLE' : (visibility.get(key) || 'BLACK_FOG');
      const shroud = group.getObjectByName('shroud');
      const island = group.getObjectByName('islandFeature');
      const cliff = group.getObjectByName('cliffFeature');
      const storm = group.getObjectByName('stormFeature');
      const current = group.getObjectByName('currentFeature');
      const beacon = group.getObjectByName('controlPointBeacon');

      if (visState === 'BLACK_FOG') {
        if (shroud) shroud.visible = true;
        if (island) island.visible = false;
        if (cliff) cliff.visible = false;
        if (storm) storm.visible = false;
        if (current) current.visible = false;
        if (beacon) beacon.visible = false;
      } else if (visState === 'GRAY_FOG') {
        if (shroud) shroud.visible = false;
        if (island) island.visible = true;
        if (cliff) cliff.visible = true;
        if (storm) storm.visible = true;
        if (current) current.visible = true;
        if (beacon) beacon.visible = true;
      } else {
        // VISIBLE
        if (shroud) shroud.visible = false;
        if (island) island.visible = true;
        if (cliff) cliff.visible = true;
        if (storm) storm.visible = true;
        if (current) current.visible = true;
        if (beacon) beacon.visible = true;
      }
    });

    // 2. Synchronize Units
    const currentUnitIds = new Set(state.units.filter((u) => u.hp > 0).map((u) => u.id));

    // Remove deleted / dead unit meshes
    for (const [id, mesh] of this.unitMeshes.entries()) {
      if (!currentUnitIds.has(id)) {
        this.scene.remove(mesh);
        this.unitMeshes.delete(id);
        this.activeMoveAnimations.delete(id);
        this.lastKnownUnitCoords.delete(id);
      }
    }

    // Add or update living units
    state.units.forEach((unit) => {
      if (unit.hp <= 0) return;

      const isVisible = isSpectatorFog || isUnitVisibleToPlayer(unit, activePlayer, state.units, visibility);
      let mesh = this.unitMeshes.get(unit.id);

      if (!mesh) {
        mesh = createUnitMesh(unit.type, unit.owner);
        mesh.name = `unit-${unit.id}`;
        // Default resting naval headings: Blue fleet looks East (+X), Red fleet looks West (-X)
        mesh.rotation.y = unit.owner === 0 ? Math.PI / 2 : -Math.PI / 2;
        this.scene.add(mesh);
        this.unitMeshes.set(unit.id, mesh);

        // Find radar dishes to animate
        const dish = mesh.getObjectByName('radarDish');
        if (dish) {
          this.animatedObjects.push({ object: dish, type: 'RADAR' });
        }
      }

      mesh.visible = isVisible;

      // Check if unit has moved hexes to trigger smooth movement animation
      const lastCoord = this.lastKnownUnitCoords.get(unit.id);
      if (lastCoord) {
        if (lastCoord.q !== unit.q || lastCoord.r !== unit.r) {
          // If in battle and not already animating, trigger animated movement along path
          if (!this.activeMoveAnimations.has(unit.id)) {
            const path = findHexPath(lastCoord, { q: unit.q, r: unit.r }, (coord) => {
              const tile = getHexTile(coord.q, coord.r);
              return !tile || TERRAIN_RULES[tile.terrain].blocksMovement;
            });
            if (path.length >= 2) {
              this.startUnitMovement(unit.id, path, unit.isStealthed);
            }
          }
        }
      } else {
        // Initial spawn placement
        const targetPos = axialToWorld(unit.q, unit.r);
        mesh.position.x = targetPos.x;
        mesh.position.z = targetPos.z;
        mesh.position.y = unit.isStealthed ? -0.1 : 0.05;
      }

      this.lastKnownUnitCoords.set(unit.id, { q: unit.q, r: unit.r });

      // If unit is NOT currently animating movement, keep its position snapped
      if (!this.activeMoveAnimations.has(unit.id)) {
        const targetPos = axialToWorld(unit.q, unit.r);
        mesh.position.x = targetPos.x;
        mesh.position.z = targetPos.z;
        mesh.position.y = unit.isStealthed ? -0.1 : 0.05;
      }

      // Translucency if stealthed
      mesh.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material) {
          const mat = child.material as THREE.MeshStandardMaterial;
          if (unit.isStealthed) {
            mat.transparent = true;
            mat.opacity = 0.55;
          } else {
            mat.transparent = false;
            mat.opacity = 1.0;
          }
        }
      });
    });

    // 3. Update Highlights (Selection, Targets, Movement)
    this.updateHighlights(state);
  }

  // Start animated naval traversal along hex waypoints
  public startUnitMovement(
    unitId: string,
    axialPath: AxialCoord[],
    isStealthed = false,
    onComplete?: () => void
  ): void {
    const mesh = this.unitMeshes.get(unitId);
    if (!mesh || axialPath.length < 2) {
      onComplete?.();
      return;
    }

    const worldPath = axialPath.map((coord) => axialToWorld(coord.q, coord.r));

    // Calculate initial target yaw
    const dx = worldPath[1].x - worldPath[0].x;
    const dz = worldPath[1].z - worldPath[0].z;
    const initialAngle = Math.atan2(dx, dz);
    mesh.rotation.y = initialAngle;

    const anim: MoveAnimation = {
      unitId,
      mesh,
      worldPath,
      axialPath,
      segmentIndex: 0,
      segmentT: 0,
      segmentDuration: 0.38, // 380ms per hex for smooth naval cruising speed
      isStealthed,
      onComplete,
    };

    this.activeMoveAnimations.set(unitId, anim);
  }

  // Emit hydrodynamic stern wake ripple on water surface
  private emitWakeRipple(x: number, z: number, rotationY: number, isStealthed = false): void {
    const sternDist = 0.45;
    const sternX = x - Math.sin(rotationY) * sternDist;
    const sternZ = z - Math.cos(rotationY) * sternDist;

    const wakeMesh = new THREE.Mesh(this.wakeGeometry, this.wakeMaterial.clone());
    wakeMesh.position.set(sternX, 0.02, sternZ);
    wakeMesh.rotation.y = rotationY;
    wakeMesh.scale.set(0.55, 0.55, 0.55);

    this.wakeGroup.add(wakeMesh);
    this.wakeParticles.push({
      mesh: wakeMesh,
      createdAt: performance.now(),
      lifetime: isStealthed ? 0.65 : 1.1,
      initialScale: 0.55,
      targetScale: isStealthed ? 1.5 : 2.5,
      initialOpacity: isStealthed ? 0.35 : 0.65,
    });
  }

  public setCallbacks(callbacks: RendererCallbacks): void {
    this.callbacks = callbacks;
  }

  private updateHighlights(state: GameState): void {
    // Clear old highlights
    while (this.highlightGroup.children.length > 0) {
      this.highlightGroup.remove(this.highlightGroup.children[0]);
    }

    const { selectedUnitId, selectedAction, actionTargetCoords, activePlayer, phase } = state;

    // Highlight selected unit
    if (selectedUnitId) {
      const selUnit = state.units.find((u) => u.id === selectedUnitId);
      if (selUnit && selUnit.hp > 0) {
        const pos = axialToWorld(selUnit.q, selUnit.r);
        const ringGeo = new THREE.RingGeometry(HEX_RADIUS * 0.76, HEX_RADIUS * 0.92, 6);
        ringGeo.rotateX(-Math.PI / 2);
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0xfacc15,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.9,
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.position.set(pos.x, 0.18, pos.z);
        this.highlightGroup.add(ringMesh);
      }
    }

    // Highlight valid target coords
    if (actionTargetCoords.length > 0) {
      let color = 0x22c55e; // Green for move
      if (selectedAction === 'ATTACK') color = 0xef4444; // Red
      else if (selectedAction === 'ABILITY') color = 0xf97316; // Orange
      else if (selectedAction === 'SCAN') color = 0x38bdf8; // Blue

      actionTargetCoords.forEach((coord) => {
        const pos = axialToWorld(coord.q, coord.r);
        const targetRingGeo = new THREE.RingGeometry(HEX_RADIUS * 0.65, HEX_RADIUS * 0.88, 6);
        targetRingGeo.rotateX(-Math.PI / 2);
        const targetMat = new THREE.MeshBasicMaterial({
          color,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.8,
        });
        const targetMesh = new THREE.Mesh(targetRingGeo, targetMat);
        targetMesh.position.set(pos.x, 0.16, pos.z);
        this.highlightGroup.add(targetMesh);

        const targetFillGeo = new THREE.CircleGeometry(HEX_RADIUS * 0.65, 6);
        targetFillGeo.rotateX(-Math.PI / 2);
        const targetFillMat = new THREE.MeshBasicMaterial({
          color,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.22,
        });
        const targetFill = new THREE.Mesh(targetFillGeo, targetFillMat);
        targetFill.position.set(pos.x, 0.15, pos.z);
        this.highlightGroup.add(targetFill);
      });
    }

    // Highlight deployment zone during SETUP phase
    if (phase === 'SETUP') {
      STATIC_MAP.forEach((tile) => {
        if (isDeploymentZone(tile.col, activePlayer) && tile.terrain === 'OPEN') {
          const pos = axialToWorld(tile.q, tile.r);
          const zoneRing = new THREE.RingGeometry(HEX_RADIUS * 0.82, HEX_RADIUS * 0.92, 6);
          zoneRing.rotateX(-Math.PI / 2);
          const zoneMat = new THREE.MeshBasicMaterial({
            color: activePlayer === 0 ? 0x3b82f6 : 0xef4444,
            transparent: true,
            opacity: 0.5,
            side: THREE.DoubleSide,
          });
          const zoneMesh = new THREE.Mesh(zoneRing, zoneMat);
          zoneMesh.position.set(pos.x, 0.12, pos.z);
          this.highlightGroup.add(zoneMesh);
        }
      });
    }

    // Hovered hex cursor (Exact hexagon outline + subtle inner glow)
    if (this.hoveredHex) {
      const pos = axialToWorld(this.hoveredHex.q, this.hoveredHex.r);
      
      const hoverRingGeo = new THREE.RingGeometry(HEX_RADIUS * 0.86, HEX_RADIUS * 0.98, 6);
      hoverRingGeo.rotateX(-Math.PI / 2);
      const hoverRingMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.95,
        side: THREE.DoubleSide,
      });
      const hoverRing = new THREE.Mesh(hoverRingGeo, hoverRingMat);
      hoverRing.position.set(pos.x, 0.22, pos.z);
      this.highlightGroup.add(hoverRing);

      const hoverFillGeo = new THREE.CircleGeometry(HEX_RADIUS * 0.86, 6);
      hoverFillGeo.rotateX(-Math.PI / 2);
      const hoverFillMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.2,
        side: THREE.DoubleSide,
      });
      const hoverFill = new THREE.Mesh(hoverFillGeo, hoverFillMat);
      hoverFill.position.set(pos.x, 0.21, pos.z);
      this.highlightGroup.add(hoverFill);
    }
  }

  // Helper to dispose ThreeJS groups safely
  private disposeGroup(group: THREE.Group): void {
    group.traverse((child) => {
      if (child instanceof THREE.Mesh || child instanceof THREE.Line || child instanceof THREE.Points) {
        if (child.geometry) {
          child.geometry.dispose();
        }
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => m.dispose());
        } else if (child.material) {
          child.material.dispose();
        }
      }
    });
  }

  // 1. SONAR SWEEP EFFECT (Destroyer)
  public triggerSonarSweepEffect(origin: AxialCoord, radius = 3): void {
    const from = axialToWorld(origin.q, origin.r);
    const group = new THREE.Group();
    group.position.set(from.x, 0.12, from.z);
    this.effectsGroup.add(group);

    // Primary expanding acoustic wave ring
    const ringGeo1 = new THREE.RingGeometry(0.1, 0.35, 32).rotateX(-Math.PI / 2);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
    });
    const waveRing1 = new THREE.Mesh(ringGeo1, ringMat1);
    group.add(waveRing1);

    // Secondary trailing harmonic wave ring
    const ringGeo2 = new THREE.RingGeometry(0.1, 0.3, 32).rotateX(-Math.PI / 2);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide,
    });
    const waveRing2 = new THREE.Mesh(ringGeo2, ringMat2);
    group.add(waveRing2);

    // Rotating Radar Sweep Needle
    const needlePoints = [
      new THREE.Vector3(0, 0.05, 0),
      new THREE.Vector3(0, 0.05, radius * HEX_RADIUS * 1.85),
    ];
    const needleGeo = new THREE.BufferGeometry().setFromPoints(needlePoints);
    const needleMat = new THREE.LineBasicMaterial({ color: 0x22d3ee, linewidth: 2 });
    const sweepNeedle = new THREE.Line(needleGeo, needleMat);
    group.add(sweepNeedle);

    // Holographic vertical pulse cylinder
    const cylGeo = new THREE.CylinderGeometry(0.2, 0.2, 1.2, 16, 1, true);
    const cylMat = new THREE.MeshBasicMaterial({
      color: 0x0891b2,
      transparent: true,
      opacity: 0.4,
      side: THREE.DoubleSide,
    });
    const pulseCyl = new THREE.Mesh(cylGeo, cylMat);
    pulseCyl.position.y = 0.6;
    group.add(pulseCyl);

    const maxScale = radius * HEX_RADIUS * 1.95;

    this.activeVisualEffects.push({
      id: `sonar-${Date.now()}`,
      type: 'SONAR',
      group,
      startTime: performance.now(),
      duration: 1.5,
      update: (_delta, elapsed, progress) => {
        // Expand wave ring 1
        const s1 = progress * maxScale;
        waveRing1.scale.set(s1, s1, s1);
        ringMat1.opacity = 0.95 * (1 - progress);

        // Expand wave ring 2 (delayed phase)
        const p2 = Math.max(0, (progress - 0.25) / 0.75);
        const s2 = p2 * maxScale;
        waveRing2.scale.set(s2, s2, s2);
        ringMat2.opacity = 0.7 * (1 - p2);

        // Rotate sweep needle
        sweepNeedle.rotation.y = elapsed * 7.5;

        // Vertical holographic cylinder pulsation
        const cylScale = 0.3 + progress * (maxScale * 0.75);
        pulseCyl.scale.set(cylScale, 1 + progress * 0.5, cylScale);
        cylMat.opacity = 0.4 * (1 - progress);
      },
    });
  }

  // 2. DIVE / SUBMERGE EFFECT (Submarine)
  public triggerDiveEffect(origin: AxialCoord): void {
    const pos = axialToWorld(origin.q, origin.r);
    const group = new THREE.Group();
    group.position.set(pos.x, 0.05, pos.z);
    this.effectsGroup.add(group);

    // Expanding foam splash ring
    const foamGeo = new THREE.RingGeometry(0.2, 0.6, 24).rotateX(-Math.PI / 2);
    const foamMat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
    });
    const foamRing = new THREE.Mesh(foamGeo, foamMat);
    group.add(foamRing);

    // Bursting water bubble particles
    const bubbleCount = 14;
    const bubbleGeo = new THREE.SphereGeometry(0.08, 6, 6);
    const bubbleMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.85,
    });

    const bubbles: { mesh: THREE.Mesh; vx: number; vy: number; vz: number }[] = [];
    for (let i = 0; i < bubbleCount; i++) {
      const bMesh = new THREE.Mesh(bubbleGeo, bubbleMat.clone());
      const angle = (i / bubbleCount) * Math.PI * 2 + Math.random() * 0.3;
      const speed = 0.4 + Math.random() * 0.6;
      bMesh.position.set((Math.random() - 0.5) * 0.3, 0.1, (Math.random() - 0.5) * 0.3);
      group.add(bMesh);
      bubbles.push({
        mesh: bMesh,
        vx: Math.cos(angle) * speed,
        vy: 0.6 + Math.random() * 0.8,
        vz: Math.sin(angle) * speed,
      });
    }

    this.activeVisualEffects.push({
      id: `dive-${Date.now()}`,
      type: 'DIVE',
      group,
      startTime: performance.now(),
      duration: 1.3,
      update: (delta, _elapsed, progress) => {
        // Foam ring expands and dissolves
        const s = 0.5 + progress * 2.2;
        foamRing.scale.set(s, s, s);
        foamMat.opacity = 0.9 * (1 - progress);

        // Bubbles rise and scatter outwards
        for (const b of bubbles) {
          b.mesh.position.x += b.vx * delta;
          b.mesh.position.y += b.vy * delta;
          b.mesh.position.z += b.vz * delta;
          b.vy -= delta * 1.5; // gravity fall back into water
          (b.mesh.material as THREE.MeshBasicMaterial).opacity = 0.85 * (1 - progress);
        }
      },
    });
  }

  // 3. NAVAL BARRAGE EFFECT (Battleship)
  public triggerNavalBarrageEffect(
    attackerCoord: AxialCoord,
    targetCoord: AxialCoord,
    splashRadius = 2
  ): void {
    const from = axialToWorld(attackerCoord.q, attackerCoord.r);
    const to = axialToWorld(targetCoord.q, targetCoord.r);
    const group = new THREE.Group();
    this.effectsGroup.add(group);

    // Muzzle flash at battleship
    const muzzleGeo = new THREE.SphereGeometry(0.55, 8, 8);
    const muzzleMat = new THREE.MeshBasicMaterial({ color: 0xffaa00, transparent: true, opacity: 1 });
    const muzzle = new THREE.Mesh(muzzleGeo, muzzleMat);
    muzzle.position.set(from.x, 0.6, from.z);
    group.add(muzzle);

    // 3 heavy artillery shells with spread
    const shellOffsets = [
      { dx: 0, dz: 0, delay: 0 },
      { dx: (Math.random() - 0.5) * 1.2, dz: (Math.random() - 0.5) * 1.2, delay: 0.15 },
      { dx: (Math.random() - 0.5) * 1.5, dz: (Math.random() - 0.5) * 1.5, delay: 0.3 },
    ];

    const shellGeo = new THREE.SphereGeometry(0.16, 8, 8);
    const shellMat = new THREE.MeshBasicMaterial({ color: 0xff3b30 });

    const shells = shellOffsets.map((offset) => {
      const shellMesh = new THREE.Mesh(shellGeo, shellMat.clone());
      shellMesh.position.set(from.x, 0.6, from.z);
      shellMesh.visible = false;
      group.add(shellMesh);

      // Trailing smoke point
      const trailMat = new THREE.LineBasicMaterial({ color: 0xff9500, transparent: true, opacity: 0.8 });
      const trailGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(from.x, 0.6, from.z),
        new THREE.Vector3(from.x, 0.6, from.z),
      ]);
      const trail = new THREE.Line(trailGeo, trailMat);
      group.add(trail);

      return {
        mesh: shellMesh,
        trail,
        offset,
        exploded: false,
        apex: 4.8 + Math.random() * 1.2,
      };
    });

    // Secondary explosion objects created dynamically upon impact
    const explosions: { mesh: THREE.Mesh; shockwave: THREE.Mesh; createdAt: number }[] = [];

    this.activeVisualEffects.push({
      id: `barrage-${Date.now()}`,
      type: 'BARRAGE',
      group,
      startTime: performance.now(),
      duration: 2.4,
      update: (_delta, elapsed, progress) => {
        // Fade muzzle flash rapidly
        muzzleMat.opacity = Math.max(0, 1 - elapsed * 4);

        for (const s of shells) {
          const t = (elapsed - s.offset.delay) / 0.9;
          if (t < 0) continue;

          if (t <= 1.0) {
            s.mesh.visible = true;
            const curX = from.x + (to.x + s.offset.dx - from.x) * t;
            const curZ = from.z + (to.z + s.offset.dz - from.z) * t;
            const curY = 0.6 + Math.sin(t * Math.PI) * s.apex - t * 0.4;

            const prevPos = s.mesh.position.clone();
            s.mesh.position.set(curX, Math.max(0.1, curY), curZ);

            s.trail.geometry.setFromPoints([prevPos, s.mesh.position]);
          } else if (!s.exploded) {
            // Detonate shell on impact
            s.exploded = true;
            s.mesh.visible = false;
            s.trail.visible = false;

            const impactX = to.x + s.offset.dx;
            const impactZ = to.z + s.offset.dz;

            // Fireball explosion sphere
            const explGeo = new THREE.SphereGeometry(1.2 + Math.random() * 0.4, 10, 10);
            const explMat = new THREE.MeshBasicMaterial({
              color: 0xff4500,
              transparent: true,
              opacity: 0.95,
            });
            const explMesh = new THREE.Mesh(explGeo, explMat);
            explMesh.position.set(impactX, 0.4, impactZ);
            group.add(explMesh);

            // Water blast shockwave ring
            const waveGeo = new THREE.RingGeometry(0.3, 0.7, 24).rotateX(-Math.PI / 2);
            const waveMat = new THREE.MeshBasicMaterial({
              color: 0xffedd5,
              transparent: true,
              opacity: 0.85,
              side: THREE.DoubleSide,
            });
            const waveMesh = new THREE.Mesh(waveGeo, waveMat);
            waveMesh.position.set(impactX, 0.08, impactZ);
            group.add(waveMesh);

            explosions.push({ mesh: explMesh, shockwave: waveMesh, createdAt: elapsed });
          }
        }

        // Animate all active explosion bursts
        for (const exp of explosions) {
          const expAge = elapsed - exp.createdAt;
          const expProgress = expAge / 0.6;
          if (expProgress <= 1.0) {
            const scale = 1.0 + expProgress * 1.5;
            exp.mesh.scale.set(scale, scale * 1.2, scale);
            (exp.mesh.material as THREE.MeshBasicMaterial).opacity = 0.95 * (1 - expProgress);

            const waveScale = 0.8 + expProgress * (splashRadius * 1.4);
            exp.shockwave.scale.set(waveScale, waveScale, waveScale);
            (exp.shockwave.material as THREE.MeshBasicMaterial).opacity = 0.85 * (1 - expProgress);
          } else {
            exp.mesh.visible = false;
            exp.shockwave.visible = false;
          }
        }
      },
    });
  }

  // 4. AIRSTRIKE / DRONE RECON EFFECT (Carrier)
  public triggerAirstrikeEffect(
    carrierCoord: AxialCoord,
    targetCoord: AxialCoord,
    isRecon = false
  ): void {
    const from = axialToWorld(carrierCoord.q, carrierCoord.r);
    const to = axialToWorld(targetCoord.q, targetCoord.r);
    const group = new THREE.Group();
    this.effectsGroup.add(group);

    // Procedural Supersonic Aircraft / Drone Mesh
    const planeGroup = new THREE.Group();
    // Fuselage
    const fuseGeo = new THREE.ConeGeometry(0.18, 0.95, 6).rotateX(Math.PI / 2);
    const planeMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.8,
      roughness: 0.2,
    });
    const fuselage = new THREE.Mesh(fuseGeo, planeMat);
    planeGroup.add(fuselage);

    // Delta wings
    const wingGeo = new THREE.BufferGeometry();
    const wingVerts = new Float32Array([
      -0.65, 0, -0.2,
      0.65, 0, -0.2,
      0, 0, 0.45,
    ]);
    wingGeo.setAttribute('position', new THREE.BufferAttribute(wingVerts, 3));
    const wings = new THREE.Mesh(wingGeo, planeMat);
    planeGroup.add(wings);

    // Twin jet engine glow
    const engineGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.3, 6).rotateX(Math.PI / 2);
    const engineMat = new THREE.MeshBasicMaterial({ color: isRecon ? 0x06b6d4 : 0xf97316 });
    const engineL = new THREE.Mesh(engineGeo, engineMat);
    engineL.position.set(-0.16, 0.02, -0.35);
    const engineR = new THREE.Mesh(engineGeo, engineMat);
    engineR.position.set(0.16, 0.02, -0.35);
    planeGroup.add(engineL);
    planeGroup.add(engineR);

    planeGroup.position.set(from.x, 0.6, from.z);
    group.add(planeGroup);

    // If Recon: Vertical scanning cone projector
    let scanCone: THREE.Mesh | null = null;
    if (isRecon) {
      const coneGeo = new THREE.ConeGeometry(1.6, 2.5, 16, 1, true).rotateX(Math.PI);
      const coneMat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide,
      });
      scanCone = new THREE.Mesh(coneGeo, coneMat);
      scanCone.position.set(to.x, 1.25, to.z);
      scanCone.visible = false;
      group.add(scanCone);
    }

    let missileDropped = false;
    const explosions: { mesh: THREE.Mesh; shockwave: THREE.Mesh; createdAt: number }[] = [];

    this.activeVisualEffects.push({
      id: `airstrike-${Date.now()}`,
      type: isRecon ? 'DRONE_RECON' : 'AIRSTRIKE',
      group,
      startTime: performance.now(),
      duration: 2.2,
      update: (_delta, elapsed, progress) => {
        // Aircraft 3D Swoop Trajectory
        // t=0: at carrier (y=0.6)
        // t=0.5: passing over target (y=2.2)
        // t=1.0: egress into clouds (y=6.0)
        const curX = from.x + (to.x - from.x) * (progress * 1.6);
        const curZ = from.z + (to.z - from.z) * (progress * 1.6);
        const curY = 0.6 + Math.sin(progress * Math.PI * 0.8) * 3.5 + progress * 2.0;

        const nextT = Math.min(1, progress + 0.02);
        const nextX = from.x + (to.x - from.x) * (nextT * 1.6);
        const nextZ = from.z + (to.z - from.z) * (nextT * 1.6);
        const nextY = 0.6 + Math.sin(nextT * Math.PI * 0.8) * 3.5 + nextT * 2.0;

        planeGroup.position.set(curX, curY, curZ);
        planeGroup.lookAt(nextX, nextY, nextZ);

        // Trigger payload or scan
        if (progress >= 0.42 && !missileDropped) {
          missileDropped = true;
          if (!isRecon) {
            // Precision bomb detonation
            const explGeo = new THREE.SphereGeometry(1.6, 12, 12);
            const explMat = new THREE.MeshBasicMaterial({
              color: 0xff3b30,
              transparent: true,
              opacity: 0.95,
            });
            const explMesh = new THREE.Mesh(explGeo, explMat);
            explMesh.position.set(to.x, 0.4, to.z);
            group.add(explMesh);

            const waveGeo = new THREE.RingGeometry(0.3, 0.8, 24).rotateX(-Math.PI / 2);
            const waveMat = new THREE.MeshBasicMaterial({
              color: 0xfef08a,
              transparent: true,
              opacity: 0.9,
              side: THREE.DoubleSide,
            });
            const waveMesh = new THREE.Mesh(waveGeo, waveMat);
            waveMesh.position.set(to.x, 0.08, to.z);
            group.add(waveMesh);

            explosions.push({ mesh: explMesh, shockwave: waveMesh, createdAt: elapsed });
          } else if (scanCone) {
            scanCone.visible = true;
          }
        }

        // Animate Scan Cone if Recon
        if (isRecon && scanCone && scanCone.visible) {
          scanCone.rotation.y = elapsed * 3;
          const scanAlpha = Math.max(0, 1 - (progress - 0.42) / 0.58);
          (scanCone.material as THREE.MeshBasicMaterial).opacity = 0.4 * scanAlpha;
        }

        // Animate explosions
        for (const exp of explosions) {
          const expAge = elapsed - exp.createdAt;
          const expProgress = expAge / 0.65;
          if (expProgress <= 1.0) {
            const scale = 1.0 + expProgress * 1.8;
            exp.mesh.scale.set(scale, scale, scale);
            (exp.mesh.material as THREE.MeshBasicMaterial).opacity = 0.95 * (1 - expProgress);

            const waveScale = 1.0 + expProgress * 2.8;
            exp.shockwave.scale.set(waveScale, waveScale, waveScale);
            (exp.shockwave.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - expProgress);
          } else {
            exp.mesh.visible = false;
            exp.shockwave.visible = false;
          }
        }
      },
    });
  }

  // 5. EMP PULSE EFFECT (Corvette)
  public triggerEmpPulseEffect(corvetteCoord: AxialCoord, targetCoord: AxialCoord): void {
    const from = axialToWorld(corvetteCoord.q, corvetteCoord.r);
    const to = axialToWorld(targetCoord.q, targetCoord.r);
    const group = new THREE.Group();
    this.effectsGroup.add(group);

    // Muzzle discharge
    const dischargeGeo = new THREE.SphereGeometry(0.4, 8, 8);
    const dischargeMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 1 });
    const discharge = new THREE.Mesh(dischargeGeo, dischargeMat);
    discharge.position.set(from.x, 0.5, from.z);
    group.add(discharge);

    // Crackling jagged lightning bolt
    const boltPoints: THREE.Vector3[] = [];
    const segments = 10;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      boltPoints.push(
        new THREE.Vector3(
          from.x + (to.x - from.x) * t + (Math.random() - 0.5) * 0.4,
          0.5 + (Math.random() - 0.5) * 0.3,
          from.z + (to.z - from.z) * t + (Math.random() - 0.5) * 0.4
        )
      );
    }
    const boltGeo = new THREE.BufferGeometry().setFromPoints(boltPoints);
    const boltMat = new THREE.LineBasicMaterial({ color: 0x67e8f9, linewidth: 3 });
    const lightningBolt = new THREE.Line(boltGeo, boltMat);
    group.add(lightningBolt);

    // Target expanding EMP plasma ring
    const empRingGeo = new THREE.RingGeometry(0.2, 0.6, 24).rotateX(-Math.PI / 2);
    const empRingMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
    });
    const empRing = new THREE.Mesh(empRingGeo, empRingMat);
    empRing.position.set(to.x, 0.15, to.z);
    group.add(empRing);

    // Orbiting electric spark arcs around target
    const sparkCount = 6;
    const sparkGeo = new THREE.SphereGeometry(0.08, 6, 6);
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xa855f7 });
    const sparks: THREE.Mesh[] = [];
    for (let i = 0; i < sparkCount; i++) {
      const s = new THREE.Mesh(sparkGeo, sparkMat.clone());
      group.add(s);
      sparks.push(s);
    }

    this.activeVisualEffects.push({
      id: `emp-${Date.now()}`,
      type: 'EMP',
      group,
      startTime: performance.now(),
      duration: 1.6,
      update: (_delta, elapsed, progress) => {
        // Discharge & lightning jitter for first 0.6s
        if (progress < 0.45) {
          const newPts: THREE.Vector3[] = [];
          for (let i = 0; i <= segments; i++) {
            const t = i / segments;
            newPts.push(
              new THREE.Vector3(
                from.x + (to.x - from.x) * t + (Math.random() - 0.5) * 0.45,
                0.5 + (Math.random() - 0.5) * 0.35,
                from.z + (to.z - from.z) * t + (Math.random() - 0.5) * 0.45
              )
            );
          }
          lightningBolt.geometry.setFromPoints(newPts);
          dischargeMat.opacity = 1 - progress * 2.2;
        } else {
          lightningBolt.visible = false;
          discharge.visible = false;
        }

        // EMP Shockwave expands at target
        const ringScale = 0.5 + progress * 2.8;
        empRing.scale.set(ringScale, ringScale, ringScale);
        empRingMat.opacity = 0.95 * (1 - progress);

        // Orbiting sparks around disabled unit
        for (let i = 0; i < sparkCount; i++) {
          const angle = elapsed * 8 + (i / sparkCount) * Math.PI * 2;
          const radius = 0.55 + Math.sin(elapsed * 15 + i) * 0.15;
          sparks[i].position.set(
            to.x + Math.cos(angle) * radius,
            0.4 + Math.sin(angle * 2) * 0.25,
            to.z + Math.sin(angle) * radius
          );
          (sparks[i].material as THREE.MeshBasicMaterial).opacity = Math.random() > 0.3 ? 1 : 0.2;
        }
      },
    });
  }

  // 6. INTERCEPT SIGNALS EFFECT (Hacker Ship)
  public triggerInterceptSignalsEffect(hackerCoord: AxialCoord): void {
    const pos = axialToWorld(hackerCoord.q, hackerCoord.r);
    const group = new THREE.Group();
    group.position.set(pos.x, 0, pos.z);
    this.effectsGroup.add(group);

    // Vertical Satellite Uplink Laser Pillar
    const laserGeo = new THREE.CylinderGeometry(0.12, 0.12, 14, 16);
    const laserMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.85,
    });
    const uplinkLaser = new THREE.Mesh(laserGeo, laserMat);
    uplinkLaser.position.set(0, 7, 0);
    group.add(uplinkLaser);

    // Concentric Cybernetic Matrix Rings
    const ringGeo = new THREE.RingGeometry(0.2, 0.5, 32).rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
    });
    const matrixRing = new THREE.Mesh(ringGeo, ringMat);
    matrixRing.position.y = 0.12;
    group.add(matrixRing);

    // Digital data particles rising upward
    const pCount = 18;
    const pGeo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
    const pMat = new THREE.MeshBasicMaterial({ color: 0x6ee7b7, transparent: true, opacity: 0.9 });
    const dataPoints: { mesh: THREE.Mesh; vy: number; radius: number; angle: number }[] = [];
    for (let i = 0; i < pCount; i++) {
      const pMesh = new THREE.Mesh(pGeo, pMat.clone());
      const angle = (i / pCount) * Math.PI * 2;
      const radius = 0.3 + Math.random() * 0.8;
      pMesh.position.set(Math.cos(angle) * radius, 0.2 + Math.random() * 1.5, Math.sin(angle) * radius);
      group.add(pMesh);
      dataPoints.push({
        mesh: pMesh,
        vy: 1.2 + Math.random() * 1.8,
        radius,
        angle,
      });
    }

    this.activeVisualEffects.push({
      id: `intercept-${Date.now()}`,
      type: 'INTERCEPT',
      group,
      startTime: performance.now(),
      duration: 1.8,
      update: (delta, _elapsed, progress) => {
        // Uplink beam pulsation
        const beamScale = 1.0 + Math.sin(progress * Math.PI * 6) * 0.3;
        uplinkLaser.scale.set(beamScale, 1, beamScale);
        laserMat.opacity = 0.85 * (1 - progress);

        // Cyber matrix ring expansion
        const ringScale = 0.5 + progress * 4.2;
        matrixRing.scale.set(ringScale, ringScale, ringScale);
        ringMat.opacity = 0.9 * (1 - progress);

        // Rising digital binary steam
        for (const dp of dataPoints) {
          dp.mesh.position.y += dp.vy * delta;
          dp.angle += delta * 2;
          dp.mesh.position.x = Math.cos(dp.angle) * dp.radius;
          dp.mesh.position.z = Math.sin(dp.angle) * dp.radius;
          (dp.mesh.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - progress);
        }
      },
    });
  }

  // 7. APOCALYPSE CANNON EFFECT (Dreadnought)
  public triggerApocalypseCannonEffect(
    dreadnoughtCoord: AxialCoord,
    targetCoord: AxialCoord,
    splashRadius = 3
  ): void {
    const from = axialToWorld(dreadnoughtCoord.q, dreadnoughtCoord.r);
    const to = axialToWorld(targetCoord.q, targetCoord.r);
    const group = new THREE.Group();
    this.effectsGroup.add(group);

    // Dreadnought charging core
    const chargeGeo = new THREE.SphereGeometry(0.7, 12, 12);
    const chargeMat = new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.9 });
    const charge = new THREE.Mesh(chargeGeo, chargeMat);
    charge.position.set(from.x, 0.7, from.z);
    group.add(charge);

    // Colossal Orbital Ion Pillar (Inner Core + Outer Plasma Vortex)
    const coreGeo = new THREE.CylinderGeometry(0.4, 0.4, 30, 16);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 });
    const coreBeam = new THREE.Mesh(coreGeo, coreMat);
    coreBeam.position.set(to.x, 15, to.z);
    group.add(coreBeam);

    const vortexGeo = new THREE.CylinderGeometry(0.9, 0.9, 30, 16, 1, true);
    const vortexMat = new THREE.MeshBasicMaterial({
      color: 0x9333ea,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const vortexBeam = new THREE.Mesh(vortexGeo, vortexMat);
    vortexBeam.position.set(to.x, 15, to.z);
    group.add(vortexBeam);

    // Target Catastrophic Detonation Spheres & Shockwaves
    const fireballGeo = new THREE.SphereGeometry(2.4, 16, 16);
    const fireballMat = new THREE.MeshBasicMaterial({ color: 0xff0055, transparent: true, opacity: 0 });
    const fireball = new THREE.Mesh(fireballGeo, fireballMat);
    fireball.position.set(to.x, 0.5, to.z);
    group.add(fireball);

    const shockwaveGeo = new THREE.RingGeometry(0.5, 1.2, 32).rotateX(-Math.PI / 2);
    const shockwaveMat = new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const shockwave = new THREE.Mesh(shockwaveGeo, shockwaveMat);
    shockwave.position.set(to.x, 0.12, to.z);
    group.add(shockwave);

    this.activeVisualEffects.push({
      id: `apocalypse-${Date.now()}`,
      type: 'APOCALYPSE',
      group,
      startTime: performance.now(),
      duration: 2.8,
      update: (_delta, elapsed, progress) => {
        // Phase 1: Dreadnought charge-up (progress: 0.0 - 0.25)
        if (progress < 0.25) {
          const t = progress / 0.25;
          charge.scale.set(1 + t * 0.8, 1 + t * 0.8, 1 + t * 0.8);
          chargeMat.opacity = t * 0.95;
        } else {
          chargeMat.opacity = Math.max(0, 1 - (progress - 0.25) * 4);
        }

        // Phase 2: Orbital Laser Crash (progress: 0.22 - 0.65)
        if (progress >= 0.22 && progress <= 0.65) {
          const t = (progress - 0.22) / 0.43;
          coreBeam.visible = true;
          vortexBeam.visible = true;
          coreMat.opacity = Math.sin(t * Math.PI) * 0.95;
          vortexMat.opacity = Math.sin(t * Math.PI) * 0.8;
          vortexBeam.rotation.y = elapsed * 10;
        } else {
          coreBeam.visible = false;
          vortexBeam.visible = false;
        }

        // Phase 3: Cataclysmic Shockwave & Ground Detonation (progress: 0.35 - 1.0)
        if (progress >= 0.35) {
          const t = (progress - 0.35) / 0.65;
          fireball.visible = true;
          shockwave.visible = true;

          const fbScale = 1.0 + t * 1.8;
          fireball.scale.set(fbScale, fbScale * 1.3, fbScale);
          fireballMat.opacity = (1 - t) * 0.95;

          const swScale = 1.0 + t * (splashRadius * 2.2);
          shockwave.scale.set(swScale, swScale, swScale);
          shockwaveMat.opacity = (1 - t) * 0.9;
        }
      },
    });
  }

  // 8. DEFEND SHIELD EFFECT
  public triggerDefendShieldEffect(unitCoord: AxialCoord): void {
    const pos = axialToWorld(unitCoord.q, unitCoord.r);
    const group = new THREE.Group();
    group.position.set(pos.x, 0.45, pos.z);
    this.effectsGroup.add(group);

    // Glowing geodesic hexagonal forcefield dome
    const domeGeo = new THREE.IcosahedronGeometry(0.85, 2);
    const domeMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
    });
    const forcefield = new THREE.Mesh(domeGeo, domeMat);
    group.add(forcefield);

    const innerGeo = new THREE.IcosahedronGeometry(0.8, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    const innerDome = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerDome);

    this.activeVisualEffects.push({
      id: `defend-${Date.now()}`,
      type: 'DEFEND',
      group,
      startTime: performance.now(),
      duration: 1.4,
      update: (_delta, elapsed, progress) => {
        const pulse = 1.0 + Math.sin(elapsed * 8) * 0.08;
        forcefield.scale.set(pulse, pulse, pulse);
        innerDome.scale.set(pulse * 0.95, pulse * 0.95, pulse * 0.95);

        forcefield.rotation.y = elapsed * 1.5;
        innerDome.rotation.y = -elapsed * 1.2;

        domeMat.opacity = 0.85 * (1 - progress);
        innerMat.opacity = 0.35 * (1 - progress);
      },
    });
  }

  // 9. RECON SCAN EFFECT
  public triggerScanEffect(origin: AxialCoord, radius = 4): void {
    const pos = axialToWorld(origin.q, origin.r);
    const group = new THREE.Group();
    group.position.set(pos.x, 0.12, pos.z);
    this.effectsGroup.add(group);

    // Expanding radar scan wave
    const waveGeo = new THREE.RingGeometry(0.2, 0.5, 32).rotateX(-Math.PI / 2);
    const waveMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
    });
    const waveRing = new THREE.Mesh(waveGeo, waveMat);
    group.add(waveRing);

    // Rotating Radar Sweep Line
    const maxRange = radius * HEX_RADIUS * 1.8;
    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0.05, 0),
      new THREE.Vector3(0, 0.05, maxRange),
    ]);
    const lineMat = new THREE.LineBasicMaterial({ color: 0x06b6d4, linewidth: 2 });
    const sweepLine = new THREE.Line(lineGeo, lineMat);
    group.add(sweepLine);

    this.activeVisualEffects.push({
      id: `scan-${Date.now()}`,
      type: 'SCAN',
      group,
      startTime: performance.now(),
      duration: 1.5,
      update: (_delta, elapsed, progress) => {
        const s = progress * maxRange;
        waveRing.scale.set(s, s, s);
        waveMat.opacity = 0.9 * (1 - progress);

        sweepLine.rotation.y = elapsed * 6;
      },
    });
  }

  // 10. COMBAT ATTACK EFFECT (Cannons / Torpedoes)
  public triggerAttackEffect(
    attackerCoord: AxialCoord,
    targetCoord: AxialCoord,
    isTorpedo = false
  ): void {
    const from = axialToWorld(attackerCoord.q, attackerCoord.r);
    const to = axialToWorld(targetCoord.q, targetCoord.r);
    const group = new THREE.Group();
    this.effectsGroup.add(group);

    if (isTorpedo) {
      // Submarine Torpedo wake foam streak
      const torpGeo = new THREE.SphereGeometry(0.12, 6, 6);
      const torpMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const torpMesh = new THREE.Mesh(torpGeo, torpMat);
      torpMesh.position.set(from.x, 0.02, from.z);
      group.add(torpMesh);

      // Trailing wake line
      const wakeLineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(from.x, 0.02, from.z),
        new THREE.Vector3(from.x, 0.02, from.z),
      ]);
      const wakeLineMat = new THREE.LineBasicMaterial({ color: 0xe0f2fe, linewidth: 2 });
      const wakeLine = new THREE.Line(wakeLineGeo, wakeLineMat);
      group.add(wakeLine);

      let exploded = false;
      const explGeo = new THREE.SphereGeometry(1.2, 8, 8);
      const explMat = new THREE.MeshBasicMaterial({ color: 0x0284c7, transparent: true, opacity: 0.9 });
      const explMesh = new THREE.Mesh(explGeo, explMat);
      explMesh.position.set(to.x, 0.5, to.z);
      explMesh.visible = false;
      group.add(explMesh);

      this.activeVisualEffects.push({
        id: `torp-${Date.now()}`,
        type: 'TORPEDO',
        group,
        startTime: performance.now(),
        duration: 1.1,
        update: (_delta, _elapsed, progress) => {
          if (progress < 0.65) {
            const t = progress / 0.65;
            const curX = from.x + (to.x - from.x) * t;
            const curZ = from.z + (to.z - from.z) * t;
            torpMesh.position.set(curX, 0.02, curZ);
            wakeLine.geometry.setFromPoints([
              new THREE.Vector3(from.x, 0.02, from.z),
              new THREE.Vector3(curX, 0.02, curZ),
            ]);
          } else if (!exploded) {
            exploded = true;
            torpMesh.visible = false;
            wakeLine.visible = false;
            explMesh.visible = true;
          } else {
            const t = (progress - 0.65) / 0.35;
            const s = 1.0 + t * 1.5;
            explMesh.scale.set(s, s * 1.5, s);
            explMat.opacity = 0.9 * (1 - t);
          }
        },
      });
    } else {
      // Surface ship tracer round
      const tracerGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(from.x, 0.5, from.z),
        new THREE.Vector3((from.x + to.x) / 2, 1.8, (from.z + to.z) / 2),
        new THREE.Vector3(to.x, 0.3, to.z),
      ]);
      const tracerMat = new THREE.LineBasicMaterial({ color: 0xfacc15, linewidth: 3 });
      const tracer = new THREE.Line(tracerGeo, tracerMat);
      group.add(tracer);

      // Impact explosion
      const explGeo = new THREE.SphereGeometry(0.9, 8, 8);
      const explMat = new THREE.MeshBasicMaterial({ color: 0xff4500, transparent: true, opacity: 0.95 });
      const explosion = new THREE.Mesh(explGeo, explMat);
      explosion.position.set(to.x, 0.45, to.z);
      group.add(explosion);

      this.activeVisualEffects.push({
        id: `attack-${Date.now()}`,
        type: 'ATTACK',
        group,
        startTime: performance.now(),
        duration: 0.8,
        update: (_delta, _elapsed, progress) => {
          if (progress > 0.4) {
            tracer.visible = false;
            const t = (progress - 0.4) / 0.6;
            const s = 1.0 + t * 1.4;
            explosion.scale.set(s, s, s);
            explMat.opacity = 0.95 * (1 - t);
          }
        },
      });
    }
  }

  // 11. REACTION FIRE EFFECT (Opportunity Attack)
  public triggerReactionFireEffect(reactorCoord: AxialCoord, targetCoord: AxialCoord): void {
    const from = axialToWorld(reactorCoord.q, reactorCoord.r);
    const to = axialToWorld(targetCoord.q, targetCoord.r);
    const group = new THREE.Group();
    this.effectsGroup.add(group);

    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(from.x, 0.5, from.z),
      new THREE.Vector3(to.x, 0.3, to.z),
    ]);
    const lineMat = new THREE.LineBasicMaterial({ color: 0xef4444, linewidth: 3 });
    const tracer = new THREE.Line(lineGeo, lineMat);
    group.add(tracer);

    const explGeo = new THREE.SphereGeometry(0.65, 8, 8);
    const explMat = new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 1 });
    const expl = new THREE.Mesh(explGeo, explMat);
    expl.position.set(to.x, 0.4, to.z);
    group.add(expl);

    this.activeVisualEffects.push({
      id: `react-${Date.now()}`,
      type: 'REACTION',
      group,
      startTime: performance.now(),
      duration: 0.5,
      update: (_delta, _elapsed, progress) => {
        explMat.opacity = 1 - progress;
      },
    });
  }

  private updateCameraPosition(): void {
    const x = this.cameraDistance * Math.sin(this.polarAngle) * Math.sin(this.azimuthAngle);
    const y = this.cameraDistance * Math.cos(this.polarAngle);
    const z = this.cameraDistance * Math.sin(this.polarAngle) * Math.cos(this.azimuthAngle);

    this.camera.position.set(x, y, z);
    this.camera.lookAt(0, 0, 0);
  }

  public setAzimuthRotation(delta: number): void {
    this.targetAzimuthAngle += delta;
  }

  public resetCamera(): void {
    this.targetAzimuthAngle = 0;
    this.targetCameraDistance = 24;
  }

  public zoom(delta: number): void {
    this.targetCameraDistance = THREE.MathUtils.clamp(
      this.targetCameraDistance + delta,
      12,
      38
    );
  }

  private setupEventListeners(): void {
    const dom = this.renderer.domElement;
    let totalDragDelta = 0;
    let isMouseDown = false;

    dom.addEventListener('mousedown', (e) => {
      if (e.button === 0 || e.button === 2) {
        this.isDragging = true;
        isMouseDown = true;
        totalDragDelta = 0;
        this.previousMousePosition = { x: e.clientX, y: e.clientY };
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (isMouseDown && this.isDragging) {
        // If mouse moved less than 5px total, treat as a clean click
        if (totalDragDelta < 5 && e.button === 0) {
          const rect = dom.getBoundingClientRect();
          this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          this.raycaster.setFromCamera(this.mouse, this.camera);

          const hit = this.raycaster.ray.intersectPlane(this.groundPlane, this.planeIntersectPoint);
          if (hit) {
            const coord = worldToAxial(this.planeIntersectPoint.x, this.planeIntersectPoint.z);
            if (isCoordInGrid(coord)) {
              this.callbacks.onHexClick?.(coord.q, coord.r);
            }
          }
        }
      }
      this.isDragging = false;
      isMouseDown = false;
    });

    dom.addEventListener('mousemove', (e) => {
      const rect = dom.getBoundingClientRect();
      this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (this.isDragging) {
        const deltaX = e.clientX - this.previousMousePosition.x;
        const deltaY = e.clientY - this.previousMousePosition.y;
        totalDragDelta += Math.hypot(deltaX, deltaY);
        this.targetAzimuthAngle -= deltaX * 0.006;
        this.previousMousePosition = { x: e.clientX, y: e.clientY };
      } else {
        this.checkHexIntersection();
      }
    });

    dom.addEventListener('mouseleave', () => {
      if (this.hoveredHex !== null) {
        this.hoveredHex = null;
        this.callbacks.onHexHover?.(-999, -999);
        if (this.currentState) {
          this.updateHighlights(this.currentState);
        }
      }
    });

    dom.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.zoom(e.deltaY * 0.015);
    }, { passive: false });

    // Context menu prevent
    dom.addEventListener('contextmenu', (e) => e.preventDefault());

    // Window resize
    window.addEventListener('resize', this.handleResize.bind(this));
  }

  private checkHexIntersection(): void {
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const hit = this.raycaster.ray.intersectPlane(this.groundPlane, this.planeIntersectPoint);

    if (hit) {
      const coord = worldToAxial(this.planeIntersectPoint.x, this.planeIntersectPoint.z);
      if (isCoordInGrid(coord)) {
        if (!this.hoveredHex || this.hoveredHex.q !== coord.q || this.hoveredHex.r !== coord.r) {
          this.hoveredHex = coord;
          this.callbacks.onHexHover?.(coord.q, coord.r);
          if (this.currentState) {
            this.updateHighlights(this.currentState);
          }
        }
        return;
      }
    }

    if (this.hoveredHex !== null) {
      this.hoveredHex = null;
      this.callbacks.onHexHover?.(-999, -999);
      if (this.currentState) {
        this.updateHighlights(this.currentState);
      }
    }
  }

  private handleResize(): void {
    if (!this.container) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    this.camera.aspect = width / Math.max(height, 1);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  private animate(): void {
    this.animationFrameId = requestAnimationFrame(this.animate);

    const delta = this.clock.getDelta();
    const elapsedTime = this.clock.getElapsedTime();

    // Smooth camera interpolation
    this.azimuthAngle += (this.targetAzimuthAngle - this.azimuthAngle) * 0.12;
    this.cameraDistance += (this.targetCameraDistance - this.cameraDistance) * 0.12;
    this.updateCameraPosition();

    // Subtle animations for scene features
    for (const item of this.animatedObjects) {
      if (item.type === 'STORM') {
        item.object.rotation.y += delta * 0.8;
      } else if (item.type === 'RADAR') {
        item.object.rotation.y += delta * 1.6;
      } else if (item.type === 'BEACON') {
        item.object.rotation.y += delta * 0.5;
      } else if (item.type === 'CURRENT') {
        // Pulse chevron
        item.object.position.x = -0.1 + Math.sin(elapsedTime * 3) * 0.05;
      }
    }

    // 1. Process active unit movement animations
    const now = performance.now();
    for (const [unitId, anim] of this.activeMoveAnimations.entries()) {
      const p0 = anim.worldPath[anim.segmentIndex];
      const p1 = anim.worldPath[anim.segmentIndex + 1];

      if (!p0 || !p1) {
        this.activeMoveAnimations.delete(unitId);
        continue;
      }

      // Advance segment progress
      anim.segmentT += delta / anim.segmentDuration;
      const t = Math.min(Math.max(anim.segmentT, 0), 1);
      // Smooth continuous cubic easing (smoothstep)
      const smoothT = t * t * (3 - 2 * t);

      const curX = p0.x + (p1.x - p0.x) * smoothT;
      const curZ = p0.z + (p1.z - p0.z) * smoothT;

      anim.mesh.position.x = curX;
      anim.mesh.position.z = curZ;

      // Heading rotation with wrap-around
      const dx = p1.x - p0.x;
      const dz = p1.z - p0.z;
      const targetAngle = Math.atan2(dx, dz);

      let diff = (targetAngle - anim.mesh.rotation.y) % (Math.PI * 2);
      if (diff > Math.PI) diff -= Math.PI * 2;
      if (diff < -Math.PI) diff += Math.PI * 2;
      anim.mesh.rotation.y += diff * Math.min(1, delta * 14);

      // Pitch (bow dips into water) & Roll (tilts into turns)
      anim.mesh.rotation.x = Math.sin(t * Math.PI) * 0.05;
      anim.mesh.rotation.z = -diff * 0.28;

      // Waterline bobbing during transit
      const baseY = anim.isStealthed ? -0.1 : 0.05;
      anim.mesh.position.y = baseY + Math.sin(elapsedTime * 8) * 0.008;

      // Hydrodynamic wake ripple emission
      const lastEmit = this.lastWakeEmitTime.get(unitId) || 0;
      if (now - lastEmit > 65) {
        this.lastWakeEmitTime.set(unitId, now);
        this.emitWakeRipple(curX, curZ, anim.mesh.rotation.y, anim.isStealthed);
      }

      // Segment completion
      if (anim.segmentT >= 1.0) {
        anim.segmentIndex++;
        anim.segmentT = 0;

        if (anim.segmentIndex >= anim.worldPath.length - 1) {
          // Finish animation
          const finalPos = anim.worldPath[anim.worldPath.length - 1];
          anim.mesh.position.x = finalPos.x;
          anim.mesh.position.z = finalPos.z;
          anim.mesh.rotation.x = 0;
          anim.mesh.rotation.z = 0;
          this.activeMoveAnimations.delete(unitId);
          anim.onComplete?.();
          if (this.currentState) {
            this.updateHighlights(this.currentState);
          }
        }
      }
    }

    // 2. Update and fade wake particles
    for (let i = this.wakeParticles.length - 1; i >= 0; i--) {
      const p = this.wakeParticles[i];
      const age = (now - p.createdAt) / 1000;
      const progress = age / p.lifetime;

      if (progress >= 1.0) {
        this.wakeGroup.remove(p.mesh);
        (p.mesh.material as THREE.Material).dispose();
        this.wakeParticles.splice(i, 1);
      } else {
        const scale = p.initialScale + (p.targetScale - p.initialScale) * progress;
        p.mesh.scale.set(scale, scale, scale);
        const mat = p.mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = p.initialOpacity * (1 - progress);
      }
    }

    // 3. Update active skill and combat visual effects
    for (let i = this.activeVisualEffects.length - 1; i >= 0; i--) {
      const fx = this.activeVisualEffects[i];
      const elapsed = (now - fx.startTime) / 1000;
      const progress = elapsed / fx.duration;

      if (progress >= 1.0) {
        fx.update(delta, elapsed, 1.0);
        fx.onDispose?.();
        this.effectsGroup.remove(fx.group);
        this.disposeGroup(fx.group);
        this.activeVisualEffects.splice(i, 1);
      } else {
        fx.update(delta, elapsed, progress);
      }
    }

    // 4. Stationary ships gentle oceanic bobbing
    this.unitMeshes.forEach((mesh, id) => {
      if (!this.activeMoveAnimations.has(id)) {
        mesh.position.y += Math.sin(elapsedTime * 2 + mesh.position.x * 2) * 0.001;
      }
    });

    this.renderer.render(this.scene, this.camera);
  }

  public destroy(): void {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }
    window.removeEventListener('resize', this.handleResize.bind(this));
    
    // Clear animations and wake particles
    this.activeMoveAnimations.clear();
    for (const p of this.wakeParticles) {
      this.wakeGroup.remove(p.mesh);
      (p.mesh.material as THREE.Material).dispose();
    }
    this.wakeParticles = [];
    this.wakeGeometry.dispose();
    this.wakeMaterial.dispose();

    // Clear active visual effects
    for (const fx of this.activeVisualEffects) {
      this.effectsGroup.remove(fx.group);
      this.disposeGroup(fx.group);
    }
    this.activeVisualEffects = [];

    this.renderer.dispose();
    if (this.container.contains(this.renderer.domElement)) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
