import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface VoidSentinelModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 08. Sentinel (Void Faction) - Trapdoor-Tarantula Heavy Bastion (Master Singularity Battery Overhaul)
 * DISTINCTIVE SILHOUETTE: Heavy Low-Slung Spider Citadel with 8 Hydraulic Burrowing Anchor Legs,
 * Faceted 8-Eye Arachnid Turret & Twin Heavy Void Singularity Rail-Cannons with Magnetic Stator Rings.
 * 
 * 100% INSECTOID/ARACHNID & VOID SINGULARITY DNA:
 * - Broad low-slung octagonal tarantula carapace base with stepped Royal Violet chitin armor plates
 * - 8 heavy-duty hydraulic burrowing spider anchor legs with indigo titanium pistons & chrome barbed ground-stakes
 * - Central 360° rotating spider-head turret with 8 glowing magenta compound eyes & hydraulic elevation rams
 * - Twin Heavy Void Singularity Rail-Cannons (z = +3.8m) featuring hexagonal breech blocks, 4 magnetic stator rings per barrel, glowing plasma conduit rails, and quad-ported chrome muzzle brakes
 * - Armored rear tarantula abdomen housing an 8-cell vertical launch swarm missile VLS array with glowing heat-sink louvers
 * - Solid polished translucent amethyst diamond singularity crystal core in central reactor well (4.5 intensity)
 */
