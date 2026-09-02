import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface VoidVindicatorModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 09. Vindicator (Void Faction) - Hercules Beetle Pneumatic Ram (Master AAA Redesign)
 * DISTINCTIVE SILHOUETTE: Colossal Dual Hercules Beetle Horns enclosing a High-Impact Pneumatic Punch Ram with 6 Heavy Legs.
 * 100% RHINOCEROS / HERCULES BEETLE BIO-MECHA DNA:
 * - Colossal dual Hercules beetle horns (upper arched thoracic horn + lower cephalic horn, z = +4.5m)
 * - High-impact pneumatic punch ram with coiled shock springs and diamond-headed kinetic breaker
 * - Heavy domed beetle pronotum and split elytra carapace shell in Dark Slate & Royal Violet
 * - 6 articulated heavy beetle crawler limbs with anodized indigo-steel hydraulic dampers & amethyst plasma footpads
 * - Solid polished translucent amethyst diamond singularity crystal core in thoracic reactor well (4.5 intensity)
 */
export function buildVoidVindicatorBattering(): VoidVindicatorModelInstance {
  const root = new THREE.Group();
  root.name = 'void_vindicator_hercules_beetle_ram';
  const materials: THREE.Material[] = [];
  let punchRam: THREE.Group | null = null;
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
  const matIndigoSteel = createAnimeCelMaterial({ color: 0x6d28d9, roughness: 0.22, metalness: 0.85 });
  materials.push(matIndigoSteel);

  // Glowing Electric Magenta Energy Conduits & Shock Fields (#E879F9)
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

  // Hover Rig Group (elevated 0.58m for heavy juggernaut posture)
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.58;
  root.add(hoverRig);

  // ==========================================
  // 2. CEPHALOTHORAX (BEETLE BODY CHASSIS)
  // ==========================================
  const bodyGroup = new THREE.Group();
  hoverRig.add(bodyGroup);

  // Massive Lower Armored Chassis Tub (Dark Slate)
  const tubShape = new THREE.Shape();
  tubShape.moveTo(0, 2.2);             // Glacis Prow
  tubShape.lineTo(1.3, 1.4);           // Pronotum Right Corner
  tubShape.lineTo(1.55, 0.0);          // Mid-Flank Right
  tubShape.lineTo(1.35, -1.8);         // Rear Hip Right
  tubShape.lineTo(-1.35, -1.8);        // Rear Hip Left
  tubShape.lineTo(-1.55, 0.0);         // Mid-Flank Left
  tubShape.lineTo(-1.3, 1.4);          // Pronotum Left Corner
  tubShape.closePath();

  const tubGeo = new THREE.ExtrudeGeometry(tubShape, { depth: 0.65, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 });
  tubGeo.center();
  tubGeo.rotateX(-Math.PI / 2);
  addPart(bodyGroup, tubGeo, matDarkSlate, true);

  // Armored Beetle Pronotum Shield
  const pronotumShape = new THREE.Shape();
  pronotumShape.moveTo(0, 2.0);
  pronotumShape.lineTo(1.1, 1.3);
  pronotumShape.lineTo(1.3, 0.3);
  pronotumShape.lineTo(-1.3, 0.3);
  pronotumShape.lineTo(-1.1, 1.3);
  pronotumShape.closePath();

  const pronotumGeo = new THREE.ExtrudeGeometry(pronotumShape, { depth: 0.42, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06 });
  pronotumGeo.center();
  pronotumGeo.rotateX(-Math.PI / 2);
  pronotumGeo.translate(0, 0.45, 1.05);
  addPart(bodyGroup, pronotumGeo, matRoyalViolet, true);

  // Dual Lateral Compound Beetle Eye Domes
  [-1.05, 1.05].forEach((eyeX) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), matElectricMagenta);
    eye.position.set(eyeX, 0.42, 1.25);
    bodyGroup.add(eye);
  });

  // Solid Polished Amethyst Diamond Singularity Core
  const crystalGeo = new THREE.OctahedronGeometry(0.48, 0);
  crystalGeo.scale(0.85, 1.4, 0.38);
  const crystalMesh = new THREE.Mesh(crystalGeo, matAmethystCore);
  crystalMesh.position.set(0, 0.62, 0.2);
  bodyGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0xc084fc, 4.5, 6.5);
  coreLight.position.set(0, 0.9, 0.2);
  bodyGroup.add(coreLight);

  // ==========================================
  // 3. COLOSSAL DUAL HERCULES BEETLE HORNS & PNEUMATIC PILE-DRIVER
  // ==========================================
  const hornGroup = new THREE.Group();
  hornGroup.position.set(0, 0.2, 1.8);
  bodyGroup.add(hornGroup);

  // Upper Arched Hercules Thoracic Horn (Sweeps over top to z = +4.5m)
  const upperHornCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.4, 0),
    new THREE.Vector3(0, 1.1, 1.0),
    new THREE.Vector3(0, 1.4, 2.0),
    new THREE.Vector3(0, 1.1, 2.6),
    new THREE.Vector3(0, 0.5, 2.9),
  ]);
  const upperHornGeo = new THREE.TubeGeometry(upperHornCurve, 20, 0.22, 8, false);
  addPart(hornGroup, upperHornGeo, matDarkSlate, true);

  // Chrome Razor Edge on Upper Horn
  const upperBladeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.15, 1.0),
    new THREE.Vector3(0, 1.48, 2.0),
    new THREE.Vector3(0, 1.18, 2.6),
    new THREE.Vector3(0, 0.55, 2.95),
  ]);
  const upperBladeGeo = new THREE.TubeGeometry(upperBladeCurve, 16, 0.07, 6, false);
  addPart(hornGroup, upperBladeGeo, matChrome, true);

  // Lower Cephalic Horn Tusk (Curves up from bottom to z = +3.8m)
  const lowerHornCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.1, 0),
    new THREE.Vector3(0, -0.3, 0.9),
    new THREE.Vector3(0, -0.2, 1.8),
    new THREE.Vector3(0, 0.2, 2.4),
  ]);
  const lowerHornGeo = new THREE.TubeGeometry(lowerHornCurve, 16, 0.18, 8, false);
  addPart(hornGroup, lowerHornGeo, matRoyalViolet, true);

  // High-Impact Pneumatic Hydraulic Punch Ram (Centered between the two horns)
  const ramAssembly = new THREE.Group();
  ramAssembly.position.set(0, 0.4, 0.2);
  hornGroup.add(ramAssembly);
  punchRam = ramAssembly;

  // Heavy Outer Hydraulic Chamber Cylinder
  const chamberGeo = new THREE.CylinderGeometry(0.35, 0.42, 1.6, 12);
  chamberGeo.rotateX(Math.PI / 2);
  chamberGeo.translate(0, 0, 0.8);
  addPart(ramAssembly, chamberGeo, matIndigoSteel, true);

  // Coiled Heavy Bronze/Indigo Shock Spring
  const springCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.25, -0.25, 0.4),
    new THREE.Vector3(0.25, -0.25, 0.7),
    new THREE.Vector3(0.25, 0.25, 1.0),
    new THREE.Vector3(-0.25, 0.25, 1.3),
  ]);
  const springGeo = new THREE.TubeGeometry(springCurve, 16, 0.05, 6, false);
  addPart(ramAssembly, springGeo, matIndigoSteel, true);

  // Diamond-Headed Kinetic Punch Hammer Head (at z = +2.2m)
  const hammerGeo = new THREE.CylinderGeometry(0.32, 0.38, 0.65, 8);
  hammerGeo.rotateX(Math.PI / 2);
  hammerGeo.translate(0, 0, 1.9);
  addPart(ramAssembly, hammerGeo, matBurnishedSteel, true);

  const breakerTipGeo = new THREE.OctahedronGeometry(0.28, 0);
  breakerTipGeo.scale(1.0, 1.0, 1.4);
  breakerTipGeo.translate(0, 0, 2.3);
  addPart(ramAssembly, breakerTipGeo, matChrome, true);

  // ==========================================
  // 4. SPLIT ELYTRA CARAPACE SHELL (BEETLE BACK)
  // ==========================================
  const elytraGroup = new THREE.Group();
  elytraGroup.position.set(0, 0.25, -0.5);
  bodyGroup.add(elytraGroup);

  [-1.0, 1.0].forEach((sideX) => {
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0.05, 0.8);
    wingShape.lineTo(1.15, 0.5);
    wingShape.lineTo(1.35, -0.8);
    wingShape.lineTo(0.8, -1.6);
    wingShape.lineTo(0.05, -1.6);
    wingShape.closePath();

    const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.42, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06 });
    wingGeo.center();
    wingGeo.rotateX(-Math.PI / 2);
    wingGeo.scale(sideX, 1, 1);
    wingGeo.translate(sideX * 0.65, 0.3, -0.4);
    addPart(elytraGroup, wingGeo, matRoyalViolet, true);
  });

  // Glowing Spine Seam
  const spineGeo = new THREE.BoxGeometry(0.14, 0.1, 2.4);
  spineGeo.translate(0, 0.52, -0.4);
  const spineMesh = new THREE.Mesh(spineGeo, matElectricMagenta);
  elytraGroup.add(spineMesh);

  // ==========================================
  // 5. 6 HEAVY ARMORED BEETLE CRAWLER LEGS
  // ==========================================
  const legConfigs = [
    // Left Side (3 Legs)
    { side: -1, xAttach: -1.3, zAttach: 0.9, yaw: -Math.PI / 5, phase: 0 },         // L1: Front-Left
    { side: -1, xAttach: -1.45, zAttach: 0.0, yaw: -Math.PI * 0.5, phase: Math.PI }, // L2: Mid-Left
    { side: -1, xAttach: -1.3, zAttach: -0.9, yaw: -Math.PI * 0.8, phase: 0 },     // L3: Rear-Left
    // Right Side (3 Legs)
    { side: 1, xAttach: 1.3, zAttach: 0.9, yaw: Math.PI / 5, phase: Math.PI },     // R1: Front-Right
    { side: 1, xAttach: 1.45, zAttach: 0.0, yaw: Math.PI * 0.5, phase: 0 },        // R2: Mid-Right
    { side: 1, xAttach: 1.3, zAttach: -0.9, yaw: Math.PI * 0.8, phase: Math.PI }   // R3: Rear-Right
  ];

  legConfigs.forEach((cfg) => {
    // Level 1: Root Leg Sponson
    const legBase = new THREE.Group();
    legBase.position.set(cfg.xAttach, -0.05, cfg.zAttach);
    legBase.rotation.y = cfg.yaw;
    bodyGroup.add(legBase);
    beetleLegs.push({ group: legBase, phase: cfg.phase, baseYaw: cfg.yaw });

    // Coxa Shoulder (Extends along +Z for coxaLength = 0.48m)
    const coxaLength = 0.48;
    const coxaGeo = new THREE.BoxGeometry(0.26, 0.22, coxaLength);
    coxaGeo.translate(0, 0, coxaLength * 0.5);
    addPart(legBase, coxaGeo, matDarkSlate, true);

    // Level 2: Heavy Femur Arm (Extends along +Z for femurLength = 1.15m)
    const femurLength = 1.15;
    const femurGroup = new THREE.Group();
    femurGroup.position.set(0, 0, coxaLength);
    femurGroup.rotation.x = Math.PI / 6; // Arches downward/outward
    legBase.add(femurGroup);

    const femurGeo = new THREE.BoxGeometry(0.2, 0.2, femurLength);
    femurGeo.translate(0, 0, femurLength * 0.5);
    addPart(femurGroup, femurGeo, matRoyalViolet, true);

    // Indigo Titanium Damper
    const femurHyd = new THREE.CylinderGeometry(0.045, 0.045, femurLength * 0.85, 8);
    femurHyd.rotateX(Math.PI / 2);
    femurHyd.translate(0, 0.12, femurLength * 0.5);
    addPart(femurGroup, femurHyd, matIndigoSteel, true);

    // Level 3: Tibia Ground Strut (Extends along +Z for tibiaLength = 1.25m)
    const kneeJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.24, 10), matIndigoSteel);
    kneeJoint.rotation.z = Math.PI / 2;
    kneeJoint.position.set(0, 0, femurLength);
    femurGroup.add(kneeJoint);

    const tibiaLength = 1.25;
    const tibiaGroup = new THREE.Group();
    tibiaGroup.position.set(0, 0, femurLength);
    tibiaGroup.rotation.x = Math.PI / 2.3; // Bends down to ground
    femurGroup.add(tibiaGroup);

    const tibiaGeo = new THREE.BoxGeometry(0.16, 0.16, tibiaLength);
    tibiaGeo.translate(0, 0, tibiaLength * 0.5);
    addPart(tibiaGroup, tibiaGeo, matDarkSlate, true);

    // Level 4: Foot Pad & Ground Talon (Attached at z = tibiaLength)
    const footGroup = new THREE.Group();
    footGroup.position.set(0, 0, tibiaLength);
    tibiaGroup.add(footGroup);

    const talonGeo = new THREE.ConeGeometry(0.07, 0.45, 4);
    talonGeo.rotateX(Math.PI / 2);
    talonGeo.translate(0, 0, 0.22);
    addPart(footGroup, talonGeo, matChrome, true);

    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.06, 0.55), matAmethystPlasma);
    pad.position.set(0, -0.06, 0.16);
    footGroup.add(pad);
  });

  // ==========================================
  // 6. ANIMATION TICK & PILE-DRIVER IMPACT
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Heavy Juggernaut Hover Bob
    const hoverBob = Math.sin(time * 3.0) * 0.03;
    const hoverRoll = Math.cos(time * 2.0) * 0.015;
    hoverRig.position.y = 0.58 + hoverBob;
    hoverRig.rotation.z = hoverRoll;

    // Heavy Beetle Crawling Gait
    const gaitSpeed = 3.6 * currentFlux;
    beetleLegs.forEach((leg) => {
      const legStride = Math.sin(time * gaitSpeed + leg.phase) * 0.08;
      const legLift = Math.max(0, Math.cos(time * gaitSpeed + leg.phase)) * 0.05;
      leg.group.rotation.y = leg.baseYaw + legStride;
      leg.group.position.y = -0.05 + legLift;
    });

    // Pneumatic Punch Ram Piston Cycle (Hard forward strike & slow return)
    if (punchRam) {
      const cycle = (time * 1.8) % (Math.PI * 2);
      const stroke = cycle < 0.8 ? Math.sin(cycle * (Math.PI / 0.8)) * 0.45 : 0;
      punchRam.position.z = 0.2 + stroke * currentFlux;
    }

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


