import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface VoidMarksmanModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 03. Marksman (Void Faction) - Praying-Mantis Sniper Stalker (Master Seamless Bio-Mecha Redesign)
 * DISTINCTIVE SILHOUETTE: Elegant, Menacing Praying Mantis Bio-Mecha with Seamless Interlocking Joints,
 * Dorsal Magnetic Rail-Lance, Folding Raptor Scythes, Segmented Abdomen & 4 Stalker Legs.
 * 
 * 100% SEAMLESS & GAP-FREE BIO-MECHA ANATOMY:
 * - Segmented 3-part body: Triangular mantis skull -> Elongated arched neck pronotum -> Thorax -> 4-segment tapered abdomen
 * - Spine-integrated 4.6m heavy dual-bore rail lance with 4 magnetic stator rings and glowing magenta plasma channel
 * - Dual folding mantis raptor scythe arms with ball-joint shoulders, coxa pistons, and serrated razor blades
 * - 4 muscular articulated stalker legs with armored ball hips, interlocking knee knuckles, and plasma foot talons
 * - Thoracic reactor core with solid amethyst diamond prism (#C084FC) and glowing magenta conduit ribs
 */
export function buildVoidMarksmanHover(): VoidMarksmanModelInstance {
  const root = new THREE.Group();
  root.name = 'void_marksman_seamless_mantis_sniper';
  const materials: THREE.Material[] = [];
  const raptorArms: THREE.Group[] = [];
  const stalkerLegs: { group: THREE.Group; phase: number; baseYaw: number }[] = [];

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

  // Hover Rig Group (elevated 0.72m for tall, menacing mantis sniping posture)
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.72;
  root.add(hoverRig);

  // ==========================================
  // 2. CENTRAL THORACIC CHASSIS & REACTOR CORE
  // ==========================================
  const thoraxGroup = new THREE.Group();
  hoverRig.add(thoraxGroup);

  // Main Thoracic Core Block (Muscular Faceted Geometry)
  const thoraxShape = new THREE.Shape();
  thoraxShape.moveTo(0, 0.9);            // Pronotum Neck Joint
  thoraxShape.lineTo(0.7, 0.5);          // Shoulder Right
  thoraxShape.lineTo(0.85, -0.4);        // Mid-Flank Right
  thoraxShape.lineTo(0.55, -1.2);        // Abdomen Waist Joint Right
  thoraxShape.lineTo(-0.55, -1.2);       // Abdomen Waist Joint Left
  thoraxShape.lineTo(-0.85, -0.4);       // Mid-Flank Left
  thoraxShape.lineTo(-0.7, 0.5);         // Shoulder Left
  thoraxShape.closePath();

  const thoraxGeo = new THREE.ExtrudeGeometry(thoraxShape, { depth: 0.75, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 });
  thoraxGeo.center();
  thoraxGeo.rotateX(-Math.PI / 2);
  addPart(thoraxGroup, thoraxGeo, matDarkSlate, true);

  // Royal Violet Dorsal Armor Shell over Thorax
  const dorsalShape = new THREE.Shape();
  dorsalShape.moveTo(0, 0.75);
  dorsalShape.lineTo(0.55, 0.35);
  dorsalShape.lineTo(0.65, -0.5);
  dorsalShape.lineTo(0.4, -1.0);
  dorsalShape.lineTo(-0.4, -1.0);
  dorsalShape.lineTo(-0.65, -0.5);
  dorsalShape.lineTo(-0.55, 0.35);
  dorsalShape.closePath();

  const dorsalGeo = new THREE.ExtrudeGeometry(dorsalShape, { depth: 0.38, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
  dorsalGeo.center();
  dorsalGeo.rotateX(-Math.PI / 2);
  dorsalGeo.translate(0, 0.42, 0.05);
  addPart(thoraxGroup, dorsalGeo, matRoyalViolet, true);

  // Glowing Reactor Chamber Well & Solid Amethyst Crystal
  const crystalWell = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.45, 0.25, 8), matIndigoSteel);
  crystalWell.position.set(0, 0.52, -0.2);
  thoraxGroup.add(crystalWell);

  const crystalGeo = new THREE.OctahedronGeometry(0.32, 0);
  crystalGeo.scale(0.8, 1.35, 0.38);
  const crystalMesh = new THREE.Mesh(crystalGeo, matAmethystCore);
  crystalMesh.position.set(0, 0.7, -0.2);
  thoraxGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0xc084fc, 4.5, 6.0);
  coreLight.position.set(0, 0.95, -0.2);
  thoraxGroup.add(coreLight);

  // Glowing Magenta Conduit Ribs on Flanks
  [-0.68, 0.68].forEach((rx) => {
    for (let i = 0; i < 3; i++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.35), matElectricMagenta);
      rib.position.set(rx, 0.25 + i * 0.12, -0.5 + i * 0.4);
      rib.rotation.y = rx > 0 ? -0.25 : 0.25;
      thoraxGroup.add(rib);
    }
  });

  // ==========================================
  // 3. SEGMENTED TAPERED MANTIS ABDOMEN (REAR)
  // ==========================================
  const abdomenGroup = new THREE.Group();
  abdomenGroup.position.set(0, -0.1, -1.2);
  thoraxGroup.add(abdomenGroup);

  // 4 Overlapping Tapered Abdominal Segments
  for (let s = 0; s < 4; s++) {
    const scale = 1.0 - s * 0.18;
    const segGroup = new THREE.Group();
    segGroup.position.set(0, -s * 0.08, -s * 0.55);
    segGroup.rotation.x = 0.08 * s; // Curves slightly downward
    abdomenGroup.add(segGroup);

    // Dark Slate Carapace
    const segGeo = new THREE.CylinderGeometry(0.48 * scale, 0.55 * scale, 0.52, 8);
    segGeo.rotateX(Math.PI / 2);
    segGeo.scale(1.2, 0.7, 1.0);
    addPart(segGroup, segGeo, matDarkSlate, true);

    // Royal Violet Dorsal Shell Plate
    const plateGeo = new THREE.CylinderGeometry(0.42 * scale, 0.48 * scale, 0.48, 8, 1, false, 0, Math.PI);
    plateGeo.rotateX(Math.PI / 2);
    plateGeo.rotateZ(Math.PI / 2);
    plateGeo.translate(0, 0.22 * scale, 0);
    addPart(segGroup, plateGeo, matRoyalViolet, true);

    // Glowing Lateral Seams
    [-0.52 * scale, 0.52 * scale].forEach((gx) => {
      const glow = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.42), matElectricMagenta);
      glow.position.set(gx, 0.05, 0);
      segGroup.add(glow);
    });
  }

  // Tapered Stinger Tail Cap & Ventral Mag-Lev Repulsor
  const tailTipGeo = new THREE.ConeGeometry(0.18, 0.55, 6);
  tailTipGeo.rotateX(-Math.PI / 2);
  tailTipGeo.translate(0, -0.32, -2.4);
  addPart(abdomenGroup, tailTipGeo, matBurnishedSteel, true);

  const repulsorDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.25, 0.12, 12), matAmethystPlasma);
  repulsorDisc.position.set(0, -0.35, -1.2);
  abdomenGroup.add(repulsorDisc);

  // ==========================================
  // 4. ELONGATED PRONOTUM NECK & MANTIS SENSOR HEAD
  // ==========================================
  // Arched Pronotum Neck Group (Extends from Thorax forward and upward)
  const neckGroup = new THREE.Group();
  neckGroup.position.set(0, 0.35, 0.85);
  thoraxGroup.add(neckGroup);

  // Segmented Pronotum Collar Beam
  const neckCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0.35, 0.6),
    new THREE.Vector3(0, 0.65, 1.25),
  ]);
  const neckGeo = new THREE.TubeGeometry(neckCurve, 12, 0.22, 8, false);
  addPart(neckGroup, neckGeo, matDarkSlate, true);

  // Pronotum Top Armored Ridge
  const ridgeGeo = new THREE.TubeGeometry(neckCurve, 12, 0.12, 6, false);
  const ridgeMesh = addPart(neckGroup, ridgeGeo, matRoyalViolet, true);
  ridgeMesh.position.y = 0.12;

  // Chrome Hydraulic Cervical Steering Pistons
  [-0.22, 0.22].forEach((px) => {
    const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.3, 8), matIndigoSteel);
    piston.rotation.x = Math.PI / 4.2;
    piston.position.set(px, 0.32, 0.6);
    neckGroup.add(piston);
  });

  // Mantis Head Assembly (At Neck Tip: z = +1.25, y = +0.65)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.65, 1.25);
  neckGroup.add(headGroup);

  // Head Neck Ball Joint (Seamless connection)
  const neckBall = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), matIndigoSteel);
  headGroup.add(neckBall);

  // Triangular Faceted Mantis Predator Skull
  const skullShape = new THREE.Shape();
  skullShape.moveTo(0, 0.65);            // Top Crest
  skullShape.lineTo(0.48, 0.1);          // Right Eye Temple
  skullShape.lineTo(0.22, -0.45);        // Right Mandible
  skullShape.lineTo(-0.22, -0.45);       // Left Mandible
  skullShape.lineTo(-0.48, 0.1);         // Left Eye Temple
  skullShape.closePath();

  const skullGeo = new THREE.ExtrudeGeometry(skullShape, { depth: 0.55, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
  skullGeo.center();
  skullGeo.rotateY(Math.PI);
  skullGeo.translate(0, 0.05, 0.25);
  addPart(headGroup, skullGeo, matDarkSlate, true);

  // Royal Violet Forehead Visor Plating
  const browGeo = new THREE.BoxGeometry(0.55, 0.18, 0.45);
  browGeo.rotateX(Math.PI / 6);
  browGeo.translate(0, 0.28, 0.28);
  addPart(headGroup, browGeo, matRoyalViolet, true);

  // Large Faceted Compound Mantis Eyes (Glowing Electric Magenta)
  [-0.42, 0.42].forEach((eyeX) => {
    const eyeGeo = new THREE.SphereGeometry(0.18, 8, 8);
    eyeGeo.scale(1.2, 0.9, 1.4);
    const eye = new THREE.Mesh(eyeGeo, matElectricMagenta);
    eye.position.set(eyeX, 0.08, 0.28);
    eye.rotation.y = eyeX > 0 ? 0.35 : -0.35;
    headGroup.add(eye);

    // Eye Bezel Ring
    const eyeBezel = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.035, 6, 12), matBurnishedSteel);
    eyeBezel.position.set(eyeX, 0.08, 0.28);
    eyeBezel.rotation.y = eyeX > 0 ? 0.35 : -0.35;
    headGroup.add(eyeBezel);
  });

  // Swept Back Sensory Antenna Needles
  [-0.2, 0.2].forEach((ax) => {
    const antCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(ax, 0.42, 0.2),
      new THREE.Vector3(ax * 1.5, 0.65, -0.2),
      new THREE.Vector3(ax * 2.2, 0.85, -0.8),
    ]);
    const antGeo = new THREE.TubeGeometry(antCurve, 10, 0.025, 6, false);
    addPart(headGroup, antGeo, matChrome, true);
  });

  // Small Crushing Mandibles beneath Head
  [-0.12, 0.12].forEach((mx) => {
    const mandGeo = new THREE.ConeGeometry(0.06, 0.35, 4);
    mandGeo.rotateZ(mx > 0 ? Math.PI / 5 : -Math.PI / 5);
    mandGeo.translate(mx, -0.35, 0.35);
    addPart(headGroup, mandGeo, matChrome, true);
  });

  // ==========================================
  // 5. SPINE-INTEGRATED HEAVY DUAL-BORE RAIL-LANCE (4.6m)
  // ==========================================
  const railMountGroup = new THREE.Group();
  railMountGroup.position.set(0, 0.65, 0.35);
  thoraxGroup.add(railMountGroup);

  // Heavy Breech Receiver Housing (Solid mechanical anchor on upper spine)
  const breechGeo = new THREE.BoxGeometry(0.68, 0.45, 1.4);
  breechGeo.translate(0, 0.22, 0.2);
  addPart(railMountGroup, breechGeo, matBurnishedSteel, true);

  // Indigo Recoil Cylinder Shrouds
  [-0.26, 0.26].forEach((cx) => {
    const cylGeo = new THREE.CylinderGeometry(0.09, 0.09, 1.2, 8);
    cylGeo.rotateX(Math.PI / 2);
    cylGeo.translate(cx, 0.32, 0.2);
    addPart(railMountGroup, cylGeo, matIndigoSteel, true);
  });

  // Heavy 4.6m Dual Accelerator Rails Extending Forward Over the Head
  const railLength = 4.6;
  const railGroup = new THREE.Group();
  railGroup.position.set(0, 0.25, 0.9);
  railMountGroup.add(railGroup);

  [-0.1, 0.1].forEach((rx) => {
    const railBarGeo = new THREE.BoxGeometry(0.07, 0.16, railLength);
    railBarGeo.translate(rx, 0, railLength * 0.5);
    addPart(railGroup, railBarGeo, matBurnishedSteel, true);

    const chromeTrim = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.18, railLength), matChrome);
    chromeTrim.position.set(rx > 0 ? rx + 0.045 : rx - 0.045, 0, railLength * 0.5);
    railGroup.add(chromeTrim);
  });

  // Central Glowing Ionization Channel
  const beamGeo = new THREE.CylinderGeometry(0.035, 0.035, railLength, 8);
  beamGeo.rotateX(Math.PI / 2);
  beamGeo.translate(0, 0, railLength * 0.5);
  const beamMesh = new THREE.Mesh(beamGeo, matElectricMagenta);
  railGroup.add(beamMesh);

  // 4 Stepped Magnetic Stator Induction Rings
  [0.9, 1.8, 2.7, 3.6].forEach((statorZ, idx) => {
    const ringGeo = new THREE.TorusGeometry(0.24 - idx * 0.02, 0.035, 6, 16);
    const ringMesh = addPart(railGroup, ringGeo, matIndigoSteel, true);
    ringMesh.position.set(0, 0, statorZ);

    const ringGlow = new THREE.Mesh(new THREE.TorusGeometry(0.2 - idx * 0.02, 0.015, 6, 16), matElectricMagenta);
    ringGlow.position.set(0, 0, statorZ);
    railGroup.add(ringGlow);
  });

  // Quad-Prong Magnetic Flash Compensator Muzzle Claws
  for (let c = 0; c < 4; c++) {
    const angle = (c / 4) * Math.PI * 2;
    const claw = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.45, 4), matChrome);
    claw.rotation.x = Math.PI / 2;
    claw.position.set(Math.cos(angle) * 0.18, Math.sin(angle) * 0.18, railLength + 0.22);
    railGroup.add(claw);
  }

  // ==========================================
  // 6. DUAL FOLDING MANTIS RAPTOR SCYTHE ARMS
  // ==========================================
  [-1.0, 1.0].forEach((sideX) => {
    // Level 1: Muscular Shoulder Ball Joint on Pronotum Base
    const shoulderGroup = new THREE.Group();
    shoulderGroup.position.set(sideX * 0.58, 0.35, 0.55);
    shoulderGroup.rotation.y = sideX > 0 ? 0.25 : -0.25;
    thoraxGroup.add(shoulderGroup);
    raptorArms.push(shoulderGroup);

    const shoulderBall = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), matIndigoSteel);
    shoulderGroup.add(shoulderBall);

    // Upper Humerus Arm (Extends forward & angled downward: length = 1.1m)
    const humerusLength = 1.1;
    const humerusGroup = new THREE.Group();
    humerusGroup.rotation.x = Math.PI / 4.2;
    humerusGroup.rotation.y = sideX > 0 ? -0.2 : 0.2;
    shoulderGroup.add(humerusGroup);

    const humerusGeo = new THREE.BoxGeometry(0.2, 0.2, humerusLength);
    humerusGeo.translate(0, 0, humerusLength * 0.5);
    addPart(humerusGroup, humerusGeo, matDarkSlate, true);

    const humerusArmor = new THREE.BoxGeometry(0.24, 0.1, humerusLength * 0.85);
    humerusArmor.translate(0, 0.12, humerusLength * 0.5);
    addPart(humerusGroup, humerusArmor, matRoyalViolet, true);

    // Indigo Hydraulic Cylinder
    const hydPiston = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, humerusLength * 0.9, 8), matIndigoSteel);
    hydPiston.rotation.x = Math.PI / 2;
    hydPiston.position.set(0, -0.12, humerusLength * 0.5);
    humerusGroup.add(hydPiston);

    // Level 2: Scythe Elbow Joint & Folding Raptor Blade
    const elbowJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.24, 10), matIndigoSteel);
    elbowJoint.rotation.z = Math.PI / 2;
    elbowJoint.position.set(0, 0, humerusLength);
    humerusGroup.add(elbowJoint);

    const scytheGroup = new THREE.Group();
    scytheGroup.position.set(0, 0, humerusLength);
    scytheGroup.rotation.x = Math.PI / 1.55; // Tucked tightly downward/inward
    humerusGroup.add(scytheGroup);

    // Curved Scythe Forearm Housing (length = 1.4m)
    const scytheLength = 1.4;
    const scytheGeo = new THREE.BoxGeometry(0.16, 0.22, scytheLength);
    scytheGeo.translate(0, 0, scytheLength * 0.5);
    addPart(scytheGroup, scytheGeo, matRoyalViolet, true);

    // Serrated Chrome Razor Scythe Blade along Inner Edge
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.lineTo(0.28, scytheLength * 0.4);
    bladeShape.lineTo(0.05, scytheLength);
    bladeShape.lineTo(-0.05, scytheLength);
    bladeShape.lineTo(-0.28, scytheLength * 0.4);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, { depth: 0.04, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 });
    bladeGeo.center();
    bladeGeo.rotateX(Math.PI / 2);
    bladeGeo.translate(0, -0.18, scytheLength * 0.5);
    addPart(scytheGroup, bladeGeo, matChrome, true);

    // 4 Serrated Razor Hook Fangs
    for (let f = 0; f < 4; f++) {
      const fang = new THREE.ConeGeometry(0.05, 0.35, 4);
      fang.rotateX(Math.PI / 2);
      fang.rotateZ(sideX > 0 ? Math.PI / 4 : -Math.PI / 4);
      fang.translate(0, -0.22, 0.3 + f * 0.3);
      addPart(scytheGroup, fang, matChrome, true);
    }
  });

  // ==========================================
  // 7. 4 SEAMLESS ARTICULATED STALKER LEGS
  // ==========================================
  const legConfigs = [
    // Front Pair (Wide outriggers forward)
    { xAttach: -0.85, zAttach: 0.25, yaw: -Math.PI / 4.5, phase: 0 },
    { xAttach: 0.85, zAttach: 0.25, yaw: Math.PI / 4.5, phase: Math.PI },
    // Rear Pair (Crouched back anchors)
    { xAttach: -0.75, zAttach: -0.85, yaw: -Math.PI * 0.72, phase: Math.PI },
    { xAttach: 0.75, zAttach: -0.85, yaw: Math.PI * 0.72, phase: 0 },
  ];

  legConfigs.forEach((cfg) => {
    // Level 1: Sponson Hip Mount
    const legBase = new THREE.Group();
    legBase.position.set(cfg.xAttach, -0.15, cfg.zAttach);
    legBase.rotation.y = cfg.yaw;
    thoraxGroup.add(legBase);
    stalkerLegs.push({ group: legBase, phase: cfg.phase, baseYaw: cfg.yaw });

    // Armored Ball-Socket Hip Joint
    const hipSocket = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), matIndigoSteel);
    legBase.add(hipSocket);

    // Coxa Shoulder Joint Housing (length = 0.5m)
    const coxaLength = 0.5;
    const coxaGeo = new THREE.BoxGeometry(0.28, 0.24, coxaLength);
    coxaGeo.translate(0, 0, coxaLength * 0.5);
    addPart(legBase, coxaGeo, matDarkSlate, true);

    // Level 2: Muscular Femur (Extends along +Z: length = 1.4m)
    const femurLength = 1.4;
    const femurGroup = new THREE.Group();
    femurGroup.position.set(0, 0, coxaLength);
    femurGroup.rotation.x = Math.PI / 4.8; // Arches upward/outward
    legBase.add(femurGroup);

    // Femur Upper Joint Knuckle
    const femurKnuckle = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.28, 10), matIndigoSteel);
    femurKnuckle.rotation.z = Math.PI / 2;
    femurGroup.add(femurKnuckle);

    const femurGeo = new THREE.BoxGeometry(0.2, 0.2, femurLength);
    femurGeo.translate(0, 0, femurLength * 0.5);
    addPart(femurGroup, femurGeo, matRoyalViolet, true);

    // Femur Outer Chitin Cowl
    const femurCowl = new THREE.BoxGeometry(0.26, 0.08, femurLength * 0.8);
    femurCowl.translate(0, 0.12, femurLength * 0.5);
    addPart(femurGroup, femurCowl, matDarkSlate, true);

    // Indigo Titanium Hydraulic Shock Damper
    const hydGeo = new THREE.CylinderGeometry(0.04, 0.04, femurLength * 0.85, 8);
    hydGeo.rotateX(Math.PI / 2);
    hydGeo.translate(0, -0.12, femurLength * 0.5);
    addPart(femurGroup, hydGeo, matIndigoSteel, true);

    // Level 3: Interlocking Knee Joint Knuckle
    const kneeJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.26, 10), matIndigoSteel);
    kneeJoint.rotation.z = Math.PI / 2;
    kneeJoint.position.set(0, 0, femurLength);
    femurGroup.add(kneeJoint);

    // Tibia Ground Strut (Extends along +Z: length = 1.55m)
    const tibiaLength = 1.55;
    const tibiaGroup = new THREE.Group();
    tibiaGroup.position.set(0, 0, femurLength);
    tibiaGroup.rotation.x = Math.PI / 2.05; // Bends steeply down to ground
    femurGroup.add(tibiaGroup);

    const tibiaGeo = new THREE.BoxGeometry(0.15, 0.15, tibiaLength);
    tibiaGeo.translate(0, 0, tibiaLength * 0.5);
    addPart(tibiaGroup, tibiaGeo, matDarkSlate, true);

    // Chrome Edge Bevel on Tibia
    const tibiaEdge = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.18, tibiaLength * 0.9), matChrome);
    tibiaEdge.position.set(0, 0.08, tibiaLength * 0.5);
    tibiaGroup.add(tibiaEdge);

    // Level 4: Ground Foot Talon & Amethyst Plasma Pad
    const footGroup = new THREE.Group();
    footGroup.position.set(0, 0, tibiaLength);
    tibiaGroup.add(footGroup);

    const footBall = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), matIndigoSteel);
    footGroup.add(footBall);

    const talonGeo = new THREE.ConeGeometry(0.08, 0.48, 4);
    talonGeo.rotateX(Math.PI / 2);
    talonGeo.translate(0, 0, 0.22);
    addPart(footGroup, talonGeo, matChrome, true);

    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.48), matAmethystPlasma);
    pad.position.set(0, -0.06, 0.15);
    footGroup.add(pad);
  });

  // ==========================================
  // 8. ANIMATION TICK & SNIPER STALKING
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Menacing stalking hover bob
    const hoverBob = Math.sin(time * 2.8) * 0.025;
    const hoverRoll = Math.cos(time * 1.8) * 0.012;
    hoverRig.position.y = 0.72 + hoverBob;
    hoverRig.rotation.z = hoverRoll;

    // Mantis Walking Gait
    const gaitSpeed = 3.2 * currentFlux;
    stalkerLegs.forEach((leg) => {
      const legStride = Math.sin(time * gaitSpeed + leg.phase) * 0.08;
      const legLift = Math.max(0, Math.cos(time * gaitSpeed + leg.phase)) * 0.05;
      leg.group.rotation.y = leg.baseYaw + legStride;
      leg.group.position.y = -0.15 + legLift;
    });

    // Raptor Arms Recoil Twitch & Breathing
    raptorArms.forEach((arm, idx) => {
      const side = idx === 0 ? -1 : 1;
      arm.rotation.y = (side > 0 ? 0.25 : -0.25) + Math.sin(time * 2.2) * 0.05 * side;
    });

    // Sniper Head Fine Targeting Micro-Pan
    headGroup.rotation.y = Math.sin(time * 1.4) * 0.05;
    headGroup.rotation.x = Math.cos(time * 1.8) * 0.03;

    // Abdomen Tail Oscillation
    abdomenGroup.rotation.y = Math.sin(time * 1.6) * 0.04;
    abdomenGroup.rotation.x = -0.05 + Math.cos(time * 2.0) * 0.03;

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

