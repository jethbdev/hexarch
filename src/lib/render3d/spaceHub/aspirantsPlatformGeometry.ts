import * as THREE from 'three';
import type { TileConfig, TileInteractiveState, TileSlotData } from './types';
import { buildObstacleSystem, type ObstacleSystem } from './crystalObstacleGeometry';
import { buildVortexHazardSystem, type VortexHazardSystem } from './gravityVortexGeometry';

export interface AspirantsPlatformComponents {
  rootGroup: THREE.Group;
  mainArenaGroup: THREE.Group;
  neonRailsGroup: THREE.Group;
  chassisGroup: THREE.Group;
  sidePodsGroup: THREE.Group;
  undercarriageGroup: THREE.Group;
  hexGridGroup: THREE.Group;
  hexTilesInstanced: THREE.InstancedMesh;
  hexBordersInstanced: THREE.InstancedMesh;
  validTilePositions: TileSlotData[];
  setTileState: (row: number, col: number, state: TileInteractiveState) => void;
  setTileStateByIndex: (index: number, state: TileInteractiveState) => void;
  getTileDataByIndex: (index: number) => TileSlotData | undefined;
  getTileDataByCoord: (row: number, col: number) => TileSlotData | undefined;
  obstacleSystem?: ObstacleSystem;
  vortexHazardSystem?: VortexHazardSystem;
  magentaBezelMesh: THREE.Mesh;
  whiteChassisMesh: THREE.Mesh;
  cyanSeamMesh: THREE.Mesh;
  pedestalMesh: THREE.Mesh;
  hexTileMaterial: THREE.MeshStandardMaterial;
  hexSeamMaterial: THREE.MeshBasicMaterial;
  neonMagentaMaterial: THREE.MeshStandardMaterial;
  cyanGlowMaterial: THREE.MeshStandardMaterial;
  whiteMechaMaterial: THREE.MeshStandardMaterial;
  darkMechaMaterial: THREE.MeshStandardMaterial;
  sidePodPinkMaterial: THREE.MeshStandardMaterial;
  updateExplode: (progress: number) => void;
  updatePulse: (time: number, speed: number, intensity: number) => void;
  dispose: () => void;
}

/**
 * Grand AAA Recreation of "The Aspirants: Space Hub Battle Arena Platform"
 * Platform with light silver titanium chassis, slate-navy #3a4a63 hex deck,
 * resting warm off-white #dedad0 borders, and reactive cyan-teal interaction states.
 */
