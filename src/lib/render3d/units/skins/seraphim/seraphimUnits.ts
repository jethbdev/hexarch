import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../../utils/animeCelShader';
import { buildGenesisSeraphim } from './genesisSeraphim';

export { buildGenesisSeraphim };

export interface SeraphimModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

function createSeraphimKit() {
  const materials: THREE.Material[] = [];

  const matPorcelainWhite = createAnimeCelMaterial({ color: 0xf8fafc, roughness: 0.12, metalness: 0.05 });
  materials.push(matPorcelainWhite);

  const matImperialGold = createAnimeCelMaterial({ color: 0xf59e0b, roughness: 0.15, metalness: 0.95 });
  materials.push(matImperialGold);

  const matCelestialNavy = createAnimeCelMaterial({ color: 0x0f172a, roughness: 0.28, metalness: 0.55 });
  materials.push(matCelestialNavy);

  const matPlatinumChrome = createAnimeCelMaterial({ color: 0xe2e8f0, roughness: 0.06, metalness: 0.98 });
  materials.push(matPlatinumChrome);

  const matBurnishedBronze = createAnimeCelMaterial({ color: 0xd97706, roughness: 0.2, metalness: 0.85 });
  materials.push(matBurnishedBronze);

  const matTurquoisePlasma = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    emissive: 0x2dd4bf,
    emissiveIntensity: 4.8,
    roughness: 0.15,
    metalness: 0.1,
  });
  materials.push(matTurquoisePlasma);

  const matPlasmaPad = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    emissive: 0x14b8a6,
    emissiveIntensity: 4.2,
    roughness: 0.08,
    transparent: true,
    opacity: 0.88,
  });
  materials.push(matPlasmaPad);

  const matAquamarineCore = new THREE.MeshPhysicalMaterial({
    color: 0x2dd4bf,
    emissive: 0x0d9488,
    emissiveIntensity: 4.8,
    roughness: 0.02,
    metalness: 0.05,
    transmission: 0.72,
    thickness: 1.3,
    ior: 1.92,
    transparent: true,
    opacity: 0.96,
  });
  materials.push(matAquamarineCore);

  const addPart = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, addOutline = true) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    if (addOutline) {
      const outline = createOutlineMesh(geometry, 0.02, 0x041322);
      mesh.add(outline);
    }
    return mesh;
  };

  return {
    materials,
    matPorcelainWhite,
    matImperialGold,
    matCelestialNavy,
    matPlatinumChrome,
    matBurnishedBronze,
    matTurquoisePlasma,
    matPlasmaPad,
    matAquamarineCore,
    addPart,
  };
}

// =========================================================================
// 01. VANGUARD (Seraph Vanguard Flagship)
// =========================================================================
export const buildSeraphimVanguard = buildGenesisSeraphim;

