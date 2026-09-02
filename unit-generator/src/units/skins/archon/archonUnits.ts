import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../../utils/animeCelShader';
import { buildShadowArchon } from './shadowArchon';

export { buildShadowArchon };

export interface ArchonModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

function createArchonKit() {
  const materials: THREE.Material[] = [];

  const matCarbonSlate = createAnimeCelMaterial({ color: 0x0b0f19, roughness: 0.42, metalness: 0.7 });
  materials.push(matCarbonSlate);

  const matMidnightViolet = createAnimeCelMaterial({ color: 0x4c1d95, roughness: 0.2, metalness: 0.45 });
  materials.push(matMidnightViolet);

  const matObsidianPurple = createAnimeCelMaterial({ color: 0x3b0764, roughness: 0.25, metalness: 0.6 });
  materials.push(matObsidianPurple);

  const matGunmetalChrome = createAnimeCelMaterial({ color: 0x94a3b8, roughness: 0.08, metalness: 0.95 });
  materials.push(matGunmetalChrome);

  const matChrome = createAnimeCelMaterial({ color: 0xd1d5db, roughness: 0.06, metalness: 0.98 });
  materials.push(matChrome);

  const matNeonCrimson = new THREE.MeshStandardMaterial({
    color: 0xff1e56,
    emissive: 0xff1e56,
    emissiveIntensity: 5.0,
    roughness: 0.15,
    metalness: 0.1,
  });
  materials.push(matNeonCrimson);

  const matCrimsonPlasmaPad = new THREE.MeshStandardMaterial({
    color: 0xff1e56,
    emissive: 0xe11d48,
    emissiveIntensity: 4.5,
    roughness: 0.08,
    transparent: true,
    opacity: 0.88,
  });
  materials.push(matCrimsonPlasmaPad);

  const matBloodAmethystCore = new THREE.MeshPhysicalMaterial({
    color: 0xe11d48,
    emissive: 0x9f1239,
    emissiveIntensity: 5.2,
    roughness: 0.02,
    metalness: 0.1,
    transmission: 0.68,
    thickness: 1.4,
    ior: 1.95,
    transparent: true,
    opacity: 0.96,
  });
  materials.push(matBloodAmethystCore);

  const addPart = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, addOutline = true) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    if (addOutline) {
      const outline = createOutlineMesh(geometry, 0.02, 0x070104);
      mesh.add(outline);
    }
    return mesh;
  };

  return {
    materials,
    matCarbonSlate,
    matMidnightViolet,
    matObsidianPurple,
    matGunmetalChrome,
    matChrome,
    matNeonCrimson,
    matCrimsonPlasmaPad,
    matBloodAmethystCore,
    addPart,
  };
}

// =========================================================================
// 01. VANGUARD (Dread Sovereign Overlord Flagship)
// =========================================================================
export const buildArchonVanguard = buildShadowArchon;