export function buildAspirantsSpacePlatform(config: TileConfig = {}): AspirantsPlatformComponents {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'AspirantsGrandArenaPlatform_Root';

  const undercarriageGroup = new THREE.Group();
  const chassisGroup = new THREE.Group();
  const neonRailsGroup = new THREE.Group();
  const mainArenaGroup = new THREE.Group();
  const hexGridGroup = new THREE.Group();
  const sidePodsGroup = new THREE.Group();

  rootGroup.add(undercarriageGroup);
  rootGroup.add(chassisGroup);
  rootGroup.add(neonRailsGroup);
  rootGroup.add(mainArenaGroup);
  rootGroup.add(hexGridGroup);
  rootGroup.add(sidePodsGroup);

  // -------------------------------------------------------------
  // 1. COLOR PALETTE & PBR MATERIALS
  // -------------------------------------------------------------
  const titaniumFrameHex = config.frameColor || '#d8dde4';
  const hexTileColorHex = config.coreColor || '#3a4a63';
  const cyanEnergyHex = config.emissiveColor || '#00f0ff';
  const foundationSlateHex = config.foundationColor || '#788292';
  const playerCyanHex = '#00f0ff';
  const enemyAmberHex = '#f59e0b';

  // High-Resolution 2048x2048 Procedural Slate-Navy #3a4a63 Hex Deck Matrix Canvas
  const aspirantsHexCanvas = createPalworldPlatformTexture(hexTileColorHex, cyanEnergyHex);
  const aspirantsHexTexture = new THREE.CanvasTexture(aspirantsHexCanvas);
  aspirantsHexTexture.colorSpace = THREE.SRGBColorSpace;
  aspirantsHexTexture.anisotropy = 16;
  aspirantsHexTexture.wrapS = THREE.RepeatWrapping;
  aspirantsHexTexture.wrapT = THREE.RepeatWrapping;

  // Materials
  const hexTileMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(hexTileColorHex),
    map: aspirantsHexTexture,
    emissive: new THREE.Color('#101622'),
    emissiveIntensity: 0.12,
    metalness: 0.42,
    roughness: 0.32,
  });

  const hexSeamMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#ffffff'),
  });

  const arenaBedMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#192538'),
    metalness: 0.45,
    roughness: 0.35,
  });

  const neonMagentaMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#cbd5e1'),
    metalness: 0.6,
    roughness: 0.28,
  });

  const cyanGlowMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(cyanEnergyHex),
    emissive: new THREE.Color(cyanEnergyHex),
    emissiveIntensity: (config.glowIntensity || 0.6) * 0.75,
    metalness: 0.2,
    roughness: 0.1,
  });

  const whiteMechaMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(titaniumFrameHex),
    metalness: 0.55,
    roughness: 0.28,
  });

  const darkMechaMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(foundationSlateHex),
    metalness: 0.45,
    roughness: 0.48,
  });

  const playerBezelMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(playerCyanHex),
    emissive: new THREE.Color(playerCyanHex),
    emissiveIntensity: (config.glowIntensity || 0.6) * 0.65,
    metalness: 0.3,
    roughness: 0.2,
  });

  const playerGlowMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(playerCyanHex),
    emissive: new THREE.Color(playerCyanHex),
    emissiveIntensity: (config.glowIntensity || 0.6) * 0.8,
    metalness: 0.2,
    roughness: 0.1,
  });

  const enemyBezelMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(enemyAmberHex),
    emissive: new THREE.Color(enemyAmberHex),
    emissiveIntensity: (config.glowIntensity || 0.6) * 0.65,
    metalness: 0.3,
    roughness: 0.2,
  });

  const enemyGlowMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(enemyAmberHex),
    emissive: new THREE.Color(enemyAmberHex),
    emissiveIntensity: (config.glowIntensity || 0.6) * 0.8,
    metalness: 0.2,
    roughness: 0.1,
  });

  const sidePodPinkMaterial = playerBezelMaterial;

  // -------------------------------------------------------------
  // 2. GRAND ARENA DIMENSIONS SETUP (Fits 224 Hex Tiles)
  // -------------------------------------------------------------
  const platformWidth = 31.0;
  const platformDepth = 21.0;
  const chassisHeight = 0.65;
  const screenWidth = 27.2;
  const screenDepth = 17.2;

  // -------------------------------------------------------------
  // 3. GLOWING NEON CYAN UNDER-SEAM
  // -------------------------------------------------------------
  const seamShape = createChamferedRectShape(platformWidth + 0.25, platformDepth + 0.25, 2.2);
  const seamGeom = new THREE.ExtrudeGeometry(seamShape, {
    depth: 0.2,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.05,
    bevelThickness: 0.05,
  });
  seamGeom.center();
  seamGeom.rotateX(Math.PI / 2);

  const cyanSeamMesh = new THREE.Mesh(seamGeom, cyanGlowMaterial);
  cyanSeamMesh.position.y = 0.08;
  neonRailsGroup.add(cyanSeamMesh);

  // -------------------------------------------------------------
  // 4. OUTER WHITE MECHA CHASSIS FRAME
  // -------------------------------------------------------------
  const whiteHullShape = createAspirantsComplexOuterFrameShape(platformWidth, platformDepth, 2.0, 1.8);
  const whiteHullGeom = new THREE.ExtrudeGeometry(whiteHullShape, {
    depth: chassisHeight,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.16,
    bevelThickness: 0.16,
  });
  whiteHullGeom.center();
  whiteHullGeom.rotateX(Math.PI / 2);

  const whiteChassisMesh = new THREE.Mesh(whiteHullGeom, whiteMechaMaterial);
  whiteChassisMesh.position.y = chassisHeight / 2 + 0.12;
  whiteChassisMesh.castShadow = true;
  whiteChassisMesh.receiveShadow = true;
  chassisGroup.add(whiteChassisMesh);

  // Corner Wing Armor Blades
  const cornerWings = [
    { x: -platformWidth / 2 + 0.9, z: -platformDepth / 2 + 0.9, rotY: -Math.PI * 0.75 },
    { x: platformWidth / 2 - 0.9, z: -platformDepth / 2 + 0.9, rotY: -Math.PI * 0.25 },
    { x: platformWidth / 2 - 0.9, z: platformDepth / 2 - 0.9, rotY: Math.PI * 0.25 },
    { x: -platformWidth / 2 + 0.9, z: platformDepth / 2 - 0.9, rotY: Math.PI * 0.75 },
  ];

  cornerWings.forEach((cw) => {
    const wingGroup = new THREE.Group();
    wingGroup.position.set(cw.x, chassisHeight + 0.18, cw.z);
    wingGroup.rotation.y = cw.rotY;

    const wingShape = new THREE.Shape();
    wingShape.moveTo(-1.1, -0.9);
    wingShape.lineTo(1.3, -0.9);
    wingShape.lineTo(1.8, 0.2);
    wingShape.lineTo(1.1, 1.1);
    wingShape.lineTo(-0.7, 1.1);
    wingShape.lineTo(-1.3, 0.1);
    wingShape.closePath();

    const wingGeom = new THREE.ExtrudeGeometry(wingShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.05,
      bevelThickness: 0.05,
    });
    wingGeom.center();
    wingGeom.rotateX(Math.PI / 2);

    const wingMesh = new THREE.Mesh(wingGeom, whiteMechaMaterial);
    wingMesh.castShadow = true;
    wingGroup.add(wingMesh);

    const wingSeamGeom = new THREE.BoxGeometry(1.6, 0.08, 0.12);
    const wingSeamMesh = new THREE.Mesh(wingSeamGeom, cyanGlowMaterial);
    wingSeamMesh.position.set(0, 0.16, -0.28);
    wingGroup.add(wingSeamMesh);

    chassisGroup.add(wingGroup);
  });

  // Top & Bottom Chassis Rails Teeth
  const railTeethConfigs = [
    { x: -3.8, z: -platformDepth / 2 + 0.42, rotY: -0.28 },
    { x: -2.4, z: -platformDepth / 2 + 0.42, rotY: -0.28 },
    { x: 2.4, z: -platformDepth / 2 + 0.42, rotY: 0.28 },
    { x: 3.8, z: -platformDepth / 2 + 0.42, rotY: 0.28 },
    { x: -3.8, z: platformDepth / 2 - 0.42, rotY: 0.28 },
    { x: -2.4, z: platformDepth / 2 - 0.42, rotY: 0.28 },
    { x: 2.4, z: platformDepth / 2 - 0.42, rotY: -0.28 },
    { x: 3.8, z: platformDepth / 2 - 0.42, rotY: -0.28 },
  ];

  railTeethConfigs.forEach((tc) => {
    const toothGeom = new THREE.BoxGeometry(0.85, 0.26, 0.52);
    const toothMesh = new THREE.Mesh(toothGeom, whiteMechaMaterial);
    toothMesh.position.set(tc.x, chassisHeight + 0.18, tc.z);
    toothMesh.rotation.y = tc.rotY;
    toothMesh.castShadow = true;
    chassisGroup.add(toothMesh);

    const slitGeom = new THREE.BoxGeometry(0.45, 0.08, 0.08);
    const slitMesh = new THREE.Mesh(slitGeom, cyanGlowMaterial);
    slitMesh.position.set(tc.x, chassisHeight + 0.26, tc.z);
    slitMesh.rotation.y = tc.rotY;
    chassisGroup.add(slitMesh);
  });

  // Flank Stepped Docking Armor Modules
  for (let s = -1; s <= 1; s += 2) {
    const flankGroup = new THREE.Group();
    flankGroup.position.set(s * (platformWidth / 2 - 0.15), chassisHeight + 0.16, 0);

    const flankBaseGeom = new THREE.BoxGeometry(0.65, 0.34, 4.4);
    const flankBaseMesh = new THREE.Mesh(flankBaseGeom, whiteMechaMaterial);
    flankBaseMesh.castShadow = true;
    flankGroup.add(flankBaseMesh);

    const flankUpperGeom = new THREE.BoxGeometry(0.5, 0.18, 2.8);
    const flankUpperMesh = new THREE.Mesh(flankUpperGeom, whiteMechaMaterial);
    flankUpperMesh.position.set(s * -0.06, 0.18, 0);
    flankGroup.add(flankUpperMesh);

    const vStripeGeom = new THREE.BoxGeometry(0.12, 0.1, 3.6);
    const vStripeMesh = new THREE.Mesh(vStripeGeom, cyanGlowMaterial);
    vStripeMesh.position.set(s * 0.18, 0.12, 0);
    flankGroup.add(vStripeMesh);

    chassisGroup.add(flankGroup);
  }

  // -------------------------------------------------------------
  // 5. VIBRANT NEON MAGENTA INNER BEZEL
  // -------------------------------------------------------------
  const magentaShape = createAspirantsComplexMagentaBezelShape(
    platformWidth - 2.2,
    platformDepth - 2.2,
    screenWidth,
    screenDepth
  );

  const magentaGeom = new THREE.ExtrudeGeometry(magentaShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.06,
    bevelThickness: 0.06,
  });
  magentaGeom.center();
  magentaGeom.rotateX(Math.PI / 2);

  const magentaBezelMesh = new THREE.Mesh(magentaGeom, neonMagentaMaterial);
  magentaBezelMesh.position.y = chassisHeight + 0.16;
  magentaBezelMesh.castShadow = true;
  neonRailsGroup.add(magentaBezelMesh);

  // Conduit Track
  const pillTrackGeom = new THREE.BoxGeometry(8.6, 0.04, 0.32);
  const pillTrackMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#991255'),
    emissive: new THREE.Color('#ff2a8d'),
    emissiveIntensity: 0.6,
    metalness: 0.3,
    roughness: 0.3,
  });
  const pillTrackMesh = new THREE.Mesh(pillTrackGeom, pillTrackMaterial);
  pillTrackMesh.position.set(0, chassisHeight + 0.28, platformDepth / 2 - 1.55);
  neonRailsGroup.add(pillTrackMesh);

  const conduitLineGeom = new THREE.BoxGeometry(7.4, 0.03, 0.06);
  const conduitLineMesh = new THREE.Mesh(conduitLineGeom, cyanGlowMaterial);
  conduitLineMesh.position.set(0, chassisHeight + 0.30, platformDepth / 2 - 1.55);
  neonRailsGroup.add(conduitLineMesh);

  // -------------------------------------------------------------
  // 6. CONNECTED HEXAGON TILES: 224 HONEYCOMB SLOTS
  // -------------------------------------------------------------
  const bedShape = createChamferedRectShape(screenWidth + 0.15, screenDepth + 0.15, 0.8);
  const bedGeom = new THREE.ExtrudeGeometry(bedShape, {
    depth: 0.1,
    bevelEnabled: true,
    bevelSegments: 1,
    bevelSize: 0.03,
    bevelThickness: 0.03,
  });
  bedGeom.center();
  bedGeom.rotateX(Math.PI / 2);
  const bedMesh = new THREE.Mesh(bedGeom, arenaBedMaterial);
  bedMesh.position.y = chassisHeight + 0.04;
  bedMesh.receiveShadow = true;
  mainArenaGroup.add(bedMesh);

  const hexRadius = 0.85;
  const tileThickness = 0.12;
  const hexCellGeom = new THREE.CylinderGeometry(hexRadius * 0.935, hexRadius * 0.935, tileThickness, 6);
  
  const cellPos = hexCellGeom.attributes.position;
  const cellUvs = new Float32Array(cellPos.count * 2);
  for (let i = 0; i < cellPos.count; i++) {
    const px = cellPos.getX(i);
    const pz = cellPos.getZ(i);
    cellUvs[i * 2] = px / (hexRadius * 1.88) + 0.5;
    cellUvs[i * 2 + 1] = pz / (hexRadius * 1.88) + 0.5;
  }
  hexCellGeom.setAttribute('uv', new THREE.BufferAttribute(cellUvs, 2));

  const hexBorderGeom = new THREE.CylinderGeometry(hexRadius * 0.985, hexRadius * 0.985, tileThickness * 0.96, 6);

  const stepX = hexRadius * Math.sqrt(3) * 0.985;
  const stepZ = hexRadius * 1.5 * 0.985;
  const cols = 18;
  const rows = 13;

  const validTilePositions: TileSlotData[] = [];
  const tileGridLookup = new Map<string, TileSlotData>();
  const tileIndexLookup = new Map<number, TileSlotData>();
  const tileStateByIndex = new Map<number, TileInteractiveState>();

  const startX = -((cols - 1) * stepX) / 2;
  const startZ = -((rows - 1) * stepZ) / 2;

  let currentIdx = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const xOffset = (r % 2 === 1) ? stepX / 2 : 0;
      const x = startX + c * stepX + xOffset;
      const z = startZ + r * stepZ;

      const halfW = screenWidth / 2 - hexRadius * 0.75;
      const halfD = screenDepth / 2 - hexRadius * 0.7;
      const cornerCut = 2.0;

      if (Math.abs(x) <= halfW && Math.abs(z) <= halfD) {
        const cornerDist = (Math.abs(x) - (halfW - cornerCut)) + (Math.abs(z) - (halfD - cornerCut));
        if (Math.abs(x) < halfW - cornerCut || Math.abs(z) < halfD - cornerCut || cornerDist <= cornerCut * 1.2) {
          const slotData: TileSlotData = { x, z, row: r, col: c, index: currentIdx };
          validTilePositions.push(slotData);
          tileGridLookup.set(`${r}_${c}`, slotData);
          tileIndexLookup.set(currentIdx, slotData);
          currentIdx++;
        }
      }
    }
  }

  const totalTiles = validTilePositions.length;
  const hexTilesInstanced = new THREE.InstancedMesh(hexCellGeom, hexTileMaterial, totalTiles);
  hexTilesInstanced.castShadow = true;
  hexTilesInstanced.receiveShadow = true;
  hexTilesInstanced.frustumCulled = false;

  const hexBordersInstanced = new THREE.InstancedMesh(hexBorderGeom, hexSeamMaterial, totalTiles);
  hexBordersInstanced.frustumCulled = false;

  const dummy = new THREE.Object3D();
  const defaultBorderColor = new THREE.Color('#283547');
  const defaultTileMultiplier = new THREE.Color('#ffffff');

  validTilePositions.forEach((pos) => {
    const idx = pos.index;
    const y = chassisHeight + tileThickness / 2 + 0.08;

    dummy.position.set(pos.x, y, pos.z);
    dummy.rotation.y = 0;
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    hexTilesInstanced.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(pos.x, y - 0.004, pos.z);
    dummy.updateMatrix();
    hexBordersInstanced.setMatrixAt(idx, dummy.matrix);

    hexBordersInstanced.setColorAt(idx, defaultBorderColor);
    hexTilesInstanced.setColorAt(idx, defaultTileMultiplier);
  });

  hexTilesInstanced.instanceMatrix.needsUpdate = true;
  hexBordersInstanced.instanceMatrix.needsUpdate = true;
  if (hexBordersInstanced.instanceColor) hexBordersInstanced.instanceColor.needsUpdate = true;
  if (hexTilesInstanced.instanceColor) hexTilesInstanced.instanceColor.needsUpdate = true;

  // Reactive State Setter
  const setTileStateByIndex = (index: number, state: TileInteractiveState) => {
    if (index < 0 || index >= totalTiles) return;
    tileStateByIndex.set(index, state);

    const borderCol = new THREE.Color();
    const tileCol = new THREE.Color();

    if (state === 'hover') {
      borderCol.set('#00f0ff');
      tileCol.set('#607d9f');
    } else if (state === 'selected') {
      borderCol.set('#facc15');
      tileCol.set('#486f99');
    } else if (state === 'valid_move') {
      borderCol.set('#38bdf8');
      tileCol.set('#203a54');
    } else if (state === 'valid_attack' || state === 'danger') {
      borderCol.set('#f43f5e');
      tileCol.set('#5c2434');
    } else if (state === 'objective') {
      borderCol.set('#facc15');
      tileCol.set('#4a4220');
    } else if (state === 'p1_base') {
      borderCol.set('#38bdf8');
      tileCol.set('#162b42');
    } else if (state === 'p2_base') {
      borderCol.set('#f43f5e');
      tileCol.set('#421622');
    } else if (state === 'explored') {
      borderCol.set('#1a2636');
      tileCol.set('#505c6e');
    } else if (state === 'unexplored') {
      borderCol.set('#0b1018');
      tileCol.set('#080d14');
    } else {
      borderCol.set('#283547');
      tileCol.set('#ffffff');
    }



    hexBordersInstanced.setColorAt(index, borderCol);
    hexTilesInstanced.setColorAt(index, tileCol);
    if (hexBordersInstanced.instanceColor) hexBordersInstanced.instanceColor.needsUpdate = true;
    if (hexTilesInstanced.instanceColor) hexTilesInstanced.instanceColor.needsUpdate = true;
  };

  const setTileState = (row: number, col: number, state: TileInteractiveState) => {
    const tile = tileGridLookup.get(`${row}_${col}`);
    if (tile) {
      setTileStateByIndex(tile.index, state);
    }
  };

  const getTileDataByIndex = (index: number) => tileIndexLookup.get(index);
  const getTileDataByCoord = (row: number, col: number) => tileGridLookup.get(`${row}_${col}`);

  hexGridGroup.add(hexBordersInstanced);
  hexGridGroup.add(hexTilesInstanced);

  // -------------------------------------------------------------
  // 6.5 CRYSTAL ENERGY-SHARD TERRAIN OBSTACLES & GRAVITY VORTICES
  // -------------------------------------------------------------
  const obstacleElevation = chassisHeight + tileThickness + 0.04;
  const obstacleSystem = buildObstacleSystem(validTilePositions, 14, obstacleElevation);
  rootGroup.add(obstacleSystem.obstaclesGroup);

  const vortexHazardSystem = buildVortexHazardSystem(
    validTilePositions,
    obstacleSystem.occupiedPositions,
    4,
    obstacleElevation
  );
  rootGroup.add(vortexHazardSystem.vortexGroup);

  // -------------------------------------------------------------
  // 7. SQUARE COMMANDER SATELLITE PODS
  // -------------------------------------------------------------
  const podSquareSize = 4.4;
  const podHeight = 0.68;

  const commanderPodPositions = [
    { x: -platformWidth / 2 - podSquareSize / 2 - 0.75, z: 6.2, name: 'Player_BottomLeft_Pod', isPlayer: true },
    { x: platformWidth / 2 + podSquareSize / 2 + 0.75, z: -6.2, name: 'Enemy_TopRight_Pod', isPlayer: false },
  ];

  commanderPodPositions.forEach((podData) => {
    const podGroup = new THREE.Group();
    podGroup.position.set(podData.x, 0.45, podData.z);
    podGroup.name = podData.name;

    const podShape = createChamferedRectShape(podSquareSize, podSquareSize, 0.7);
    const podGeom = new THREE.ExtrudeGeometry(podShape, {
      depth: podHeight,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.05,
      bevelThickness: 0.05,
    });
    podGeom.center();
    podGeom.rotateX(Math.PI / 2);

    const podHullMesh = new THREE.Mesh(podGeom, whiteMechaMaterial);
    podHullMesh.castShadow = true;
    podHullMesh.receiveShadow = true;
    podGroup.add(podHullMesh);

    const podBezelShape = createChamferedRectShape(podSquareSize * 0.84, podSquareSize * 0.84, 0.5);
    const podBezelGeom = new THREE.ExtrudeGeometry(podBezelShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelSegments: 1,
      bevelSize: 0.03,
      bevelThickness: 0.03,
    });
    podBezelGeom.center();
    podBezelGeom.rotateX(Math.PI / 2);

    const currentBezelMat = podData.isPlayer ? playerBezelMaterial : enemyBezelMaterial;
    const currentGlowMat = podData.isPlayer ? playerGlowMaterial : enemyGlowMaterial;

    const podBezelMesh = new THREE.Mesh(podBezelGeom, currentBezelMat);
    podBezelMesh.position.y = podHeight / 2 + 0.02;
    podBezelMesh.receiveShadow = true;
    podGroup.add(podBezelMesh);

    const deckSize = podSquareSize * 0.72;
    const podDeckGeom = new THREE.CylinderGeometry(deckSize * 0.52, deckSize * 0.52, 0.04, 6);
    
    const dPos = podDeckGeom.attributes.position;
    const dUvs = new Float32Array(dPos.count * 2);
    for (let i = 0; i < dPos.count; i++) {
      dUvs[i * 2] = dPos.getX(i) / deckSize + 0.5;
      dUvs[i * 2 + 1] = dPos.getZ(i) / deckSize + 0.5;
    }
    podDeckGeom.setAttribute('uv', new THREE.BufferAttribute(dUvs, 2));

    const podDeckMesh = new THREE.Mesh(podDeckGeom, hexTileMaterial);
    podDeckMesh.position.y = podHeight / 2 + 0.06;
    podGroup.add(podDeckMesh);

    const summonRingGeom = new THREE.RingGeometry(0.38, 0.46, 6);
    summonRingGeom.rotateX(-Math.PI / 2);
    const summonRing = new THREE.Mesh(summonRingGeom, currentGlowMat);
    summonRing.position.y = podHeight / 2 + 0.085;
    podGroup.add(summonRing);

    const ledGeom = new THREE.CylinderGeometry(0.15, 0.15, 0.05, 8);
    const ledMesh = new THREE.Mesh(ledGeom, currentGlowMat);
    ledMesh.position.set(0, podHeight / 2 + 0.09, 0);
    podGroup.add(ledMesh);

    // 4 Corner Wing Clasps
    const podWingOffset = podSquareSize * 0.44;
    [
      [-podWingOffset, -podWingOffset, -Math.PI * 0.75],
      [podWingOffset, -podWingOffset, -Math.PI * 0.25],
      [podWingOffset, podWingOffset, Math.PI * 0.25],
      [-podWingOffset, podWingOffset, Math.PI * 0.75],
    ].forEach(([wx, wz, rot]) => {
      const pWingGeom = new THREE.BoxGeometry(0.7, 0.18, 0.7);
      const pWingMesh = new THREE.Mesh(pWingGeom, currentBezelMat);
      pWingMesh.position.set(wx, podHeight / 2 + 0.02, wz);
      pWingMesh.rotation.y = rot;
      podGroup.add(pWingMesh);

      const pDotGeom = new THREE.CylinderGeometry(0.06, 0.06, 0.03, 6);
      const pDotMesh = new THREE.Mesh(pDotGeom, currentGlowMat);
      pDotMesh.position.set(wx, podHeight / 2 + 0.12, wz);
      podGroup.add(pDotMesh);
    });

    const stripGeom = new THREE.BoxGeometry(podSquareSize * 0.75, 0.06, 0.08);
    const stripMesh = new THREE.Mesh(stripGeom, currentGlowMat);
    stripMesh.position.set(0, -0.02, podData.isPlayer ? podSquareSize / 2 + 0.02 : -podSquareSize / 2 - 0.02);
    podGroup.add(stripMesh);

    const baseCollarGeom = new THREE.BoxGeometry(podSquareSize * 0.9, 0.2, podSquareSize * 0.9);
    const baseCollarMesh = new THREE.Mesh(baseCollarGeom, darkMechaMaterial);
    baseCollarMesh.position.y = -podHeight / 2 - 0.1;
    podGroup.add(baseCollarMesh);

    const neckGeom = new THREE.BoxGeometry(2.2, 0.26, 1.4);
    const neckMesh = new THREE.Mesh(neckGeom, darkMechaMaterial);
    neckMesh.position.set(podData.isPlayer ? 1.6 : -1.6, -0.06, 0);
    podGroup.add(neckMesh);

    const neckSeamGeom = new THREE.BoxGeometry(1.8, 0.04, 0.1);
    const neckSeamMesh = new THREE.Mesh(neckSeamGeom, currentGlowMat);
    neckSeamMesh.position.set(podData.isPlayer ? 1.6 : -1.6, 0.08, 0);
    podGroup.add(neckSeamMesh);

    sidePodsGroup.add(podGroup);
  });

  // -------------------------------------------------------------
  // 8. HEAVY PEDESTAL UNDERCARRIAGE
  // -------------------------------------------------------------
  const pedWidth = platformWidth * 0.88;
  const pedDepth = platformDepth * 0.86;
  const pedHeight = 5.2;

  const pedShape = createChamferedRectShape(pedWidth, pedDepth, 1.8);
  const pedGeom = new THREE.ExtrudeGeometry(pedShape, {
    depth: pedHeight,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.2,
    bevelThickness: 0.2,
  });
  pedGeom.center();
  pedGeom.rotateX(Math.PI / 2);

  const pedestalMesh = new THREE.Mesh(pedGeom, darkMechaMaterial);
  pedestalMesh.position.y = -pedHeight / 2 + 0.05;
  pedestalMesh.castShadow = true;
  pedestalMesh.receiveShadow = true;
  undercarriageGroup.add(pedestalMesh);

  // -------------------------------------------------------------
  // 9. ANIMATIONS & DISPOSE
  // -------------------------------------------------------------
  const playerRestX = -platformWidth / 2 - podSquareSize / 2 - 0.75;
  const playerRestZ = 6.2;
  const enemyRestX = platformWidth / 2 + podSquareSize / 2 + 0.75;
  const enemyRestZ = -6.2;

  const updateExplode = (progress: number) => {
    hexGridGroup.position.y = progress * 3.8;
    mainArenaGroup.position.y = progress * 2.8;
    neonRailsGroup.position.y = progress * 2.0;
    chassisGroup.position.y = progress * 1.0;
    obstacleSystem.updateExplode(progress);
    vortexHazardSystem.updateExplode(progress);

    if (sidePodsGroup.children[0]) {
      sidePodsGroup.children[0].position.set(
        playerRestX - progress * 3.5,
        0.45,
        playerRestZ + progress * 2.5
      );
    }
    if (sidePodsGroup.children[1]) {
      sidePodsGroup.children[1].position.set(
        enemyRestX + progress * 3.5,
        0.45,
        enemyRestZ - progress * 2.5
      );
    }
  };

  const updatePulse = (time: number, speed: number, intensity: number) => {
    const pulseFactor = 0.75 + Math.sin(time * speed * 3.0) * (intensity * 0.35);
    cyanGlowMaterial.emissiveIntensity = pulseFactor * 0.9;
    playerGlowMaterial.emissiveIntensity = pulseFactor * 0.95;
    enemyGlowMaterial.emissiveIntensity = pulseFactor * 0.95;
    obstacleSystem.updateAnimation(time);
    vortexHazardSystem.updateAnimation(time);
  };

  const dispose = () => {
    seamGeom.dispose();
    whiteHullGeom.dispose();
    magentaGeom.dispose();
    bedGeom.dispose();
    hexCellGeom.dispose();
    hexBorderGeom.dispose();
    hexTilesInstanced.dispose();
    hexBordersInstanced.dispose();
    obstacleSystem.dispose();
    vortexHazardSystem.dispose();
    pedGeom.dispose();
    aspirantsHexTexture.dispose();
    hexTileMaterial.dispose();
    hexSeamMaterial.dispose();
    arenaBedMaterial.dispose();
    neonMagentaMaterial.dispose();
    cyanGlowMaterial.dispose();
    whiteMechaMaterial.dispose();
    darkMechaMaterial.dispose();
    playerBezelMaterial.dispose();
    playerGlowMaterial.dispose();
    enemyBezelMaterial.dispose();
    enemyGlowMaterial.dispose();
    pillTrackMaterial.dispose();
  };

  return {
    rootGroup,
    mainArenaGroup,
    neonRailsGroup,
    chassisGroup,
    sidePodsGroup,
    undercarriageGroup,
    hexGridGroup,
    hexTilesInstanced,
    hexBordersInstanced,
    validTilePositions,
    setTileState,
    setTileStateByIndex,
    getTileDataByIndex,
    getTileDataByCoord,
    obstacleSystem,
    vortexHazardSystem,
    magentaBezelMesh,
    whiteChassisMesh,
    cyanSeamMesh,
    pedestalMesh,
    hexTileMaterial,
    hexSeamMaterial,
    neonMagentaMaterial,
    cyanGlowMaterial,
    whiteMechaMaterial,
    darkMechaMaterial,
    sidePodPinkMaterial,
    updateExplode,
    updatePulse,
    dispose,
  };
}

