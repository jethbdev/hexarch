import * as THREE from 'three';

export interface GravityVortexInstance {
  group: THREE.Group;
  baseY: number;
  spirals: THREE.Mesh[];
  orbitingDiamonds: THREE.Mesh[];
  orbitingShards: THREE.Mesh[];
  distortionRing: THREE.Mesh;
  coreLight?: THREE.PointLight;
}

export interface VortexHazardSystem {
  vortexGroup: THREE.Group;
  instances: GravityVortexInstance[];
  occupiedPositions: { x: number; z: number }[];
  updateAnimation: (time: number) => void;
  updateExplode: (progress: number) => void;
  randomizePositions: (
    validPositions: { x: number; z: number }[],
    obstaclePositions: { x: number; z: number }[],
    count?: number
  ) => void;
  dispose: () => void;
}

/**
 * Creates a single 3D Swirling Gravity-Anomaly / Energy Vortex Area Hazard
 * Features:
 * - Vertical spiraling column of twisting cyan-teal energy ribbons
 * - Orbiting diamond particles and crystalline debris shards at varying heights
 * - Base distortion glow ring matching 1 hex tile footprint
 * - Central glowing teal energy core light
 */
export function createGravityVortexHazard(): GravityVortexInstance {
  const group = new THREE.Group();
  group.name = 'GravityVortexHazard';

  // 1. Materials
  const energyRibbonMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#00f0ff'),
    emissive: new THREE.Color('#00e5ff'),
    emissiveIntensity: 3.5,
    transparent: true,
    opacity: 0.82,
    roughness: 0.1,
    metalness: 0.2,
    side: THREE.DoubleSide,
  });

  const innerCoreMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#38bdf8'),
    emissive: new THREE.Color('#38bdf8'),
    emissiveIntensity: 4.2,
    transparent: true,
    opacity: 0.9,
    roughness: 0.05,
    side: THREE.DoubleSide,
  });

  const diamondMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#e0f2fe'),
    emissive: new THREE.Color('#00f0ff'),
    emissiveIntensity: 3.8,
    metalness: 0.3,
    roughness: 0.05,
  });

  const shardMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#162032'),
    emissive: new THREE.Color('#032034'),
    emissiveIntensity: 0.6,
    metalness: 0.85,
    roughness: 0.2,
    flatShading: true,
  });

  const ringMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#00f0ff'),
    emissive: new THREE.Color('#00f0ff'),
    emissiveIntensity: 2.8,
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide,
  });

  const spirals: THREE.Mesh[] = [];
  const orbitingDiamonds: THREE.Mesh[] = [];
  const orbitingShards: THREE.Mesh[] = [];

  // 2. Base Ground Distortion-Glow Ring (Area of Effect, 1 Hex Footprint)
  const ringGeom = new THREE.RingGeometry(0.72, 0.84, 6);
  ringGeom.rotateX(-Math.PI / 2);
  const distortionRing = new THREE.Mesh(ringGeom, ringMaterial);
  distortionRing.position.y = 0.03;
  group.add(distortionRing);

  // Inner Accent Ring
  const innerRingGeom = new THREE.RingGeometry(0.35, 0.42, 6);
  innerRingGeom.rotateX(-Math.PI / 2);
  const innerRing = new THREE.Mesh(innerRingGeom, ringMaterial);
  innerRing.position.y = 0.04;
  group.add(innerRing);

  // 3. Vertical Twisting Spiraling Column of Energy Ribbons (3 Intertwined Helices)
  const helixCount = 3;
  for (let h = 0; h < helixCount; h++) {
    const points: THREE.Vector3[] = [];
    const height = 2.8;
    const turns = 2.2;
    const segments = 45;
    const phaseOffset = (h * (Math.PI * 2)) / helixCount;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const angle = t * turns * Math.PI * 2 + phaseOffset;
      const radius = 0.12 + Math.pow(t, 1.4) * 0.72;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = t * height + 0.05;
      points.push(new THREE.Vector3(x, y, z));
    }

    const curve = new THREE.CatmullRomCurve3(points);
    const tubeGeom = new THREE.TubeGeometry(curve, 45, 0.045 + h * 0.01, 6, false);
    const tubeMesh = new THREE.Mesh(tubeGeom, h === 0 ? innerCoreMaterial : energyRibbonMaterial);
    group.add(tubeMesh);
    spirals.push(tubeMesh);
  }

  // Flared Funnel Inverted Energy Cone Core
  const coneGeom = new THREE.CylinderGeometry(0.68, 0.08, 2.4, 8, 1, true);
  coneGeom.translate(0, 1.25, 0);
  const coneMesh = new THREE.Mesh(coneGeom, energyRibbonMaterial);
  group.add(coneMesh);
  spirals.push(coneMesh);

  // 4. Orbiting Glowing Diamond-Shaped Energy Particles
  const diamondCount = 7;
  for (let d = 0; d < diamondCount; d++) {
    const dGeom = new THREE.OctahedronGeometry(0.065 + (d % 3) * 0.02, 0);
    dGeom.scale(0.8, 1.5, 0.8);
    const dMesh = new THREE.Mesh(dGeom, diamondMaterial);
    const heightRatio = (d + 0.5) / diamondCount;
    const orbitRadius = 0.25 + heightRatio * 0.58;
    const angle = (d * (Math.PI * 2)) / diamondCount;

    dMesh.position.set(
      Math.cos(angle) * orbitRadius,
      0.35 + heightRatio * 2.1,
      Math.sin(angle) * orbitRadius
    );
    dMesh.userData = {
      baseAngle: angle,
      radius: orbitRadius,
      height: 0.35 + heightRatio * 2.1,
      speed: 2.2 + (d % 3) * 0.6,
    };
    group.add(dMesh);
    orbitingDiamonds.push(dMesh);
  }

  // 5. Orbiting Angular Dark Crystalline Debris Fragments
  const shardCount = 5;
  for (let s = 0; s < shardCount; s++) {
    const sGeom = new THREE.ConeGeometry(0.08, 0.22, 4);
    const sMesh = new THREE.Mesh(sGeom, shardMaterial);
    const heightRatio = (s + 0.8) / shardCount;
    const orbitRadius = 0.38 + heightRatio * 0.52;
    const angle = (s * (Math.PI * 2)) / shardCount + 0.5;

    sMesh.position.set(
      Math.cos(angle) * orbitRadius,
      0.4 + heightRatio * 2.0,
      Math.sin(angle) * orbitRadius
    );
    sMesh.userData = {
      baseAngle: angle,
      radius: orbitRadius,
      height: 0.4 + heightRatio * 2.0,
      speed: -(1.8 + (s % 2) * 0.5),
    };
    sMesh.castShadow = true;
    group.add(sMesh);
    orbitingShards.push(sMesh);
  }

  // 6. Central Cyan Point Light
  const coreLight = new THREE.PointLight(0x00f0ff, 2.2, 4.2);
  coreLight.position.set(0, 1.4, 0);
  group.add(coreLight);

  return {
    group,
    baseY: 0,
    spirals,
    orbitingDiamonds,
    orbitingShards,
    distortionRing,
    coreLight,
  };
}

