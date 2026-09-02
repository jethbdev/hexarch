import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface VoidVanguardModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 01. Vanguard (Void Faction) - Lucanid Stag-Beetle Heavy Assault Tank (Master AAA Redesign)
 * DISTINCTIVE SILHOUETTE: Massive Swept Stag-Beetle Pincer Mandibles with Split Elytra Carapace & 6 Heavy Beetle Legs.
 * 100% STAG BEETLE / INSECTOID BIO-MECHA DNA:
 * - Colossal curved forward-reaching pincer mandibles (antlers, z = +4.2m) with inner crushing serrations
 * - Armored beetle pronotum (head/neck plate) with dual lateral glowing magenta compound eyes
 * - Split dorsal elytra carapace shells in Royal Violet & Dark Slate over central spine conduit
 * - Solid polished translucent amethyst diamond singularity core nestled in the thoracic reactor well (4.5 intensity)
 * - 6 heavy armored beetle crawler limbs with bronze hydraulic shock absorbers and amethyst plasma footpads
 */
export function buildVoidVanguardCrawler(): VoidVanguardModelInstance {
  const root = new THREE.Group();
  root.name = 'void_vanguard_stag_beetle_tank';
  const materials: THREE.Material[] = [];
  const mandibles: THREE.Group[] = [];
  const beetleLegs: { group: THREE.Group; phase: number; baseYaw: number }[] = [];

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

  // Glowing Electric Magenta Energy Conduits & Compound Optics (#E879F9)
  const matElectricMagenta = new THREE.MeshStandardMaterial({
    color: 0xe879f9,
    emissive: 0xe879f9,
    emissiveIntensity: 4.0,
    roughness: 0.2,
    metalness: 0.1,
  });
  materials.push(matElectricMagenta);

  // Violent Amethyst Plasma Levitation Cushion Material (#C084FC)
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

  // Hover Rig Group (elevated 0.55m for aggressive beetle stance)
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.55;
  root.add(hoverRig);

  // ==========================================
  // 2. CEPHALOTHORAX & PRONOTUM (HEAD & NECK SHIELD)
  // ==========================================
  const bodyGroup = new THREE.Group();
  hoverRig.add(bodyGroup);

  // Lower Armored Chassis Tub (Dark Slate)
  const tubShape = new THREE.Shape();
  tubShape.moveTo(0, 2.0);             // Head Glacis Apex
  tubShape.lineTo(1.1, 1.4);           // Pronotum Right Corner
  tubShape.lineTo(1.4, 0.2);           // Mid-Thorax Flank Right
  tubShape.lineTo(1.2, -1.6);          // Rear Hip Right
  tubShape.lineTo(-1.2, -1.6);         // Rear Hip Left
  tubShape.lineTo(-1.4, 0.2);          // Mid-Thorax Flank Left
  tubShape.lineTo(-1.1, 1.4);          // Pronotum Left Corner
  tubShape.closePath();

  const tubGeo = new THREE.ExtrudeGeometry(tubShape, { depth: 0.55, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 });
  tubGeo.center();
  tubGeo.rotateX(-Math.PI / 2);
  addPart(bodyGroup, tubGeo, matDarkSlate, true);

  // Armored Beetle Pronotum Shield (Head / Shoulder Crest)
  const pronotumShape = new THREE.Shape();
  pronotumShape.moveTo(0, 1.85);
  pronotumShape.lineTo(0.95, 1.3);
  pronotumShape.lineTo(1.15, 0.4);
  pronotumShape.lineTo(-1.15, 0.4);
  pronotumShape.lineTo(-0.95, 1.3);
  pronotumShape.closePath();

  const pronotumGeo = new THREE.ExtrudeGeometry(pronotumShape, { depth: 0.35, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
  pronotumGeo.center();
  pronotumGeo.rotateX(-Math.PI / 2);
  pronotumGeo.translate(0, 0.35, 1.05);
  addPart(bodyGroup, pronotumGeo, matRoyalViolet, true);

  // Dual Lateral Compound Beetle Eye Domes
  [-0.95, 0.95].forEach((eyeX) => {
    const eyeBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.15, 8), matBurnishedSteel);
    eyeBezel.position.set(eyeX, 0.32, 1.25);
    eyeBezel.rotation.x = Math.PI / 4;
    eyeBezel.rotation.z = eyeX > 0 ? -0.3 : 0.3;
    bodyGroup.add(eyeBezel);

    const eyeDome = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), matElectricMagenta);
    eyeDome.position.set(eyeX, 0.38, 1.28);
    bodyGroup.add(eyeDome);
  });

  // ==========================================
  // 3. MASSIVE CURVED STAG BEETLE PINCER MANDIBLES (ANTLERS)
  // ==========================================
  [-1.0, 1.0].forEach((sideX) => {
    // Level 1: Mandible Base Pivot
    const mandibleBase = new THREE.Group();
    mandibleBase.position.set(sideX * 0.65, 0.15, 1.85);
    bodyGroup.add(mandibleBase);
    mandibles.push(mandibleBase);

    // Heavy Bronze Hinge Bushing
    const hingeGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.35, 10);
    addPart(mandibleBase, hingeGeo, matBronze, true);

    // Curved Antler Mandible Horn (Reaches forward to z = +4.2m)
    const hornCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(sideX * 0.45, 0.1, 1.1),   // Sweeps outward
      new THREE.Vector3(sideX * 0.65, 0.15, 1.9),  // Outer apex
      new THREE.Vector3(sideX * 0.25, 0.12, 2.5),  // Sweeps inward
      new THREE.Vector3(sideX * -0.15, 0.08, 2.9), // Inward hook tip
    ]);
    const hornGeo = new THREE.TubeGeometry(hornCurve, 20, 0.18, 8, false);
    addPart(mandibleBase, hornGeo, matDarkSlate, true);

    // Chrome Razor Ramming Edge along the outer arc
    const bladeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sideX * 0.48, 0.1, 1.1),
      new THREE.Vector3(sideX * 0.72, 0.15, 1.9),
      new THREE.Vector3(sideX * 0.32, 0.12, 2.5),
      new THREE.Vector3(sideX * -0.18, 0.08, 2.95),
    ]);
    const bladeGeo = new THREE.TubeGeometry(bladeCurve, 16, 0.06, 6, false);
    addPart(mandibleBase, bladeGeo, matChrome, true);

    // 3 Inward-Pointing Crushing Teeth along the inner mandible curve
    [
      { t: 0.35, pos: new THREE.Vector3(sideX * 0.15, 0.1, 1.4), rot: sideX > 0 ? -0.8 : 0.8 },
      { t: 0.65, pos: new THREE.Vector3(sideX * 0.35, 0.12, 2.0), rot: sideX > 0 ? -1.1 : 1.1 },
      { t: 0.85, pos: new THREE.Vector3(sideX * 0.1, 0.1, 2.55), rot: sideX > 0 ? -1.4 : 1.4 },
    ].forEach((tooth) => {
      const toothGeo = new THREE.ConeGeometry(0.08, 0.35, 4);
      toothGeo.rotateZ(tooth.rot);
      toothGeo.rotateX(Math.PI / 2);
      toothGeo.translate(tooth.pos.x, tooth.pos.y, tooth.pos.z);
      addPart(mandibleBase, toothGeo, matChrome, true);
    });

    // Bronze Hydraulic Power Actuator Ram behind Mandible
    const ramGeo = new THREE.CylinderGeometry(0.06, 0.06, 1.2, 8);
    ramGeo.rotateX(Math.PI / 3.5);
    ramGeo.translate(sideX * 0.25, 0.25, 0.5);
    addPart(mandibleBase, ramGeo, matBronze, true);
  });

  // ==========================================
  // 4. SPLIT ELYTRA ARMOR CARAPACE (BEETLE WING CASES) & CORE
  // ==========================================
  const elytraGroup = new THREE.Group();
  elytraGroup.position.set(0, 0.2, -0.4);
  bodyGroup.add(elytraGroup);

  // Left & Right Curved Elytra Shell Plates (Split down the middle)
  [-1.0, 1.0].forEach((sideX) => {
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0.05, 0.7);
    wingShape.lineTo(0.95, 0.5);
    wingShape.lineTo(1.15, -0.6);
    wingShape.lineTo(0.65, -1.35);
    wingShape.lineTo(0.05, -1.35);
    wingShape.closePath();

    const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.35, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
    wingGeo.center();
    wingGeo.rotateX(-Math.PI / 2);
    wingGeo.scale(sideX, 1, 1);
    wingGeo.translate(sideX * 0.55, 0.22, -0.3);
    addPart(elytraGroup, wingGeo, matRoyalViolet, true);
  });

  // Central Glowing Electric Magenta Spine Seam
  const spineGeo = new THREE.BoxGeometry(0.12, 0.08, 2.2);
  spineGeo.translate(0, 0.38, -0.3);
  const spineMesh = new THREE.Mesh(spineGeo, matElectricMagenta);
  elytraGroup.add(spineMesh);

  // Solid Polished Amethyst Diamond Singularity Core in Thoracic Well
  const crystalGeo = new THREE.OctahedronGeometry(0.45, 0);
  crystalGeo.scale(0.85, 1.35, 0.38);
  const crystalMesh = new THREE.Mesh(crystalGeo, matAmethystCore);
  crystalMesh.position.set(0, 0.48, 0.35);
  bodyGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0xc084fc, 4.5, 6.0);
  coreLight.position.set(0, 0.75, 0.35);
  bodyGroup.add(coreLight);

  // ==========================================
  // 5. 6 HEAVY ARMORED BEETLE CRAWLER LEGS
  // ==========================================
  const legConfigs = [
    // Left Side (3 Legs)
    { side: -1, xAttach: -1.2, zAttach: 0.8, yaw: -Math.PI / 5, phase: 0 },         // L1: Front-Left
    { side: -1, xAttach: -1.35, zAttach: 0.0, yaw: -Math.PI * 0.5, phase: Math.PI }, // L2: Mid-Left
    { side: -1, xAttach: -1.2, zAttach: -0.8, yaw: -Math.PI * 0.8, phase: 0 },     // L3: Rear-Left
    // Right Side (3 Legs)
    { side: 1, xAttach: 1.2, zAttach: 0.8, yaw: Math.PI / 5, phase: Math.PI },     // R1: Front-Right
    { side: 1, xAttach: 1.35, zAttach: 0.0, yaw: Math.PI * 0.5, phase: 0 },        // R2: Mid-Right
    { side: 1, xAttach: 1.2, zAttach: -0.8, yaw: Math.PI * 0.8, phase: Math.PI }   // R3: Rear-Right
  ];

  legConfigs.forEach((cfg) => {
    // Level 1: Root Leg Sponson anchored directly into chassis
    const legBase = new THREE.Group();
    legBase.position.set(cfg.xAttach, -0.05, cfg.zAttach);
    legBase.rotation.y = cfg.yaw;
    bodyGroup.add(legBase);
    beetleLegs.push({ group: legBase, phase: cfg.phase, baseYaw: cfg.yaw });

    // Coxa Shoulder (Extends along +Z for coxaLength = 0.45m)
    const coxaLength = 0.45;
    const coxaGeo = new THREE.BoxGeometry(0.24, 0.2, coxaLength);
    coxaGeo.translate(0, 0, coxaLength * 0.5);
    addPart(legBase, coxaGeo, matDarkSlate, true);

    // Level 2: Heavy Femur Arm (Extends along +Z for femurLength = 1.1m)
    const femurLength = 1.1;
    const femurGroup = new THREE.Group();
    femurGroup.position.set(0, 0, coxaLength);
    femurGroup.rotation.x = Math.PI / 6; // Arches downward/outward
    legBase.add(femurGroup);

    const femurGeo = new THREE.BoxGeometry(0.18, 0.18, femurLength);
    femurGeo.translate(0, 0, femurLength * 0.5);
    addPart(femurGroup, femurGeo, matRoyalViolet, true);

    // Bronze Hydraulic Damper Cylinder along Femur
    const femurHyd = new THREE.CylinderGeometry(0.04, 0.04, femurLength * 0.85, 8);
    femurHyd.rotateX(Math.PI / 2);
    femurHyd.translate(0, 0.1, femurLength * 0.5);
    addPart(femurGroup, femurHyd, matBronze, true);

    // Bronze Knee Joint (at z = femurLength)
    const kneeJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.22, 10), matBronze);
    kneeJoint.rotation.z = Math.PI / 2;
    kneeJoint.position.set(0, 0, femurLength);
    femurGroup.add(kneeJoint);

    // Level 3: Tibia Ground Strut (Extends along +Z for tibiaLength = 1.2m)
    const tibiaLength = 1.2;
    const tibiaGroup = new THREE.Group();
    tibiaGroup.position.set(0, 0, femurLength);
    tibiaGroup.rotation.x = Math.PI / 2.3; // Bends down to ground
    femurGroup.add(tibiaGroup);

    const tibiaGeo = new THREE.BoxGeometry(0.14, 0.14, tibiaLength);
    tibiaGeo.translate(0, 0, tibiaLength * 0.5);
    addPart(tibiaGroup, tibiaGeo, matDarkSlate, true);

    // Level 4: Foot Pad & Ground Talon (Attached at z = tibiaLength)
    const footGroup = new THREE.Group();
    footGroup.position.set(0, 0, tibiaLength);
    tibiaGroup.add(footGroup);

    const talonGeo = new THREE.ConeGeometry(0.06, 0.4, 4);
    talonGeo.rotateX(Math.PI / 2);
    talonGeo.translate(0, 0, 0.2);
    addPart(footGroup, talonGeo, matChrome, true);

    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.5), matAmethystPlasma);
    pad.position.set(0, -0.06, 0.15);
    footGroup.add(pad);
  });

  // ==========================================
  // 6. ANIMATION TICK & HEAVY BEETLE CHARGE
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Heavy, menacing stalking hover bob
    const hoverBob = Math.sin(time * 3.2) * 0.03;
    const hoverRoll = Math.cos(time * 2.2) * 0.015;
    hoverRig.position.y = 0.55 + hoverBob;
    hoverRig.rotation.z = hoverRoll;

    // Alternating Heavy Beetle Walking Gait
    const gaitSpeed = 3.8 * currentFlux;
    beetleLegs.forEach((leg) => {
      const legStride = Math.sin(time * gaitSpeed + leg.phase) * 0.08;
      const legLift = Math.max(0, Math.cos(time * gaitSpeed + leg.phase)) * 0.05;
      leg.group.rotation.y = leg.baseYaw + legStride;
      leg.group.position.y = -0.05 + legLift;
    });

    // Pincer Mandibles Dynamic Snapping / Crushing Motion
    const mandibleGrip = Math.sin(time * 2.5) * 0.08 * currentFlux;
    mandibles.forEach((m, idx) => {
      m.rotation.y = idx === 0 ? -mandibleGrip : mandibleGrip;
    });

    // Singularity Core & Conduits Radiance Breathing Pulse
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