// -------------------------------------------------------------
// 2D VECTOR SHAPE HELPERS
// -------------------------------------------------------------

function createChamferedRectShape(width: number, height: number, chamfer: number): THREE.Shape {
  const shape = new THREE.Shape();
  const w2 = width / 2;
  const h2 = height / 2;
  const c = Math.min(chamfer, w2, h2);

  shape.moveTo(-w2 + c, -h2);
  shape.lineTo(w2 - c, -h2);
  shape.lineTo(w2, -h2 + c);
  shape.lineTo(w2, h2 - c);
  shape.lineTo(w2 - c, h2);
  shape.lineTo(-w2 + c, h2);
  shape.lineTo(-w2, h2 - c);
  shape.lineTo(-w2, -h2 + c);
  shape.closePath();

  return shape;
}

function createAspirantsComplexOuterFrameShape(
  outerW: number,
  outerH: number,
  outerChamfer: number,
  frameBorder: number
): THREE.Shape {
  const shape = new THREE.Shape();
  const w2 = outerW / 2;
  const h2 = outerH / 2;
  const c = outerChamfer;

  shape.moveTo(-w2 + c, -h2);
  shape.lineTo(w2 - c, -h2);
  shape.lineTo(w2, -h2 + c);
  shape.lineTo(w2, -2.4);
  shape.lineTo(w2 + 0.35, -1.8);
  shape.lineTo(w2 + 0.35, 1.8);
  shape.lineTo(w2, 2.4);
  shape.lineTo(w2, h2 - c);
  shape.lineTo(w2 - c, h2);
  shape.lineTo(-w2 + c, h2);
  shape.lineTo(-w2, h2 - c);
  shape.lineTo(-w2, 2.4);
  shape.lineTo(-w2 - 0.35, 1.8);
  shape.lineTo(-w2 - 0.35, -1.8);
  shape.lineTo(-w2, -2.4);
  shape.lineTo(-w2, -h2 + c);
  shape.closePath();

  const innerW = outerW - frameBorder * 2;
  const innerH = outerH - frameBorder * 2;
  const inner = createChamferedRectShape(innerW, innerH, Math.max(0.4, outerChamfer - frameBorder * 0.5));
  const innerPath = new THREE.Path(inner.getPoints());
  shape.holes.push(innerPath);

  return shape;
}

