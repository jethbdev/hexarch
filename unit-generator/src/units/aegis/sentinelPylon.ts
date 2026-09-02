import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface SentinelModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 08. Sentinel (Aegis Faction) - Sky-Guard Citadel Defense Fortress (Master AAA Redesign)
 * DISTINCTIVE SILHOUETTE: Heavily Armed Ground-Anchored Citadel with 360° Rotating Weapon Turret.
 * 100% AEGIS DEFENSE CITADEL DNA:
 * - Hexagonal stepped ceramic-white bastion foundation with 3 heavy hydraulic ground-spades
 * - 360° rotating Sky-Guard Turret with Twin Heavy Enclosed Magnetic Pulse Cannons (z = +3.6m)
 * - Dual lateral Tri-Laser CIWS point-defense pods with glowing cyan emitter diodes
 * - Hex-Cell Guided Micro-Missile VLS Launch Silo with 6 open ports & glowing cyan warheads
 * - Top-mounted 360° rotating Phased-Array Tracking Radome disc & optical tracking cluster
 * - Solid polished translucent cyan diamond singularity crystal prism radiating 4.5 intensity glow
 */
export function buildAegisSentinelPylon(): SentinelModelInstance {
  const root = new THREE.Group();
  root.name = 'aegis_sentinel_sky_guard_citadel';
  const materials: THREE.Material[] = [];

  // ==========================================
  // 1. PALETTE & MATERIALS (Anime Cel Shaded & High Specular)
  // ==========================================
  const matCeramicWhite = createAnimeCelMaterial({ color: 0xffffff, roughness: 0.15, metalness: 0.05 });
  materials.push(matCeramicWhite);

  const matTitaniumSilver = createAnimeCelMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.85 });
  materials.push(matTitaniumSilver);

  const matDarkNavy = createAnimeCelMaterial({ color: 0x0e1522, roughness: 0.45, metalness: 0.3 });
  materials.push(matDarkNavy);

  const matGunmetal = createAnimeCelMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.75 });
  materials.push(matGunmetal);

  const matChrome = createAnimeCelMaterial({ color: 0xd1d5db, roughness: 0.08, metalness: 0.95 });
  materials.push(matChrome);

  // Glowing Laser Cyan Energy Conduits & CIWS Emitters (#00F0FF / #4DD9FF)
  const matCyanConduit = new THREE.MeshStandardMaterial({
    color: 0x00f0ff,
    emissive: 0x4dd9ff,
    emissiveIntensity: 4.0,
    roughness: 0.2,
    metalness: 0.1,
  });
  materials.push(matCyanConduit);

  // Solid Polished Cyan Diamond Singularity Crystal Prism (#4DD9FF)
  const matDiamondCore = new THREE.MeshPhysicalMaterial({
    color: 0x4dd9ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 4.5,
    roughness: 0.04,
    metalness: 0.1,
    transmission: 0.65,
    thickness: 1.2,
    ior: 1.88,
    transparent: true,
    opacity: 0.95,
  });
  materials.push(matDiamondCore);

  const addPart = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, addOutline = true) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    if (addOutline) {
      const outline = createOutlineMesh(geometry, 0.02, 0x050811);
      mesh.add(outline);
    }
    return mesh;
  };

  // ==========================================
  // 2. HEXAGONAL BASTION FOUNDATION & 3 HYDRAULIC SPADES
  // ==========================================
  const foundationGroup = new THREE.Group();
  root.add(foundationGroup);

  // Multi-Tiered Hexagonal Baseplate
  const baseplateGeo = new THREE.CylinderGeometry(2.4, 2.7, 0.55, 6);
  baseplateGeo.translate(0, 0.28, 0);
  addPart(foundationGroup, baseplateGeo, matDarkNavy, true);

  const deckGeo = new THREE.CylinderGeometry(2.0, 2.3, 0.42, 6);
  deckGeo.translate(0, 0.72, 0);
  addPart(foundationGroup, deckGeo, matCeramicWhite, true);

  // 3 Heavy Hydraulic Stabilization Ground-Spades (120° Apart)
  [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].forEach((angle) => {
    const spadeGroup = new THREE.Group();
    spadeGroup.rotation.y = angle;
    foundationGroup.add(spadeGroup);

    // Outrigger Pylon
    const pylonGeo = new THREE.BoxGeometry(0.5, 0.38, 2.2);
    pylonGeo.translate(0, 0.22, 2.0);
    addPart(spadeGroup, pylonGeo, matTitaniumSilver, true);

    // Hydraulic Compression Cylinder
    const hydGeo = new THREE.CylinderGeometry(0.08, 0.08, 1.4, 8);
    hydGeo.rotateX(Math.PI / 3.5);
    hydGeo.translate(0, 0.48, 1.8);
    addPart(spadeGroup, hydGeo, matChrome, true);

    // Heavy Spade Foot
    const footGeo = new THREE.CylinderGeometry(0.38, 0.48, 0.3, 6);
    footGeo.translate(0, 0.12, 2.9);
    addPart(spadeGroup, footGeo, matGunmetal, true);
  });

  // ==========================================
  // 3. CENTRAL DIAMOND SINGULARITY REACTOR
  // ==========================================
  const reactorGroup = new THREE.Group();
  reactorGroup.position.set(0, 1.15, 0);
  root.add(reactorGroup);

  const reactorCollarGeo = new THREE.CylinderGeometry(1.2, 1.45, 0.5, 6);
  addPart(reactorGroup, reactorCollarGeo, matTitaniumSilver, true);

  // Solid Polished Cyan Diamond Singularity Crystal Prism (NO WIREFRAME CAGE)
  const crystalGeo = new THREE.OctahedronGeometry(0.48, 0);
  crystalGeo.scale(0.8, 1.35, 0.35);
  const crystalMesh = new THREE.Mesh(crystalGeo, matDiamondCore);
  crystalMesh.position.set(0, 0.35, 0);
  reactorGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0x00f0ff, 4.5, 6.0);
  coreLight.position.set(0, 0.55, 0);
  reactorGroup.add(coreLight);

  // ==========================================
  // 4. 360° ROTATING SKY-GUARD COMBAT TURRET
  // ==========================================
  const combatTurretGroup = new THREE.Group();
  combatTurretGroup.position.set(0, 1.95, 0);
  root.add(combatTurretGroup);

  // Azimuth Turret Ring Bearing
  const ringGeo = new THREE.CylinderGeometry(1.35, 1.5, 0.3, 24);
  addPart(combatTurretGroup, ringGeo, matDarkNavy, true);

  // Armored Wedge Turret Canopy (Ceramic White)
  const canopyShape = new THREE.Shape();
  canopyShape.moveTo(-1.0, -1.4);
  canopyShape.lineTo(1.0, -1.4);
  canopyShape.lineTo(1.15, 0.4);
  canopyShape.lineTo(0.7, 1.4);
  canopyShape.lineTo(-0.7, 1.4);
  canopyShape.lineTo(-1.15, 0.4);
  canopyShape.closePath();

  const canopyGeo = new THREE.ExtrudeGeometry(canopyShape, { depth: 0.65, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
  canopyGeo.center();
  canopyGeo.rotateX(-Math.PI / 2);
  canopyGeo.translate(0, 0.42, 0);
  addPart(combatTurretGroup, canopyGeo, matCeramicWhite, true);

  // ==========================================
  // TWIN HEAVY ENCLOSED MAGNETIC PULSE CANNONS
  // ==========================================
  const cannonLength = 3.6;
  [-0.45, 0.45].forEach((cx) => {
    // Ceramic-White Shrouded Barrel
    const barrelGeo = new THREE.BoxGeometry(0.32, 0.32, cannonLength);
    barrelGeo.translate(cx, 0.42, cannonLength * 0.5 + 0.8);
    addPart(combatTurretGroup, barrelGeo, matCeramicWhite, true);

    // Gunmetal Inner Rail Liner
    const linerGeo = new THREE.CylinderGeometry(0.09, 0.09, cannonLength * 1.02, 12);
    linerGeo.rotateX(Math.PI / 2);
    linerGeo.translate(cx, 0.42, cannonLength * 0.5 + 0.8);
    addPart(combatTurretGroup, linerGeo, matGunmetal, true);

    // Glowing Laser Cyan Conduit along Top
    const conduit = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, cannonLength * 0.85), matCyanConduit);
    conduit.position.set(cx, 0.59, cannonLength * 0.5 + 0.8);
    combatTurretGroup.add(conduit);

    // Slotted Titanium Muzzle Brake Compensator
    const muzzleGeo = new THREE.BoxGeometry(0.4, 0.4, 0.55);
    muzzleGeo.translate(cx, 0.42, cannonLength + 0.85);
    addPart(combatTurretGroup, muzzleGeo, matTitaniumSilver, true);

    const muzzleVent = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.28, 0.3), matCyanConduit);
    muzzleVent.position.set(cx, 0.42, cannonLength + 0.85);
    combatTurretGroup.add(muzzleVent);
  });

  // ==========================================
  // DUAL LATERAL TRI-LASER CIWS PODS
  // ==========================================
  [-1.2, 1.2].forEach((ciwsX) => {
    const ciwsPod = new THREE.Group();
    ciwsPod.position.set(ciwsX, 0.42, 0.2);
    combatTurretGroup.add(ciwsPod);

    // CIWS Housing
    const podGeo = new THREE.BoxGeometry(0.35, 0.35, 0.85);
    addPart(ciwsPod, podGeo, matTitaniumSilver, true);

    // 3 Laser Emitter Tubes
    for (let l = 0; l < 3; l++) {
      const angle = (l / 3) * Math.PI * 2;
      const lx = Math.cos(angle) * 0.09;
      const ly = Math.sin(angle) * 0.09;

      const tubeGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.65, 8);
      tubeGeo.rotateX(Math.PI / 2);
      tubeGeo.translate(lx, ly, 0.45);
      addPart(ciwsPod, tubeGeo, matGunmetal, true);

      const diode = new THREE.Mesh(new THREE.CircleGeometry(0.025, 8), matCyanConduit);
      diode.position.set(lx, ly, 0.78);
      ciwsPod.add(diode);
    }
  });

  // ==========================================
  // 5. HEX-CELL GUIDED MICRO-MISSILE VLS SILO
  // ==========================================
  const vlsGroup = new THREE.Group();
  vlsGroup.position.set(0, 0.42, -1.0);
  combatTurretGroup.add(vlsGroup);

  const vlsHousingGeo = new THREE.BoxGeometry(1.3, 0.38, 0.75);
  addPart(vlsGroup, vlsHousingGeo, matDarkNavy, true);

  // 6 Hexagonal Launch Cells
  for (let m = 0; m < 6; m++) {
    const mx = -0.45 + (m % 3) * 0.45;
    const mz = m < 3 ? -0.16 : 0.16;

    const cell = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.25, 6), matGunmetal);
    cell.position.set(mx, 0.18, mz);
    vlsGroup.add(cell);

    const warhead = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.16, 6), matCyanConduit);
    warhead.position.set(mx, 0.26, mz);
    vlsGroup.add(warhead);
  }

  // ==========================================
  // 6. PHASED-ARRAY TRACKING RADOME DISC
  // ==========================================
  const radomeGroup = new THREE.Group();
  radomeGroup.position.set(0, 3.2, 0);
  combatTurretGroup.add(radomeGroup);

  const radomeGeo = new THREE.CylinderGeometry(1.2, 0.85, 0.32, 16);
  addPart(radomeGroup, radomeGeo, matTitaniumSilver, true);

  const sensorRing = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.04, 6, 24), matCyanConduit);
  sensorRing.rotation.x = Math.PI / 2;
  radomeGroup.add(sensorRing);

  // ==========================================
  // 7. ANIMATION TICK & CITADEL VIGILANCE
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // 360° Phased-Array Radome Active Sweeping
    radomeGroup.rotation.y = time * 1.6 * currentFlux;

    // Smooth Combat Turret Tracking Azimuth & Micro-Elevation
    combatTurretGroup.rotation.y = Math.sin(time * 0.5) * 0.55;
    combatTurretGroup.rotation.x = Math.sin(time * 1.1) * 0.025;

    // Diamond Singularity Core & Weapon Conduit Pulsing
    const pulse = 1.0 + Math.sin(time * 3.8) * 0.25 * currentFlux;
    matDiamondCore.emissiveIntensity = 4.5 * pulse;
    coreLight.intensity = 4.5 * pulse;

    matCyanConduit.emissiveIntensity = 4.0 + Math.sin(time * 5.5) * 0.8 * currentFlux;
  };

  const setEnergyFlux = (flux: number) => {
    currentFlux = Math.max(0.1, Math.min(3.0, flux));
  };

  return {
    root,
    materials,
    update,
    setEnergyFlux,
  };
}

