import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface ScoutModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 04. Scout (Aegis Faction) - Stratos-Vector Twin-Needle Skimmer (Master AAA Redesign)
 * DISTINCTIVE SILHOUETTE: Forward-Swept Twin-Fuselage Catamaran Needle with High-Altitude Sensor Blade.
 * Features:
 * - Twin razor-sharp forward-reaching aerodynamic needle hulls with titanium silver chine deflectors
 * - Central elevated gyroscopic reconnaissance optics sphere with 3 collimated cyan laser tracking lenses
 * - Centerline aerodynamic dorsal sensor blade fin with photonic scan strips
 * - Twin vectoring linear aerospike engine nacelles with titanium bypass petals & cyan plasma plumes
 * - Dual linear superconducting Mag-Lev rails with high-flux cyan levitation cushions
 * - Solid polished translucent cyan diamond gemstone crystal core suspended in an elevated magnetic gimbal
 */
export function buildAegisScoutVehicle(): ScoutModelInstance {
  const root = new THREE.Group();
  root.name = 'aegis_scout_stratos_vector_skimmer';
  const materials: THREE.Material[] = [];
  const enginePetals: THREE.Group[] = [];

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

  // Hover Rig Group (elevated 0.52m for agile supersonic hovering)
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.52;
  root.add(hoverRig);

  // ==========================================
  // 2. TWIN-NEEDLE CATAMARAN CHASSIS & WING BRIDGE
  // ==========================================
  const chassisGroup = new THREE.Group();
  hoverRig.add(chassisGroup);

  // Central Sleek Wing Deck Connecting the Catamaran Needles
  const bridgeShape = new THREE.Shape();
  bridgeShape.moveTo(-1.2, -1.8);
  bridgeShape.lineTo(1.2, -1.8);
  bridgeShape.lineTo(1.4, 0.4);
  bridgeShape.lineTo(0, 1.4);
  bridgeShape.lineTo(-1.4, 0.4);
  bridgeShape.closePath();

  const bridgeGeo = new THREE.ExtrudeGeometry(bridgeShape, { depth: 0.18, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 });
  bridgeGeo.center();
  bridgeGeo.rotateX(-Math.PI / 2);
  bridgeGeo.translate(0, 0.15, -0.4);
  addPart(chassisGroup, bridgeGeo, matCeramicWhite, true);

  // Twin Forward-Swept Aerodynamic Needle Pontoons
  [-1.25, 1.25].forEach((sideX) => {
    const needleGroup = new THREE.Group();
    needleGroup.position.set(sideX, 0, 0);
    chassisGroup.add(needleGroup);

    // Needle Keel Foundation (Reaches forward to z = +3.4m)
    const needleShape = new THREE.Shape();
    needleShape.moveTo(0, 3.4);         // Ultra-sharp needle tip
    needleShape.lineTo(0.32, 1.8);
    needleShape.lineTo(0.38, -1.8);
    needleShape.lineTo(0.18, -2.4);
    needleShape.lineTo(-0.18, -2.4);
    needleShape.lineTo(-0.38, -1.8);
    needleShape.lineTo(-0.32, 1.8);
    needleShape.closePath();

    const needleGeo = new THREE.ExtrudeGeometry(needleShape, { depth: 0.42, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
    needleGeo.center();
    needleGeo.rotateX(-Math.PI / 2);
    addPart(needleGroup, needleGeo, matDarkNavy, true);

    // Ceramic White Upper Needle Chine Deck
    const chineShape = new THREE.Shape();
    chineShape.moveTo(0, 3.0);
    chineShape.lineTo(0.24, 1.4);
    chineShape.lineTo(0.28, -1.4);
    chineShape.lineTo(0, -2.0);
    chineShape.lineTo(-0.28, -1.4);
    chineShape.lineTo(-0.24, 1.4);
    chineShape.closePath();

    const chineGeo = new THREE.ExtrudeGeometry(chineShape, { depth: 0.28, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
    chineGeo.center();
    chineGeo.rotateX(-Math.PI / 2);
    chineGeo.translate(0, 0.3, 0);
    addPart(needleGroup, chineGeo, matCeramicWhite, true);

    // Titanium Silver Outer Chine Winglet
    const wingletShape = new THREE.Shape();
    wingletShape.moveTo(0, 0);
    wingletShape.lineTo(sideX > 0 ? 0.65 : -0.65, 0.35);
    wingletShape.lineTo(sideX > 0 ? 0.45 : -0.45, 1.2);
    wingletShape.lineTo(0, 0.85);
    wingletShape.closePath();

    const wingletGeo = new THREE.ExtrudeGeometry(wingletShape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 });
    wingletGeo.center();
    wingletGeo.rotateX(-Math.PI / 2);
    wingletGeo.translate(sideX > 0 ? 0.32 : -0.32, 0.15, 1.2);
    addPart(needleGroup, wingletGeo, matTitaniumSilver, true);

    // Ventral Linear Superconducting Mag-Lev Rail
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.08, 4.8), matCyanPlasma);
    rail.position.set(0, -0.25, 0.2);
    needleGroup.add(rail);

    // Rear Linear Aerospike Engine Nacelle
    const nacelle = new THREE.Group();
    nacelle.position.set(0, 0.12, -2.4);
    needleGroup.add(nacelle);

    const nacelleGeo = new THREE.CylinderGeometry(0.25, 0.32, 1.2, 16);
    nacelleGeo.rotateX(Math.PI / 2);
    addPart(nacelle, nacelleGeo, matDarkNavy, true);

    // Titanium Thrust-Vectoring Bypass Petals
    const petalsGroup = new THREE.Group();
    petalsGroup.position.set(0, 0, -0.6);
    nacelle.add(petalsGroup);
    enginePetals.push(petalsGroup);

    for (let p = 0; p < 6; p++) {
      const angle = (p / 6) * Math.PI * 2;
      const petal = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.35), matTitaniumSilver);
      petal.rotation.z = angle;
      petal.position.set(Math.cos(angle) * 0.24, Math.sin(angle) * 0.24, -0.15);
      petalsGroup.add(petal);
    }

    // Cyan Jet Exhaust Plume
    const plume = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.08, 0.5, 12), matCyanPlasma);
    plume.rotation.x = Math.PI / 2;
    plume.position.set(0, 0, -0.35);
    petalsGroup.add(plume);
  });

  // ==========================================
  // 3. CENTERLINE DORSAL SENSOR BLADE & GYROSCOPIC RECON OPTICS
  // ==========================================
  // High-Altitude Aerodynamic Centerline Sensor Blade Fin
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(0.06, 1.35);        // Soaring sensor fin
  finShape.lineTo(0.85, 1.25);
  finShape.lineTo(1.6, 0);
  finShape.closePath();

  const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 });
  finGeo.center();
  finGeo.rotateZ(0.25);
  finGeo.translate(0, 0.95, -0.6);
  addPart(chassisGroup, finGeo, matCeramicWhite, true);

  // Photonic Scan Strips along Sensor Blade
  const scanStrip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 1.2), matCyanConduit);
  scanStrip.position.set(0, 1.45, -0.6);
  chassisGroup.add(scanStrip);

  // Central Floating Gyroscopic Recon Optics Sphere
  const reconGimbal = new THREE.Group();
  reconGimbal.position.set(0, 0.48, 0.3);
  chassisGroup.add(reconGimbal);

  const gimbalRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.035, 6, 24), matTitaniumSilver);
  gimbalRing.rotation.x = Math.PI / 2;
  reconGimbal.add(gimbalRing);

  const opticsSphereGeo = new THREE.SphereGeometry(0.26, 16, 16);
  addPart(reconGimbal, opticsSphereGeo, matDarkNavy, true);

  // 3 Collimated Optical Tracking Lenses (Forward, Left-45, Right-45)
  [0, -Math.PI / 4, Math.PI / 4].forEach((lensAngle) => {
    const lensRing = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.06, 12), matChrome);
    lensRing.rotation.y = lensAngle;
    lensRing.rotation.x = Math.PI / 2;
    lensRing.position.set(Math.sin(lensAngle) * 0.24, 0.02, Math.cos(lensAngle) * 0.24);
    reconGimbal.add(lensRing);

    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.06, 12), matCyanConduit);
    lens.rotation.y = lensAngle;
    lens.position.set(Math.sin(lensAngle) * 0.275, 0.02, Math.cos(lensAngle) * 0.275);
    reconGimbal.add(lens);
  });

  // ==========================================
  // 4. CORE FOCAL POINT: CYAN DIAMOND CRYSTAL IN FORWARD GIMBAL CRADLE
  // ==========================================
  const coreGroup = new THREE.Group();
  coreGroup.position.set(0, 0.42, 2.1);
  coreGroup.rotation.x = -Math.PI / 6;
  chassisGroup.add(coreGroup);

  // Twin Titanium Gimbal Struts Connecting to Needle Prows
  [-0.65, 0.65].forEach((gx) => {
    const strutGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.75, 8);
    strutGeo.rotateZ(gx > 0 ? -Math.PI / 3 : Math.PI / 3);
    strutGeo.translate(gx > 0 ? 0.35 : -0.35, 0, 0);
    addPart(coreGroup, strutGeo, matTitaniumSilver, true);
  });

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
  addPart(coreGroup, bezelGeo, matTitaniumSilver, true);

  // Solid Polished Cyan Diamond Rhomboid Prism Crystal (NO WIREFRAME CAGE)
  const crystalGeo = new THREE.OctahedronGeometry(0.36, 0);
  crystalGeo.scale(0.8, 1.35, 0.32);
  const crystalMesh = new THREE.Mesh(crystalGeo, matDiamondCore);
  crystalMesh.position.set(0, 0, 0.02);
  coreGroup.add(crystalMesh);

  // Point Light for Intense Cyan Glow Radiance
  const coreLight = new THREE.PointLight(0x00f0ff, 3.8, 5.0);
  coreLight.position.set(0, 0, 0.32);
  coreGroup.add(coreLight);

  // ==========================================
  // 5. ANIMATION TICK & CATAMARAN SUPERSONIC HOVER
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Agile, high-altitude wave-skimming hover dynamics
    const hoverBob = Math.sin(time * 3.4) * 0.04;
    const hoverRoll = Math.cos(time * 2.6) * 0.025;
    const hoverPitch = Math.sin(time * 2.0) * 0.015;
    hoverRig.position.y = 0.52 + hoverBob;
    hoverRig.rotation.z = hoverRoll;
    hoverRig.rotation.x = hoverPitch;

    // Recon Optics Gimbal Scanning Motion
    reconGimbal.rotation.y = Math.sin(time * 1.8) * 0.35;
    reconGimbal.rotation.x = Math.cos(time * 1.2) * 0.15;

    // Engine Petals Yaw Vectoring
    enginePetals.forEach((petals, idx) => {
      petals.rotation.y = Math.sin(time * 2.8 + idx * 0.5) * 0.08;
    });

    // Diamond Crystal Core & Conduits Radiance Breathing Pulse
    const pulse = 1.0 + Math.sin(time * 4.5) * 0.28 * currentFlux;
    matDiamondCore.emissiveIntensity = 3.8 * pulse;
    coreLight.intensity = 3.8 * pulse;

    matCyanConduit.emissiveIntensity = 3.5 + Math.sin(time * 6.5) * 0.8 * currentFlux;
    matCyanPlasma.emissiveIntensity = 4.2 + Math.cos(time * 4.0) * 0.9 * currentFlux;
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