function createAspirantsComplexMagentaBezelShape(
  outerW: number,
  outerH: number,
  innerW: number,
  innerH: number
): THREE.Shape {
  const outer = createChamferedRectShape(outerW, outerH, 1.6);

  const innerShape = new THREE.Path();
  const w2 = innerW / 2;
  const h2 = innerH / 2;
  const notch = 1.8;
  const jog = 0.55;

  innerShape.moveTo(-w2 + notch, -h2);
  innerShape.lineTo(w2 - notch, -h2);
  innerShape.lineTo(w2, -h2 + notch);
  innerShape.lineTo(w2, -3.5);
  innerShape.lineTo(w2 - jog, -2.8);
  innerShape.lineTo(w2 - jog, 2.8);
  innerShape.lineTo(w2, 3.5);
  innerShape.lineTo(w2, h2 - notch);
  innerShape.lineTo(w2 - notch, h2);
  innerShape.lineTo(-w2 + notch, h2);
  innerShape.lineTo(-w2, h2 - notch);
  innerShape.lineTo(-w2, 3.5);
  innerShape.lineTo(-w2 + jog, 2.8);
  innerShape.lineTo(-w2 + jog, -2.8);
  innerShape.lineTo(-w2, -3.5);
  innerShape.lineTo(-w2, -h2 + notch);
  innerShape.closePath();

  outer.holes.push(innerShape);
  return outer;
}

