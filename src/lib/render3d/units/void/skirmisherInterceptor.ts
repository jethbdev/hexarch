import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface VoidSkirmisherModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 10. Skirmisher (Void Faction) - Dread-Hornet Strike-Hunter (Master Insectoid Overhaul)
 * DISTINCTIVE SILHOUETTE: Aggressive Bio-Mechanical Hornet/Wasp Combat Frame with Mandibles & Rotary Stingers.
 * 100% INSECTOID PREDATOR DNA (Zero Airplane/Jet wings):
 * - Head prow armed with dual forward-reaching serrated pincer mandibles with chrome cutting teeth
 * - Segmented hornet thorax with 4 swept insectoid winglet louvers & exposed bronze fuel conduits
 * - Ventral twin rotary stinger autocannons with revolving muzzle collars & magenta tracer arcs
 * - Stepped downward-curving hornet abdomen housing the primary dark-matter stinger thruster
 * - Solid polished translucent amethyst diamond singularity crystal core embedded in dorsal thorax socket
 * - Dual lateral Mag-Lev claw pods on violent amethyst plasma cushions
 */
export function buildVoidSkirmisherInterceptor(): VoidSkirmisherModelInstance {
  const root = new THREE.Group();
  root.name = 'void_skirmisher_dread_hornet';
  const materials: THREE.Material[] = [];
  const rotaryStingers: THREE.Group[] = [];
  const wingletLouvers: THREE.Group[] = [];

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

  // Glowing Electric Magenta Conduits & Muzzle Rings (#E879F9)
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

  // Hover Rig Group (elevated 0.52m for agile hornet hunting hover)
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.52;
  root.add(hoverRig);

  // ==========================================
  // 2. HORNET THORAX & FORWARD MANDIBLE PINCERS
  // ==========================================
  const thoraxGroup = new THREE.Group();
  hoverRig.add(thoraxGroup);

  // Segmented Chitinous Hornet Thorax
  const thoraxShape = new THREE.Shape();
  thoraxShape.moveTo(0, 2.0);             // Head Glacis
  thoraxShape.lineTo(1.1, 1.2);           // Upper Wing Root Right
  thoraxShape.lineTo(1.3, -0.4);          // Lower Wing Root Right
  thoraxShape.lineTo(0.7, -1.4);          // Waist Coupling Right
  thoraxShape.lineTo(-0.7, -1.4);         // Waist Coupling Left
  thoraxShape.lineTo(-1.3, -0.4);         // Lower Wing Root Left
  thoraxShape.lineTo(-1.1, 1.2);          // Upper Wing Root Left
  thoraxShape.closePath();

  const thoraxGeo = new THREE.ExtrudeGeometry(thoraxShape, { depth: 0.44, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
  thoraxGeo.center();
  thoraxGeo.rotateX(-Math.PI / 2);
  thoraxGeo.translate(0, 0.18, 0.2);
  addPart(thoraxGroup, thoraxGeo, matDarkSlate, true);

  // Stepped Royal Violet Thorax Shell
  const deckShape = new THREE.Shape();
  deckShape.moveTo(0, 1.7);
  deckShape.lineTo(0.85, 1.0);
  deckShape.lineTo(1.0, -0.3);
  deckShape.lineTo(0.55, -1.1);
  deckShape.lineTo(-0.55, -1.1);
  deckShape.lineTo(-1.0, -0.3);
  deckShape.lineTo(-0.85, 1.0);
  deckShape.closePath();

  const deckGeo = new THREE.ExtrudeGeometry(deckShape, { depth: 0.26, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 });
  deckGeo.center();
  deckGeo.rotateX(-Math.PI / 2);
  deckGeo.translate(0, 0.45, 0.2);
  addPart(thoraxGroup, deckGeo, matRoyalViolet, true);

  // Dual Forward-Reaching Serrated Pincer Mandibles (z = +3.4m)
  [-0.65, 0.65].forEach((mandX) => {
    const mandShape = new THREE.Shape();
    mandShape.moveTo(0, 0);
    mandShape.lineTo(mandX > 0 ? 0.35 : -0.35, 0.8);
    mandShape.lineTo(mandX > 0 ? 0.08 : -0.08, 1.8); // Curved Mandible Fang
    mandShape.lineTo(mandX > 0 ? -0.15 : 0.15, 1.2);
    mandShape.closePath();

    const mandGeo = new THREE.ExtrudeGeometry(mandShape, { depth: 0.14, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 });
    mandGeo.center();
    mandGeo.rotateX(-Math.PI / 2);
    mandGeo.translate(mandX, 0.12, 2.0);
    addPart(thoraxGroup, mandGeo, matRoyalViolet, true);

    // Chrome Cutting Teeth
    const fang = new THREE.ConeGeometry(0.06, 0.45, 4);
    fang.rotateX(Math.PI / 2);
    fang.rotateY(mandX > 0 ? -0.3 : 0.3);
    fang.translate(mandX > 0 ? mandX + 0.05 : mandX - 0.05, 0.12, 2.9);
    addPart(thoraxGroup, fang, matChrome, true);
  });

  // ==========================================
  // 3. 4 SWEPT INSECTOID WINGLET LOUVERS
  // ==========================================
  [
    { x: -1.2, y: 0.32, z: 0.8, rotZ: 0.35, len: 1.6 },
    { x: 1.2, y: 0.32, z: 0.8, rotZ: -0.35, len: 1.6 },
    { x: -1.3, y: 0.22, z: -0.4, rotZ: 0.48, len: 1.8 },
    { x: 1.3, y: 0.22, z: -0.4, rotZ: -0.48, len: 1.8 }
  ].forEach((w) => {
    const wingletGroup = new THREE.Group();
    wingletGroup.position.set(w.x, w.y, w.z);
    thoraxGroup.add(wingletGroup);
    wingletLouvers.push(wingletGroup);

    const vaneShape = new THREE.Shape();
    vaneShape.moveTo(0, 0);
    vaneShape.lineTo(w.rotZ > 0 ? -0.85 : 0.85, 0.35);
    vaneShape.lineTo(w.rotZ > 0 ? -1.4 : 1.4, -0.65);
    vaneShape.lineTo(0, -0.4);
    vaneShape.closePath();

    const vaneGeo = new THREE.ExtrudeGeometry(vaneShape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015 });
    vaneGeo.center();
    vaneGeo.rotateZ(w.rotZ);
    addPart(wingletGroup, vaneGeo, matBurnishedSteel, true);

    // Bronze Cooling Conduit on Winglet
    const line = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 8), matBronze);
    line.rotation.z = w.rotZ;
    wingletGroup.add(line);
  });

  // ==========================================
  // 4. VENTRAL TWIN ROTARY STINGER CANNONS
  // ==========================================
  [-0.45, 0.45].forEach((gx) => {
    const cannonGroup = new THREE.Group();
    cannonGroup.position.set(gx, -0.15, 0.8);
    thoraxGroup.add(cannonGroup);
    rotaryStingers.push(cannonGroup);

    const housing = new THREE.BoxGeometry(0.32, 0.22, 1.2);
    housing.translate(0, 0, 0.2);
    addPart(cannonGroup, housing, matDarkSlate, true);

    for (let b = 0; b < 3; b++) {
      const angle = (b / 3) * Math.PI * 2;
      const bx = Math.cos(angle) * 0.07;
      const by = Math.sin(angle) * 0.07;

      const barrelGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.4, 8);
      barrelGeo.rotateX(Math.PI / 2);
      barrelGeo.translate(bx, by, 1.1);
      addPart(cannonGroup, barrelGeo, matChrome, true);
    }

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.02, 6, 12), matElectricMagenta);
    collar.position.set(0, 0, 1.8);
    cannonGroup.add(collar);
  });

  // ==========================================
  // 5. CURVED STINGER ABDOMEN & SINGULARITY CORE
  // ==========================================
  const abdomenGroup = new THREE.Group();
  abdomenGroup.position.set(0, 0.08, -1.2);
  hoverRig.add(abdomenGroup);

  // 4 Stepped Curving Abdomen Rings
  for (let s = 0; s < 4; s++) {
    const scale = 1.0 - s * 0.16;
    const ringGeo = new THREE.CylinderGeometry(0.72 * scale, 0.82 * scale, 0.55, 8);
    ringGeo.rotateX(Math.PI / 2.2 - s * 0.12);
    ringGeo.translate(0, -s * 0.12, -s * 0.45);
    addPart(abdomenGroup, ringGeo, s % 2 === 0 ? matDarkSlate : matRoyalViolet, true);
  }

  // Aft Dark-Matter Stinger Plasma Thruster (z = -2.6m)
  const stingerTip = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.85, 8), matAmethystPlasma);
  stingerTip.rotation.x = -Math.PI / 2;
  stingerTip.position.set(0, -0.45, -1.8);
  abdomenGroup.add(stingerTip);

  // Dorsal Singularity Core Housing
  const coreGroup = new THREE.Group();
  coreGroup.position.set(0, 0.42, 0.3);
  coreGroup.rotation.x = -Math.PI / 5;
  thoraxGroup.add(coreGroup);

  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.035, 6, 18), matBronze);
  coreGroup.add(bezel);

  // Solid Polished Amethyst Diamond Singularity Crystal Prism (NO WIREFRAME CAGE)
  const crystalGeo = new THREE.OctahedronGeometry(0.32, 0);
  crystalGeo.scale(0.8, 1.35, 0.32);
  const crystalMesh = new THREE.Mesh(crystalGeo, matAmethystCore);
  crystalMesh.position.set(0, 0, 0.02);
  coreGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0xc084fc, 4.5, 5.5);
  coreLight.position.set(0, 0, 0.3);
  coreGroup.add(coreLight);

  // ==========================================
  // 6. DUAL LATERAL MAG-LEV CLAW PODS
  // ==========================================
  [-1.2, 1.2].forEach((podX) => {
    const podGroup = new THREE.Group();
    podGroup.position.set(podX, -0.15, 0);
    hoverRig.add(podGroup);

    const clawGeo = new THREE.BoxGeometry(0.24, 0.12, 1.8);
    addPart(podGroup, clawGeo, matBurnishedSteel, true);

    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 1.6), matAmethystPlasma);
    pad.position.set(0, -0.08, 0);
    podGroup.add(pad);
  });

  // ==========================================
  // 7. ANIMATION TICK & DREAD-HORNET HOVER
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Fast aggressive hornet dart hover with banking roll
    const hoverBob = Math.sin(time * 4.5) * 0.035;
    const hoverRoll = Math.cos(time * 3.2) * 0.03;
    const hoverPitch = Math.sin(time * 2.2) * 0.02;
    hoverRig.position.y = 0.52 + hoverBob;
    hoverRig.rotation.z = hoverRoll;
    hoverRig.rotation.x = hoverPitch;

    // High-Speed Winglet Vibration & Stinger Articulation
    wingletLouvers.forEach((w, idx) => {
      const freq = 12.0 + idx * 2.0;
      w.rotation.x = Math.sin(time * freq) * 0.08;
    });

    rotaryStingers.forEach((g) => {
      g.rotation.z += delta * 12.0 * currentFlux;
    });

    // Singularity Core & Plasma Radiance Breathing Pulse
    const pulse = 1.0 + Math.sin(time * 4.2) * 0.28 * currentFlux;
    matAmethystCore.emissiveIntensity = 4.5 * pulse;
    coreLight.intensity = 4.5 * pulse;

    matElectricMagenta.emissiveIntensity = 4.0 + Math.sin(time * 6.5) * 0.9 * currentFlux;
    matAmethystPlasma.emissiveIntensity = 4.2 + Math.cos(time * 4.0) * 0.8 * currentFlux;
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



