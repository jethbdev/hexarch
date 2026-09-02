import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface SpireModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * Regenerated 12. Sanctum Spire (Aegis Faction) - Soaring Orbital Needle Tower
 * STRICTLY A FIXED MONUMENT STRUCTURE.
 * Ultra-slender monolithic hexagonal needle tower rising high into the sky, 3 curved solar
 * radiator fins at base flaring outward like a fleur-de-lis crest, hollow magnetic aperture in upper third,
 * giant floating diamond cyan crystal monolith inside aperture, 3 concentric horizontal hardlight halo rings,
 * and focused solid vertical laser beam projecting straight upward from needle tip.
 */
export function buildAegisSanctumSpire(): SpireModelInstance {
  const root = new THREE.Group();
  root.name = 'aegis_sanctum_needle_spire';
  const materials: THREE.Material[] = [];

  // ==========================================
  // 1. PALETTE & MATERIALS (Anime Cel Shaded)
  // ==========================================
  const matCeramicWhite = createAnimeCelMaterial({ color: 0xffffff, roughness: 0.15, metalness: 0.05 });
  materials.push(matCeramicWhite);
  const matTitaniumSilver = createAnimeCelMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.85 });
  materials.push(matTitaniumSilver);
  const matDarkNavy = createAnimeCelMaterial({ color: 0x0e1522, roughness: 0.45, metalness: 0.3 });
  materials.push(matDarkNavy);

  const matCyanConduit = new THREE.MeshStandardMaterial({
    color: 0x00f0ff,
    emissive: 0x4dd9ff,
    emissiveIntensity: 3.5,
    roughness: 0.2,
  });
  materials.push(matCyanConduit);

  const matHoloHalo = new THREE.MeshStandardMaterial({
    color: 0x4dd9ff,
    emissive: 0x00f0ff,
    emissiveIntensity: 3.8,
    roughness: 0.1,
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide,
  });
  materials.push(matHoloHalo);

  const matDiamondCore = new THREE.MeshPhysicalMaterial({
    color: 0x4dd9ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 3.8,
    roughness: 0.04,
    metalness: 0.1,
    transmission: 0.65,
    thickness: 1.5,
    ior: 1.85,
    transparent: true,
    opacity: 0.95,
  });
  materials.push(matDiamondCore);

  

  const matBeaconBeam = new THREE.MeshBasicMaterial({
    color: 0x4dd9ff,
    transparent: true,
    opacity: 0.5,
    side: THREE.DoubleSide,
  });
  materials.push(matBeaconBeam);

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
  // 2. BASE PLATFORM & THREE CURVED FLEUR-DE-LIS SOLAR RADIATOR FINS
  // ==========================================
  const baseGroup = new THREE.Group();
  root.add(baseGroup);

  // Stepped Hexagonal Foundation
  const step1 = new THREE.CylinderGeometry(2.4, 2.7, 0.35, 6);
  step1.translate(0, 0.175, 0);
  addPart(baseGroup, step1, matDarkNavy, true);

  const step2 = new THREE.CylinderGeometry(1.9, 2.2, 0.3, 6);
  step2.translate(0, 0.45, 0);
  addPart(baseGroup, step2, matTitaniumSilver, true);

  // 3 Curved Solar Radiator Fins (Fleur-de-lis Crest at 120°)
  [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].forEach((angle) => {
    const finGroup = new THREE.Group();
    finGroup.rotation.y = angle;
    baseGroup.add(finGroup);

    const finShape = new THREE.Shape();
    finShape.moveTo(0, 0.5);
    finShape.lineTo(0.35, 0.5);
    finShape.lineTo(1.8, 1.8);  // Flaring outward curve
    finShape.lineTo(1.6, 2.6);
    finShape.lineTo(0.25, 3.2);  // Returning to tower spine
    finShape.lineTo(0, 3.2);
    finShape.closePath();

    const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.16, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 });
    finGeo.center();
    finGeo.rotateY(Math.PI / 2);
    finGeo.translate(0, 1.8, 1.05);
    addPart(finGroup, finGeo, matCeramicWhite, true);

    // Glowing Conduit Spine along Radiator Fin
    const finConduit = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.6, 0.04), matCyanConduit);
    finConduit.position.set(0, 1.8, 1.1);
    finConduit.rotation.x = -Math.PI / 6;
    finGroup.add(finConduit);
  });

  // ==========================================
  // 3. SOARING ULTRA-SLENDER MONOLITHIC HEXAGONAL NEEDLE TOWER
  // ==========================================
  const needleGroup = new THREE.Group();
  root.add(needleGroup);

  // Lower Solid Needle Shaft (0.6m to 3.8m)
  const shaftLowerGeo = new THREE.CylinderGeometry(0.85, 1.35, 3.2, 6);
  shaftLowerGeo.translate(0, 2.2, 0);
  addPart(needleGroup, shaftLowerGeo, matCeramicWhite, true);

  // Full-Length Vertical Conduit Line Channels on 6 Facet Seams
  for (let c = 0; c < 6; c++) {
    const angle = (c / 6) * Math.PI * 2;
    const conduitGeo = new THREE.BoxGeometry(0.04, 8.5, 0.04);
    conduitGeo.translate(Math.sin(angle) * 0.72, 4.5, Math.cos(angle) * 0.72);
    const conduitMesh = new THREE.Mesh(conduitGeo, matCyanConduit);
    needleGroup.add(conduitMesh);
  }

  // Hollow Magnetic Aperture Pylons (3.8m to 6.2m)
  // Two slender structural arch pillars opening up to suspend the crystal monolith
  [-0.65, 0.65].forEach((sideX) => {
    const pillarGeo = new THREE.BoxGeometry(0.35, 2.4, 0.55);
    pillarGeo.translate(sideX, 5.0, 0);
    addPart(needleGroup, pillarGeo, matTitaniumSilver, true);

    const outerCowl = new THREE.BoxGeometry(0.18, 2.2, 0.45);
    outerCowl.translate(sideX > 0 ? sideX + 0.12 : sideX - 0.12, 5.0, 0);
    addPart(needleGroup, outerCowl, matCeramicWhite, true);
  });

  // Upper Needle Crown & Sharp Tip (6.2m to 8.8m)
  const shaftUpperGeo = new THREE.CylinderGeometry(0.4, 0.85, 1.4, 6);
  shaftUpperGeo.translate(0, 6.9, 0);
  addPart(needleGroup, shaftUpperGeo, matCeramicWhite, true);

  const needleSpireTipGeo = new THREE.ConeGeometry(0.4, 1.6, 6);
  needleSpireTipGeo.translate(0, 8.4, 0);
  addPart(needleGroup, needleSpireTipGeo, matTitaniumSilver, true);

  // Top Needle Emitter Lens
  const topEmitterGeo = new THREE.OctahedronGeometry(0.16, 0);
  topEmitterGeo.scale(0.8, 1.4, 0.8);
  const topEmitter = new THREE.Mesh(topEmitterGeo, matCyanConduit);
  topEmitter.position.set(0, 9.25, 0);
  needleGroup.add(topEmitter);

  // ==========================================
  // 4. CORE FOCAL POINT: SUSPENDED DIAMOND CYAN CRYSTAL MONOLITH
  // ==========================================
  const coreMonolithGroup = new THREE.Group();
  coreMonolithGroup.position.set(0, 5.0, 0); // Suspended weightlessly inside hollow aperture
  root.add(coreMonolithGroup);

  const monolithGeo = new THREE.OctahedronGeometry(0.85, 0);
  monolithGeo.scale(0.8, 1.85, 0.8);
  const monolithMesh = new THREE.Mesh(monolithGeo, matDiamondCore);
  monolithMesh.castShadow = false;
  coreMonolithGroup.add(monolithMesh);

  

  const coreLight = new THREE.PointLight(0x00f0ff, 4.2, 7.5);
  coreMonolithGroup.add(coreLight);

  // ==========================================
  // 5. THREE CONCENTRIC FLOATING HARDLIGHT HALO RINGS & SOLID SKYWARD BEAM
  // ==========================================
  const haloRingsGroup = new THREE.Group();
  haloRingsGroup.position.set(0, 5.0, 0);
  root.add(haloRingsGroup);

  const halo1 = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.025, 12, 48), matHoloHalo);
  halo1.rotation.x = Math.PI / 2;
  haloRingsGroup.add(halo1);

  const halo2 = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.03, 12, 48), matHoloHalo);
  halo2.rotation.x = Math.PI / 2;
  haloRingsGroup.add(halo2);

  const halo3 = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.035, 12, 48), matHoloHalo);
  halo3.rotation.x = Math.PI / 2;
  haloRingsGroup.add(halo3);

  // Focused Solid Vertical Laser Beam Column projecting straight upward from needle tip
  const laserBeamGeo = new THREE.CylinderGeometry(0.12, 0.12, 16, 16, 1, true);
  laserBeamGeo.translate(0, 17.25, 0);
  const laserBeam = new THREE.Mesh(laserBeamGeo, matBeaconBeam);
  root.add(laserBeam);

  // ==========================================
  // 6. ANIMATION TICK & CELESTIAL ROTATION
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Weightless Monolith Floating Oscillation
    const floatBob = Math.sin(time * 1.6) * 0.06;
    coreMonolithGroup.position.y = 5.0 + floatBob;
    monolithMesh.rotation.y = time * 0.3;

    // Internal Refractive Facet Rotation
    // 3 Concentric Halo Rings Rotating Smoothly on Flat Horizontal Plane
    halo1.rotation.z = time * 0.8;
    halo2.rotation.z = -time * 0.6;
    halo3.rotation.z = time * 0.45;

    // Laser Beam Scale Breathing
    laserBeam.scale.x = 1.0 + Math.sin(time * 4.0) * 0.12 * currentFlux;
    laserBeam.scale.z = 1.0 + Math.sin(time * 4.0) * 0.12 * currentFlux;

    // Core Crystal Monolith Radiance Pulse
    const pulse = 1.0 + Math.sin(time * 3.5) * 0.25 * currentFlux;
    matDiamondCore.emissiveIntensity = 3.8 * pulse;
    coreLight.intensity = 4.2 * pulse;
    matCyanConduit.emissiveIntensity = 3.5 + Math.sin(time * 5.0) * 0.8 * currentFlux;
    matHoloHalo.emissiveIntensity = 3.8 + Math.cos(time * 3.8) * 0.8 * currentFlux;
  };

  const setEnergyFlux = (flux: number) => {
    currentFlux = Math.max(0.1, Math.min(3.0, flux));
  };

  return { root, materials, update, setEnergyFlux };
}
