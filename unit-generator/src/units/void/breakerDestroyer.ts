import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface VoidBreakerModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 02. Breaker (Void Faction) - Imperial Scorpion Siege Destroyer (Master AAA Redesign)
 * DISTINCTIVE SILHOUETTE: Overhead Segmented Scorpion-Tail Rail-Mortar with Dual Heavy Forward Pincers & 6 Scorpion Legs.
 * 100% SCORPION / ARACHNID BIO-MECHA DNA:
 * - Overarching 5-segment articulated scorpion tail rail-mortar (z = +4.5m) with exposed dark-matter ammo chute
 * - Dual heavy forward-reaching scorpion pincer claws (pedipalps / chelae) with chrome crushing teeth
 * - Segmented chitinous cephalothorax and opisthosoma abdomen in Dark Slate & Royal Violet
 * - 6 articulated scorpion walking limbs with anodized indigo-steel hydraulic dampers & amethyst plasma footpads
 * - Solid polished translucent amethyst diamond singularity crystal core in dorsal socket (4.5 intensity)
 */
export function buildVoidBreakerDestroyer(): VoidBreakerModelInstance {
  const root = new THREE.Group();
  root.name = 'void_breaker_scorpion_destroyer';
  const materials: THREE.Material[] = [];
  const pincerClaws: THREE.Group[] = [];
  const scorpionLegs: { group: THREE.Group; phase: number; baseYaw: number }[] = [];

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

  // Anodized Indigo Steel / Violet Titanium (Replacing bright orange bronze) (#6D28D9)
  const matIndigoSteel = createAnimeCelMaterial({ color: 0x6d28d9, roughness: 0.22, metalness: 0.85 });
  materials.push(matIndigoSteel);

  // Glowing Electric Magenta Energy Conduits & Ammo Feed (#E879F9)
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

  // Hover Rig Group
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.55;
  root.add(hoverRig);

  // ==========================================
  // 2. CEPHALOTHORAX (SCORPION BODY CHASSIS)
  // ==========================================
  const bodyGroup = new THREE.Group();
  hoverRig.add(bodyGroup);

  // Lower Armored Chassis Tub (Dark Slate)
  const tubShape = new THREE.Shape();
  tubShape.moveTo(0, 1.8);             // Front Rostrum Peak
  tubShape.lineTo(1.1, 1.2);           // Front-Right Shoulder
  tubShape.lineTo(1.35, -0.2);         // Mid-Flank Right
  tubShape.lineTo(0.9, -1.6);          // Rear Hip Right
  tubShape.lineTo(-0.9, -1.6);         // Rear Hip Left
  tubShape.lineTo(-1.35, -0.2);        // Mid-Flank Left
  tubShape.lineTo(-1.1, 1.2);          // Front-Left Shoulder
  tubShape.closePath();

  const tubGeo = new THREE.ExtrudeGeometry(tubShape, { depth: 0.55, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 });
  tubGeo.center();
  tubGeo.rotateX(-Math.PI / 2);
  addPart(bodyGroup, tubGeo, matDarkSlate, true);

  // Upper Royal Violet Chitin Carapace Crest
  const crestShape = new THREE.Shape();
  crestShape.moveTo(0, 1.55);
  crestShape.lineTo(0.85, 1.0);
  crestShape.lineTo(1.05, -0.1);
  crestShape.lineTo(0.7, -1.35);
  crestShape.lineTo(-0.7, -1.35);
  crestShape.lineTo(-1.05, -0.1);
  crestShape.lineTo(-0.85, 1.0);
  crestShape.closePath();

  const crestGeo = new THREE.ExtrudeGeometry(crestShape, { depth: 0.32, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
  crestGeo.center();
  crestGeo.rotateX(-Math.PI / 2);
  crestGeo.translate(0, 0.32, 0);
  addPart(bodyGroup, crestGeo, matRoyalViolet, true);

  // Front 6-Optic Arachnid Visor
  [-0.32, -0.12, 0.12, 0.32].forEach((eyeX, idx) => {
    const eyeMesh = new THREE.Mesh(new THREE.SphereGeometry(idx === 1 || idx === 2 ? 0.07 : 0.05, 8, 8), matElectricMagenta);
    eyeMesh.position.set(eyeX, 0.22, 1.82);
    bodyGroup.add(eyeMesh);
  });

  // Solid Polished Amethyst Diamond Singularity Core
  const crystalGeo = new THREE.OctahedronGeometry(0.42, 0);
  crystalGeo.scale(0.8, 1.35, 0.35);
  const crystalMesh = new THREE.Mesh(crystalGeo, matAmethystCore);
  crystalMesh.position.set(0, 0.52, 0.1);
  bodyGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0xc084fc, 4.5, 6.0);
  coreLight.position.set(0, 0.8, 0.1);
  bodyGroup.add(coreLight);

  // ==========================================
  // 3. DUAL HEAVY FORWARD SCORPION PINCERS (CHELAE)
  // ==========================================
  [-1.0, 1.0].forEach((sideX) => {
    // Level 1: Shoulder Joint
    const armBase = new THREE.Group();
    armBase.position.set(sideX * 0.95, 0.15, 1.3);
    armBase.rotation.y = sideX > 0 ? 0.35 : -0.35;
    bodyGroup.add(armBase);
    pincerClaws.push(armBase);

    const shoulderGeo = new THREE.SphereGeometry(0.18, 10, 10);
    addPart(armBase, shoulderGeo, matBurnishedSteel, true);

    // Upper Arm Segment (extending forward-outward along +Z for armLength = 1.1m)
    const upperLength = 1.1;
    const upperGeo = new THREE.BoxGeometry(0.18, 0.18, upperLength);
    upperGeo.translate(0, 0, upperLength * 0.5);
    addPart(armBase, upperGeo, matDarkSlate, true);

    // Indigo Titanium Hydraulic Damper
    const hydGeo = new THREE.CylinderGeometry(0.04, 0.04, upperLength * 0.85, 8);
    hydGeo.rotateX(Math.PI / 2);
    hydGeo.translate(sideX > 0 ? 0.1 : -0.1, 0.1, upperLength * 0.5);
    addPart(armBase, hydGeo, matIndigoSteel, true);

    // Level 2: Elbow Hinge at z = upperLength
    const elbowGroup = new THREE.Group();
    elbowGroup.position.set(0, 0, upperLength);
    elbowGroup.rotation.y = sideX > 0 ? -0.7 : 0.7; // Sweeps inward
    armBase.add(elbowGroup);

    const elbowGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.22, 10);
    elbowGeo.rotateZ(Math.PI / 2);
    addPart(elbowGroup, elbowGeo, matIndigoSteel, true);

    // Forearm Pincer Bulb (extending along +Z for bulbLength = 1.2m)
    const bulbLength = 1.2;
    const bulbGeo = new THREE.BoxGeometry(0.24, 0.22, bulbLength);
    bulbGeo.translate(0, 0, bulbLength * 0.5);
    addPart(elbowGroup, bulbGeo, matRoyalViolet, true);

    // Fixed Outer Claw Jaw with Chrome Serrations
    const outerJaw = new THREE.Shape();
    outerJaw.moveTo(0, 0);
    outerJaw.lineTo(sideX > 0 ? 0.35 : -0.35, 0.6);
    outerJaw.lineTo(sideX > 0 ? 0.1 : -0.1, 1.6); // Sharp claw apex
    outerJaw.lineTo(0, 0.9);
    outerJaw.closePath();

    const outerGeo = new THREE.ExtrudeGeometry(outerJaw, { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 });
    outerGeo.center();
    outerGeo.rotateX(Math.PI / 2);
    outerGeo.translate(sideX > 0 ? 0.15 : -0.15, 0, bulbLength + 0.55);
    addPart(elbowGroup, outerGeo, matDarkSlate, true);

    // Inner Articulated Pincer Jaw (Chrome crushing fangs)
    const innerJaw = new THREE.ConeGeometry(0.08, 0.95, 4);
    innerJaw.rotateX(Math.PI / 2);
    innerJaw.rotateZ(sideX > 0 ? -0.3 : 0.3);
    innerJaw.translate(sideX > 0 ? -0.1 : 0.1, 0, bulbLength + 0.5);
    addPart(elbowGroup, innerJaw, matChrome, true);
  });

  // ==========================================
  // 4. OVERARCHING SCORPION TAIL RAIL-MORTAR
  // ==========================================
  const tailBase = new THREE.Group();
  tailBase.position.set(0, 0.35, -1.35);
  bodyGroup.add(tailBase);

  // Heavy Swivel Ring
  const ringGeo = new THREE.CylinderGeometry(0.45, 0.55, 0.25, 12);
  addPart(tailBase, ringGeo, matIndigoSteel, true);

  // 5 Multi-Jointed Tail Segments Arcing Overhead (Reaches z = +1.8m, y = +2.4m)
  const tailPoints = [
    new THREE.Vector3(0, 0.2, 0),
    new THREE.Vector3(0, 0.9, -0.6),
    new THREE.Vector3(0, 1.8, -0.7),
    new THREE.Vector3(0, 2.5, -0.2),
    new THREE.Vector3(0, 2.7, 0.6),
    new THREE.Vector3(0, 2.6, 1.6),
  ];

  for (let t = 0; t < 5; t++) {
    const p1 = tailPoints[t];
    const p2 = tailPoints[t + 1];
    const segLen = p1.distanceTo(p2);
    const segGroup = new THREE.Group();
    segGroup.position.copy(p1);
    segGroup.lookAt(p2);
    tailBase.add(segGroup);

    const segBox = new THREE.BoxGeometry(0.38 - t * 0.04, 0.35 - t * 0.03, segLen);
    segBox.translate(0, 0, segLen * 0.5);
    addPart(segGroup, segBox, t % 2 === 0 ? matDarkSlate : matRoyalViolet, true);

    const jointSph = new THREE.Mesh(new THREE.SphereGeometry(0.14 - t * 0.015, 8, 8), matIndigoSteel);
    jointSph.position.set(0, 0, segLen);
    segGroup.add(jointSph);
  }

  // Heavy Dark-Matter Rail-Mortar Cannon at Tail Tip (Pointing Forward)
  const mortarGroup = new THREE.Group();
  mortarGroup.position.copy(tailPoints[5]);
  mortarGroup.rotation.x = 0.08; // Pointing forward & slightly down
  tailBase.add(mortarGroup);

  // Heavy Mortar Receiver Housing
  const receiverGeo = new THREE.BoxGeometry(0.55, 0.48, 1.2);
  receiverGeo.translate(0, 0, 0.5);
  addPart(mortarGroup, receiverGeo, matDarkSlate, true);

  // Dual-Bore Rail-Mortar Barrels (extending to z = +4.5m)
  [-0.14, 0.14].forEach((bx) => {
    const barrelGeo = new THREE.CylinderGeometry(0.08, 0.1, 2.4, 8);
    barrelGeo.rotateX(Math.PI / 2);
    barrelGeo.translate(bx, 0.02, 1.8);
    addPart(mortarGroup, barrelGeo, matBurnishedSteel, true);

    // Chrome Muzzle Crown
    const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 8), matChrome);
    muzzle.rotation.x = Math.PI / 2;
    muzzle.position.set(bx, 0.02, 3.0);
    mortarGroup.add(muzzle);

    const glowPort = new THREE.Mesh(new THREE.CircleGeometry(0.065, 8), matElectricMagenta);
    glowPort.position.set(bx, 0.02, 3.11);
    mortarGroup.add(glowPort);
  });

  // Exposed High-Capacity Ammo Feed Belt Chute
  const chuteCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.35, -0.4, -0.8),
    new THREE.Vector3(-0.45, 0.8, -0.6),
    new THREE.Vector3(-0.28, 1.8, 0.2),
    new THREE.Vector3(-0.25, 2.4, 1.2),
  ]);
  const chuteGeo = new THREE.TubeGeometry(chuteCurve, 20, 0.065, 6, false);
  addPart(tailBase, chuteGeo, matIndigoSteel, true);

  // ==========================================
  // 5. 6 ARTICULATED SCORPION WALKING LEGS
  // ==========================================
  const legConfigs = [
    // Left Side (3 Legs)
    { side: -1, xAttach: -1.1, zAttach: 0.6, yaw: -Math.PI / 5, phase: 0 },         // L1: Front-Left
    { side: -1, xAttach: -1.25, zAttach: -0.1, yaw: -Math.PI * 0.5, phase: Math.PI }, // L2: Mid-Left
    { side: -1, xAttach: -1.1, zAttach: -0.8, yaw: -Math.PI * 0.8, phase: 0 },     // L3: Rear-Left
    // Right Side (3 Legs)
    { side: 1, xAttach: 1.1, zAttach: 0.6, yaw: Math.PI / 5, phase: Math.PI },     // R1: Front-Right
    { side: 1, xAttach: 1.25, zAttach: -0.1, yaw: Math.PI * 0.5, phase: 0 },        // R2: Mid-Right
    { side: 1, xAttach: 1.1, zAttach: -0.8, yaw: Math.PI * 0.8, phase: Math.PI }   // R3: Rear-Right
  ];

  legConfigs.forEach((cfg) => {
    // Level 1: Root Leg Sponson
    const legBase = new THREE.Group();
    legBase.position.set(cfg.xAttach, -0.05, cfg.zAttach);
    legBase.rotation.y = cfg.yaw;
    bodyGroup.add(legBase);
    scorpionLegs.push({ group: legBase, phase: cfg.phase, baseYaw: cfg.yaw });

    // Coxa Shoulder (Extends along +Z for coxaLength = 0.45m)
    const coxaLength = 0.45;
    const coxaGeo = new THREE.BoxGeometry(0.22, 0.18, coxaLength);
    coxaGeo.translate(0, 0, coxaLength * 0.5);
    addPart(legBase, coxaGeo, matDarkSlate, true);

    // Level 2: Arched Femur Segment (Extends along +Z for femurLength = 1.05m)
    const femurLength = 1.05;
    const femurGroup = new THREE.Group();
    femurGroup.position.set(0, 0, coxaLength);
    femurGroup.rotation.x = Math.PI / 6; // Arches downward/outward
    legBase.add(femurGroup);

    const femurGeo = new THREE.BoxGeometry(0.16, 0.16, femurLength);
    femurGeo.translate(0, 0, femurLength * 0.5);
    addPart(femurGroup, femurGeo, matRoyalViolet, true);

    // Indigo Titanium Damper
    const femurHyd = new THREE.CylinderGeometry(0.035, 0.035, femurLength * 0.85, 8);
    femurHyd.rotateX(Math.PI / 2);
    femurHyd.translate(0, 0.08, femurLength * 0.5);
    addPart(femurGroup, femurHyd, matIndigoSteel, true);

    // Level 3: Tibia Ground Strut (Extends along +Z for tibiaLength = 1.15m)
    const kneeJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 10), matIndigoSteel);
    kneeJoint.rotation.z = Math.PI / 2;
    kneeJoint.position.set(0, 0, femurLength);
    femurGroup.add(kneeJoint);

    const tibiaLength = 1.15;
    const tibiaGroup = new THREE.Group();
    tibiaGroup.position.set(0, 0, femurLength);
    tibiaGroup.rotation.x = Math.PI / 2.3; // Bends down to ground
    femurGroup.add(tibiaGroup);

    const tibiaGeo = new THREE.BoxGeometry(0.13, 0.13, tibiaLength);
    tibiaGeo.translate(0, 0, tibiaLength * 0.5);
    addPart(tibiaGroup, tibiaGeo, matDarkSlate, true);

    // Level 4: Ground Foot Talon & Plasma Cushion
    const footGroup = new THREE.Group();
    footGroup.position.set(0, 0, tibiaLength);
    tibiaGroup.add(footGroup);

    const talonGeo = new THREE.ConeGeometry(0.055, 0.38, 4);
    talonGeo.rotateX(Math.PI / 2);
    talonGeo.translate(0, 0, 0.18);
    addPart(footGroup, talonGeo, matChrome, true);

    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.45), matAmethystPlasma);
    pad.position.set(0, -0.05, 0.12);
    footGroup.add(pad);
  });

  // ==========================================
  // 6. ANIMATION TICK & SCORPION KINETICS
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Menacing stalking hover bob
    const hoverBob = Math.sin(time * 3.2) * 0.03;
    const hoverRoll = Math.cos(time * 2.2) * 0.015;
    hoverRig.position.y = 0.55 + hoverBob;
    hoverRig.rotation.z = hoverRoll;

    // Rhythmic Scorpion Walking Gait
    const gaitSpeed = 3.8 * currentFlux;
    scorpionLegs.forEach((leg) => {
      const legStride = Math.sin(time * gaitSpeed + leg.phase) * 0.08;
      const legLift = Math.max(0, Math.cos(time * gaitSpeed + leg.phase)) * 0.05;
      leg.group.rotation.y = leg.baseYaw + legStride;
      leg.group.position.y = -0.05 + legLift;
    });

    // Pincer Claws Clamping & Menacing Twitch
    pincerClaws.forEach((claw, idx) => {
      const side = idx === 0 ? -1 : 1;
      claw.rotation.y = (side > 0 ? 0.35 : -0.35) + Math.sin(time * 2.5 + idx) * 0.06 * side;
    });

    // Tail Mortar Recoil / Tracking Sway
    tailBase.rotation.y = Math.sin(time * 1.5) * 0.05;
    mortarGroup.rotation.x = 0.08 + Math.cos(time * 2.0) * 0.03;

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
