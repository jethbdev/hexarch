import * as THREE from 'three';

export interface CrystalObstacleInstance {
  group: THREE.Group;
  baseY: number;
  floatingShards: THREE.Mesh[];
  coreLight?: THREE.PointLight;
  crystalMeshes: THREE.Mesh[];
  glowRing: THREE.Mesh;
}

export interface ObstacleSystem {
  obstaclesGroup: THREE.Group;
  instances: CrystalObstacleInstance[];
  occupiedPositions: { x: number; z: number }[];
  updateAnimation: (time: number) => void;
  updateExplode: (progress: number) => void;
  randomizePositions: (validPositions: { x: number; z: number }[], count?: number) => void;
  dispose: () => void;
}

/**
 * Creates a 3D jagged, angular crystal energy-shard obstacle cluster occupying roughly 1 hex tile footprint.
 * Features:
 * - Cluster of sharp faceted dark metallic smoky slate crystalline shards
 * - Soft silver/ice inner core energy veins & gentle point glow
 * - Levitating floating slate debris fragments orbiting the base
 * - Subtle translucent slate energy aura ring on the hex footprint
 */
export function createCrystalObstacleCluster(): CrystalObstacleInstance {
  const group = new THREE.Group();
  group.name = 'CrystalObstacleCluster';

  // 1. PBR Materials (Smoky Slate Quartz)
  const crystalMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#334155'),
    emissive: new THREE.Color('#0f172a'),
    emissiveIntensity: 0.15,
    metalness: 0.72,
    roughness: 0.2,
    flatShading: true,
  });

  const glowingVeinMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#94a3b8'),
    emissive: new THREE.Color('#cbd5e1'),
    emissiveIntensity: 1.8,
    metalness: 0.3,
    roughness: 0.15,
    flatShading: true,
  });

  const auraRingMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#64748b'),
    emissive: new THREE.Color('#94a3b8'),
    emissiveIntensity: 0.8,
    transparent: true,
    opacity: 0.35,
    roughness: 0.4,
  });



  const crystalMeshes: THREE.Mesh[] = [];
  const floatingShards: THREE.Mesh[] = [];

  // 2. Base Glowing Hex Aura Energy Ring
  const ringGeom = new THREE.CylinderGeometry(0.82, 0.84, 0.04, 6);
  const glowRing = new THREE.Mesh(ringGeom, auraRingMaterial);
  glowRing.position.y = 0.02;
  group.add(glowRing);

  // 3. Main Jagged Crystal Shards (Cluster of 7 Faceted Angular Spires)
  const shardConfigs = [
    // [x, z, height, radius, rotX, rotY, rotZ]
    { x: 0.0, z: 0.05, h: 2.4, r: 0.28, rx: 0.08, ry: 0.2, rz: -0.06 }, // Tall Central Alpha Spire
    { x: -0.25, z: -0.15, h: 1.9, r: 0.22, rx: -0.12, ry: 1.1, rz: -0.18 }, // Left Secondary Spire
    { x: 0.28, z: -0.12, h: 1.75, r: 0.2, rx: -0.08, ry: -0.8, rz: 0.22 }, // Right Secondary Spire
    { x: 0.22, z: 0.26, h: 1.35, r: 0.18, rx: 0.22, ry: 0.6, rz: 0.15 }, // Front Right Outcrop
    { x: -0.28, z: 0.22, h: 1.2, r: 0.17, rx: 0.25, ry: -0.5, rz: -0.2 }, // Front Left Outcrop
    { x: 0.0, z: -0.32, h: 1.45, r: 0.19, rx: -0.22, ry: 2.1, rz: 0.05 }, // Rear Outcrop
    { x: -0.42, z: 0.0, h: 0.85, r: 0.14, rx: 0.05, ry: -1.2, rz: -0.35 }, // Low Outer Buttress
    { x: 0.44, z: 0.08, h: 0.95, r: 0.15, rx: 0.08, ry: 1.4, rz: 0.38 }, // Low Outer Buttress
  ];

  shardConfigs.forEach((sc, i) => {
    // Sharp faceted polygonal cone/pyramid geometry
    const shardGeom = new THREE.ConeGeometry(sc.r, sc.h, 5);
    shardGeom.translate(0, sc.h / 2, 0);

    const shardMesh = new THREE.Mesh(shardGeom, crystalMaterial);
    shardMesh.position.set(sc.x, 0.02, sc.z);
    shardMesh.rotation.set(sc.rx, sc.ry, sc.rz);
    shardMesh.castShadow = true;
    shardMesh.receiveShadow = true;
    group.add(shardMesh);
    crystalMeshes.push(shardMesh);

    // Glowing Amethyst Energy Vein / Core Inset on largest shards
    if (i < 4) {
      const veinGeom = new THREE.ConeGeometry(sc.r * 0.45, sc.h * 0.75, 4);
      veinGeom.translate(0, (sc.h * 0.75) / 2, 0);
      const veinMesh = new THREE.Mesh(veinGeom, glowingVeinMaterial);
      veinMesh.position.set(sc.x * 0.9, 0.04, sc.z * 0.9);
      veinMesh.rotation.set(sc.rx, sc.ry, sc.rz);
      group.add(veinMesh);
      crystalMeshes.push(veinMesh);
    }
  });

  // 4. Levitating Floating Debris Fragments orbiting the base
  const debrisOffsets = [
    { x: -0.55, y: 0.35, z: 0.45, s: 0.09, rot: [0.4, 0.6, 0.2] },
    { x: 0.62, y: 0.42, z: -0.35, s: 0.08, rot: [-0.3, 1.2, 0.5] },
    { x: -0.48, y: 0.28, z: -0.52, s: 0.07, rot: [0.8, -0.4, 0.3] },
    { x: 0.58, y: 0.52, z: 0.42, s: 0.085, rot: [-0.5, -0.8, 0.6] },
  ];

  debrisOffsets.forEach((deb) => {
    const debGeom = new THREE.OctahedronGeometry(deb.s, 0);
    const debMesh = new THREE.Mesh(debGeom, crystalMaterial);
    debMesh.position.set(deb.x, deb.y, deb.z);
    debMesh.rotation.set(deb.rot[0], deb.rot[1], deb.rot[2]);
    debMesh.castShadow = true;
    group.add(debMesh);
    floatingShards.push(debMesh);
  });

  // 5. Core Point Glow Light (Smoky Slate Quartz)
  const coreLight = new THREE.PointLight(0x94a3b8, 0.9, 3.2);
  coreLight.position.set(0, 0.9, 0);
  group.add(coreLight);




  return {
    group,
    baseY: 0,
    floatingShards,
    coreLight,
    crystalMeshes,
    glowRing,
  };
}

