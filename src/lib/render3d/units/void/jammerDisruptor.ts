import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';
import { getVoidCarapaceTexture, getSciFiNormalMap, getCarbonFiberTexture } from '../../utils/proceduralTextures';

export interface VoidJammerModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 06. Jammer (Void Faction) - Dread-Carapace Horseshoe Crab Disruptor (Master 1:1 Biological Redesign)
 * DISTINCTIVE SILHOUETTE: Authentic Smooth Curved Horseshoe Front Arc (Prosoma) seamlessly hinged to
 * a Scalloped Serrated Abdomen (Opisthosoma) with 6 Lateral Spine Needles & Articulated EMP Telson Spine.
 * 
 * 100% AUTHENTIC HORSESHOE CRUSTACEAN BIO-MECHA ANATOMY (MATCHING REFERENCE PHOTO):
 * - Broad, smooth convex semicircular front dome shield (Prosoma, w = 3.6m, +Z) curving forward like a curved combat helmet
 * - Two sharp trailing genal wing horns on the sides (x = ±1.8m, z = -0.4m) pointing backwards alongside the abdomen
 * - Straight transverse articulating armor hinge connecting the front dome to the rear abdomen
 * - Scalloped, serrated rear abdomen shield (Opisthosoma, z = -0.15m to -1.8m) with 6-7 swept chrome razor spine needles
 * - Long articulated EMP Telson needle spear (z = -1.8m to -4.0m) with high-voltage indigo induction coils
 * - Underside layered glowing EMP book-gill disruption radiators emitting static pulse fields
 * - 6 articulated crustacean walking limbs nestled underneath the ventral vault with chelae pincer tips
 * - Solid polished translucent amethyst diamond singularity crystal core in dorsal reactor well (4.5 intensity)
 */
