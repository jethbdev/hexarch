import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface MedicModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 07. Medic (Aegis Faction) - Hover Nanite-Cruiser
 * Multi-tiered aerodynamic catamaran-style armored hull with curved ballistic bevels,
 * flared lateral sponsons, recessed upper holographic projection emitter ring,
 * twin micro-communication masts, two articulated multi-jointed utility crane booms
 * with precision laser-welding nozzles and nanite dispenser injectors, and solid cyan-mint diamond core.
 */
export function buildAegisMedicSupport(): MedicModelInstance {
  const root = new THREE.Group();
  root.name = 'aegis_medic_nanite_cruiser';
  const materials: THREE.Material[] = [];
  const craneBooms: THREE.Group[] = [];

  // ==========================================
  // 1. PALETTE & MATERIALS (Anime Cel Shaded)
  // ==========================================
  const matCeramicWhite = createAnimeCelMaterial({ color: 0xffffff, roughness: 0.15, metalness: 0.05 });
  materials.push(matCeramicWhite);
  const matTitaniumSilver = createAnimeCelMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.85 });
  materials.push(matTitaniumSilver);
  const matMintGreen = createAnimeCelMaterial({ color: 0x2dd4bf, roughness: 0.2, metalness: 0.2 });
  materials.push(matMintGreen);
  const matDarkNavy = createAnimeCelMaterial({ color: 0x0e1522, roughness: 0.45, metalness: 0.3 });
  materials.push(matDarkNavy);
  const matChrome = createAnimeCelMaterial({ color: 0xe2e8f0, roughness: 0.08, metalness: 0.95 });
  materials.push(matChrome);

  // Dual-Tone Cyan & Mint-Green Healing Conduits & Plasma
  const matHealingConduit = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    emissive: 0x14b8a6,
    emissiveIntensity: 3.5,
    roughness: 0.2,
  });
  materials.push(matHealingConduit);

  const matHoloRing = new THREE.MeshStandardMaterial({
    color: 0x4dd9ff,
    emissive: 0x2dd4bf,
    emissiveIntensity: 3.8,
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide,
  });
  materials.push(matHoloRing);

  const matHealingPlasma = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    emissive: 0x0d9488,
    emissiveIntensity: 3.8,
    transparent: true,
    opacity: 0.88,
  });
  materials.push(matHealingPlasma);

  const matDiamondCore = new THREE.MeshPhysicalMaterial({
    color: 0x2dd4bf,
    emissive: 0x14b8a6,
    emissiveIntensity: 3.8,
    roughness: 0.04,
    metalness: 0.1,
    transmission: 0.65,
    thickness: 1.2,
    ior: 1.85,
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

  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.48;
  root.add(hoverRig);

  // ==========================================
  // 2. CATAMARAN ARMORED HULL & SPONSONS
  // ==========================================
  // Central Catamaran Tunnel & Foundation
  const centerTunnelGeo = new THREE.BoxGeometry(1.6, 0.65, 4.0);
  centerTunnelGeo.translate(0, 0.1, 0);
  addPart(hoverRig, centerTunnelGeo, matDarkNavy, true);

  // Dual Catamaran Pontoon Hulls
  [-1.25, 1.25].forEach((pontoonX) => {
    const pontoonShape = new THREE.Shape();
    pontoonShape.moveTo(0, 2.3);
    pontoonShape.lineTo(0.55, 1.2);
    pontoonShape.lineTo(0.65, -1.9);
    pontoonShape.lineTo(-0.65, -1.9);
    pontoonShape.lineTo(-0.55, 1.2);
    pontoonShape.closePath();

    const pontoonGeo = new THREE.ExtrudeGeometry(pontoonShape, { depth: 0.55, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06 });
    pontoonGeo.center();
    pontoonGeo.rotateX(-Math.PI / 2);
    pontoonGeo.translate(pontoonX, 0.22, 0);
    addPart(hoverRig, pontoonGeo, matCeramicWhite, true);

    // Flared Lateral Sponson Trim Plate
    const sponsonCowl = new THREE.BoxGeometry(0.2, 0.4, 3.2);
    sponsonCowl.translate(pontoonX > 0 ? pontoonX + 0.38 : pontoonX - 0.38, 0.25, 0);
    addPart(hoverRig, sponsonCowl, matMintGreen, true);

    // Ventral Anti-Gravity Repulsor Skids on Dual-Tone Plasma
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.12, 3.6), matHealingPlasma);
    pad.position.set(pontoonX, -0.32, 0);
    hoverRig.add(pad);
  });

  // Upper Deck Bridge & Holographic Projection Ring
  const bridgeGeo = new THREE.BoxGeometry(1.8, 0.4, 2.8);
  bridgeGeo.translate(0, 0.58, -0.2);
  addPart(hoverRig, bridgeGeo, matCeramicWhite, true);

  // Recessed Holographic Projection Emitter Ring on Roof
  const holoWell = new THREE.CylinderGeometry(0.75, 0.75, 0.15, 24);
  holoWell.translate(0, 0.78, -0.2);
  addPart(hoverRig, holoWell, matDarkNavy, true);

  const holoRingMesh = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.035, 8, 32), matHoloRing);
  holoRingMesh.rotation.x = Math.PI / 2;
  holoRingMesh.position.set(0, 0.86, -0.2);
  hoverRig.add(holoRingMesh);

  // Twin Micro-Communication Masts Flanking the Ring
  [-0.7, 0.7].forEach((mastX) => {
    const mastGeo = new THREE.CylinderGeometry(0.025, 0.035, 0.65, 8);
    mastGeo.translate(mastX, 1.1, -0.2);
    addPart(hoverRig, mastGeo, matTitaniumSilver, true);

    const mastTip = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), matHealingConduit);
    mastTip.position.set(mastX, 1.45, -0.2);
    hoverRig.add(mastTip);
  });

  // ==========================================
  // 3. ARTICULATED UTILITY CRANE BOOMS (Folded Flush into Side Bays)
  // ==========================================
  [-1.5, 1.5].forEach((sideX) => {
    const craneGroup = new THREE.Group();
    craneGroup.position.set(sideX, 0.28, 0);
    hoverRig.add(craneGroup);
    craneBooms.push(craneGroup);

    // Base Pivot Hydraulic Bearing
    const pivotGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.35, 12);
    pivotGeo.translate(0, 0.18, -0.7);
    addPart(craneGroup, pivotGeo, matTitaniumSilver, true);

    // Primary Boom Arm
    const boom1 = new THREE.BoxGeometry(0.15, 0.18, 1.3);
    boom1.translate(sideX > 0 ? 0.18 : -0.18, 0.2, -0.1);
    addPart(craneGroup, boom1, matDarkNavy, true);

    // Secondary Articulated Forearm
    const boom2 = new THREE.BoxGeometry(0.12, 0.15, 1.1);
    boom2.translate(sideX > 0 ? 0.22 : -0.22, 0.2, 0.85);
    addPart(craneGroup, boom2, matMintGreen, true);

    // Precision Laser-Welder & Nanite Dispenser Nozzle
    const nozzleGeo = new THREE.CylinderGeometry(0.08, 0.11, 0.35, 8);
    nozzleGeo.rotateX(Math.PI / 2);
    nozzleGeo.translate(sideX > 0 ? 0.22 : -0.22, 0.2, 1.45);
    addPart(craneGroup, nozzleGeo, matChrome, true);

    const nozzleGlow = new THREE.Mesh(new THREE.CircleGeometry(0.07, 8), matHealingConduit);
    nozzleGlow.position.set(sideX > 0 ? 0.22 : -0.22, 0.2, 1.63);
    craneGroup.add(nozzleGlow);
  });

  // ==========================================
  // 4. CORE FOCAL POINT: CYAN-MINT DIAMOND CORE IN CAB GLACIS
  // ==========================================
  const coreGroup = new THREE.Group();
  coreGroup.position.set(0, 0.25, 2.05);
  coreGroup.rotation.x = -Math.PI / 5;
  hoverRig.add(coreGroup);

  const bezelShape = new THREE.Shape();
  bezelShape.moveTo(0, 0.52);
  bezelShape.lineTo(0.36, 0);
  bezelShape.lineTo(0, -0.52);
  bezelShape.lineTo(-0.36, 0);
  bezelShape.closePath();

  const bezelHole = new THREE.Path();
  bezelHole.moveTo(0, 0.38);
  bezelHole.lineTo(0.26, 0);
  bezelHole.lineTo(0, -0.38);
  bezelHole.lineTo(-0.26, 0);
  bezelHole.closePath();
  bezelShape.holes.push(bezelHole);

  const bezelGeo = new THREE.ExtrudeGeometry(bezelShape, { depth: 0.14, bevelEnabled: true, bevelSegments: 3, bevelSize: 0.03, bevelThickness: 0.03 });
  bezelGeo.center();
  addPart(coreGroup, bezelGeo, matTitaniumSilver, true);

  const crystalGeo = new THREE.OctahedronGeometry(0.36, 0);
  crystalGeo.scale(0.8, 1.35, 0.32);
  const crystalMesh = new THREE.Mesh(crystalGeo, matDiamondCore);
  crystalMesh.position.set(0, 0, 0.02);
  coreGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0x2dd4bf, 3.8, 5.0);
  coreLight.position.set(0, 0, 0.3);
  coreGroup.add(coreLight);

  // ==========================================
  // 5. ANIMATION TICK & HEALING PULSE
  // ==========================================
  let currentFlux = 1.0;
  const update = (time: number, delta: number) => {
    const hoverBob = Math.sin(time * 2.2) * 0.04;
    hoverRig.position.y = 0.48 + hoverBob;

    // Crane booms subtle medical tracking sweep
    craneBooms.forEach((boom, idx) => {
      boom.rotation.y = Math.sin(time * 1.6 + idx * Math.PI) * 0.07;
    });

    // Holographic ring rotation
    holoRingMesh.rotation.z = time * 0.8;

    const pulse = 1.0 + Math.sin(time * 3.5) * 0.25 * currentFlux;
    matDiamondCore.emissiveIntensity = 3.8 * pulse;
    coreLight.intensity = 3.8 * pulse;
    matHealingConduit.emissiveIntensity = 3.5 + Math.sin(time * 5.0) * 0.8 * currentFlux;
    matHealingPlasma.emissiveIntensity = 3.8 + Math.cos(time * 3.5) * 0.8 * currentFlux;
  };

  const setEnergyFlux = (flux: number) => {
    currentFlux = Math.max(0.1, Math.min(3.0, flux));
  };

  return { root, materials, update, setEnergyFlux };
}