/**
 * Manages placement and lifecycle of crystal terrain obstacles across the hex arena
 */
export const FIXED_CRYSTAL_SHARDS: { row: number; col: number }[] = [
  // 1. P1 Base Fortification Shards (5)
  { row: 12, col: 2 },
  { row: 11, col: 3 },
  { row: 9, col: 1 },
  { row: 7, col: 0 },
  { row: 5, col: 1 },

  // 2. P2 Base Fortification Shards (5)
  { row: 0, col: 15 },
  { row: 1, col: 12 },
  { row: 3, col: 14 },
  { row: 5, col: 14 },
  { row: 7, col: 16 },

  // 3. NW Mega-Shard Bastion [▲▲▲] (3)
  { row: 2, col: 5 },
  { row: 2, col: 6 },
  { row: 3, col: 5 },

  // 4. SE Mega-Shard Bastion [▼▼▼] (3)
  { row: 10, col: 12 },
  { row: 10, col: 11 },
  { row: 9, col: 12 },

  // 5. West Rampart [❚❚] (2)
  { row: 5, col: 6 },
  { row: 6, col: 6 },

  // 6. East Rampart [❚❚] (2)
  { row: 7, col: 11 },
  { row: 6, col: 11 },

  // 7. Midfield Tactical Single Shards ◆ (6)
  { row: 1, col: 8 },
  { row: 4, col: 8 },
  { row: 5, col: 10 },
  { row: 11, col: 9 },
  { row: 8, col: 9 },
  { row: 7, col: 7 }
];

/**
 * Manages placement and lifecycle of crystal terrain obstacles across the hex arena
 */
export function buildObstacleSystem(
  validTilePositions: { x: number; z: number; row?: number; col?: number }[],
  _initialCount = 26,
  baseElevation = 0.8
): ObstacleSystem {
  const obstaclesGroup = new THREE.Group();
  obstaclesGroup.name = 'CrystalObstacles_Group';

  const instances: CrystalObstacleInstance[] = [];
  const occupiedPositions: { x: number; z: number }[] = [];

  const placeObstacles = (positions: { x: number; z: number; row?: number; col?: number }[]) => {
    while (obstaclesGroup.children.length > 0) {
      obstaclesGroup.remove(obstaclesGroup.children[0]);
    }
    instances.length = 0;
    occupiedPositions.length = 0;

    FIXED_CRYSTAL_SHARDS.forEach((target) => {
      const tile = positions.find((p) => p.row === target.row && p.col === target.col);
      if (tile) {
        const obstacle = createCrystalObstacleCluster();
        obstacle.baseY = baseElevation;
        obstacle.group.position.set(tile.x, baseElevation, tile.z);
        obstacle.group.rotation.y = ((target.row * 2 + target.col) % 6 * Math.PI) / 3;
        obstacle.group.scale.set(0.95, 0.95, 0.95);

        obstaclesGroup.add(obstacle.group);
        instances.push(obstacle);
        occupiedPositions.push({ x: tile.x, z: tile.z });
      }
    });
  };

  placeObstacles(validTilePositions);


  const updateAnimation = (time: number) => {
    instances.forEach((inst, idx) => {
      inst.floatingShards.forEach((shard, sIdx) => {
        const offset = idx * 0.8 + sIdx * 1.5;
        shard.position.y += Math.sin(time * 2.2 + offset) * 0.0018;
        shard.rotation.x += 0.008;
        shard.rotation.y += 0.012;
      });

      if (inst.coreLight) {
        inst.coreLight.intensity = 1.4 + 0.6 * Math.sin(time * 2.8 + idx);
      }
    });
  };

  const updateExplode = (progress: number) => {
    instances.forEach((inst) => {
      inst.group.position.y = inst.baseY + progress * 3.8;
    });
  };

  const randomizePositions = (positions: { x: number; z: number }[], count = initialCount) => {
    placeObstacles(positions, count);
  };

  const dispose = () => {
    while (obstaclesGroup.children.length > 0) {
      const child = obstaclesGroup.children[0] as THREE.Mesh;
      if (child.geometry) child.geometry.dispose();
      obstaclesGroup.remove(child);
    }
    instances.length = 0;
    occupiedPositions.length = 0;
  };

  return {
    obstaclesGroup,
    instances,
    occupiedPositions,
    updateAnimation,
    updateExplode,
    randomizePositions,
    dispose,
  };
}