export function buildVoidJammerDisruptor(): VoidJammerModelInstance {
  const root = new THREE.Group();
  root.name = 'void_jammer_horseshoe_crab_disruptor';
  const materials: THREE.Material[] = [];
  const crabLegs: { group: THREE.Group; phase: number; baseYaw: number }[] = [];

  // ==========================================
  // 1. PALETTE & MATERIALS (Anime Cel Shaded + Procedural Textures)
  // ==========================================
  const matDarkSlate = createAnimeCelMaterial({
    color: 0x1e293b,
    roughness: 0.35,
    metalness: 0.45,
    map: getVoidCarapaceTexture(),
    normalMap: getSciFiNormalMap(),
    rimColor: 0xe879f9,
    rimStrength: 0.7,
  });
  materials.push(matDarkSlate);

  const matRoyalViolet = createAnimeCelMaterial({
    color: 0x8b5cf6,
    roughness: 0.22,
    metalness: 0.28,
    map: getVoidCarapaceTexture(),
    normalMap: getSciFiNormalMap(),
  });
  materials.push(matRoyalViolet);

  const matBurnishedSteel = createAnimeCelMaterial({
    color: 0x475569,
    roughness: 0.18,
    metalness: 0.85,
    map: getCarbonFiberTexture(),
  });
  materials.push(matBurnishedSteel);

  const matChrome = createAnimeCelMaterial({ color: 0xd1d5db, roughness: 0.08, metalness: 0.95 });
  materials.push(matChrome);

  // Anodized Indigo Steel / Violet Titanium (#6D28D9)
  const matIndigoSteel = createAnimeCelMaterial({ color: 0x6d28d9, roughness: 0.22, metalness: 0.85 });
  materials.push(matIndigoSteel);

  // Glowing Electric Magenta EMP Gill Conduits & Compound Optics (#E879F9)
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

  // Hover Rig Group (elevated 0.52m for low-slung predator crawl)
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.52;
  root.add(hoverRig);

  // ==========================================
  // 2. SMOOTH CONVEX CRESCENT PROSOMA (FRONT HORSESHOE DOME)
  // ==========================================
  const prosomaGroup = new THREE.Group();
  hoverRig.add(prosomaGroup);

  // Smooth Semicircular Horseshoe Arc (Facing FORWARD along +Z: z = +2.2m to z = -0.4m)
  const prosomaShape = new THREE.Shape();
  // Start at left trailing genal wing tip (-X, -Z)
  prosomaShape.moveTo(-1.8, -0.4);
  // Smooth front convex arc curving around to front apex (+Z) and down to right genal tip (+X, -Z)
  prosomaShape.quadraticCurveTo(-1.85, 0.8, -1.1, 1.8);
  prosomaShape.quadraticCurveTo(-0.55, 2.2, 0, 2.2); // Front apex (+Z)
  prosomaShape.quadraticCurveTo(0.55, 2.2, 1.1, 1.8);
  prosomaShape.quadraticCurveTo(1.85, 0.8, 1.8, -0.4); // Right genal wing tip (+X, -Z)
  // Inner edge of right genal wing
  prosomaShape.lineTo(1.35, -0.15);
  // Straight transverse hinge along the back
  prosomaShape.lineTo(-1.35, -0.15);
  // Inner edge of left genal wing
  prosomaShape.closePath();

  const prosomaGeo = new THREE.ExtrudeGeometry(prosomaShape, { depth: 0.65, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 });
  prosomaGeo.rotateX(-Math.PI / 2); // 2D Y -> 3D +Z, 2D depth -> 3D +Y
  addPart(prosomaGroup, prosomaGeo, matDarkSlate, true);

  // Royal Violet Dorsal Armor Crest with Curved Slopes
  const crestShape = new THREE.Shape();
  crestShape.moveTo(-1.4, -0.3);
  crestShape.quadraticCurveTo(-1.45, 0.6, -0.85, 1.5);
  crestShape.quadraticCurveTo(-0.4, 1.85, 0, 1.85);
  crestShape.quadraticCurveTo(0.4, 1.85, 0.85, 1.5);
  crestShape.quadraticCurveTo(1.45, 0.6, 1.4, -0.3);
  crestShape.lineTo(1.05, -0.1);
  crestShape.lineTo(-1.05, -0.1);
  crestShape.closePath();

  const crestGeo = new THREE.ExtrudeGeometry(crestShape, { depth: 0.38, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
  crestGeo.rotateX(-Math.PI / 2);
  crestGeo.translate(0, 0.38, 0);
  addPart(prosomaGroup, crestGeo, matRoyalViolet, true);

  // Chrome Razor Edge on Lateral Genal Wings
  [-1.0, 1.0].forEach((sideX) => {
    const wingEdge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 1.2), matChrome);
    wingEdge.rotation.y = sideX > 0 ? -0.2 : 0.2;
    wingEdge.position.set(sideX * 1.6, 0.38, 0.15);
    prosomaGroup.add(wingEdge);
  });

  // Dual Elevated Compound Ocular Turrets on Lateral Dorsal Ridges
  [-0.75, 0.75].forEach((eyeX) => {
    const eyeTurret = new THREE.Group();
    eyeTurret.position.set(eyeX, 0.82, 0.85);
    eyeTurret.rotation.z = eyeX > 0 ? -0.28 : 0.28;
    eyeTurret.rotation.x = 0.22;
    prosomaGroup.add(eyeTurret);

    const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.18, 8), matBurnishedSteel);
    eyeTurret.add(bezel);

    const eyeFacet = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), matElectricMagenta);
    eyeFacet.position.y = 0.1;
    eyeTurret.add(eyeFacet);
  });

  // Central Amethyst Singularity Core in Dorsal Reactor Well
  const crystalWell = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.6, 0.22, 8), matIndigoSteel);
  crystalWell.position.set(0, 0.82, 0.65);
  prosomaGroup.add(crystalWell);

  // 4 Chrome Reactor Clamping Brackets
  for (let b = 0; b < 4; b++) {
    const angle = (b / 4) * Math.PI * 2;
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.22), matChrome);
    bracket.position.set(Math.cos(angle) * 0.48, 0.88, 0.65 + Math.sin(angle) * 0.48);
    bracket.rotation.y = -angle;
    prosomaGroup.add(bracket);
  }

  const crystalGeo = new THREE.OctahedronGeometry(0.42, 0);
  crystalGeo.scale(0.85, 1.35, 0.38);
  const crystalMesh = new THREE.Mesh(crystalGeo, matAmethystCore);
  crystalMesh.position.set(0, 1.02, 0.65);
  prosomaGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0xc084fc, 4.5, 6.5);
  coreLight.position.set(0, 1.25, 0.65);
  prosomaGroup.add(coreLight);

  // ==========================================
  // 3. SEGMENTED SCALLOPED OPISTHOSOMA (REAR ABDOMEN)
  // ==========================================
  const opisthosomaGroup = new THREE.Group();
  opisthosomaGroup.position.set(0, 0.08, 0);
  prosomaGroup.add(opisthosomaGroup);

  // Heavy Transverse Articulating Hinge Cylinders along the boundary (z = -0.15m)
  [-0.6, 0, 0.6].forEach((hx) => {
    const hingeGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.45, 8);
    hingeGeo.rotateZ(Math.PI / 2);
    hingeGeo.translate(hx, 0.48, -0.15);
    addPart(opisthosomaGroup, hingeGeo, matIndigoSteel, true);
  });

  // Tapered Scalloped Trapezoidal Abdomen Shell (w = 2.4m, extends from z = -0.15m to z = -1.8m)
  const opisthoShape = new THREE.Shape();
  opisthoShape.moveTo(-1.25, -0.15);         // Top-left hinge
  opisthoShape.lineTo(1.25, -0.15);          // Top-right hinge
  opisthoShape.lineTo(1.35, -0.6);           // Flange right
  opisthoShape.lineTo(1.05, -1.2);           // Mid flank right
  opisthoShape.lineTo(0.6, -1.65);           // Lower flank right
  opisthoShape.lineTo(0.25, -1.8);           // Telson notch right
  opisthoShape.lineTo(0, -1.7);              // Telson notch center
  opisthoShape.lineTo(-0.25, -1.8);          // Telson notch left
  opisthoShape.lineTo(-0.6, -1.65);          // Lower flank left
  opisthoShape.lineTo(-1.05, -1.2);          // Mid flank left
  opisthoShape.lineTo(-1.35, -0.6);          // Flange left
  opisthoShape.closePath();

  const opisthoGeo = new THREE.ExtrudeGeometry(opisthoShape, { depth: 0.5, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06 });
  opisthoGeo.rotateX(-Math.PI / 2);
  addPart(opisthosomaGroup, opisthoGeo, matDarkSlate, true);

  // Royal Violet Dorsal Armor Case on Abdomen
  const opisthoCrestShape = new THREE.Shape();
  opisthoCrestShape.moveTo(-0.95, -0.2);
  opisthoCrestShape.lineTo(0.95, -0.2);
  opisthoCrestShape.lineTo(1.05, -0.55);
  opisthoCrestShape.lineTo(0.75, -1.1);
  opisthoCrestShape.lineTo(0.4, -1.5);
  opisthoCrestShape.lineTo(0.18, -1.65);
  opisthoCrestShape.lineTo(0, -1.58);
  opisthoCrestShape.lineTo(-0.18, -1.65);
  opisthoCrestShape.lineTo(-0.4, -1.5);
  opisthoCrestShape.lineTo(-0.75, -1.1);
  opisthoCrestShape.lineTo(-1.05, -0.55);
  opisthoCrestShape.closePath();

  const opisthoCrestGeo = new THREE.ExtrudeGeometry(opisthoCrestShape, { depth: 0.28, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
  opisthoCrestGeo.rotateX(-Math.PI / 2);
  opisthoCrestGeo.translate(0, 0.32, 0);
  addPart(opisthosomaGroup, opisthoCrestGeo, matRoyalViolet, true);

  // 6 Swept Chrome Razor Spine Needles along the Flanged Edges (matching reference photo)
  [-1.0, 1.0].forEach((sideX) => {
    [
      { z: -0.45, x: 1.35, len: 0.65, angle: Math.PI / 3.8 },
      { z: -0.85, x: 1.2, len: 0.6, angle: Math.PI / 3.2 },
      { z: -1.25, x: 0.95, len: 0.55, angle: Math.PI / 2.6 },
      { z: -1.6, x: 0.65, len: 0.48, angle: Math.PI / 2.2 },
    ].forEach((sp) => {
      const spineGeo = new THREE.ConeGeometry(0.065, sp.len, 4);
      spineGeo.rotateZ(sideX > 0 ? -sp.angle : sp.angle);
      spineGeo.rotateX(Math.PI / 8);
      spineGeo.translate(sideX * sp.x, 0.28, sp.z);
      addPart(opisthosomaGroup, spineGeo, matChrome, true);
    });
  });

  // Glowing Magenta Spine Seam
  const spineGeo = new THREE.BoxGeometry(0.1, 0.08, 1.4);
  spineGeo.translate(0, 0.62, -0.95);
  const spineMesh = new THREE.Mesh(spineGeo, matElectricMagenta);
  opisthosomaGroup.add(spineMesh);

  // ==========================================
  // 4. VENTRAL EMP DISRUPTION BOOK-GILLS (OPERCULA)
  // ==========================================
  const bookGillsGroup = new THREE.Group();
  bookGillsGroup.position.set(0, -0.05, -0.9);
  opisthosomaGroup.add(bookGillsGroup);

  for (let g = 0; g < 5; g++) {
    const gz = 0.45 - g * 0.22;
    const gillGeo = new THREE.BoxGeometry(1.5 - g * 0.18, 0.05, 0.15);
    gillGeo.translate(0, -g * 0.04, gz);
    const gillMesh = new THREE.Mesh(gillGeo, matElectricMagenta);
    bookGillsGroup.add(gillMesh);
  }

  // ==========================================
  // 5. ARTICULATED EMP TELSON TAIL SPIDER (TAIL SPIKE)
  // ==========================================
  const telsonGroup = new THREE.Group();
  telsonGroup.position.set(0, 0.28, -1.75);
  opisthosomaGroup.add(telsonGroup);

  // Heavy Ball-and-Socket Hydraulic Tail Turret
  const tailSocket = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), matIndigoSteel);
  telsonGroup.add(tailSocket);

  // Long Needle Telson Spike (Extends back to z = -4.0m)
  const telsonLength = 2.4;
  const telsonGeo = new THREE.CylinderGeometry(0.04, 0.12, telsonLength, 8);
  telsonGeo.rotateX(Math.PI / 2);
  telsonGeo.translate(0, 0, -telsonLength * 0.5);
  addPart(telsonGroup, telsonGeo, matBurnishedSteel, true);

  // High-Voltage Indigo Titanium Spark Coils along the Telson
  [0.4, 0.9, 1.4, 1.9].forEach((tz) => {
    const coil = new THREE.Mesh(new THREE.TorusGeometry(0.12 - tz * 0.025, 0.028, 6, 16), matIndigoSteel);
    coil.position.set(0, 0, -tz);
    telsonGroup.add(coil);

    const coilGlow = new THREE.Mesh(new THREE.TorusGeometry(0.09 - tz * 0.025, 0.015, 6, 16), matElectricMagenta);
    coilGlow.position.set(0, 0, -tz);
    telsonGroup.add(coilGlow);
  });

  // Chrome Lightning Needle Tip & Spark Emitter
  const tipGeo = new THREE.ConeGeometry(0.045, 0.8, 4);
  tipGeo.rotateX(-Math.PI / 2);
  tipGeo.translate(0, 0, -telsonLength - 0.38);
  addPart(telsonGroup, tipGeo, matChrome, true);

  const dischargeDiode = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), matElectricMagenta);
  dischargeDiode.position.set(0, 0, -telsonLength - 0.05);
  telsonGroup.add(dischargeDiode);

  // ==========================================
  // 6. 6 ARMORED CRUSTACEAN WALKING LEGS UNDER CARAPACE
  // ==========================================
  const legConfigs = [
    // Left Flank (3 Legs)
    { side: -1, xAttach: -0.95, zAttach: 1.2, yaw: -Math.PI / 5.2, phase: 0 },        // L1: Front-Left (35° forward)
    { side: -1, xAttach: -1.15, zAttach: 0.6, yaw: -Math.PI * 0.5, phase: Math.PI }, // L2: Mid-Left (90° out)
    { side: -1, xAttach: -0.95, zAttach: 0.0, yaw: -Math.PI * 0.75, phase: 0 },      // L3: Rear-Left (135° back)
    // Right Flank (3 Legs)
    { side: 1, xAttach: 0.95, zAttach: 1.2, yaw: Math.PI / 5.2, phase: Math.PI },     // R1: Front-Right (35° forward)
    { side: 1, xAttach: 1.15, zAttach: 0.6, yaw: Math.PI * 0.5, phase: 0 },          // R2: Mid-Right (90° out)
    { side: 1, xAttach: 0.95, zAttach: 0.0, yaw: Math.PI * 0.75, phase: Math.PI },  // R3: Rear-Right (135° back)
  ];

  legConfigs.forEach((cfg) => {
    const legBase = new THREE.Group();
    legBase.position.set(cfg.xAttach, 0.1, cfg.zAttach);
    legBase.rotation.y = cfg.yaw;
    prosomaGroup.add(legBase);
    crabLegs.push({ group: legBase, phase: cfg.phase, baseYaw: cfg.yaw });

    // Armored Ball Hip Socket
    const hipSocket = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), matIndigoSteel);
    legBase.add(hipSocket);

    // Coxa Shoulder Joint (under the shell rim)
    const coxaLength = 0.45;
    const coxaGeo = new THREE.BoxGeometry(0.22, 0.16, coxaLength);
    coxaGeo.translate(0, 0, coxaLength * 0.5);
    addPart(legBase, coxaGeo, matDarkSlate, true);

    // Femur Arm (curves outward and down from under shell)
    const femurLength = 0.9;
    const femurGroup = new THREE.Group();
    femurGroup.position.set(0, 0, coxaLength);
    femurGroup.rotation.x = Math.PI / 5.5;
    legBase.add(femurGroup);

    const femurGeo = new THREE.BoxGeometry(0.16, 0.16, femurLength);
    femurGeo.translate(0, 0, femurLength * 0.5);
    addPart(femurGroup, femurGeo, matRoyalViolet, true);

    // Indigo Knee Joint Knuckle
    const kneeMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 10), matIndigoSteel);
    kneeMesh.rotation.z = Math.PI / 2;
    kneeMesh.position.set(0, 0, femurLength);
    femurGroup.add(kneeMesh);

    // Tibia & Claw (plants firmly on ground)
    const tibiaLength = 1.0;
    const tibiaGroup = new THREE.Group();
    tibiaGroup.position.set(0, 0, femurLength);
    tibiaGroup.rotation.x = Math.PI / 2.15;
    femurGroup.add(tibiaGroup);

    const tibiaGeo = new THREE.BoxGeometry(0.12, 0.12, tibiaLength);
    tibiaGeo.translate(0, 0, tibiaLength * 0.5);
    addPart(tibiaGroup, tibiaGeo, matDarkSlate, true);

    // Dual Chelae Pincer Claws on Ground Foot
    [-0.04, 0.04].forEach((cx) => {
      const clawGeo = new THREE.ConeGeometry(0.04, 0.35, 4);
      clawGeo.rotateX(Math.PI / 2);
      clawGeo.rotateZ(cx > 0 ? -Math.PI / 8 : Math.PI / 8);
      clawGeo.translate(cx, 0, tibiaLength + 0.15);
      addPart(tibiaGroup, clawGeo, matChrome, true);
    });

    // Amethyst Plasma Cushion Pad
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.38), matAmethystPlasma);
    pad.position.set(0, -0.06, tibiaLength + 0.12);
    tibiaGroup.add(pad);
  });

  // ==========================================
  // 7. ANIMATION TICK & CRUSTACEAN CRAWL
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Low-slung crawling hover bob
    const hoverBob = Math.sin(time * 3.2) * 0.025;
    const hoverRoll = Math.cos(time * 2.2) * 0.012;
    hoverRig.position.y = 0.52 + hoverBob;
    hoverRig.rotation.z = hoverRoll;

    // Rhythmic Crab Walking Gait
    const gaitSpeed = 4.2 * currentFlux;
    crabLegs.forEach((leg) => {
      const legStride = Math.sin(time * gaitSpeed + leg.phase) * 0.08;
      const legLift = Math.max(0, Math.cos(time * gaitSpeed + leg.phase)) * 0.04;
      leg.group.rotation.y = leg.baseYaw + legStride;
      leg.group.position.y = 0.1 + legLift;
    });

    // Opisthosoma Abdomen Tail Articulation Sway
    opisthosomaGroup.rotation.y = Math.sin(time * 1.5) * 0.04;
    opisthosomaGroup.rotation.x = Math.cos(time * 1.8) * 0.03;

    // Articulated EMP Telson Tail Antenna Sweeping & Discharge
    telsonGroup.rotation.y = Math.sin(time * 2.2) * 0.18;
    telsonGroup.rotation.x = Math.cos(time * 2.8) * 0.1;

    // Singularity Core, Eyes & EMP Gills Disruption Pulse
    const pulse = 1.0 + Math.sin(time * 4.5) * 0.3 * currentFlux;
    matAmethystCore.emissiveIntensity = 4.5 * pulse;
    coreLight.intensity = 4.5 * pulse;

    matElectricMagenta.emissiveIntensity = 4.0 + Math.sin(time * 8.0) * 1.0 * currentFlux;
    matAmethystPlasma.emissiveIntensity = 4.2 + Math.cos(time * 4.2) * 0.8 * currentFlux;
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