// =========================================================================
// 02. BREAKER (Abyssal Crimson Behemoth Mortar)
// =========================================================================
export function buildArchonBreaker(): ArchonModelInstance {
  const kit = createArchonKit();
  const root = new THREE.Group();
  root.name = 'archon_breaker_behemoth_mortar';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.58;
  root.add(hoverRig);

  // Heavy Jagged Carapace Thorax (Matte Carbon Slate)
  const thoraxShape = new THREE.Shape();
  thoraxShape.moveTo(0, 1.8);
  thoraxShape.lineTo(1.4, 0.9);
  thoraxShape.lineTo(1.7, -0.6);
  thoraxShape.lineTo(0.8, -1.6);
  thoraxShape.lineTo(-0.8, -1.6);
  thoraxShape.lineTo(-1.7, -0.6);
  thoraxShape.lineTo(-1.4, 0.9);
  thoraxShape.closePath();

  const thoraxGeo = new THREE.ExtrudeGeometry(thoraxShape, { depth: 0.7, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 });
  thoraxGeo.rotateX(-Math.PI / 2);
  kit.addPart(hoverRig, thoraxGeo, kit.matCarbonSlate, true);

  // Dual Jagged Bone Pincer Arms
  [-1.5, 1.5].forEach((px) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, 1.6), kit.matMidnightViolet);
    arm.position.set(px, 0.1, 1.2);
    arm.rotation.y = px > 0 ? -0.4 : 0.4;
    hoverRig.add(arm);

    const claw = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.1, 4), kit.matChrome);
    claw.rotation.x = Math.PI / 2;
    claw.position.set(px * 1.1, 0.1, 2.2);
    hoverRig.add(claw);
  });

  // Colossal 6-Segment Overarching Scorpion Metasoma Tail (l = 4.6m)
  const tailGroup = new THREE.Group();
  tailGroup.position.set(0, 0.5, -1.3);
  hoverRig.add(tailGroup);

  for (let s = 0; s < 5; s++) {
    const seg = new THREE.Mesh(new THREE.BoxGeometry(0.55 - s * 0.06, 0.45 - s * 0.04, 0.8), kit.matCarbonSlate);
    seg.position.set(0, 0.5 + s * 0.55, s * 0.45);
    seg.rotation.x = 0.35 + s * 0.15;
    tailGroup.add(seg);

    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.65 - s * 0.06, 0.08, 0.2), kit.matNeonCrimson);
    rib.position.set(0, 0.7 + s * 0.55, s * 0.45);
    tailGroup.add(rib);
  }

  // Heavy Stinger Plasma Mortar Cannon at Tail Tip
  const stingerGeo = new THREE.CylinderGeometry(0.18, 0.28, 1.6, 8);
  stingerGeo.rotateX(Math.PI / 1.8);
  stingerGeo.translate(0, 3.4, 2.2);
  kit.addPart(tailGroup, stingerGeo, kit.matMidnightViolet, true);

  const stingerMuzzle = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.48, 0.55), kit.matChrome);
  stingerMuzzle.position.set(0, 3.8, 2.8);
  tailGroup.add(stingerMuzzle);

  // Core Singularity
  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.5, 0), kit.matBloodAmethystCore);
  coreMesh.position.set(0, 0.65, 0.2);
  hoverRig.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.58 + Math.sin(time * 3.0) * 0.025;
    tailGroup.rotation.x = Math.sin(time * 1.8) * 0.06;
    kit.matBloodAmethystCore.emissiveIntensity = 5.2 * (1.0 + Math.sin(time * 4.2) * 0.25 * currentFlux);
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 03. MARKSMAN (Demon-Mantis Hyper-Rail Stalker)
// =========================================================================
export function buildArchonMarksman(): ArchonModelInstance {
  const kit = createArchonKit();
  const root = new THREE.Group();
  root.name = 'archon_marksman_mantis';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.65;
  root.add(hoverRig);

  // Tall Predatory Mantis Torso
  const torsoGeo = new THREE.BoxGeometry(0.85, 1.8, 1.4);
  torsoGeo.rotateX(-Math.PI / 5);
  kit.addPart(hoverRig, torsoGeo, kit.matCarbonSlate, true);

  // Dual 2.5m Folding Razor Scythe Forearms
  [-0.95, 0.95].forEach((sx) => {
    const scythe = new THREE.Mesh(new THREE.ConeGeometry(0.14, 2.5, 4), kit.matChrome);
    scythe.position.set(sx, 0.4, 0.9);
    scythe.rotation.x = Math.PI / 1.6;
    scythe.rotation.z = sx > 0 ? -0.25 : 0.25;
    hoverRig.add(scythe);

    const glowEdge = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.2, 0.08), kit.matNeonCrimson);
    glowEdge.position.set(sx, 0.4, 0.9);
    glowEdge.rotation.x = Math.PI / 1.6;
    hoverRig.add(glowEdge);
  });

  // Overhead Spine-Mounted 4.8m Crimson Rail-Lance
  const lanceGeo = new THREE.CylinderGeometry(0.09, 0.14, 4.8, 8);
  lanceGeo.rotateX(Math.PI / 2);
  lanceGeo.translate(0, 1.2, 2.4);
  kit.addPart(hoverRig, lanceGeo, kit.matMidnightViolet, true);

  // 4 Magnetic Crimson Induction Stators
  [1.2, 2.0, 2.8, 3.6].forEach((rz) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.03, 6, 16), kit.matGunmetalChrome);
    ring.position.set(0, 1.2, rz);
    hoverRig.add(ring);

    const glowRing = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.015, 6, 16), kit.matNeonCrimson);
    glowRing.position.set(0, 1.2, rz);
    hoverRig.add(glowRing);
  });

  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), kit.matBloodAmethystCore);
  coreMesh.position.set(0, 0.25, -0.4);
  hoverRig.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.65 + Math.sin(time * 3.2) * 0.03;
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 04. SCOUT (Vortex Bat-Wing Skimmer)
// =========================================================================
export function buildArchonScout(): ArchonModelInstance {
  const kit = createArchonKit();
  const root = new THREE.Group();
  root.name = 'archon_scout_vortex';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.58;
  root.add(hoverRig);

  // Inverted Bat-Wing Stealth Fuselage
  const hullGeo = new THREE.ConeGeometry(0.9, 3.0, 5);
  hullGeo.rotateX(Math.PI / 2);
  hullGeo.translate(0, 0, 0.6);
  kit.addPart(hoverRig, hullGeo, kit.matCarbonSlate, true);

  // Jagged Bat-Wing Scythe Blades in Midnight Violet
  [-1.5, 1.5].forEach((wx) => {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 2.0), kit.matMidnightViolet);
    wing.position.set(wx, 0.1, 0.2);
    wing.rotation.y = wx > 0 ? 0.4 : -0.4;
    hoverRig.add(wing);

    const blade = new THREE.Mesh(new THREE.ConeGeometry(0.08, 1.6, 4), kit.matChrome);
    blade.position.set(wx * 1.4, 0.1, 0.4);
    blade.rotation.x = Math.PI / 2;
    hoverRig.add(blade);
  });

  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.35, 0), kit.matBloodAmethystCore);
  coreMesh.position.set(0, 0.35, 0);
  hoverRig.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.58 + Math.sin(time * 4.2) * 0.04;
    hoverRig.rotation.z = Math.sin(time * 2.8) * 0.07;
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 05. PHANTOM (Abyssal Shadow Assassin)
// =========================================================================
export function buildArchonPhantom(): ArchonModelInstance {
  const kit = createArchonKit();
  const root = new THREE.Group();
  root.name = 'archon_phantom_assassin';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.6;
  root.add(hoverRig);

  // Ultra-Flat Razor Diamond Hull
  const hullGeo = new THREE.OctahedronGeometry(1.3, 0);
  hullGeo.scale(1.5, 0.35, 2.1);
  kit.addPart(hoverRig, hullGeo, kit.matCarbonSlate, true);

  // 4 Articulated Shadow Mantis Blades
  [-1.5, 1.5].forEach((bx) => {
    const blade = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.8, 4), kit.matChrome);
    blade.rotation.x = Math.PI / 2;
    blade.position.set(bx, 0.05, 0.2);
    hoverRig.add(blade);
  });

  // Glowing Crimson Optical Cross Visor
  const visorX = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.06, 0.06), kit.matNeonCrimson);
  visorX.position.set(0, 0.15, 1.4);
  hoverRig.add(visorX);

  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.4, 0), kit.matBloodAmethystCore);
  coreMesh.position.set(0, 0.3, 0);
  hoverRig.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.6 + Math.sin(time * 3.8) * 0.03;
    kit.matNeonCrimson.emissiveIntensity = 5.0 + Math.sin(time * 6.0) * 1.5 * currentFlux;
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 06. JAMMER (Void Rift Horseshoe Crab EMP Core)
// =========================================================================
export function buildArchonJammer(): ArchonModelInstance {
  const kit = createArchonKit();
  const root = new THREE.Group();
  root.name = 'archon_jammer_void_rift';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.55;
  root.add(hoverRig);

  // Broad Scalloped Armored Dome with Dorsal Crests
  const domeGeo = new THREE.SphereGeometry(1.7, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
  domeGeo.scale(1.15, 0.55, 1.35);
  kit.addPart(hoverRig, domeGeo, kit.matCarbonSlate, true);

  // Scalloped Rear Abdomen with 8 Spines
  const opisthoGeo = new THREE.BoxGeometry(2.0, 0.35, 1.8);
  opisthoGeo.translate(0, 0.15, -1.1);
  kit.addPart(hoverRig, opisthoGeo, kit.matMidnightViolet, true);

  // 3.8m Segmented Needle Telson Tail with Crimson Induction Coils
  const telson = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.14, 2.8, 8), kit.matGunmetalChrome);
  telson.rotateX(Math.PI / 2);
  telson.position.set(0, 0.2, -2.8);
  hoverRig.add(telson);

  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), kit.matBloodAmethystCore);
  coreMesh.position.set(0, 0.7, 0.2);
  hoverRig.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.55 + Math.sin(time * 3.0) * 0.025;
    telson.rotation.y = Math.sin(time * 2.2) * 0.18;
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 07. MEDIC (Soul-Devourer Bio-Salvager)
// =========================================================================
export function buildArchonMedic(): ArchonModelInstance {
  const kit = createArchonKit();
  const root = new THREE.Group();
  root.name = 'archon_medic_soul_devourer';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.65;
  root.add(hoverRig);

  // Abyssal Harvester Hub
  const hubGeo = new THREE.CylinderGeometry(0.9, 1.1, 0.55, 8);
  kit.addPart(hoverRig, hubGeo, kit.matCarbonSlate, true);

  // 4 Curved Hydraulic Bone Extraction Talons
  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2;
    const claw = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.4, 4), kit.matChrome);
    claw.position.set(Math.cos(angle) * 1.4, 0.1, Math.sin(angle) * 1.4);
    claw.rotation.x = Math.PI / 3;
    claw.rotation.y = -angle;
    hoverRig.add(claw);
  }

  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), kit.matBloodAmethystCore);
  coreMesh.position.set(0, 0.5, 0);
  hoverRig.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.65 + Math.sin(time * 3.0) * 0.03;
    hoverRig.rotation.y = -time * 0.7;
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 08. SENTINEL (8-Legged Demonic Arachnid Bastion)
// =========================================================================
export function buildArchonSentinel(): ArchonModelInstance {
  const kit = createArchonKit();
  const root = new THREE.Group();
  root.name = 'archon_sentinel_arachnid';
  const baseGroup = new THREE.Group();
  baseGroup.position.y = 0.45;
  root.add(baseGroup);

  // Heavy 8-Legged Spider Chassis
  const baseGeo = new THREE.CylinderGeometry(2.1, 2.4, 0.65, 8);
  kit.addPart(baseGroup, baseGeo, kit.matCarbonSlate, true);

  // Rotating Armored Skull Turret
  const turretGroup = new THREE.Group();
  turretGroup.position.set(0, 0.9, 0);
  baseGroup.add(turretGroup);

  const turretGeo = new THREE.BoxGeometry(1.8, 0.65, 2.0);
  kit.addPart(turretGroup, turretGeo, kit.matMidnightViolet, true);

  // Twin Heavy Crimson Singularity Cannons (l = 3.8m)
  [-0.65, 0.65].forEach((cx) => {
    const cannon = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 3.8, 8), kit.matGunmetalChrome);
    cannon.rotateX(Math.PI / 2);
    cannon.position.set(cx, 0.25, 1.9);
    turretGroup.add(cannon);

    const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.6), kit.matChrome);
    muzzle.position.set(cx, 0.25, 3.8);
    turretGroup.add(muzzle);
  });

  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.5, 0), kit.matBloodAmethystCore);
  coreMesh.position.set(0, 0.7, 0);
  turretGroup.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    turretGroup.rotation.y = Math.sin(time * 0.5) * 0.7;
    kit.matBloodAmethystCore.emissiveIntensity = 5.2 * (1.0 + Math.sin(time * 4) * 0.25 * currentFlux);
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 09. VINDICATOR (Horned Rhinoceros Battering Juggernaut)
// =========================================================================
export function buildArchonVindicator(): ArchonModelInstance {
  const kit = createArchonKit();
  const root = new THREE.Group();
  root.name = 'archon_vindicator_beast_ram';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.65;
  root.add(hoverRig);

  // Massive Hunched Carbon Beast Chassis
  const hullGeo = new THREE.BoxGeometry(2.6, 1.0, 3.8);
  kit.addPart(hoverRig, hullGeo, kit.matCarbonSlate, true);

  // Colossal 3-Tiered Jagged Horn Pile-Driver (z = +4.6m)
  const horn = new THREE.Mesh(new THREE.ConeGeometry(0.5, 3.2, 4), kit.matChrome);
  horn.rotation.x = Math.PI / 2.3;
  horn.position.set(0, 0.65, 3.2);
  hoverRig.add(horn);

  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), kit.matBloodAmethystCore);
  coreMesh.position.set(0, 0.85, -0.4);
  hoverRig.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.65 + Math.sin(time * 2.8) * 0.035;
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 10. SKIRMISHER (Nightmare Wyvern Strike Interceptor)
// =========================================================================
export function buildArchonSkirmisher(): ArchonModelInstance {
  const kit = createArchonKit();
  const root = new THREE.Group();
  root.name = 'archon_skirmisher_wyvern';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.72;
  root.add(hoverRig);

  // Wyvern Needle Fuselage
  const hullGeo = new THREE.ConeGeometry(0.7, 3.6, 5);
  hullGeo.rotateX(Math.PI / 2);
  hullGeo.translate(0, 0, 0.7);
  kit.addPart(hoverRig, hullGeo, kit.matCarbonSlate, true);

  // Swept Jagged Wyvern Wings with Trailing Razor Claws
  [-1.7, 1.7].forEach((wx) => {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.06, 2.2), kit.matMidnightViolet);
    wing.position.set(wx, 0.15, -0.4);
    wing.rotation.y = wx > 0 ? -0.45 : 0.45;
    hoverRig.add(wing);

    const claw = new THREE.Mesh(new THREE.ConeGeometry(0.08, 1.5, 4), kit.matChrome);
    claw.position.set(wx * 1.5, 0.15, -0.2);
    claw.rotation.x = Math.PI / 2;
    hoverRig.add(claw);
  });

  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.35, 0), kit.matBloodAmethystCore);
  coreMesh.position.set(0, 0.35, 0);
  hoverRig.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.72 + Math.sin(time * 4.5) * 0.04;
    hoverRig.rotation.z = Math.sin(time * 2.8) * 0.08;
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 11. SWARM (Blood-Scarab Brood Mother Carrier)
// =========================================================================
export function buildArchonSwarm(): ArchonModelInstance {
  const kit = createArchonKit();
  const root = new THREE.Group();
  root.name = 'archon_swarm_brood_mother';
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.65;
  root.add(hoverRig);

  // Heavy Elytra Brood Vessel
  const hullGeo = new THREE.OctahedronGeometry(1.3, 0);
  hullGeo.scale(1.3, 0.7, 1.7);
  kit.addPart(hoverRig, hullGeo, kit.matCarbonSlate, true);

  // 4 Blood-Scarab Parasites
  const parasites: THREE.Group[] = [];
  for (let d = 0; d < 4; d++) {
    const droneGroup = new THREE.Group();
    hoverRig.add(droneGroup);
    parasites.push(droneGroup);

    const dBody = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.55, 4), kit.matMidnightViolet);
    dBody.rotation.x = Math.PI / 2;
    droneGroup.add(dBody);
    const dClaw = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.3, 4), kit.matChrome);
    dClaw.position.set(0, 0, 0.35);
    dClaw.rotation.x = Math.PI / 2;
    droneGroup.add(dClaw);
  }

  const coreMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), kit.matBloodAmethystCore);
  coreMesh.position.set(0, 0.4, 0);
  hoverRig.add(coreMesh);

  let currentFlux = 1.0;
  const update = (time: number) => {
    hoverRig.position.y = 0.65 + Math.sin(time * 3.2) * 0.035;
    parasites.forEach((drone, idx) => {
      const angle = time * 2.4 + (idx / 4) * Math.PI * 2;
      drone.position.set(Math.cos(angle) * 2.3, 0.3 + Math.sin(time * 3.8 + idx) * 0.25, Math.sin(angle) * 2.3);
      drone.rotation.y = -angle;
    });
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}

