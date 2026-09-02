import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface VindicatorModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 09. Vindicator (Aegis Faction) - Tri-Hull Aerodynamic Kinetic Ram-Cruiser (Radical Overhaul)
 * DISTINCTIVE SILHOUETTE: Swept-Forward Tri-Hull "M-Shape" Aerodynamic Ram-Cruiser.
 * Features:
 * - Central linear magnetic accelerator rail housing a telescoping kinetic ramming spike
 * - Dual swept-forward outrigger pontoon hulls with compound canard deflectors & lateral bypass vents
 * - Twin elevated titanium bridge arches suspending the floating Cyan Diamond Crystal Core
 * - Rear twin supersonic jet vector nacelles with titanium bypass petals & cyan plasma plumes
 * - 3 Linear Mag-Lev magnetic induction rails on high-flux cyan levitation cushions
 */
export function buildAegisVindicatorAssault(): VindicatorModelInstance {
  const root = new THREE.Group();
  root.name = 'aegis_vindicator_tri_hull_ram_cruiser';
  const materials: THREE.Material[] = [];
  const repulsorRails: THREE.Mesh[] = [];
  const jetPetals: THREE.Group[] = [];

  // ==========================================
  // 1. PALETTE & MATERIALS (Anime Cel Shaded)
  // ==========================================
  const matCeramicWhite = createAnimeCelMaterial({ color: 0xffffff, roughness: 0.15, metalness: 0.05 });
  materials.push(matCeramicWhite);

  const matTitaniumSilver = createAnimeCelMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.85 });
  materials.push(matTitaniumSilver);

  const matDarkNavy = createAnimeCelMaterial({ color: 0x0e1522, roughness: 0.45, metalness: 0.3 });
  materials.push(matDarkNavy);

  const matChrome = createAnimeCelMaterial({ color: 0xe2e8f0, roughness: 0.08, metalness: 0.95 });
  materials.push(matChrome);

  const matGunmetal = createAnimeCelMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.75 });
  materials.push(matGunmetal);

  // Laser Cyan Energy Conduit Material (#4DD9FF)
  const matCyanConduit = new THREE.MeshStandardMaterial({
    color: 0x00f0ff,
    emissive: 0x4dd9ff,
    emissiveIntensity: 3.5,
    roughness: 0.2,
    metalness: 0.1,
  });
  materials.push(matCyanConduit);

  // Brilliant Neon Cyan Plasma Levitation Cushion Material (#4DD9FF)
  const matCyanPlasma = new THREE.MeshStandardMaterial({
    color: 0x4dd9ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 4.2,
    roughness: 0.1,
    transparent: true,
    opacity: 0.88,
  });
  materials.push(matCyanPlasma);

  // Solid Polished Cyan Diamond Gemstone Crystal Prism (#4DD9FF)
  const matDiamondCore = new THREE.MeshPhysicalMaterial({
    color: 0x4dd9ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 3.8,
    roughness: 0.04,
    metalness: 0.1,
    transmission: 0.65,
    thickness: 1.2,
    ior: 1.85,
    transparent: true,
    opacity: 0.95,
  });
  materials.push(matDiamondCore);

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

  // Hover Rig Group (elevated 0.5m for smooth multi-hull aerodynamics)
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.5;
  root.add(hoverRig);

  // ==========================================
  // 2. CENTRAL KINETIC RAIL-RAM FUSELAGE
  // ==========================================
  const centerHullGroup = new THREE.Group();
  hoverRig.add(centerHullGroup);

  // Central Sleek Keel Hull
  const centerKeelShape = new THREE.Shape();
  centerKeelShape.moveTo(-0.65, -2.5);
  centerKeelShape.lineTo(0.65, -2.5);
  centerKeelShape.lineTo(0.7, 1.2);
  centerKeelShape.lineTo(0.35, 2.6); // Sharp tapered prow
  centerKeelShape.lineTo(-0.35, 2.6);
  centerKeelShape.lineTo(-0.7, 1.2);
  centerKeelShape.closePath();

  const centerKeelGeo = new THREE.ExtrudeGeometry(centerKeelShape, { depth: 0.65, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
  centerKeelGeo.center();
  centerKeelGeo.rotateX(-Math.PI / 2);
  addPart(centerHullGroup, centerKeelGeo, matDarkNavy, true);

  // Central Ceramic White Spine Cover
  const centerSpineShape = new THREE.Shape();
  centerSpineShape.moveTo(-0.5, -2.2);
  centerSpineShape.lineTo(0.5, -2.2);
  centerSpineShape.lineTo(0.55, 0.8);
  centerSpineShape.lineTo(0.25, 2.1);
  centerSpineShape.lineTo(-0.25, 2.1);
  centerSpineShape.lineTo(-0.55, 0.8);
  centerSpineShape.closePath();

  const centerSpineGeo = new THREE.ExtrudeGeometry(centerSpineShape, { depth: 0.4, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
  centerSpineGeo.center();
  centerSpineGeo.rotateX(-Math.PI / 2);
  centerSpineGeo.translate(0, 0.42, -0.15);
  addPart(centerHullGroup, centerSpineGeo, matCeramicWhite, true);

  // Central Linear Magnetic Acceleration Rail Channel (Recessed in Prow)
  const railChannelGeo = new THREE.BoxGeometry(0.24, 0.22, 2.8);
  railChannelGeo.translate(0, 0.35, 1.2);
  addPart(centerHullGroup, railChannelGeo, matGunmetal, true);

  // Linear Kinetic Spike Spear (Animated Rail Driver)
  const kineticSpearGroup = new THREE.Group();
  kineticSpearGroup.position.set(0, 0.35, 1.5);
  centerHullGroup.add(kineticSpearGroup);

  const spearShaftGeo = new THREE.CylinderGeometry(0.06, 0.08, 2.4, 12);
  spearShaftGeo.rotateX(Math.PI / 2);
  spearShaftGeo.translate(0, 0, 0.8);
  addPart(kineticSpearGroup, spearShaftGeo, matChrome, false);

  const spearTipGeo = new THREE.ConeGeometry(0.12, 0.65, 4);
  spearTipGeo.rotateX(Math.PI / 2);
  spearTipGeo.translate(0, 0, 2.3);
  addPart(kineticSpearGroup, spearTipGeo, matTitaniumSilver, true);

  // Glowing Cyan Accelerator Coils along Rail
  for (let c = 0; c < 5; c++) {
    const coil = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.025, 6, 16), matCyanConduit);
    coil.position.set(0, 0.35, 0.2 + c * 0.45);
    centerHullGroup.add(coil);
  }

  // Central Ventral Mag-Lev Repulsor Induction Track
  const centerTrack = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 4.4), matCyanPlasma);
  centerTrack.position.set(0, -0.32, 0);
  centerHullGroup.add(centerTrack);
  repulsorRails.push(centerTrack);

  // ==========================================
  // 3. DUAL SWEPT-FORWARD OUTRIGGER PONTOON WINGS (TRI-HULL M-SHAPE)
  // ==========================================
  [-1.75, 1.75].forEach((sideX) => {
    const pontoonGroup = new THREE.Group();
    pontoonGroup.position.set(sideX, 0.1, 0);
    hoverRig.add(pontoonGroup);

    // Swept-Forward Cantilever Wing-Bridge Connecting to Center Hull
    const bridgeShape = new THREE.Shape();
    bridgeShape.moveTo(0, -0.6);
    bridgeShape.lineTo(sideX > 0 ? -1.1 : 1.1, -0.2);
    bridgeShape.lineTo(sideX > 0 ? -1.1 : 1.1, 0.8);
    bridgeShape.lineTo(0, 0.4);
    bridgeShape.closePath();

    const bridgeGeo = new THREE.ExtrudeGeometry(bridgeShape, { depth: 0.18, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 });
    bridgeGeo.center();
    bridgeGeo.rotateX(-Math.PI / 2);
    bridgeGeo.translate(sideX > 0 ? -0.55 : 0.55, 0.22, 0.1);
    addPart(pontoonGroup, bridgeGeo, matTitaniumSilver, true);

    // Swept-Forward Outrigger Pontoon Hull (Extends forward beyond center prow)
    const pontoonShape = new THREE.Shape();
    pontoonShape.moveTo(-0.45, -2.6);
    pontoonShape.lineTo(0.45, -2.6);
    pontoonShape.lineTo(0.55, 1.8);
    pontoonShape.lineTo(0.1, 3.2); // Aggressive forward reach
    pontoonShape.lineTo(-0.55, 1.8);
    pontoonShape.closePath();

    const pontoonGeo = new THREE.ExtrudeGeometry(pontoonShape, { depth: 0.75, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06 });
    pontoonGeo.center();
    pontoonGeo.rotateX(-Math.PI / 2);
    addPart(pontoonGroup, pontoonGeo, matCeramicWhite, true);

    // Outrigger Upper Sloped Deflector Cowl
    const cowlShape = new THREE.Shape();
    cowlShape.moveTo(-0.35, -2.2);
    cowlShape.lineTo(0.35, -2.2);
    cowlShape.lineTo(0.4, 1.4);
    cowlShape.lineTo(0, 2.6);
    cowlShape.lineTo(-0.4, 1.4);
    cowlShape.closePath();

    const cowlGeo = new THREE.ExtrudeGeometry(cowlShape, { depth: 0.35, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
    cowlGeo.center();
    cowlGeo.rotateX(-Math.PI / 2);
    cowlGeo.translate(0, 0.45, 0);
    addPart(pontoonGroup, cowlGeo, matCeramicWhite, true);

    // Aerodynamic Forward Canard Fin at Pontoon Tip
    const canardShape = new THREE.Shape();
    canardShape.moveTo(0, 0);
    canardShape.lineTo(sideX > 0 ? 0.65 : -0.65, 0.4);
    canardShape.lineTo(sideX > 0 ? 0.35 : -0.35, 1.1);
    canardShape.lineTo(0, 0.7);
    canardShape.closePath();

    const canardGeo = new THREE.ExtrudeGeometry(canardShape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 });
    canardGeo.center();
    canardGeo.rotateX(-Math.PI / 2);
    canardGeo.translate(sideX > 0 ? 0.4 : -0.4, 0.25, 2.2);
    addPart(pontoonGroup, canardGeo, matTitaniumSilver, true);

    // Ventral Linear Mag-Lev Repulsor Track
    const pontoonTrack = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.12, 5.0), matCyanPlasma);
    pontoonTrack.position.set(0, -0.4, 0.2);
    pontoonGroup.add(pontoonTrack);
    repulsorRails.push(pontoonTrack);

    // Lateral Directional Ionization Louvers
    for (let l = 0; l < 6; l++) {
      const louver = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.025, 0.12), matGunmetal);
      louver.rotateX(Math.PI / 6);
      louver.position.set(0, -0.42, -1.8 + l * 0.7);
      pontoonGroup.add(louver);
    }

    // Rear Supersonic Jet Vector Engine Nacelle
    const nacelleGroup = new THREE.Group();
    nacelleGroup.position.set(0, 0.12, -2.6);
    pontoonGroup.add(nacelleGroup);

    const nacelleGeo = new THREE.CylinderGeometry(0.38, 0.45, 1.4, 16);
    nacelleGeo.rotateX(Math.PI / 2);
    addPart(nacelleGroup, nacelleGeo, matDarkNavy, true);

    // Articulated Titanium Thrust Vector Petals
    const nozzleGroup = new THREE.Group();
    nozzleGroup.position.set(0, 0, -0.7);
    nacelleGroup.add(nozzleGroup);
    jetPetals.push(nozzleGroup);

    for (let p = 0; p < 6; p++) {
      const angle = (p / 6) * Math.PI * 2;
      const petal = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 0.45), matTitaniumSilver);
      petal.rotation.z = angle;
      petal.position.set(Math.cos(angle) * 0.36, Math.sin(angle) * 0.36, -0.22);
      nozzleGroup.add(petal);
    }

    // Cyan Jet Exhaust Plume
    const exhaustPlume = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.15, 0.6, 12), matCyanPlasma);
    exhaustPlume.rotation.x = Math.PI / 2;
    exhaustPlume.position.set(0, 0, -0.45);
    nozzleGroup.add(exhaustPlume);
  });

  // ==========================================
  // 4. ELEVATED BRIDGE ARCH & SUSPENDED DIAMOND CORE
  // ==========================================
  const bridgeArchGroup = new THREE.Group();
  bridgeArchGroup.position.set(0, 0.45, 0.1);
  hoverRig.add(bridgeArchGroup);

  // Twin Titanium Cantilever Arches
  [-1.0, 1.0].forEach((archX) => {
    const archCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(archX > 0 ? 1.4 : -1.4, 0.1, -0.6),
      new THREE.Vector3(archX > 0 ? 0.7 : -0.7, 0.65, 0.0),
      new THREE.Vector3(0, 0.75, 0.3),
    ]);
    const archGeo = new THREE.TubeGeometry(archCurve, 16, 0.065, 6, false);
    addPart(bridgeArchGroup, archGeo, matTitaniumSilver, true);
  });

  // Elevated Magnetic Suspension Cradle for Diamond Core
  const cradleRing = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.045, 8, 24), matTitaniumSilver);
  cradleRing.rotation.x = Math.PI / 2;
  cradleRing.position.set(0, 0.75, 0.3);
  bridgeArchGroup.add(cradleRing);

  // Multi-Tiered Diamond Bezel
  const bezelShape = new THREE.Shape();
  bezelShape.moveTo(0, 0.52);
  bezelShape.lineTo(0.36, 0);
  bezelShape.lineTo(0, -0.52);
  bezelShape.lineTo(-0.36, 0);
  bezelShape.closePath();

  const bezelHole = new THREE.Path();
  bezelHole.moveTo(0, 0.38);
  bezelHole.lineTo(0.26, 0);
  bezelHole.lineTo(0, -0.38);
  bezelHole.lineTo(-0.26, 0);
  bezelHole.closePath();
  bezelShape.holes.push(bezelHole);

  const bezelGeo = new THREE.ExtrudeGeometry(bezelShape, { depth: 0.14, bevelEnabled: true, bevelSegments: 3, bevelSize: 0.03, bevelThickness: 0.03 });
  bezelGeo.center();
  bezelGeo.translate(0, 0.75, 0.3);
  addPart(bridgeArchGroup, bezelGeo, matTitaniumSilver, true);

  // Solid Polished Cyan Diamond Rhomboid Prism Crystal (NO WIREFRAME CAGE)
  const crystalGeo = new THREE.OctahedronGeometry(0.38, 0);
  crystalGeo.scale(0.8, 1.35, 0.32);
  const crystalMesh = new THREE.Mesh(crystalGeo, matDiamondCore);
  crystalMesh.position.set(0, 0.75, 0.32);
  crystalMesh.castShadow = false;
  bridgeArchGroup.add(crystalMesh);

  // Point Light for Intense Cyan Glow Radiance
  const coreLight = new THREE.PointLight(0x00f0ff, 4.0, 5.5);
  coreLight.position.set(0, 0.75, 0.55);
  bridgeArchGroup.add(coreLight);

  // ==========================================
  // 5. ANIMATION TICK & SUPERSONIC RAM DYNAMICS
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Dynamic Multi-Hull Hover Physics (High-speed wave ride oscillation)
    const hoverBob = Math.sin(time * 3.2) * 0.045;
    const hoverRoll = Math.sin(time * 2.2) * 0.015;
    const hoverPitch = Math.cos(time * 1.8) * 0.012;
    hoverRig.position.y = 0.5 + hoverBob;
    hoverRig.rotation.z = hoverRoll;
    hoverRig.rotation.x = hoverPitch;

    // Linear Kinetic Ram Spear Magnetic Recoil Stroke
    const spearStroke = Math.sin(time * 4.5) * 0.18;
    kineticSpearGroup.position.z = 1.5 + Math.max(0, spearStroke);

    // Jet Vector Petal Deflection
    jetPetals.forEach((petals, idx) => {
      petals.rotation.y = Math.sin(time * 3.0 + idx * 0.8) * 0.12;
      petals.rotation.x = Math.cos(time * 2.5) * 0.08;
    });

    // Diamond Crystal Core & Conduits Radiance Breathing Pulse
    const pulse = 1.0 + Math.sin(time * 4.2) * 0.28 * currentFlux;
    matDiamondCore.emissiveIntensity = 3.8 * pulse;
    coreLight.intensity = 4.0 * pulse;

    matCyanConduit.emissiveIntensity = 3.5 + Math.sin(time * 6.0) * 0.8 * currentFlux;
    matCyanPlasma.emissiveIntensity = 4.2 + Math.cos(time * 3.8) * 0.9 * currentFlux;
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