export function buildVoidSentinelFortress(): VoidSentinelModelInstance {
  const root = new THREE.Group();
  root.name = 'void_sentinel_trapdoor_tarantula_bastion';
  const materials: THREE.Material[] = [];
  const anchorLegs: THREE.Group[] = [];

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

  // Glowing Electric Magenta Targeting Optics & Singularity Rails (#E879F9)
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

  // ==========================================
  // 2. LOW-SLUNG TARANTULA CARAPACE BASE & 8 ANCHOR LEGS
  // ==========================================
  const carapaceGroup = new THREE.Group();
  carapaceGroup.position.set(0, 0.35, 0);
  root.add(carapaceGroup);

  // Heavy Octagonal Tarantula Chassis Shell
  const chassisGeo = new THREE.CylinderGeometry(2.0, 2.3, 0.55, 8);
  addPart(carapaceGroup, chassisGeo, matDarkSlate, true);

  const carapaceDeckGeo = new THREE.CylinderGeometry(1.7, 1.9, 0.38, 8);
  carapaceDeckGeo.translate(0, 0.38, 0);
  addPart(carapaceGroup, carapaceDeckGeo, matRoyalViolet, true);

  // 8 Heavy Hydraulic Burrowing Anchor Legs (radiating 45° apart)
  for (let l = 0; l < 8; l++) {
    const angle = (l / 8) * Math.PI * 2;
    const legGroup = new THREE.Group();
    legGroup.rotation.y = angle;
    carapaceGroup.add(legGroup);
    anchorLegs.push(legGroup);

    // Coxa / Shoulder Joint
    const coxa = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), matBurnishedSteel);
    coxa.position.set(0, 0, 1.8);
    legGroup.add(coxa);

    // Heavy Femur Segment
    const femurGeo = new THREE.BoxGeometry(0.35, 0.35, 1.8);
    femurGeo.translate(0, 0.25, 2.5);
    addPart(legGroup, femurGeo, matDarkSlate, true);

    // Indigo Titanium Hydraulic Compression Piston
    const pistonGeo = new THREE.CylinderGeometry(0.065, 0.065, 1.5, 8);
    pistonGeo.rotateX(Math.PI / 3);
    pistonGeo.translate(0, 0.45, 2.4);
    addPart(legGroup, pistonGeo, matIndigoSteel, true);

    // Heavy Barbed Ground-Stake
    const spikeGeo = new THREE.ConeGeometry(0.22, 1.1, 4);
    spikeGeo.rotateX(Math.PI);
    spikeGeo.translate(0, -0.35, 3.4);
    addPart(legGroup, spikeGeo, matChrome, true);
  }

  // ==========================================
  // 3. CENTRAL SINGULARITY REACTOR & CRUCIBLE
  // ==========================================
  const reactorGroup = new THREE.Group();
  reactorGroup.position.set(0, 0.65, 0);
  carapaceGroup.add(reactorGroup);

  const crucibleCollarGeo = new THREE.CylinderGeometry(1.1, 1.3, 0.45, 8);
  addPart(reactorGroup, crucibleCollarGeo, matBurnishedSteel, true);

  // Solid Polished Amethyst Diamond Singularity Crystal Prism
  const crystalGeo = new THREE.OctahedronGeometry(0.45, 0);
  crystalGeo.scale(0.8, 1.35, 0.35);
  const crystalMesh = new THREE.Mesh(crystalGeo, matAmethystCore);
  crystalMesh.position.set(0, 0.35, 0);
  reactorGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0xc084fc, 4.5, 6.0);
  coreLight.position.set(0, 0.55, 0);
  reactorGroup.add(coreLight);

  // ==========================================
  // 4. 360° ROTATING SPIDER-HEAD TURRET
  // ==========================================
  const turretGroup = new THREE.Group();
  turretGroup.position.set(0, 1.25, 0);
  carapaceGroup.add(turretGroup);

  // Azimuth Turret Ring Bearing
  const ringGeo = new THREE.CylinderGeometry(1.2, 1.35, 0.28, 16);
  addPart(turretGroup, ringGeo, matDarkSlate, true);

  // Spider-Head Mantlet Canopy (Forward-Reaching Faceted Arachnid Skull)
  const headShape = new THREE.Shape();
  headShape.moveTo(0, 1.75);            // Prow Rostrum Peak
  headShape.lineTo(0.85, 0.85);         // Right Cheek Angle
  headShape.lineTo(1.05, -0.75);        // Right Rear Quarter
  headShape.lineTo(-1.05, -0.75);       // Left Rear Quarter
  headShape.lineTo(-0.85, 0.85);        // Left Cheek Angle
  headShape.closePath();

  const headGeo = new THREE.ExtrudeGeometry(headShape, { depth: 0.6, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06 });
  headGeo.center();
  headGeo.rotateX(-Math.PI / 2);
  headGeo.translate(0, 0.42, 0.35);
  addPart(turretGroup, headGeo, matRoyalViolet, true);

  // Dorsal Carapace Brow Plate in Dark Slate
  const browShape = new THREE.Shape();
  browShape.moveTo(0, 1.45);
  browShape.lineTo(0.65, 0.65);
  browShape.lineTo(0.75, -0.5);
  browShape.lineTo(-0.75, -0.5);
  browShape.lineTo(-0.65, 0.65);
  browShape.closePath();

  const browGeo = new THREE.ExtrudeGeometry(browShape, { depth: 0.32, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
  browGeo.center();
  browGeo.rotateX(-Math.PI / 2);
  browGeo.translate(0, 0.72, 0.35);
  addPart(turretGroup, browGeo, matDarkSlate, true);

  // Cluster of 8 Glowing Electric Magenta Spider Eyes on Head Mantlet
  const eyePositions = [
    { x: -0.25, y: 0.52, z: 1.55, r: 0.09 },
    { x: 0.25, y: 0.52, z: 1.55, r: 0.09 },
    { x: -0.52, y: 0.44, z: 1.3, r: 0.075 },
    { x: 0.52, y: 0.44, z: 1.3, r: 0.075 },
    { x: -0.28, y: 0.68, z: 1.2, r: 0.08 },
    { x: 0.28, y: 0.68, z: 1.2, r: 0.08 },
    { x: -0.62, y: 0.55, z: 0.95, r: 0.065 },
    { x: 0.62, y: 0.55, z: 0.95, r: 0.065 },
  ];

  eyePositions.forEach((eye) => {
    const bezel = new THREE.Mesh(new THREE.CylinderGeometry(eye.r + 0.03, eye.r + 0.03, 0.06, 10), matChrome);
    bezel.rotation.x = Math.PI / 3;
    bezel.position.set(eye.x, eye.y, eye.z);
    turretGroup.add(bezel);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(eye.r, 8, 8), matElectricMagenta);
    pupil.position.set(eye.x, eye.y + 0.02, eye.z + 0.02);
    turretGroup.add(pupil);
  });

  // ==========================================
  // 5. TWIN HEAVY VOID SINGULARITY RAIL-CANNONS
  // ==========================================
  const cannonElevationGroup = new THREE.Group();
  cannonElevationGroup.position.set(0, 0.45, 0.85);
  turretGroup.add(cannonElevationGroup);

  const flakLength = 3.6;
  [-0.72, 0.72].forEach((bx) => {
    const cannonGroup = new THREE.Group();
    cannonGroup.position.set(bx, 0, 0);
    cannonElevationGroup.add(cannonGroup);

    // Heavy Hexagonal Breech Receiver Housing
    const breechGeo = new THREE.BoxGeometry(0.38, 0.38, 1.2);
    breechGeo.translate(0, 0, 0.45);
    addPart(cannonGroup, breechGeo, matDarkSlate, true);

    const breechCrest = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.9), matRoyalViolet);
    breechCrest.position.set(0, 0.22, 0.45);
    cannonGroup.add(breechCrest);

    // Heavy Primary Rail Cannon Accelerator Barrel
    const barrelGeo = new THREE.CylinderGeometry(0.12, 0.14, flakLength, 10);
    barrelGeo.rotateX(Math.PI / 2);
    barrelGeo.translate(0, 0, flakLength * 0.5 + 0.8);
    addPart(cannonGroup, barrelGeo, matBurnishedSteel, true);

    // Glowing Magenta Longitudinal Singularity Rails (Top & Bottom of barrel)
    [-0.13, 0.13].forEach((ry) => {
      const railMesh = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, flakLength - 0.5), matElectricMagenta);
      railMesh.position.set(0, ry, flakLength * 0.5 + 0.8);
      cannonGroup.add(railMesh);
    });

    // 4 Magnetic Stator Induction Rings along each barrel
    [1.4, 2.1, 2.8, 3.5].forEach((ringZ) => {
      const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.035, 6, 16), matIndigoSteel);
      ringMesh.position.set(0, 0, ringZ);
      cannonGroup.add(ringMesh);

      const glowRing = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.015, 6, 16), matElectricMagenta);
      glowRing.position.set(0, 0, ringZ);
      cannonGroup.add(glowRing);
    });

    // Hydraulic Recoil Elevation Cylinder
    const cylGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.85, 8);
    cylGeo.rotateX(Math.PI / 2);
    cylGeo.translate(0, -0.18, 0.45);
    addPart(cannonGroup, cylGeo, matIndigoSteel, true);

    // Quad-Ported Aggressive Chrome Muzzle Brake Compensator
    const muzzleGroup = new THREE.Group();
    muzzleGroup.position.set(0, 0, flakLength + 0.85);
    cannonGroup.add(muzzleGroup);

    const muzzleGeo = new THREE.BoxGeometry(0.32, 0.32, 0.55);
    addPart(muzzleGroup, muzzleGeo, matChrome, true);

    // Muzzle Plasma Flash Ring Emitter
    const muzzleHole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 12), matElectricMagenta);
    muzzleHole.rotateX(Math.PI / 2);
    muzzleHole.position.set(0, 0, 0.28);
    muzzleGroup.add(muzzleHole);
  });

  // ==========================================
  // 6. ARMORED REAR ABDOMEN VLS MISSILE CAPACITOR
  // ==========================================
  const vlsGroup = new THREE.Group();
  vlsGroup.position.set(0, 0.38, -1.25);
  turretGroup.add(vlsGroup);

  // Faceted Tarantula Abdomen Shell
  const abdomenShape = new THREE.Shape();
  abdomenShape.moveTo(-0.85, 0.0);
  abdomenShape.lineTo(0.85, 0.0);
  abdomenShape.lineTo(0.95, -0.6);
  abdomenShape.lineTo(0.65, -1.1);
  abdomenShape.lineTo(-0.65, -1.1);
  abdomenShape.lineTo(-0.95, -0.6);
  abdomenShape.closePath();

  const abdomenGeo = new THREE.ExtrudeGeometry(abdomenShape, { depth: 0.52, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
  abdomenGeo.center();
  abdomenGeo.rotateX(-Math.PI / 2);
  abdomenGeo.translate(0, 0.1, -0.45);
  addPart(vlsGroup, abdomenGeo, matDarkSlate, true);

  // Royal Violet Dorsal Armor Case
  const vlsCrestGeo = new THREE.BoxGeometry(1.4, 0.15, 0.85);
  vlsCrestGeo.translate(0, 0.38, -0.45);
  addPart(vlsGroup, vlsCrestGeo, matRoyalViolet, true);

  // 8 Armored VLS Swarm Missile Launch Pods
  for (let m = 0; m < 8; m++) {
    const mx = -0.52 + (m % 4) * 0.35;
    const mz = m < 4 ? -0.28 : -0.62;

    const siloCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.1, 8), matIndigoSteel);
    siloCollar.position.set(mx, 0.44, mz);
    vlsGroup.add(siloCollar);

    const warhead = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 6), matElectricMagenta);
    warhead.position.set(mx, 0.52, mz);
    vlsGroup.add(warhead);
  }

  // Glowing Heat-Sink Exhaust Louvers on Abdomen Flanks
  [-0.92, 0.92].forEach((lx) => {
    for (let i = 0; i < 3; i++) {
      const louver = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.22), matElectricMagenta);
      louver.position.set(lx, 0.15 + i * 0.08, -0.45 + (i - 1) * 0.25);
      vlsGroup.add(louver);
    }
  });

  // ==========================================
  // 7. ANIMATION TICK & CITADEL VIGILANCE
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // 360° Arachnid Turret Tracking Azimuth & Micro-Elevation
    turretGroup.rotation.y = Math.sin(time * 0.5) * 0.55;
    cannonElevationGroup.rotation.x = Math.sin(time * 1.1) * 0.04;

    // Singularity Core, Eyes & Warhead Breathing Pulse
    const pulse = 1.0 + Math.sin(time * 4.2) * 0.28 * currentFlux;
    matAmethystCore.emissiveIntensity = 4.5 * pulse;
    coreLight.intensity = 4.5 * pulse;

    matElectricMagenta.emissiveIntensity = 4.0 + Math.sin(time * 6.5) * 0.9 * currentFlux;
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



