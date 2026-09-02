import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface AbyssalSpireModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * Regenerated 12. Abyssal Spire (Void Faction) - Dark-Matter Crucible Collider
 * STRICTLY A FIXED INDUSTRIAL STRUCTURE.
 * Wide octagonal bunker crucible baseplate with spiked clamps, four massive curved hydraulic
 * magnetic caliper claws pulsing horizontally around the central reactor well,
 * giant floating fractured diamond amethyst singularity core, two tilted gyroscopic dark-matter
 * accelerator rings at chaotic 45° angles, and violent ultraviolet arc lightning.
 */
export function buildVoidAbyssalSpire(): AbyssalSpireModelInstance {
  const root = new THREE.Group();
  root.name = 'void_abyssal_crucible_collider';
  const materials: THREE.Material[] = [];
  const caliperClawGroups: THREE.Group[] = [];

  // ==========================================
  // 1. PALETTE & MATERIALS (Vivid Cel-Shaded & High Specular)
  // ==========================================
  const matSlateDark = createAnimeCelMaterial({ color: 0x475569, roughness: 0.25, metalness: 0.35 });
  materials.push(matSlateDark);
  const matSlateLight = createAnimeCelMaterial({ color: 0x64748b, roughness: 0.22, metalness: 0.45 });
  materials.push(matSlateLight);
  const matBurnishedSteel = createAnimeCelMaterial({ color: 0x6b7280, roughness: 0.18, metalness: 0.88 });
  materials.push(matBurnishedSteel);
  const matRoyalViolet = createAnimeCelMaterial({ color: 0x8b5cf6, roughness: 0.2, metalness: 0.25 });
  materials.push(matRoyalViolet);
  const matChrome = createAnimeCelMaterial({ color: 0xd1d5db, roughness: 0.08, metalness: 0.95 });
  materials.push(matChrome);
  // Anodized Indigo Steel / Violet Titanium (#6D28D9)
  const matBronze = createAnimeCelMaterial({ color: 0x6d28d9, roughness: 0.22, metalness: 0.85 });
  materials.push(matBronze);

  const matElectricMagenta = new THREE.MeshStandardMaterial({
    color: 0xe879f9,
    emissive: 0xe879f9,
    emissiveIntensity: 3.5,
    roughness: 0.2,
  });
  materials.push(matElectricMagenta);

  const matDarkMatterRing = new THREE.MeshStandardMaterial({
    color: 0xc084fc,
    emissive: 0x9333ea,
    emissiveIntensity: 3.8,
    roughness: 0.1,
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide,
  });
  materials.push(matDarkMatterRing);

  // Giant Fractured Diamond Amethyst Singularity Core (#C084FC)
  const matAmethystCore = new THREE.MeshPhysicalMaterial({
    color: 0xc084fc,
    emissive: 0x9333ea,
    emissiveIntensity: 3.8,
    roughness: 0.04,
    metalness: 0.1,
    transmission: 0.65,
    thickness: 1.5,
    ior: 1.88,
    transparent: true,
    opacity: 0.95,
  });
  materials.push(matAmethystCore);

  

  // Gravitational Distortion & Lightning Arc Material
  

  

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

  // ==========================================
  // 2. OCTAGONAL BUNKER CRUCIBLE BASEPLATE
  // ==========================================
  const bunkerBase = new THREE.Group();
  root.add(bunkerBase);

  // Wide Industrial Bunker Foundation
  const octBaseGeo = new THREE.CylinderGeometry(3.6, 4.0, 0.55, 8);
  octBaseGeo.translate(0, 0.275, 0);
  addPart(bunkerBase, octBaseGeo, matSlateDark, true);

  // Stepped Reactor Pit Rim
  const rimGeo = new THREE.CylinderGeometry(3.0, 3.4, 0.45, 8);
  rimGeo.translate(0, 0.725, 0);
  addPart(bunkerBase, rimGeo, matBurnishedSteel, true);

  // Central Sunken Reactor Well Pit
  const pitGeo = new THREE.CylinderGeometry(1.6, 1.4, 0.5, 16);
  pitGeo.translate(0, 0.7, 0);
  addPart(bunkerBase, pitGeo, matSlateDark, true);

  const pitGlow = new THREE.Mesh(new THREE.CircleGeometry(1.4, 16), matElectricMagenta);
  pitGlow.rotation.x = -Math.PI / 2;
  pitGlow.position.set(0, 0.8, 0);
  bunkerBase.add(pitGlow);

  // 4 Spiked Anchoring Clamps
  for (let c = 0; c < 4; c++) {
    const angle = (c / 4) * Math.PI * 2 + Math.PI / 4;
    const clampGroup = new THREE.Group();
    clampGroup.rotation.y = angle;
    bunkerBase.add(clampGroup);

    const clampArm = new THREE.BoxGeometry(0.65, 0.45, 1.8);
    clampArm.translate(0, 0.35, 3.1);
    addPart(clampGroup, clampArm, matSlateLight, true);

    const spikeGeo = new THREE.ConeGeometry(0.35, 0.95, 4);
    spikeGeo.rotateX(Math.PI);
    spikeGeo.translate(0, 0.35, 3.9);
    addPart(clampGroup, spikeGeo, matChrome, true);
  }

  // Exposed Cooling Turbines & Heavy Hydraulic Hoses around perimeter
  for (let t = 0; t < 4; t++) {
    const angle = (t / 4) * Math.PI * 2;
    const turbineGroup = new THREE.Group();
    turbineGroup.rotation.y = angle;
    bunkerBase.add(turbineGroup);

    const turbineHousing = new THREE.CylinderGeometry(0.38, 0.42, 0.5, 12);
    turbineHousing.rotateX(Math.PI / 2);
    turbineHousing.translate(0, 0.65, 2.7);
    addPart(turbineGroup, turbineHousing, matSlateLight, true);

    const hoseCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.25, 0.65, 2.7),
      new THREE.Vector3(-0.4, 0.4, 2.2),
      new THREE.Vector3(-0.3, 0.85, 1.7),
    ]);
    const hoseGeo = new THREE.TubeGeometry(hoseCurve, 12, 0.05, 6, false);
    addPart(turbineGroup, hoseGeo, matBronze, true);
  }

  // ==========================================
  // 3. FOUR MASSIVE CURVED HYDRAULIC MAGNETIC CALIPER CLAWS
  // ==========================================
  const calipersMasterGroup = new THREE.Group();
  calipersMasterGroup.position.set(0, 0.95, 0);
  root.add(calipersMasterGroup);

  const caliperAngles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];

  caliperAngles.forEach((angle) => {
    const caliperArmGroup = new THREE.Group();
    caliperArmGroup.rotation.y = angle;
    calipersMasterGroup.add(caliperArmGroup);
    caliperClawGroups.push(caliperArmGroup);

    // Gantry Base Foundation Mount
    const gantryBase = new THREE.BoxGeometry(0.85, 0.65, 1.1);
    gantryBase.translate(0, 0.35, 2.2);
    addPart(caliperArmGroup, gantryBase, matSlateDark, true);

    // Heavy Bronze Hydraulic Actuator Cylinder
    const cylGeo = new THREE.CylinderGeometry(0.16, 0.16, 1.1, 12);
    cylGeo.rotateX(-Math.PI / 4);
    cylGeo.translate(0, 0.75, 2.0);
    addPart(caliperArmGroup, cylGeo, matBronze, true);

    const rodGeo = new THREE.CylinderGeometry(0.09, 0.09, 1.3, 12);
    rodGeo.rotateX(-Math.PI / 4);
    rodGeo.translate(0, 1.0, 1.75);
    addPart(caliperArmGroup, rodGeo, matChrome, false);

    // Curved Magnetic Caliper Claw Blade (Curving inward toward reactor core)
    const clawCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.5, 2.3),
      new THREE.Vector3(0, 1.4, 2.4),
      new THREE.Vector3(0, 2.4, 1.9),
      new THREE.Vector3(0, 2.9, 1.3),
      new THREE.Vector3(0, 3.1, 0.75), // Inner caliper fang tip
    ]);

    const pts = clawCurve.getPoints(20);
    const subCurve = new THREE.CatmullRomCurve3(pts);
    const clawGeo = new THREE.TubeGeometry(subCurve, 20, 0.16, 4, false);
    addPart(caliperArmGroup, clawGeo, matSlateLight, true);

    // Royal-Violet Armor Facet Plates with Chrome Edge Bevels
    for (let p = 2; p < pts.length - 2; p += 3) {
      const pt = pts[p];
      const nextPt = pts[p + 1];
      const dir = new THREE.Vector3().subVectors(nextPt, pt).normalize();

      const cowlPlateGeo = new THREE.BoxGeometry(0.55, 0.35, 0.45);
      const cowlPlate = addPart(caliperArmGroup, cowlPlateGeo, matRoyalViolet, true);
      cowlPlate.position.copy(pt);
      cowlPlate.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
    }

    // Glowing Electric Magenta Energy Conduit along Caliper Blade
    const conduitGeo = new THREE.TubeGeometry(subCurve, 20, 0.035, 6, false);
    const conduitMesh = new THREE.Mesh(conduitGeo, matElectricMagenta);
    caliperArmGroup.add(conduitMesh);

    // Caliper Fang Tip Emitter
    const tipPt = pts[pts.length - 1];
    const tipCone = new THREE.ConeGeometry(0.18, 0.65, 4);
    tipCone.rotateX(Math.PI / 2);
    tipCone.translate(tipPt.x, tipPt.y, tipPt.z);
    addPart(caliperArmGroup, tipCone, matChrome, true);
  });

  // ==========================================
  // 4. CORE FOCAL POINT: GIANT FRACTURED DIAMOND AMETHYST SINGULARITY CORE
  // ==========================================
  const coreMonolithGroup = new THREE.Group();
  coreMonolithGroup.position.set(0, 2.8, 0); // Levitating over central reactor well
  root.add(coreMonolithGroup);

  const monolithGeo = new THREE.OctahedronGeometry(1.05, 0);
  monolithGeo.scale(0.85, 1.85, 0.85);
  const monolithMesh = new THREE.Mesh(monolithGeo, matAmethystCore);
  monolithMesh.castShadow = false;
  coreMonolithGroup.add(monolithMesh);

  

  const coreLight = new THREE.PointLight(0xc084fc, 4.5, 8.0);
  coreMonolithGroup.add(coreLight);

  // ==========================================
  // 5. TILTED GYROSCOPIC DARK-MATTER ACCELERATOR RINGS & LIGHTNING ARCS
  // ==========================================
  const ring1Group = new THREE.Group();
  ring1Group.position.set(0, 2.8, 0);
  ring1Group.rotation.x = Math.PI / 4;  // Chaotic 45° tilt
  ring1Group.rotation.z = Math.PI / 5;
  root.add(ring1Group);

  const ring1Mesh = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.055, 12, 48), matDarkMatterRing);
  ring1Group.add(ring1Mesh);

  const ring2Group = new THREE.Group();
  ring2Group.position.set(0, 2.8, 0);
  ring2Group.rotation.x = -Math.PI / 4; // Opposing chaotic 45° tilt
  ring2Group.rotation.z = -Math.PI / 6;
  root.add(ring2Group);

  const ring2Mesh = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.045, 12, 48), matDarkMatterRing);
  ring2Group.add(ring2Mesh);

  // Inward Pulling Gravitational Distortion Vortex Ring
  

  // Violent Ultraviolet Arc Lightning Mesh
  

  // ==========================================
  // 6. ANIMATION TICK & VOLATILE COLLIDER SIMULATION
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Violent Magnetic Lock Singularity Float & Jitter
    const floatBob = Math.sin(time * 2.5) * 0.07 + Math.sin(time * 6.0) * 0.02;
    const jitterX = Math.sin(time * 18.0) * 0.015;
    const jitterZ = Math.cos(time * 16.0) * 0.015;
    coreMonolithGroup.position.set(jitterX, 2.8 + floatBob, jitterZ);
    monolithMesh.rotation.y = -time * 0.4;

    // Internal Refractive Lattice Flare Rotation
    // Caliper Claws Horizontal Magnetic Pulsing (Claws gently contract and expand)
    const caliperPulse = Math.sin(time * 3.0) * 0.08;
    caliperClawGroups.forEach((cGroup, idx) => {
      cGroup.position.z = Math.cos(cGroup.rotation.y) * caliperPulse;
      cGroup.position.x = Math.sin(cGroup.rotation.y) * caliperPulse;
    });

    // Chaotic 45° Gyroscopic Dark-Matter Rings Erratic Spin
    ring1Group.rotation.z = time * 1.5;
    ring1Group.rotation.y = Math.sin(time * 0.8) * 0.35;

    ring2Group.rotation.z = -time * 1.8;
    ring2Group.rotation.x = -Math.PI / 4 + Math.cos(time * 0.9) * 0.3;

    // Inward Gravitational Vortex Rotation
    // Ultraviolet Arc Lightning Flickering
    // Singularity Core Radiance Pulse
    const pulse = 1.0 + Math.sin(time * 4.5) * 0.3 * currentFlux;
    matAmethystCore.emissiveIntensity = 3.8 * pulse;
    coreLight.intensity = 4.5 * pulse;

    // Conduits & Collider Rings Breathing
    matElectricMagenta.emissiveIntensity = 3.5 + Math.sin(time * 7.0) * 0.9 * currentFlux;
    matDarkMatterRing.emissiveIntensity = 3.8 + Math.cos(time * 4.8) * 0.9 * currentFlux;
  };

  const setEnergyFlux = (flux: number) => {
    currentFlux = Math.max(0.1, Math.min(3.0, flux));
  };

  return { root, materials, update, setEnergyFlux };
}