// =========================================================================
// 02. BREAKER (Cathedral Particle Siege Engine)
// =========================================================================
export function buildSeraphimBreaker(): SeraphimModelInstance {
  const kit = createSeraphimKit();
  const root = new THREE.Group();
  root.name = 'seraphim_breaker_cathedral_siege';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.65;
  root.add(hoverRig);

  // Gothic Winged Altar Baseplate (Porcelain White with Gold Filigree)
  const altarShape = new THREE.Shape();
  altarShape.moveTo(0, 1.8);
  altarShape.lineTo(1.4, 1.2);
  altarShape.lineTo(1.8, -0.4);
  altarShape.lineTo(1.3, -1.6);
  altarShape.lineTo(-1.3, -1.6);
  altarShape.lineTo(-1.8, -0.4);
  altarShape.lineTo(-1.4, 1.2);
  altarShape.closePath();

  const altarGeo = new THREE.ExtrudeGeometry(altarShape, { depth: 0.65, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 });
  altarGeo.rotateX(-Math.PI / 2);
  kit.addPart(hoverRig, altarGeo, kit.matPorcelainWhite, true);

  // 4 Soaring Gothic Flying Buttress Pillars in Imperial Gold
  for (let b = 0; b < 4; b++) {
    const angle = (b / 4) * Math.PI * 2 + Math.PI / 4;
    const buttress = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.8, 0.45), kit.matImperialGold);
    buttress.position.set(Math.cos(angle) * 1.5, 0.9, Math.sin(angle) * 1.5);
    buttress.rotation.y = -angle;
    buttress.rotation.z = Math.cos(angle) * 0.15;
    hoverRig.add(buttress);
  }

  // Stained-Glass Crystal Condenser Well (Elevated)
  const wellGeo = new THREE.CylinderGeometry(0.9, 1.1, 0.4, 12);
  wellGeo.translate(0, 0.7, -0.3);
  kit.addPart(hoverRig, wellGeo, kit.matCelestialNavy, true);

  // Giant Floating Aquamarine Diamond Heart
  const heartMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), kit.matAquamarineCore);
  heartMesh.position.set(0, 1.15, -0.3);
  hoverRig.add(heartMesh);

  // Heavy Cantilevered Twin Holy Siege Howitzers (l = 4.2m)
  const cannonGantry = new THREE.Group();
  cannonGantry.position.set(0, 0.75, 0.2);
  hoverRig.add(cannonGantry);

  [-0.6, 0.6].forEach((cx) => {
    const breechGeo = new THREE.BoxGeometry(0.42, 0.48, 1.2);
    breechGeo.translate(cx, 0.25, 0.3);
    kit.addPart(cannonGantry, breechGeo, kit.matImperialGold, true);

    const barrelGeo = new THREE.CylinderGeometry(0.16, 0.2, 3.8, 12);
    barrelGeo.rotateX(Math.PI / 2);
    barrelGeo.translate(cx, 0.25, 2.3);
    kit.addPart(cannonGantry, barrelGeo, kit.matPorcelainWhite, true);

    // 4 Floating Stator Halo Rings per Barrel
    [1.2, 2.0, 2.8, 3.6].forEach((rz) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.03, 6, 16), kit.matImperialGold);
      ring.position.set(cx, 0.25, rz);
      cannonGantry.add(ring);
    });

    const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.48, 0.6), kit.matPlatinumChrome);
    muzzle.position.set(cx, 0.25, 4.3);
    cannonGantry.add(muzzle);
  });

  // Rotating Celestial Halo Drive Ring above condenser
  const halo = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.04, 8, 32), kit.matImperialGold);
  halo.rotation.x = Math.PI / 2;
  halo.position.set(0, 1.9, -0.3);
  hoverRig.add(halo);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.65 + Math.sin(time * 2.5) * 0.03;
    halo.rotation.y = time * 1.4 * currentFlux;
    heartMesh.rotation.y = time * 0.8;
    cannonGantry.rotation.x = -0.1 + Math.sin(time * 1.8) * 0.04;
    kit.matAquamarineCore.emissiveIntensity = 4.8 * (1.0 + Math.sin(time * 4.0) * 0.25 * currentFlux);
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 03. MARKSMAN (Ophanim Starlight Long-Lance)
// =========================================================================
export function buildSeraphimMarksman(): SeraphimModelInstance {
  const kit = createSeraphimKit();
  const root = new THREE.Group();
  root.name = 'seraphim_marksman_ophanim';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.7;
  root.add(hoverRig);

  // Slender Needle Angel Fuselage
  const hullShape = new THREE.Shape();
  hullShape.moveTo(0, 2.8);
  hullShape.lineTo(0.55, 0.6);
  hullShape.lineTo(0.8, -1.8);
  hullShape.lineTo(-0.8, -1.8);
  hullShape.lineTo(-0.55, 0.6);
  hullShape.closePath();

  const hullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.45, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
  hullGeo.rotateX(-Math.PI / 2);
  kit.addPart(hoverRig, hullGeo, kit.matPorcelainWhite, true);

  // 2 Sweeping Feathered Solar Sail Wings
  [-1.6, 1.6].forEach((wx) => {
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.quadraticCurveTo(0.6, 1.2, 1.4, 2.4);
    wingShape.lineTo(1.2, 2.4);
    wingShape.quadraticCurveTo(0.3, 1.0, 0, 0);
    wingShape.closePath();

    const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 });
    wingGeo.rotateX(Math.PI / 2);
    wingGeo.rotateZ(wx > 0 ? -Math.PI / 4 : Math.PI / 4);
    wingGeo.translate(wx, 0.35, -0.4);
    kit.addPart(hoverRig, wingGeo, kit.matImperialGold, true);
  });

  // Long 4.8m Fluted Starlight Long-Lance
  const lanceGeo = new THREE.CylinderGeometry(0.07, 0.12, 4.8, 10);
  lanceGeo.rotateX(Math.PI / 2);
  lanceGeo.translate(0, 0.35, 2.6);
  kit.addPart(hoverRig, lanceGeo, kit.matPorcelainWhite, true);

  // 3 Concentric Gyroscopic Astrolabe Rings around the Lance
  const rings: THREE.Mesh[] = [];
  [1.4, 2.2, 3.0].forEach((rz, idx) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28 + idx * 0.05, 0.02, 6, 20), kit.matImperialGold);
    ring.position.set(0, 0.35, rz);
    hoverRig.add(ring);
    rings.push(ring);
  });

  // Prismatic Aquamarine Core
  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.4, 0), kit.matAquamarineCore);
  coreMesh.position.set(0, 0.45, -0.6);
  hoverRig.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.7 + Math.sin(time * 3.0) * 0.035;
    rings.forEach((r, i) => {
      r.rotation.z = time * (i % 2 === 0 ? 2.2 : -2.2) * currentFlux;
      r.rotation.x = Math.sin(time * 1.5 + i) * 0.2;
    });
    kit.matAquamarineCore.emissiveIntensity = 4.8 * (1.0 + Math.sin(time * 4.2) * 0.25 * currentFlux);
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 04. SCOUT (Cherub Swift-Wing Interceptor)
// =========================================================================
export function buildSeraphimScout(): SeraphimModelInstance {
  const kit = createSeraphimKit();
  const root = new THREE.Group();
  root.name = 'seraphim_scout_cherub';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.6;
  root.add(hoverRig);

  // Aerodynamic Bird-of-Prey Holy Visor Fuselage
  const noseGeo = new THREE.ConeGeometry(0.85, 2.8, 6);
  noseGeo.rotateX(Math.PI / 2);
  noseGeo.translate(0, 0, 0.6);
  kit.addPart(hoverRig, noseGeo, kit.matPorcelainWhite, true);

  // Quad-Feather Swept Delta Wings in Gold
  [-1.4, 1.4].forEach((wx) => {
    for (let f = 0; f < 2; f++) {
      const feather = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.05, 1.6 - f * 0.3), kit.matImperialGold);
      feather.position.set(wx * (1.0 + f * 0.35), 0.15, -0.2 - f * 0.4);
      feather.rotation.y = wx > 0 ? -0.45 : 0.45;
      feather.rotation.z = wx > 0 ? 0.15 : -0.15;
      hoverRig.add(feather);
    }
  });

  // Central Vortex Halo Ring Intake
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.03, 8, 24), kit.matTurquoisePlasma);
  halo.rotation.x = Math.PI / 2;
  halo.position.set(0, 0.4, -0.8);
  hoverRig.add(halo);

  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.35, 0), kit.matAquamarineCore);
  coreMesh.position.set(0, 0.35, 0);
  hoverRig.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.6 + Math.sin(time * 4.2) * 0.04;
    hoverRig.rotation.z = Math.sin(time * 2.8) * 0.06;
    halo.rotation.y = time * 3.0;
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 05. PHANTOM (Astral Seraph Cloaked Wraith)
// =========================================================================
export function buildSeraphimPhantom(): SeraphimModelInstance {
  const kit = createSeraphimKit();
  const root = new THREE.Group();
  root.name = 'seraphim_phantom_astral';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.65;
  root.add(hoverRig);

  // Faceted Prism Diamond Hull
  const hullGeo = new THREE.OctahedronGeometry(1.3, 0);
  hullGeo.scale(1.4, 0.45, 1.9);
  kit.addPart(hoverRig, hullGeo, kit.matPorcelainWhite, true);

  // 4 Swept Razor Wingtips folding into stealth cocoon
  const wingGroup = new THREE.Group();
  hoverRig.add(wingGroup);

  [-1.6, 1.6].forEach((wx) => {
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.8, 4), kit.matImperialGold);
    tip.rotation.x = Math.PI / 2;
    tip.position.set(wx, 0.05, 0);
    wingGroup.add(tip);
  });

  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), kit.matAquamarineCore);
  coreMesh.position.set(0, 0.35, 0);
  hoverRig.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.65 + Math.sin(time * 3.2) * 0.03;
    wingGroup.rotation.y = Math.sin(time * 1.5) * 0.08;
    kit.matTurquoisePlasma.emissiveIntensity = 4.8 + Math.sin(time * 6.0) * 1.2 * currentFlux;
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 06. JAMMER (Holy Sanctuary Resonance Dome)
// =========================================================================
export function buildSeraphimJammer(): SeraphimModelInstance {
  const kit = createSeraphimKit();
  const root = new THREE.Group();
  root.name = 'seraphim_jammer_sanctuary';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.6;
  root.add(hoverRig);

  // 3-Tiered Tiered Pagoda / Cathedral Dome in Porcelain White
  [1.6, 1.2, 0.8].forEach((r, i) => {
    const tierGeo = new THREE.CylinderGeometry(r * 0.75, r, 0.28, 12);
    tierGeo.translate(0, 0.15 + i * 0.28, 0);
    kit.addPart(hoverRig, tierGeo, kit.matPorcelainWhite, true);
  });

  // 8 Floating Golden Prayer Bells / Resonance Emitters
  const bells: THREE.Group[] = [];
  for (let b = 0; b < 8; b++) {
    const angle = (b / 8) * Math.PI * 2;
    const bellGroup = new THREE.Group();
    bellGroup.position.set(Math.cos(angle) * 1.9, 0.35, Math.sin(angle) * 1.9);
    hoverRig.add(bellGroup);
    bells.push(bellGroup);

    const bMesh = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.35, 6), kit.matImperialGold);
    bellGroup.add(bMesh);
    const bHalo = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.015, 6, 12), kit.matTurquoisePlasma);
    bellGroup.add(bHalo);
  }

  // Harmonic Tuning Spire Crystal
  const spireMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.5, 0), kit.matAquamarineCore);
  spireMesh.position.set(0, 1.25, 0);
  hoverRig.add(spireMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.6 + Math.sin(time * 2.8) * 0.025;
    bells.forEach((bell, idx) => {
      bell.position.y = 0.35 + Math.sin(time * 3.5 + idx) * 0.06;
      bell.rotation.y = time * 2.0;
    });
    kit.matAquamarineCore.emissiveIntensity = 4.8 * (1.0 + Math.sin(time * 4.0) * 0.25 * currentFlux);
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 07. MEDIC (Seraphic Healer Sanctifier)
// =========================================================================
export function buildSeraphimMedic(): SeraphimModelInstance {
  const kit = createSeraphimKit();
  const root = new THREE.Group();
  root.name = 'seraphim_medic_healer';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.7;
  root.add(hoverRig);

  // Symmetrical Greek Cross Floating Chassis
  const crossX = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.45, 0.8), kit.matPorcelainWhite);
  const crossZ = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.45, 2.4), kit.matPorcelainWhite);
  kit.addPart(hoverRig, crossX.geometry, kit.matPorcelainWhite, true);
  kit.addPart(hoverRig, crossZ.geometry, kit.matPorcelainWhite, true);

  // 4 Rotating Angel Wing Nacelles with Turquoise Nanite Dispersers
  const nacelles: THREE.Group[] = [];
  for (let n = 0; n < 4; n++) {
    const angle = (n / 4) * Math.PI * 2;
    const nGroup = new THREE.Group();
    nGroup.position.set(Math.cos(angle) * 1.5, 0.2, Math.sin(angle) * 1.5);
    hoverRig.add(nGroup);
    nacelles.push(nGroup);

    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.15, 0.8), kit.matImperialGold);
    nGroup.add(wing);
    const emitter = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 10), kit.matTurquoisePlasma);
    emitter.position.y = -0.12;
    nGroup.add(emitter);
  }

  // Central Benevolent Aquamarine Orb
  const orbMesh = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 16), kit.matAquamarineCore);
  orbMesh.position.y = 0.65;
  hoverRig.add(orbMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.7 + Math.sin(time * 3.0) * 0.035;
    hoverRig.rotation.y = time * 0.5;
    nacelles.forEach((n) => { n.rotation.z = Math.sin(time * 3.0) * 0.15; });
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 08. SENTINEL (Aegis Archangel Bastion Citadel)
// =========================================================================
export function buildSeraphimSentinel(): SeraphimModelInstance {
  const kit = createSeraphimKit();
  const root = new THREE.Group();
  root.name = 'seraphim_sentinel_archangel';
  const baseGroup = new THREE.Group();
  baseGroup.position.y = 0.45;
  root.add(baseGroup);

  // Towering 4-Pillar Gothic Dais Base
  const baseGeo = new THREE.CylinderGeometry(2.1, 2.4, 0.7, 8);
  kit.addPart(baseGroup, baseGeo, kit.matPorcelainWhite, true);

  for (let p = 0; p < 4; p++) {
    const angle = (p / 4) * Math.PI * 2 + Math.PI / 4;
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.8, 0.35), kit.matImperialGold);
    pillar.position.set(Math.cos(angle) * 1.8, 0.9, Math.sin(angle) * 1.8);
    baseGroup.add(pillar);
  }

  // 360° Elevated Archangel Turret with Quad Fluted Railguns
  const turretGroup = new THREE.Group();
  turretGroup.position.set(0, 1.0, 0);
  baseGroup.add(turretGroup);

  const turretGeo = new THREE.CylinderGeometry(1.2, 1.4, 0.6, 8);
  kit.addPart(turretGroup, turretGeo, kit.matImperialGold, true);

  // Quad Railguns
  [-0.45, 0.45].forEach((cx) => {
    [-0.15, 0.15].forEach((cy) => {
      const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 3.6, 8), kit.matPorcelainWhite);
      gun.rotateX(Math.PI / 2);
      gun.position.set(cx, 0.25 + cy, 1.6);
      turretGroup.add(gun);
    });
  });

  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.5, 0), kit.matAquamarineCore);
  coreMesh.position.set(0, 0.85, 0);
  turretGroup.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    turretGroup.rotation.y = Math.sin(time * 0.5) * 0.7;
    kit.matAquamarineCore.emissiveIntensity = 4.8 * (1.0 + Math.sin(time * 3.5) * 0.25 * currentFlux);
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 09. VINDICATOR (Holy Crusader Kinetic Ram)
// =========================================================================
export function buildSeraphimVindicator(): SeraphimModelInstance {
  const kit = createSeraphimKit();
  const root = new THREE.Group();
  root.name = 'seraphim_vindicator_crusader_ram';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.65;
  root.add(hoverRig);

  // Wedge-Shaped Winged Juggernaut Hull
  const hullGeo = new THREE.BoxGeometry(2.6, 0.95, 3.6);
  kit.addPart(hoverRig, hullGeo, kit.matPorcelainWhite, true);

  // Colossal Gold-Tipped Lance of Longinus Pile-Driver (z = +4.6m)
  const lanceGeo = new THREE.ConeGeometry(0.65, 3.2, 4);
  lanceGeo.rotateX(Math.PI / 2);
  lanceGeo.translate(0, 0.15, 3.4);
  kit.addPart(hoverRig, lanceGeo, kit.matImperialGold, true);

  // Heavy Shoulder-Mounted Thruster Wings
  [-1.6, 1.6].forEach((tx) => {
    const thruster = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.7, 2.2), kit.matImperialGold);
    thruster.position.set(tx, 0.3, -0.6);
    hoverRig.add(thruster);
  });

  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), kit.matAquamarineCore);
  coreMesh.position.set(0, 0.85, -0.4);
  hoverRig.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.65 + Math.sin(time * 2.6) * 0.035;
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 10. SKIRMISHER (Solar Valkyrie Dive Fighter)
// =========================================================================
export function buildSeraphimSkirmisher(): SeraphimModelInstance {
  const kit = createSeraphimKit();
  const root = new THREE.Group();
  root.name = 'seraphim_skirmisher_valkyrie';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.75;
  root.add(hoverRig);

  // Forward-Swept Valkyrie Needle Cockpit
  const noseGeo = new THREE.ConeGeometry(0.6, 3.8, 6);
  noseGeo.rotateX(Math.PI / 2);
  noseGeo.translate(0, 0, 0.8);
  kit.addPart(hoverRig, noseGeo, kit.matPorcelainWhite, true);

  // Forward-Swept Angel Wings with Articulated Feathers
  [-1.7, 1.7].forEach((wx) => {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.06, 2.4), kit.matImperialGold);
    wing.position.set(wx, 0.15, -0.4);
    wing.rotation.y = wx > 0 ? 0.35 : -0.35; // Forward swept!
    hoverRig.add(wing);
  });

  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.35, 0), kit.matAquamarineCore);
  coreMesh.position.set(0, 0.35, 0);
  hoverRig.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.75 + Math.sin(time * 4.5) * 0.045;
    hoverRig.rotation.z = Math.sin(time * 2.8) * 0.09;
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 11. SWARM (Archangel Cherub Carrier Mothership)
// =========================================================================
export function buildSeraphimSwarm(): SeraphimModelInstance {
  const kit = createSeraphimKit();
  const root = new THREE.Group();
  root.name = 'seraphim_swarm_cherub_hive';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.7;
  root.add(hoverRig);

  // Cathedral Hive Vessel Hull
  const hullGeo = new THREE.OctahedronGeometry(1.3, 0);
  hullGeo.scale(1.3, 0.65, 1.6);
  kit.addPart(hoverRig, hullGeo, kit.matPorcelainWhite, true);

  // 4 Micro-Seraph Cherub Drones with Wings & Halos
  const cherubs: THREE.Group[] = [];
  for (let c = 0; c < 4; c++) {
    const cGroup = new THREE.Group();
    hoverRig.add(cGroup);
    cherubs.push(cGroup);

    const cBody = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.45, 4), kit.matImperialGold);
    cBody.rotation.x = Math.PI / 2;
    cGroup.add(cBody);

    const cWing = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.02, 0.2), kit.matPorcelainWhite);
    cGroup.add(cWing);

    const cHalo = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.015, 6, 12), kit.matTurquoisePlasma);
    cGroup.add(cHalo);
  }

  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), kit.matAquamarineCore);
  coreMesh.position.set(0, 0.4, 0);
  hoverRig.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.7 + Math.sin(time * 3.0) * 0.035;
    cherubs.forEach((drone, idx) => {
      const angle = time * 2.2 + (idx / 4) * Math.PI * 2;
      drone.position.set(Math.cos(angle) * 2.3, 0.4 + Math.sin(time * 3.5 + idx) * 0.25, Math.sin(angle) * 2.3);
      drone.rotation.y = -angle;
    });
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 12. MONUMENT SPIRE (Cathedral of Infinite Light)
// =========================================================================
export function buildSeraphimSanctumSpire(): SeraphimModelInstance {
  const kit = createSeraphimKit();
  const root = new THREE.Group();
  root.name = 'seraphim_cathedral_infinite_light';
  const spireGroup = new THREE.Group();
  root.add(spireGroup);

  // Monumental Cathedral Baseplate
  const baseGeo = new THREE.CylinderGeometry(2.6, 3.0, 0.85, 8);
  kit.addPart(spireGroup, baseGeo, kit.matPorcelainWhite, true);

  // 4 Soaring Flying Buttress Towers in Gold
  for (let b = 0; b < 4; b++) {
    const bAngle = (b / 4) * Math.PI * 2;
    const buttress = new THREE.Mesh(new THREE.BoxGeometry(0.5, 4.8, 0.9), kit.matImperialGold);
    buttress.position.set(Math.cos(bAngle) * 1.8, 2.5, Math.sin(bAngle) * 1.8);
    spireGroup.add(buttress);
  }

  // Giant Radiant Aquamarine Monolith
  const diamondGeo = new THREE.OctahedronGeometry(1.3, 0);
  diamondGeo.scale(0.85, 2.4, 0.85);
  const monolith = new THREE.Mesh(diamondGeo, kit.matAquamarineCore);
  monolith.position.set(0, 3.5, 0);
  spireGroup.add(monolith);

  // Triple Concentric Golden Halos
  const halos: THREE.Mesh[] = [];
  [1.5, 2.2, 2.9].forEach((r, i) => {
    const halo = new THREE.Mesh(new THREE.TorusGeometry(r, 0.045, 8, 32), kit.matImperialGold);
    halo.position.set(0, 2.5 + i * 0.9, 0);
    spireGroup.add(halo);
    halos.push(halo);
  });

  const coreLight = new THREE.PointLight(0x2dd4bf, 6.0, 14.0);
  coreLight.position.set(0, 3.5, 0);
  spireGroup.add(coreLight);

  let currentFlux = 1.0;
  const update = (time: number) => {
    monolith.rotation.y = time * 0.8;
    monolith.position.y = 3.5 + Math.sin(time * 2.0) * 0.15;
    halos.forEach((h, idx) => {
      h.rotation.z = time * (idx % 2 === 0 ? 0.6 : -0.6);
      h.rotation.x = Math.sin(time * 1.5 + idx) * 0.15;
    });
    kit.matAquamarineCore.emissiveIntensity = 4.8 * (1.0 + Math.sin(time * 3.5) * 0.3 * currentFlux);
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}