// -------------------------------------------------------------
// HIGH-FIDELITY 2048x2048 PROCEDURAL SLATE-NAVY MATRIX TEXTURE
// -------------------------------------------------------------

function createPalworldPlatformTexture(
  tileColorHex: string,
  cyanEnergyHex: string
): HTMLCanvasElement {
  const size = 2048;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 80, size / 2, size / 2, size * 0.72);
  grad.addColorStop(0, '#495d7c');
  grad.addColorStop(0.38, '#3a4a63');
  grad.addColorStop(0.75, '#2c394c');
  grad.addColorStop(1, '#1e2837');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const sheen = ctx.createLinearGradient(0, 0, size, size);
  sheen.addColorStop(0, 'rgba(186, 230, 253, 0.22)');
  sheen.addColorStop(0.3, 'rgba(255, 255, 255, 0.08)');
  sheen.addColorStop(0.5, 'rgba(56, 189, 248, 0.18)');
  sheen.addColorStop(0.7, 'rgba(255, 255, 255, 0.08)');
  sheen.addColorStop(1, 'rgba(125, 211, 252, 0.16)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, size, size);

  const hexR = 36;
  const hexW = hexR * Math.sqrt(3);
  const hexH = hexR * 2;
  const stepY = (hexH * 3) / 4;

  for (let y = -40; y < size + 60; y += stepY) {
    const row = Math.floor(y / stepY);
    const xOffset = row % 2 === 0 ? 0 : hexW / 2;
    for (let x = -40; x < size + 60; x += hexW) {
      drawPalworldSolarCell(ctx, x + xOffset, y, hexR - 2.5);
    }
  }

  ctx.save();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 10;
  ctx.strokeRect(40, 40, size - 80, size - 80);

  ctx.strokeStyle = 'rgba(0, 240, 255, 0.6)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(60, 60, size - 120, size - 120);
  ctx.restore();

  return canvas;
}

function drawPalworldSolarCell(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.save();

  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i + Math.PI / 6;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();

  const cellGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  cellGrad.addColorStop(0, '#4c6180');
  cellGrad.addColorStop(0.45, '#3a4a63');
  cellGrad.addColorStop(1, '#263345');
  ctx.fillStyle = cellGrad;
  ctx.fill();

  ctx.strokeStyle = '#1d2736';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(216, 212, 200, 0.35)';
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.55, cy);
  ctx.lineTo(cx + r * 0.55, cy);
  ctx.stroke();

  ctx.fillStyle = 'rgba(232, 228, 216, 0.7)';
  ctx.beginPath();
  ctx.arc(cx, cy, 2.0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}
