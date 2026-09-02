import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface VoidPhantomModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 05. Phantom (Void Faction) - Shadow-Mantis Infiltrator (Master AAA Redesign)
 * DISTINCTIVE SILHOUETTE: Low-Slung Stealth Mantis Infiltrator with Articulated Scythe Arms & Shadow-Stinger Tail.
 * 100% SEAMLESS WATERTIGHT ANATOMY (Zero floating disconnected parts):
 * - Faceted stealth cephalothorax hull with integrated 6-optic ocular visor band
 * - Dual hierarchical folding mantis scythe-arms with bronze hydraulic pistons & chrome executioner blades
 * - Smoothly tapered 4-segment abdomen culminating in dual shadow stingers & twin stealth vector thrusters
 * - 4 hierarchical insectoid stalker outrigger legs rooted directly into the chassis (Coxa -> Femur -> Tibia -> Hover Pad)
 * - Solid polished translucent amethyst diamond singularity crystal core in dorsal reactor well (4.5 intensity)
 */
export function buildVoidPhantomAssassin(): VoidPhantomModelInstance {
  const root = new THREE.Group();
  root.name = 'void_phantom_shadow_mantis';
  const materials: THREE.Material[] = [];
  const scytheArms: THREE.Group[] = [];

  // ==========================================
  // 1. PALETTE & MATERIALS (Anime Cel Shaded & High Specular)
  // ==========================================
  const matDarkSlate = createAnimeCelMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.45 });
  materials.push(matDarkSlate);

  const matRoyalViolet = createAnimeCelMaterial({ color: 0x8b5cf6, roughness: 0.22, metalness: 0.28 });
  materials.push(matRoyalViolet);

  const matBurnishedSteel = createAnimeCelMaterial({ color: 0x475569, roughness: 0.18, metalness: 0.85 });
  materials.push(matBurnishedSteel);

  const matChrome = createAnimeCelMaterial({ color: 0xd1d5db, roughness: 0.08, metalness: 0.95 });
  materials.push(matChrome);

  // Anodized Indigo Steel / Violet Titanium (#6D28D9)
  const matBronze = createAnimeCelMaterial({ color: 0x6d28d9, roughness: 0.22, metalness: 0.85 });
  materials.push(matBronze);

  // Glowing Electric Magenta Arachnid Eyes & Energy Pathways (#E879F9)
  const matElectricMagenta = new THREE.MeshStandardMaterial({
    color: 0xe879f9,
    emissive: 0xe879f9,
    emissiveIntensity: 4.0,
    roughness: 0.2,
    metalness: 0.1,
  });
  materials.push(matElectricMagenta);

  // Violent Amethyst Plasma Thruster & Levitation Material (#C084FC)
  const matAmethystPlasma = new THREE.MeshStandardMaterial({
    color: 0xc084fc,
    emissive: 0x9333ea,
    emissiveIntensity: 4.2,
    roughness: 0.1,
    transparent: true,
    opacity: 0.88,
  });
  materials.push(matAmethystPlasma);

  // Solid Polished Amethyst Diamond Singularity Crystal Prism (#C084FC)
  const matAmethystCore = new THREE.MeshPhysicalMaterial({
    color: 0xc084fc,
    emissive: 0x9333ea,
    emissiveIntensity: 4.5,
    roughness: 0.04,
    metalness: 0.1,
    transmission: 0.65,
    thickness: 1.2,
    ior: 1.88,
    transparent: true,
    opacity: 0.95,
  });
  materials.push(matAmethystCore);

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

  // Hover Rig Group (elevated 0.52m for predatory mantis stalking hover)
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.52;
  root.add(hoverRig);

  // ==========================================
  // 2. CEPHALOTHORAX & STEALTH HEAD PROW
  // ==========================================
  const thoraxGroup = new THREE.Group();
  hoverRig.add(thoraxGroup);

  // Low-Profile Main Stealth Hull (Dark Slate)
  const thoraxShape = new THREE.Shape();
  thoraxShape.moveTo(0, 2.4);             // Head Prow Peak
  thoraxShape.lineTo(0.75, 1.4);          // Front-Right Shoulder
  thoraxShape.lineTo(1.15, 0.2);          // Mid-Thorax Ridge Right
  thoraxShape.lineTo(0.75, -1.0);         // Abdomen Waist Right
  thoraxShape.lineTo(-0.75, -1.0);        // Abdomen Waist Left
  thoraxShape.lineTo(-1.15, 0.2);         // Mid-Thorax Ridge Left
  thoraxShape.lineTo(-0.75, 1.4);         // Front-Left Shoulder
  thoraxShape.closePath();

  const thoraxGeo = new THREE.ExtrudeGeometry(thoraxShape, { depth: 0.45, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06 });
  thoraxGeo.center();
  thoraxGeo.rotateX(-Math.PI / 2);
  thoraxGeo.translate(0, 0.1, 0.45);
  addPart(thoraxGroup, thoraxGeo, matDarkSlate, true);

  // Stepped Royal Violet Dorsal Carapace Cowl
  const deckShape = new THREE.Shape();
  deckShape.moveTo(0, 2.0);
  deckShape.lineTo(0.55, 1.15);
  deckShape.lineTo(0.85, 0.1);
  deckShape.lineTo(0.55, -0.8);
  deckShape.lineTo(-0.55, -0.8);
  deckShape.lineTo(-0.85, 0.1);
  deckShape.lineTo(-0.55, 1.15);
  deckShape.closePath();

  const deckGeo = new THREE.ExtrudeGeometry(deckShape, { depth: 0.28, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
  deckGeo.center();
  deckGeo.rotateX(-Math.PI / 2);
  deckGeo.translate(0, 0.32, 0.45);
  addPart(thoraxGroup, deckGeo, matRoyalViolet, true);

  // Recessed 6-Optic Sensor Visor Band
  const visorGeo = new THREE.BoxGeometry(0.8, 0.14, 0.22);
  visorGeo.translate(0, 0.18, 2.2);
  addPart(thoraxGroup, visorGeo, matBurnishedSteel, true);

  [
    { x: -0.28, y: 0.2, z: 2.32, r: 0.05 },
    { x: -0.1, y: 0.22, z: 2.35, r: 0.06 },
    { x: 0.1, y: 0.22, z: 2.35, r: 0.06 },
    { x: 0.28, y: 0.2, z: 2.32, r: 0.05 },
    { x: -0.18, y: 0.12, z: 2.32, r: 0.045 },
    { x: 0.18, y: 0.12, z: 2.32, r: 0.045 }
  ].forEach((eye) => {
    const eyeMesh = new THREE.Mesh(new THREE.SphereGeometry(eye.r, 8, 8), matElectricMagenta);
    eyeMesh.position.set(eye.x, eye.y, eye.z);
    thoraxGroup.add(eyeMesh);
  });

  // ==========================================
  // 3. DUAL SEAMLESS HIERARCHICAL MANTIS SCYTHE ARMS
  // ==========================================
  [-1.0, 1.0].forEach((sideX) => {
    // Level 1: Shoulder Socket anchored directly to the thorax shoulder
    const shoulderGroup = new THREE.Group();
    shoulderGroup.position.set(sideX * 0.85, 0.18, 1.3);
    shoulderGroup.rotation.y = sideX > 0 ? 0.15 : -0.15;
    thoraxGroup.add(shoulderGroup);
    scytheArms.push(shoulderGroup);

    // Shoulder Pivot Ball
    const shoulderGeo = new THREE.SphereGeometry(0.16, 10, 10);
    addPart(shoulderGroup, shoulderGeo, matBurnishedSteel, true);

    // Level 2: Upper Arm (Co-axial segment extending forward along +Z for upperArmLength = 1.35m)
    const upperArmLength = 1.35;
    const upperArmGeo = new THREE.BoxGeometry(0.18, 0.16, upperArmLength);
    upperArmGeo.translate(0, 0, upperArmLength * 0.5);
    addPart(shoulderGroup, upperArmGeo, matDarkSlate, true);

    // Bronze Hydraulic Actuator Cylinder along Upper Arm
    const hydGeo = new THREE.CylinderGeometry(0.035, 0.035, upperArmLength * 0.85, 8);
    hydGeo.rotateX(Math.PI / 2);
    hydGeo.translate(sideX > 0 ? 0.08 : -0.08, 0.1, upperArmLength * 0.5);
    addPart(shoulderGroup, hydGeo, matBronze, true);

    // Level 3: Elbow Joint at the end of Upper Arm (z = upperArmLength)
    const elbowGroup = new THREE.Group();
    elbowGroup.position.set(0, 0, upperArmLength);
    elbowGroup.rotation.y = sideX > 0 ? -0.35 : 0.35; // Folds inward
    shoulderGroup.add(elbowGroup);

    const elbowMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.2, 10), matBronze);
    elbowMesh.rotation.z = Math.PI / 2;
    elbowGroup.add(elbowMesh);

    // Level 4: Forearm Scythe Blade Housing (Extending along +Z for forearmLength = 1.5m)
    const forearmLength = 1.5;
    const forearmGeo = new THREE.BoxGeometry(0.14, 0.18, forearmLength);
    forearmGeo.translate(0, 0, forearmLength * 0.5);
    addPart(elbowGroup, forearmGeo, matRoyalViolet, true);

    // Mono-Molecular Chrome Scythe Blade extending out from Forearm
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.lineTo(0.35, 0.8);
    bladeShape.lineTo(0.08, 1.9); // Sharp Scythe Blade Tip (Reaches to z = +3.6m)
    bladeShape.lineTo(-0.15, 0.9);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 });
    bladeGeo.center();
    bladeGeo.rotateX(Math.PI / 2);
    bladeGeo.rotateZ(sideX > 0 ? 0.2 : -0.2);
    bladeGeo.translate(sideX > 0 ? -0.1 : 0.1, -0.05, forearmLength * 0.65);
    addPart(elbowGroup, bladeGeo, matChrome, true);

    // Glowing Magenta Laser Blade Edge
    const laserEdge = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.03, 1.4), matElectricMagenta);
    laserEdge.position.set(sideX > 0 ? -0.12 : 0.12, -0.08, forearmLength * 0.65);
    elbowGroup.add(laserEdge);
  });

  // ==========================================
  // 4. SEGMENTED ABDOMEN, SHADOW STINGERS & STEALTH THRUSTERS
  // ==========================================
  const abdomenGroup = new THREE.Group();
  abdomenGroup.position.set(0, 0.1, -0.65);
  thoraxGroup.add(abdomenGroup);

  // 4 Smoothly Tapering Chitin Shell Segments
  [
    { z: 0.0, w: 1.25, h: 0.5, len: 0.6 },
    { z: -0.55, w: 0.95, h: 0.42, len: 0.55 },
    { z: -1.05, w: 0.7, h: 0.35, len: 0.5 },
    { z: -1.5, w: 0.48, h: 0.28, len: 0.45 },
  ].forEach((seg, idx) => {
    const segGeo = new THREE.CylinderGeometry(seg.w * 0.45, seg.w * 0.55, seg.len, 6);
    segGeo.rotateX(Math.PI / 2);
    segGeo.translate(0, 0.05 - idx * 0.03, seg.z);
    addPart(abdomenGroup, segGeo, idx % 2 === 0 ? matDarkSlate : matRoyalViolet, true);
  });

  // Tail Apex Cap with Dual Razor Shadow-Stinger Blades (z = -2.6m)
  const tailCap = new THREE.Group();
  tailCap.position.set(0, -0.05, -1.8);
  abdomenGroup.add(tailCap);

  [-0.14, 0.14].forEach((stingerX) => {
    const stingerGeo = new THREE.ConeGeometry(0.04, 0.85, 4);
    stingerGeo.rotateX(-Math.PI / 2);
    stingerGeo.rotateY(stingerX > 0 ? 0.1 : -0.1);
    stingerGeo.translate(stingerX, 0, -0.42);
    addPart(tailCap, stingerGeo, matChrome, true);
  });

  // Twin Stealth Vector Thrusters & Amethyst Plasma Exhausts
  [-0.22, 0.22].forEach((tx) => {
    const nozzleGeo = new THREE.CylinderGeometry(0.08, 0.11, 0.4, 8);
    nozzleGeo.rotateX(Math.PI / 2);
    nozzleGeo.translate(tx, 0.05, -0.15);
    addPart(tailCap, nozzleGeo, matBurnishedSteel, true);

    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.6, 8), matAmethystPlasma);
    flame.rotateX(Math.PI / 2);
    flame.position.set(tx, 0.05, -0.55);
    tailCap.add(flame);
  });

  // Solid Polished Amethyst Diamond Singularity Crystal in Dorsal Socket
  const coreGroup = new THREE.Group();
  coreGroup.position.set(0, 0.35, -0.4);
  abdomenGroup.add(coreGroup);

  const crystalGeo = new THREE.OctahedronGeometry(0.38, 0);
  crystalGeo.scale(0.8, 1.35, 0.32);
  const crystalMesh = new THREE.Mesh(crystalGeo, matAmethystCore);
  coreGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0xc084fc, 4.5, 5.5);
  coreLight.position.set(0, 0.25, 0);
  coreGroup.add(coreLight);

  // ==========================================
  // 5. 4 SEAMLESS HIERARCHICAL INSECTOID STALKER LEGS
  // ==========================================
  const legPlacements = [
    // Front Legs
    { side: -1, xAttach: -0.85, zAttach: 0.6, yaw: -Math.PI / 4, femurLen: 1.1, tibiaLen: 1.2 },
    { side: 1, xAttach: 0.85, zAttach: 0.6, yaw: Math.PI / 4, femurLen: 1.1, tibiaLen: 1.2 },
    // Rear Legs
    { side: -1, xAttach: -0.85, zAttach: -0.6, yaw: -Math.PI * 0.75, femurLen: 1.25, tibiaLen: 1.35 },
    { side: 1, xAttach: 0.85, zAttach: -0.6, yaw: Math.PI * 0.75, femurLen: 1.25, tibiaLen: 1.35 },
  ];

  legPlacements.forEach((cfg) => {
    // Level 1: Root Leg Sponson anchored directly to the thorax hull
    const legBase = new THREE.Group();
    legBase.position.set(cfg.xAttach, -0.05, cfg.zAttach);
    legBase.rotation.y = cfg.yaw;
    thoraxGroup.add(legBase);

    // Coxa Shoulder (Extends along +Z for coxaLength = 0.4m)
    const coxaLength = 0.4;
    const coxaGeo = new THREE.BoxGeometry(0.2, 0.18, coxaLength);
    coxaGeo.translate(0, 0, coxaLength * 0.5);
    addPart(legBase, coxaGeo, matDarkSlate, true);

    // Level 2: Femur Joint (Attached EXACTLY at the end of Coxa: z = coxaLength)
    const femurGroup = new THREE.Group();
    femurGroup.position.set(0, 0, coxaLength);
    femurGroup.rotation.x = Math.PI / 6; // Arches slightly downward/outward
    legBase.add(femurGroup);

    const femurGeo = new THREE.BoxGeometry(0.14, 0.14, cfg.femurLen);
    femurGeo.translate(0, 0, cfg.femurLen * 0.5);
    addPart(femurGroup, femurGeo, matRoyalViolet, true);

    // Bronze Hydraulic Damper along Femur
    const femurHyd = new THREE.CylinderGeometry(0.03, 0.03, cfg.femurLen * 0.85, 8);
    femurHyd.rotateX(Math.PI / 2);
    femurHyd.translate(0, 0.08, cfg.femurLen * 0.5);
    addPart(femurGroup, femurHyd, matBronze, true);

    // Bronze Knee Joint (at z = cfg.femurLen)
    const kneeJoint = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), matBronze);
    kneeJoint.position.set(0, 0, cfg.femurLen);
    femurGroup.add(kneeJoint);

    // Level 3: Tibia Ground Strut (Attached EXACTLY at the Knee: z = cfg.femurLen)
    const tibiaGroup = new THREE.Group();
    tibiaGroup.position.set(0, 0, cfg.femurLen);
    tibiaGroup.rotation.x = Math.PI / 2.5; // Bends down to ground
    femurGroup.add(tibiaGroup);

    const tibiaGeo = new THREE.BoxGeometry(0.11, 0.11, cfg.tibiaLen);
    tibiaGeo.translate(0, 0, cfg.tibiaLen * 0.5);
    addPart(tibiaGroup, tibiaGeo, matDarkSlate, true);

    // Level 4: Foot Pad & Ground Talon (Attached EXACTLY at z = cfg.tibiaLen)
    const footGroup = new THREE.Group();
    footGroup.position.set(0, 0, cfg.tibiaLen);
    tibiaGroup.add(footGroup);

    const talonGeo = new THREE.ConeGeometry(0.045, 0.35, 4);
    talonGeo.rotateX(Math.PI / 2);
    talonGeo.translate(0, 0, 0.18);
    addPart(footGroup, talonGeo, matChrome, true);

    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.45), matAmethystPlasma);
    pad.position.set(0, -0.06, 0.15);
    footGroup.add(pad);
  });

  // ==========================================
  // 6. ANIMATION TICK & PREDATORY MANTIS HOVER
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Predatory stalking hover dynamics with twitchy mantis attitude
    const hoverBob = Math.sin(time * 3.5) * 0.035;
    const hoverRoll = Math.cos(time * 2.2) * 0.02;
    const hoverPitch = Math.sin(time * 1.6) * 0.025;
    hoverRig.position.y = 0.52 + hoverBob;
    hoverRig.rotation.z = hoverRoll;
    hoverRig.rotation.x = hoverPitch;

    // Subtle twitching mantis scythe arm hunting motion
    scytheArms.forEach((arm, idx) => {
      const side = idx === 0 ? -1 : 1;
      arm.rotation.y = (side > 0 ? 0.15 : -0.15) + Math.sin(time * 2.8 + idx) * 0.08 * side;
      arm.rotation.x = Math.cos(time * 2.0 + idx) * 0.06;
    });

    // Singularity Core, Eyes & Plasma Breathing Pulse
    const pulse = 1.0 + Math.sin(time * 4.2) * 0.28 * currentFlux;
    matAmethystCore.emissiveIntensity = 4.5 * pulse;
    coreLight.intensity = 4.5 * pulse;

    matElectricMagenta.emissiveIntensity = 4.0 + Math.sin(time * 6.5) * 0.9 * currentFlux;
    matAmethystPlasma.emissiveIntensity = 4.2 + Math.cos(time * 3.8) * 0.8 * currentFlux;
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