// =========================================================================
// 12. MONUMENT SPIRE (Dark Matter Rift Collider)
// =========================================================================
export function buildArchonAbyssalSpire(): ArchonModelInstance {
  const kit = createArchonKit();
  const root = new THREE.Group();
  root.name = 'archon_rift_collider_spire';
  const spireGroup = new THREE.Group();
  root.add(spireGroup);

  // Jagged Obsidian Basin Baseplate
  const baseGeo = new THREE.CylinderGeometry(2.6, 3.0, 0.85, 8);
  kit.addPart(spireGroup, baseGeo, kit.matCarbonSlate, true);

  // 4 Spiked Caliper Claws in Midnight Violet
  for (let b = 0; b < 4; b++) {
    const bAngle = (b / 4) * Math.PI * 2;
    const claw = new THREE.Mesh(new THREE.BoxGeometry(0.5, 4.8, 0.9), kit.matMidnightViolet);
    claw.position.set(Math.cos(bAngle) * 1.8, 2.5, Math.sin(bAngle) * 1.8);
    spireGroup.add(claw);
  }

  // Giant Floating Blood-Amethyst Monolith
  const diamondGeo = new THREE.OctahedronGeometry(1.4, 0);
  diamondGeo.scale(0.85, 2.4, 0.85);
  const monolith = new THREE.Mesh(diamondGeo, kit.matBloodAmethystCore);
  monolith.position.set(0, 3.5, 0);
  spireGroup.add(monolith);

  // Accelerating Gyro Rings
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.055, 8, 32), kit.matChrome);
  ring.position.set(0, 3.5, 0);
  spireGroup.add(ring);

  const coreLight = new THREE.PointLight(0xff1e56, 6.5, 16.0);
  coreLight.position.set(0, 3.5, 0);
  spireGroup.add(coreLight);

  let currentFlux = 1.0;
  const update = (time: number) => {
    monolith.rotation.y = -time * 0.9;
    monolith.position.y = 3.5 + Math.sin(time * 2.2) * 0.15;
    ring.rotation.x = time * 1.2;
    ring.rotation.z = time * 0.8;
    kit.matBloodAmethystCore.emissiveIntensity = 5.2 * (1.0 + Math.sin(time * 4) * 0.3 * currentFlux);
  };
  const setEnergyFlux = (flux: number) => { currentFlux = flux; };

  return { root, materials: kit.materials, update, setEnergyFlux };
}
