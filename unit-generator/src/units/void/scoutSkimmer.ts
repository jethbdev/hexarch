import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface VoidScoutModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 04. Scout (Void Faction) - Dread-Dragonfly Aerial Recon Skimmer (Master Insectoid Overhaul)
 * DISTINCTIVE SILHOUETTE: Ultra-Fast Dragonfly Bio-Mecha with 4 Fluttering Razor Wings & Elongated Needle Tail.
 * 100% INSECTOID PREDATOR DNA (Zero duplicate scorpions):
 * - Faceted compound-eye cockpit dome with 6 glowing electric magenta ocular facets
 * - 4 swept razor-wing aerofoils (2 pairs) with bronze hinges, fluttering in high-frequency flight
 * - Slender segmented needle-tail abdomen (z = -3.2m) with twin canted vertical rudders & thruster nozzles
 * - Solid polished translucent amethyst diamond singularity crystal core in thorax cradle (4.5 intensity)
 * - Triple ventral Mag-Lev stalker skids with violent amethyst plasma cushions
 */
export function buildVoidScoutSkimmer(): VoidScoutModelInstance {
  const root = new THREE.Group();
  root.name = 'void_scout_dread_dragonfly';
  const materials: THREE.Material[] = [];
  const dragonflyWings: THREE.Group[] = [];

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

  // Glowing Electric Magenta Compound Eyes & Conduits (#E879F9)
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

  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.55;
  root.add(hoverRig);

  // ==========================================
  // 2. DRAGONFLY THORAX & COMPOUND EYE HEAD
  // ==========================================
  const thoraxGroup = new THREE.Group();
  hoverRig.add(thoraxGroup);

  // Thorax Hull (Aerodynamic Insectoid Shell)
  const thoraxShape = new THREE.Shape();
  thoraxShape.moveTo(0, 1.6);           // Head Apex
  thoraxShape.lineTo(0.75, 0.8);        // Shoulder Right
  thoraxShape.lineTo(0.65, -0.6);       // Waist Right
  thoraxShape.lineTo(-0.65, -0.6);      // Waist Left
  thoraxShape.lineTo(-0.75, 0.8);       // Shoulder Left
  thoraxShape.closePath();

  const thoraxGeo = new THREE.ExtrudeGeometry(thoraxShape, { depth: 0.55, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
  thoraxGeo.center();
  thoraxGeo.rotateX(-Math.PI / 2);
  addPart(thoraxGroup, thoraxGeo, matDarkSlate, true);

  // Stepped Royal Violet Dorsal Carapace Shield
  const crestShape = new THREE.Shape();
  crestShape.moveTo(0, 1.2);
  crestShape.lineTo(0.55, 0.5);
  crestShape.lineTo(0.45, -0.4);
  crestShape.lineTo(-0.45, -0.4);
  crestShape.lineTo(-0.55, 0.5);
  crestShape.closePath();

  const crestGeo = new THREE.ExtrudeGeometry(crestShape, { depth: 0.28, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 });
  crestGeo.center();
  crestGeo.rotateX(-Math.PI / 2);
  crestGeo.translate(0, 0.28, 0);
  addPart(thoraxGroup, crestGeo, matRoyalViolet, true);

  // Faceted Compound-Eye Cockpit Cluster (6 Glowing Ocular Facets)
  [
    { x: -0.32, y: 0.22, z: 1.4, r: 0.16 },
    { x: 0.32, y: 0.22, z: 1.4, r: 0.16 },
    { x: -0.48, y: 0.12, z: 1.15, r: 0.13 },
    { x: 0.48, y: 0.12, z: 1.15, r: 0.13 },
    { x: -0.22, y: 0.35, z: 1.2, r: 0.12 },
    { x: 0.22, y: 0.35, z: 1.2, r: 0.12 }
  ].forEach((eye) => {
    const bezel = new THREE.Mesh(new THREE.CylinderGeometry(eye.r + 0.025, eye.r + 0.025, 0.06, 8), matBurnishedSteel);
    bezel.rotation.x = Math.PI / 3;
    bezel.position.set(eye.x, eye.y, eye.z);
    thoraxGroup.add(bezel);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(eye.r, 10, 10), matElectricMagenta);
    pupil.position.set(eye.x, eye.y + 0.02, eye.z + 0.02);
    thoraxGroup.add(pupil);
  });

  // Solid Polished Amethyst Diamond Singularity Crystal Prism in Thorax Well
  const crystalGeo = new THREE.OctahedronGeometry(0.38, 0);
  crystalGeo.scale(0.8, 1.35, 0.32);
  const crystalMesh = new THREE.Mesh(crystalGeo, matAmethystCore);
  crystalMesh.position.set(0, 0.45, 0.1);
  thoraxGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0xc084fc, 4.5, 5.5);
  coreLight.position.set(0, 0.72, 0.1);
  thoraxGroup.add(coreLight);

  // ==========================================
  // 3. 4 SWEPT RAZOR-WING AEROFOILS (2 PAIRS)
  // ==========================================
  const wingConfigs = [
    { side: -1, z: 0.4, y: 0.25, angle: 0.35, span: 2.5, width: 0.55 },
    { side: 1, z: 0.4, y: 0.25, angle: -0.35, span: 2.5, width: 0.55 },
    { side: -1, z: -0.2, y: 0.18, angle: 0.22, span: 2.2, width: 0.48 },
    { side: 1, z: -0.2, y: 0.18, angle: -0.22, span: 2.2, width: 0.48 }
  ];

  wingConfigs.forEach((wCfg) => {
    const wingPivot = new THREE.Group();
    wingPivot.position.set(wCfg.side * 0.55, wCfg.y, wCfg.z);
    thoraxGroup.add(wingPivot);
    dragonflyWings.push(wingPivot);

    // Bronze Root Hinge Joint
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.2, 8), matBronze);
    hinge.rotation.z = Math.PI / 2;
    wingPivot.add(hinge);

    // Swept Razor Aerofoil Blade
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.lineTo(wCfg.side * (wCfg.span * 0.6), wCfg.width);
    wingShape.lineTo(wCfg.side * wCfg.span, 0.1);              // Razor Tip
    wingShape.lineTo(wCfg.side * (wCfg.span * 0.7), -0.2);
    wingShape.closePath();

    const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.04, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 });
    wingGeo.center();
    wingGeo.rotateX(-Math.PI / 2);
    wingGeo.translate(wCfg.side * (wCfg.span * 0.5), 0, 0);
    addPart(wingPivot, wingGeo, matRoyalViolet, true);

    // Chrome Cutting Edge Spar
    const edgeGeo = new THREE.BoxGeometry(wCfg.span, 0.02, 0.06);
    edgeGeo.translate(wCfg.side * (wCfg.span * 0.5), 0, wCfg.width * 0.3);
    addPart(wingPivot, edgeGeo, matChrome, false);
  });

  // ==========================================
  // 4. SLENDER NEEDLE-TAIL ABDOMEN & RUDDER
  // ==========================================
  const tailGroup = new THREE.Group();
  tailGroup.position.set(0, 0, -0.6);
  thoraxGroup.add(tailGroup);

  // Stepped Multi-Segment Needle Tail (z = -3.2m)
  const tailLength = 2.8;
  const tailGeo = new THREE.CylinderGeometry(0.14, 0.38, tailLength, 8);
  tailGeo.rotateX(Math.PI / 2);
  tailGeo.translate(0, 0, -tailLength * 0.5);
  addPart(tailGroup, tailGeo, matDarkSlate, true);

  // Twin Canted Vertical Rudders at Tail Tip
  [-0.22, 0.22].forEach((rx) => {
    const finGeo = new THREE.BoxGeometry(0.04, 0.65, 0.75);
    finGeo.rotateZ(rx > 0 ? 0.35 : -0.35);
    finGeo.translate(rx, 0.22, -tailLength);
    addPart(tailGroup, finGeo, matRoyalViolet, true);
  });

  // Twin Dark-Matter Afterburner Thrusters at Tail Tip
  [-0.14, 0.14].forEach((tx) => {
    const nozzleGeo = new THREE.CylinderGeometry(0.08, 0.12, 0.45, 12);
    nozzleGeo.rotateX(Math.PI / 2);
    nozzleGeo.translate(tx, 0, -tailLength - 0.2);
    addPart(tailGroup, nozzleGeo, matBurnishedSteel, true);

    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.55, 8), matAmethystPlasma);
    flame.rotateX(-Math.PI / 2);
    flame.position.set(tx, 0, -tailLength - 0.55);
    tailGroup.add(flame);
  });

  // ==========================================
  // 5. TRIPLE VENTRAL MAG-LEV STALKER SKIDS
  // ==========================================
  [
    { x: 0, z: 0.8, y: -0.28 },
    { x: -0.75, z: -0.5, y: -0.28 },
    { x: 0.75, z: -0.5, y: -0.28 }
  ].forEach((skid) => {
    const padGeo = new THREE.BoxGeometry(0.24, 0.05, 0.55);
    padGeo.translate(skid.x, skid.y, skid.z);
    addPart(hoverRig, padGeo, matBurnishedSteel, true);

    const plasma = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.45), matAmethystPlasma);
    plasma.position.set(skid.x, skid.y - 0.06, skid.z);
    hoverRig.add(plasma);
  });

  // ==========================================
  // 6. ANIMATION TICK & HIGH-FREQUENCY FLUTTER
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Agile dragonfly skimming hover motion
    const hoverBob = Math.sin(time * 6.0) * 0.04;
    const hoverRoll = Math.cos(time * 3.5) * 0.03;
    const hoverPitch = Math.sin(time * 2.8) * 0.025;
    hoverRig.position.y = 0.55 + hoverBob;
    hoverRig.rotation.z = hoverRoll;
    hoverRig.rotation.x = hoverPitch;

    // High-Frequency 4-Wing Flight Flutter
    dragonflyWings.forEach((wing, idx) => {
      const wingPhase = (idx % 2 === 0 ? 1 : -1);
      const flutter = Math.sin(time * 24.0 * currentFlux + idx * 0.8) * 0.22 * wingPhase;
      wing.rotation.z = flutter;
      wing.rotation.y = Math.cos(time * 18.0 + idx) * 0.05;
    });

    // Singularity Core, Eyes & Thruster Flame Breathing Pulse
    const pulse = 1.0 + Math.sin(time * 4.8) * 0.28 * currentFlux;
    matAmethystCore.emissiveIntensity = 4.5 * pulse;
    coreLight.intensity = 4.5 * pulse;

    matElectricMagenta.emissiveIntensity = 4.0 + Math.sin(time * 7.5) * 0.9 * currentFlux;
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