/**
 * Fixed deterministic 1:1 energy vortex coordinates matching docs/game-manual.md
 */
export const FIXED_ENERGY_VORTICES: { row: number; col: number }[] = [
  { row: 3, col: 8 },
  { row: 5, col: 4 },
  { row: 9, col: 9 },
  { row: 7, col: 13 }
];



/**
 * Manages placement and animation lifecycle of gravity vortex hazards across the hex arena.
 */
export function buildVortexHazardSystem(
  validTilePositions: { x: number; z: number; row?: number; col?: number }[],
  _occupiedObstaclePositions: { x: number; z: number }[] = [],
  _initialCount = 4,
  baseElevation = 0.8
): VortexHazardSystem {
  const vortexGroup = new THREE.Group();
  vortexGroup.name = 'GravityVortexHazards_Group';

  const instances: GravityVortexInstance[] = [];
  const occupiedPositions: { x: number; z: number }[] = [];

  const placeVortices = (allPositions: { x: number; z: number; row?: number; col?: number }[]) => {
    while (vortexGroup.children.length > 0) {
      vortexGroup.remove(vortexGroup.children[0]);
    }
    instances.length = 0;
    occupiedPositions.length = 0;

    FIXED_ENERGY_VORTICES.forEach((target) => {
      const tile = allPositions.find((p) => p.row === target.row && p.col === target.col);
      if (tile) {
        const vortex = createGravityVortexHazard();
        vortex.baseY = baseElevation;
        vortex.group.position.set(tile.x, baseElevation, tile.z);
        vortex.group.scale.set(0.92, 0.92, 0.92);

        vortexGroup.add(vortex.group);
        instances.push(vortex);
        occupiedPositions.push({ x: tile.x, z: tile.z });
      }
    });
  };

  placeVortices(validTilePositions);


  const updateAnimation = (time: number) => {
    instances.forEach((inst, vIdx) => {
      inst.spirals.forEach((spiral, sIdx) => {
        spiral.rotation.y = time * (3.8 + sIdx * 0.8) + vIdx;
      });

      if (inst.distortionRing) {
        inst.distortionRing.rotation.z = time * 0.6;
        const ringPulse = 1.0 + 0.08 * Math.sin(time * 3.2 + vIdx);
        inst.distortionRing.scale.set(ringPulse, ringPulse, 1);
      }

      inst.orbitingDiamonds.forEach((diamond) => {
        const u = diamond.userData;
        const curAngle = u.baseAngle + time * u.speed;
        diamond.position.x = Math.cos(curAngle) * u.radius;
        diamond.position.z = Math.sin(curAngle) * u.radius;
        diamond.position.y = u.height + Math.sin(time * 4.0 + curAngle) * 0.08;
        diamond.rotation.x += 0.04;
        diamond.rotation.y += 0.06;
      });

      inst.orbitingShards.forEach((shard) => {
        const u = shard.userData;
        const curAngle = u.baseAngle + time * u.speed;
        shard.position.x = Math.cos(curAngle) * u.radius;
        shard.position.z = Math.sin(curAngle) * u.radius;
        shard.position.y = u.height + Math.sin(time * 3.0 + curAngle) * 0.06;
        shard.rotation.x += 0.02;
        shard.rotation.z += 0.03;
      });

      if (inst.coreLight) {
        inst.coreLight.intensity = 1.8 + 0.8 * Math.sin(time * 3.5 + vIdx);
      }
    });
  };

  const updateExplode = (progress: number) => {
    instances.forEach((inst) => {
      inst.group.position.y = inst.baseY + progress * 3.8;
    });
  };

  const randomizePositions = (
    validPositions: { x: number; z: number }[],
    obstaclePositions: { x: number; z: number }[],
    count = initialCount
  ) => {
    placeVortices(validPositions, obstaclePositions, count);
  };

  const dispose = () => {
    while (vortexGroup.children.length > 0) {
      const child = vortexGroup.children[0] as THREE.Mesh;
      if (child.geometry) child.geometry.dispose();
      vortexGroup.remove(child);
    }
    instances.length = 0;
    occupiedPositions.length = 0;
  };

  return {
    vortexGroup,
    instances,
    occupiedPositions,
    updateAnimation,
    updateExplode,
    randomizePositions,
    dispose,
  };
}
