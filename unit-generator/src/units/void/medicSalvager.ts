import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface VoidMedicModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 07. Medic / Salvager (Void Faction) - Dread-Weaver Spider Tank (Master AAA Redesign)
 * DISTINCTIVE SILHOUETTE: Heavy Arachnid Bio-Mecha with 8 Seamlessly Connected Grounded Spider Legs.
 * 100% SEAMLESS WATERTIGHT HIERARCHICAL ANATOMY (Zero floating disconnected parts):
 * - Cephalothorax front hull with recessed 8-optic magenta targeting visor
 * - Dual articulated nanite-suture welder arms extending from the prow
 * - Segmented 3-tier armored abdomen crucible seamlessly cradling the solid Amethyst Diamond Core
 * - 8 heavy spider legs built with hierarchical joints (Coxa -> Femur -> Knee -> Tibia -> Talon -> Plasma Pad)
 */
export function buildVoidMedicSalvager(): VoidMedicModelInstance {
  const root = new THREE.Group();
  root.name = 'void_medic_dread_weaver_spider';
  const materials: THREE.Material[] = [];
  const sutureArms: THREE.Group[] = [];
  const spiderLegs: { group: THREE.Group; femurGroup: THREE.Group; phase: number; baseYaw: number }[] = [];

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

  // Glowing Electric Magenta Nanite Conduits & Suture Emitters (#E879F9)
  const matElectricMagenta = new THREE.MeshStandardMaterial({
    color: 0xe879f9,
    emissive: 0xe879f9,
    emissiveIntensity: 4.0,
    roughness: 0.2,
    metalness: 0.1,
  });
  materials.push(matElectricMagenta);

  // Violent Amethyst Bio-Plasma Serum & Levitation Cushion (#C084FC)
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

  // Hover Rig Group (elevated 0.6m for grounded spider stance)
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.6;
  root.add(hoverRig);

  // ==========================================
  // 2. CEPHALOTHORAX (SOLID MAIN CHASSIS)
  // ==========================================
  const bodyGroup = new THREE.Group();
  hoverRig.add(bodyGroup);

  // Lower Armored Tub Chassis
  const tubShape = new THREE.Shape();
  tubShape.moveTo(0, 1.3);             // Front Prow
  tubShape.lineTo(0.95, 0.7);          // Front-Right Shoulder
  tubShape.lineTo(1.05, -0.4);         // Mid-Right Hip
  tubShape.lineTo(0.65, -1.3);         // Aft Right
  tubShape.lineTo(-0.65, -1.3);        // Aft Left
  tubShape.lineTo(-1.05, -0.4);        // Mid-Left Hip
  tubShape.lineTo(-0.95, 0.7);         // Front-Left Shoulder
  tubShape.closePath();

  const tubGeo = new THREE.ExtrudeGeometry(tubShape, { depth: 0.55, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06 });
  tubGeo.center();
  tubGeo.rotateX(-Math.PI / 2);
  addPart(bodyGroup, tubGeo, matDarkSlate, true);

  // Upper Royal Violet Armor Carapace Shell
  const carapaceShape = new THREE.Shape();
  carapaceShape.moveTo(0, 1.05);
  carapaceShape.lineTo(0.75, 0.5);
  carapaceShape.lineTo(0.85, -0.3);
  carapaceShape.lineTo(0.5, -1.05);
  carapaceShape.lineTo(-0.5, -1.05);
  carapaceShape.lineTo(-0.85, -0.3);
  carapaceShape.lineTo(-0.75, 0.5);
  carapaceShape.closePath();

  const carapaceGeo = new THREE.ExtrudeGeometry(carapaceShape, { depth: 0.35, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
  carapaceGeo.center();
  carapaceGeo.rotateX(-Math.PI / 2);
  carapaceGeo.translate(0, 0.32, 0);
  addPart(bodyGroup, carapaceGeo, matRoyalViolet, true);

  // Recessed Front Sensor Visor with 8 Glowing Magenta Optics
  const visorHousing = new THREE.BoxGeometry(0.85, 0.18, 0.25);
  visorHousing.translate(0, 0.2, 1.25);
  addPart(bodyGroup, visorHousing, matBurnishedSteel, true);

  const eyeOffsets = [
    { x: -0.32, y: 0.22, z: 1.38, r: 0.045 },
    { x: -0.21, y: 0.24, z: 1.39, r: 0.055 },
    { x: -0.07, y: 0.25, z: 1.4, r: 0.065 },
    { x: 0.07, y: 0.25, z: 1.4, r: 0.065 },
    { x: 0.21, y: 0.24, z: 1.39, r: 0.055 },
    { x: 0.32, y: 0.22, z: 1.38, r: 0.045 },
    { x: -0.14, y: 0.14, z: 1.38, r: 0.05 },
    { x: 0.14, y: 0.14, z: 1.38, r: 0.05 },
  ];

  eyeOffsets.forEach((eye) => {
    const eyeMesh = new THREE.Mesh(new THREE.SphereGeometry(eye.r, 8, 8), matElectricMagenta);
    eyeMesh.position.set(eye.x, eye.y, eye.z);
    bodyGroup.add(eyeMesh);
  });

  // ==========================================
  // 3. DUAL ARTICULATED NANITE SUTURE WELDER ARMS
  // ==========================================
  [-0.4, 0.4].forEach((armX) => {
    const armBase = new THREE.Group();
    armBase.position.set(armX, 0, 1.3);
    bodyGroup.add(armBase);
    sutureArms.push(armBase);

    // Shoulder Joint
    const shoulderGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.2, 8);
    shoulderGeo.rotateZ(Math.PI / 2);
    addPart(armBase, shoulderGeo, matBurnishedSteel, true);

    // Arm Link (length = 0.65)
    const armLinkGeo = new THREE.BoxGeometry(0.12, 0.12, 0.65);
    armLinkGeo.translate(0, 0, 0.325);
    addPart(armBase, armLinkGeo, matDarkSlate, true);

    // Bronze Hydraulic Piston
    const hydGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.45, 8);
    hydGeo.rotateX(Math.PI / 3);
    hydGeo.translate(armX > 0 ? 0.07 : -0.07, 0.08, 0.28);
    addPart(armBase, hydGeo, matBronze, true);

    // Welder Tool Head at End of Arm (z = 0.65)
    const toolHead = new THREE.Group();
    toolHead.position.set(0, 0, 0.65);
    armBase.add(toolHead);

    const headGeo = new THREE.BoxGeometry(0.15, 0.15, 0.3);
    headGeo.translate(0, 0, 0.15);
    addPart(toolHead, headGeo, matRoyalViolet, true);

    const needleGeo = new THREE.ConeGeometry(0.04, 0.5, 4);
    needleGeo.rotateX(Math.PI / 2);
    needleGeo.translate(0, 0, 0.45);
    addPart(toolHead, needleGeo, matChrome, true);

    const diode = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), matElectricMagenta);
    diode.position.set(0, 0, 0.32);
    toolHead.add(diode);
  });

  // ==========================================
  // 4. REAR ABDOMEN CRUCIBLE & SINGULARITY REACTOR
  // ==========================================
  const crucibleGroup = new THREE.Group();
  crucibleGroup.position.set(0, 0.28, -0.45);
  bodyGroup.add(crucibleGroup);

  // Stepped Hexagonal Crucible Well
  const collarGeo = new THREE.CylinderGeometry(0.7, 0.9, 0.4, 6);
  collarGeo.scale(1.15, 1.0, 1.3);
  addPart(crucibleGroup, collarGeo, matDarkSlate, true);

  // Solid Polished Amethyst Diamond Singularity Crystal Prism (NO WIREFRAME CAGE)
  const crystalGeo = new THREE.OctahedronGeometry(0.42, 0);
  crystalGeo.scale(0.8, 1.35, 0.32);
  const crystalMesh = new THREE.Mesh(crystalGeo, matAmethystCore);
  crystalMesh.position.set(0, 0.38, 0);
  crucibleGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0xc084fc, 4.5, 5.5);
  coreLight.position.set(0, 0.65, 0);
  crucibleGroup.add(coreLight);

  // 3 Rear Bio-Suture Spinneret Nozzles
  const spinneretGroup = new THREE.Group();
  spinneretGroup.position.set(0, -0.15, -1.35);
  bodyGroup.add(spinneretGroup);

  [-0.22, 0, 0.22].forEach((spX, idx) => {
    const nozzleGeo = new THREE.CylinderGeometry(0.05, 0.07, 0.35, 8);
    nozzleGeo.rotateX(Math.PI / 2);
    nozzleGeo.translate(spX, idx === 1 ? 0.08 : 0, 0);
    addPart(spinneretGroup, nozzleGeo, matBurnishedSteel, true);

    const laser = new THREE.Mesh(new THREE.CircleGeometry(0.04, 8), matElectricMagenta);
    laser.position.set(spX, idx === 1 ? 0.08 : 0, -0.18);
    laser.rotation.y = Math.PI;
    spinneretGroup.add(laser);
  });

  // ==========================================
  // 5. 8 SEAMLESS HIERARCHICAL SPIDER LEGS (ZERO DISCONNECTIONS)
  // ==========================================
  const legPlacements = [
    // Left Side (4 Legs)
    { side: -1, xAttach: -0.9, zAttach: 0.65, yaw: -Math.PI / 6, phase: 0 },         // L1: Front-Left (30° forward)
    { side: -1, xAttach: -1.0, zAttach: 0.15, yaw: -Math.PI * 0.42, phase: Math.PI }, // L2: Mid-Front-Left (75° out)
    { side: -1, xAttach: -1.0, zAttach: -0.35, yaw: -Math.PI * 0.58, phase: 0 },     // L3: Mid-Rear-Left (105° back-out)
    { side: -1, xAttach: -0.9, zAttach: -0.85, yaw: -Math.PI * 0.83, phase: Math.PI },// L4: Rear-Left (150° back)
    // Right Side (4 Legs)
    { side: 1, xAttach: 0.9, zAttach: 0.65, yaw: Math.PI / 6, phase: Math.PI },     // R1: Front-Right (30° forward)
    { side: 1, xAttach: 1.0, zAttach: 0.15, yaw: Math.PI * 0.42, phase: 0 },        // R2: Mid-Front-Right (75° out)
    { side: 1, xAttach: 1.0, zAttach: -0.35, yaw: Math.PI * 0.58, phase: Math.PI }, // R3: Mid-Rear-Right (105° back-out)
    { side: 1, xAttach: 0.9, zAttach: -0.85, yaw: Math.PI * 0.83, phase: 0 },       // R4: Rear-Right (150° back)
  ];

  legPlacements.forEach((cfg) => {
    // Level 1: Root Leg Base attached to chassis at (xAttach, 0, zAttach) rotated by yaw
    const legBase = new THREE.Group();
    legBase.position.set(cfg.xAttach, 0, cfg.zAttach);
    legBase.rotation.y = cfg.yaw;
    hoverRig.add(legBase);

    // 1. Coxa Joint & Arm (Extends along local +Z axis for coxaLength = 0.55m)
    const coxaLength = 0.55;
    const coxaMeshGeo = new THREE.BoxGeometry(0.24, 0.2, coxaLength);
    coxaMeshGeo.translate(0, 0, coxaLength * 0.5); // Spans from z=0 to z=coxaLength
    addPart(legBase, coxaMeshGeo, matDarkSlate, true);

    const shoulderJoint = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), matBurnishedSteel);
    shoulderJoint.position.set(0, 0, 0);
    legBase.add(shoulderJoint);

    // Level 2: Femur Pivot (Attached EXACTLY at the end of the Coxa: z = coxaLength)
    const femurLength = 1.35;
    const femurGroup = new THREE.Group();
    femurGroup.position.set(0, 0, coxaLength);
    femurGroup.rotation.x = -Math.PI / 4.5; // Rise up ~40 degrees
    legBase.add(femurGroup);

    spiderLegs.push({ group: legBase, femurGroup: femurGroup, phase: cfg.phase, baseYaw: cfg.yaw });

    // Femur Armored Truss (Spans from z=0 to z=femurLength in femurGroup)
    const femurMeshGeo = new THREE.BoxGeometry(0.18, 0.18, femurLength);
    femurMeshGeo.translate(0, 0, femurLength * 0.5);
    addPart(femurGroup, femurMeshGeo, matRoyalViolet, true);

    // Bronze Hydraulic Cylinder under Femur
    const femurHydGeo = new THREE.CylinderGeometry(0.035, 0.035, femurLength * 0.9, 8);
    femurHydGeo.rotateX(Math.PI / 2);
    femurHydGeo.translate(0, -0.1, femurLength * 0.5);
    addPart(femurGroup, femurHydGeo, matBronze, true);

    // Bronze Knee Bearing (Attached EXACTLY at the tip of the Femur: z = femurLength)
    const kneeJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.22, 10), matBronze);
    kneeJoint.rotation.z = Math.PI / 2;
    kneeJoint.position.set(0, 0, femurLength);
    femurGroup.add(kneeJoint);

    // Level 3: Tibia Pivot (Attached EXACTLY at the Knee: z = femurLength)
    const tibiaLength = 1.55;
    const tibiaGroup = new THREE.Group();
    tibiaGroup.position.set(0, 0, femurLength);
    tibiaGroup.rotation.x = Math.PI / 1.8; // Bends down ~100 degrees towards the ground
    femurGroup.add(tibiaGroup);

    // Tibia Ground Strut (Spans from z=0 to z=tibiaLength in tibiaGroup)
    const tibiaMeshGeo = new THREE.BoxGeometry(0.14, 0.14, tibiaLength);
    tibiaMeshGeo.translate(0, 0, tibiaLength * 0.5);
    addPart(tibiaGroup, tibiaMeshGeo, matDarkSlate, true);

    // Bronze Compression Damper Piston behind Tibia
    const tibiaPistonGeo = new THREE.CylinderGeometry(0.03, 0.03, tibiaLength * 0.85, 8);
    tibiaPistonGeo.rotateX(Math.PI / 2);
    tibiaPistonGeo.translate(0, 0.08, tibiaLength * 0.5);
    addPart(tibiaGroup, tibiaPistonGeo, matBronze, true);

    // Level 4: Chrome Razor Talon & Foot Pad (Attached EXACTLY at the end of Tibia: z = tibiaLength)
    const footGroup = new THREE.Group();
    footGroup.position.set(0, 0, tibiaLength);
    tibiaGroup.add(footGroup);

    const talonGeo = new THREE.ConeGeometry(0.05, 0.45, 4);
    talonGeo.rotateX(Math.PI / 2);
    talonGeo.translate(0, 0, 0.22);
    addPart(footGroup, talonGeo, matChrome, true);

    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.06, 8), matAmethystPlasma);
    pad.rotation.x = Math.PI / 2;
    pad.position.set(0, 0, 0.35);
    footGroup.add(pad);
  });

  // ==========================================
  // 6. ANIMATION TICK & TETRAPOD WALKING GAIT
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Stalking hovering bob
    const hoverBob = Math.sin(time * 3.5) * 0.035;
    const hoverRoll = Math.cos(time * 2.5) * 0.012;
    hoverRig.position.y = 0.6 + hoverBob;
    hoverRig.rotation.z = hoverRoll;

    // Natural Rhythmic Walking Gait (Alternating Tetrapod Wave)
    const gaitSpeed = 4.0 * currentFlux;
    spiderLegs.forEach((leg) => {
      const legStride = Math.sin(time * gaitSpeed + leg.phase) * 0.08;
      const legLift = Math.max(0, Math.cos(time * gaitSpeed + leg.phase)) * 0.06;
      leg.group.rotation.y = leg.baseYaw + legStride;
      leg.femurGroup.rotation.x = -Math.PI / 4.5 + legLift;
    });

    // Suture Welder Arms Articulation
    sutureArms.forEach((arm, idx) => {
      arm.rotation.y = (idx === 0 ? 1 : -1) * (Math.sin(time * 3.0) * 0.1 + 0.05);
      arm.rotation.x = Math.sin(time * 4.2 + idx) * 0.06;
    });

    // Singularity Core & Conduits Radiance Breathing Pulse
    const pulse = 1.0 + Math.sin(time * 4.2) * 0.28 * currentFlux;
    matAmethystCore.emissiveIntensity = 4.5 * pulse;
    coreLight.intensity = 4.5 * pulse;

    matElectricMagenta.emissiveIntensity = 4.0 + Math.sin(time * 6.5) * 0.9 * currentFlux;
    matAmethystPlasma.emissiveIntensity = 4.2 + Math.cos(time * 4.2) * 0.9 * currentFlux;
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


