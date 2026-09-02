import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';
import { getAegisArmorTexture, getSciFiNormalMap, getCarbonFiberTexture } from '../../utils/proceduralTextures';

export interface JammerModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 06. Jammer (Aegis Faction) - High-Power Phased-Array EW Platform (AAA Master Mechanical Overhaul)
 * STRICTLY A FUTURISTIC HOVER VEHICLE (Zero treads/wheels, zero humanoid anatomy).
 * 
 * MASTER MECHANICAL ARCHITECTURE:
 * - Multi-tiered aerodynamic EW hovercraft chassis with Mag-Lev thrusters and cooling cowls
 * - Heavy 360° Azimuth Turntable with dual reinforced titanium Trunnion Yoke Arms
 * - Precision elevation trunnion pivot bearings with hydraulic elevation actuators
 * - Large circular parabolic phased-array emitter dish with 3 concentric laser-cyan focus rings,
 *   4 signal projector feed horns, and a central diamond singularity crystal prism core
 * - Procedural anime armor textures with panel cut-lines, normal maps, and glossy specular sheen
 */
export function buildAegisJammerPlatform(): JammerModelInstance {
  const root = new THREE.Group();
  root.name = 'aegis_jammer_ew_platform';
  const materials: THREE.Material[] = [];

  // ==========================================
  // 1. PALETTE & MATERIALS (Anime Cel Shaded + Procedural Textures)
  // ==========================================
  const matCeramicWhite = createAnimeCelMaterial({
    color: 0xffffff,
    roughness: 0.65,
    metalness: 0.05,
    map: getAegisArmorTexture(),
    normalMap: getSciFiNormalMap(),
    rimColor: 0x00f0ff,
    rimStrength: 0.45,
  });
  materials.push(matCeramicWhite);

  const matTitaniumSilver = createAnimeCelMaterial({
    color: 0xcbd5e1,
    roughness: 0.58,
    metalness: 0.35,
    map: getAegisArmorTexture(),
  });
  materials.push(matTitaniumSilver);

  const matDarkNavy = createAnimeCelMaterial({
    color: 0x0e1522,
    roughness: 0.72,
    metalness: 0.15,
    map: getCarbonFiberTexture(),
  });
  materials.push(matDarkNavy);

  const matGunmetal = createAnimeCelMaterial({
    color: 0x1e293b,
    roughness: 0.68,
    metalness: 0.25,
    map: getCarbonFiberTexture(),
  });
  materials.push(matGunmetal);

  const matCyanConduit = new THREE.MeshStandardMaterial({
    color: 0x00f0ff,
    emissive: 0x4dd9ff,
    emissiveIntensity: 3.8,
    roughness: 0.2,
  });
  materials.push(matCyanConduit);

  const matCyanPlasma = new THREE.MeshStandardMaterial({
    color: 0x4dd9ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 4.0,
    transparent: true,
    opacity: 0.88,
  });
  materials.push(matCyanPlasma);

  const matDiamondCore = new THREE.MeshPhysicalMaterial({
    color: 0x4dd9ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 4.2,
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

  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.48;
  root.add(hoverRig);

  // ==========================================
  // 2. MULTI-TIERED EW CHASSIS & 4 OUTRIGGER THRUSTERS
  // ==========================================
  const chassisShape = new THREE.Shape();
  chassisShape.moveTo(-1.6, -1.9);
  chassisShape.lineTo(1.6, -1.9);
  chassisShape.lineTo(1.7, 1.5);
  chassisShape.lineTo(1.1, 2.1);
  chassisShape.lineTo(-1.1, 2.1);
  chassisShape.lineTo(-1.7, 1.5);
  chassisShape.closePath();

  const chassisGeo = new THREE.ExtrudeGeometry(chassisShape, { depth: 0.8, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 });
  chassisGeo.center();
  chassisGeo.rotateX(-Math.PI / 2);
  addPart(hoverRig, chassisGeo, matDarkNavy, true);

  const upperDeckShape = new THREE.Shape();
  upperDeckShape.moveTo(-1.4, -1.7);
  upperDeckShape.lineTo(1.4, -1.7);
  upperDeckShape.lineTo(1.5, 1.3);
  upperDeckShape.lineTo(0.9, 1.8);
  upperDeckShape.lineTo(-0.9, 1.8);
  upperDeckShape.lineTo(-1.5, 1.3);
  upperDeckShape.closePath();

  const upperDeckGeo = new THREE.ExtrudeGeometry(upperDeckShape, { depth: 0.45, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06 });
  upperDeckGeo.center();
  upperDeckGeo.rotateX(-Math.PI / 2);
  upperDeckGeo.translate(0, 0.52, 0);
  addPart(hoverRig, upperDeckGeo, matCeramicWhite, true);

  // Side Sponson Cowls & Cooling Heat Sinks
  [-1.55, 1.55].forEach((sideX) => {
    const cowlGeo = new THREE.BoxGeometry(0.38, 0.65, 3.4);
    cowlGeo.translate(sideX, 0.28, 0);
    addPart(hoverRig, cowlGeo, matTitaniumSilver, true);

    for (let h = 0; h < 6; h++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.04, 0.2), matGunmetal);
      fin.position.set(sideX, 0.15 + h * 0.08, -0.7);
      hoverRig.add(fin);
    }
  });

  // Four Corner Mag-Lev Hover Thruster Pods
  [
    { x: -1.45, z: 1.6 }, { x: 1.45, z: 1.6 },
    { x: -1.45, z: -1.6 }, { x: 1.45, z: -1.6 }
  ].forEach((pod) => {
    const podGeo = new THREE.CylinderGeometry(0.45, 0.52, 0.45, 16);
    podGeo.translate(pod.x, -0.22, pod.z);
    addPart(hoverRig, podGeo, matTitaniumSilver, true);

    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.35, 0.12, 16), matCyanPlasma);
    pad.position.set(pod.x, -0.45, pod.z);
    hoverRig.add(pad);
  });

  // ==========================================
  // 3. AZIMUTH TURNTABLE & DUAL TRUNNION YOKE ARMS
  // ==========================================
  const turntableGroup = new THREE.Group();
  turntableGroup.position.set(0, 0.85, 0.1);
  hoverRig.add(turntableGroup);

  // Heavy Azimuth Turntable Ring Bearing
  const turntableRing = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.55, 0.25, 24), matTitaniumSilver);
  turntableRing.position.y = 0.12;
  turntableGroup.add(turntableRing);

  const innerBearing = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.28, 24), matDarkNavy);
  innerBearing.position.y = 0.14;
  turntableGroup.add(innerBearing);

  // Dual Reinforced Trunnion Fork Arms (Left & Right Stanchions)
  [-1.15, 1.15].forEach((armX) => {
    const armGroup = new THREE.Group();
    armGroup.position.set(armX, 0.25, 0);
    turntableGroup.add(armGroup);

    // Vertical Upright Stanchion
    const stanchionGeo = new THREE.BoxGeometry(0.32, 1.25, 0.65);
    stanchionGeo.translate(0, 0.62, 0);
    addPart(armGroup, stanchionGeo, matCeramicWhite, true);

    // Trunnion Pivot Bearing Hub
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.38, 16), matTitaniumSilver);
    hub.rotation.z = Math.PI / 2;
    hub.position.set(0, 1.15, 0);
    armGroup.add(hub);

    // Glowing Cyan Power Conduit Ring on Hub
    const hubRing = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 6, 16), matCyanConduit);
    hubRing.rotation.y = Math.PI / 2;
    hubRing.position.set(armX > 0 ? 0.18 : -0.18, 1.15, 0);
    armGroup.add(hubRing);
  });

  // ==========================================
  // 4. ELEVATION GIMBAL & PHASED-ARRAY DISH ASSEMBLY
  // ==========================================
  // Elevation Pivot Group (pivots cleanly around X-axis between the trunnion hubs at y = 1.4m)
  const elevationGroup = new THREE.Group();
  elevationGroup.position.set(0, 1.4, 0);
  elevationGroup.rotation.x = -Math.PI / 3.4; // Dramatically tilted 53° back for authentic radar aperture
  turntableGroup.add(elevationGroup);

  // Central Cross-Axle connecting the two trunnions
  const crossAxle = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 2.3, 16), matGunmetal);
  crossAxle.rotation.z = Math.PI / 2;
  elevationGroup.add(crossAxle);

  // Dish Backing Cradle Structure
  const cradleGeo = new THREE.BoxGeometry(1.6, 0.35, 0.45);
  cradleGeo.translate(0, 0, -0.15);
  addPart(elevationGroup, cradleGeo, matDarkNavy, true);

  // Parabolic Phased-Array Dish Group
  const dishGroup = new THREE.Group();
  dishGroup.position.set(0, 0, 0.1);
  elevationGroup.add(dishGroup);

  // Large Parabolic Outer Shell (Facing along +Z in elevation space)
  const dishBacking = new THREE.CylinderGeometry(1.65, 0.95, 0.38, 32);
  dishBacking.rotateX(Math.PI / 2);
  dishBacking.translate(0, 0, 0.05);
  addPart(dishGroup, dishBacking, matCeramicWhite, true);

  const dishRim = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.06, 8, 32), matTitaniumSilver);
  dishRim.position.z = 0.22;
  dishGroup.add(dishRim);

  // 3 Concentric Glowing Laser Cyan Emitter Rings
  [0.5, 0.95, 1.4].forEach((radius) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.035, 6, 32), matCyanConduit);
    ring.position.z = 0.24;
    dishGroup.add(ring);
  });

  // 4 Signal Projector Feed Horns (Positioned symmetrically at 90° intervals)
  for (let s = 0; s < 4; s++) {
    const angle = (s / 4) * Math.PI * 2;
    const hornGeo = new THREE.ConeGeometry(0.08, 0.65, 8);
    hornGeo.rotateX(Math.PI / 2);
    hornGeo.translate(Math.cos(angle) * 1.4, Math.sin(angle) * 1.4, 0.35);
    addPart(dishGroup, hornGeo, matTitaniumSilver, true);

    const hornTip = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), matCyanConduit);
    hornTip.position.set(Math.cos(angle) * 1.4, Math.sin(angle) * 1.4, 0.68);
    dishGroup.add(hornTip);
  }

  // ==========================================
  // 5. CORE FOCAL POINT: GLOWING DIAMOND CORE IN DISH CENTER
  // ==========================================
  const coreGroup = new THREE.Group();
  coreGroup.position.set(0, 0, 0.26);
  dishGroup.add(coreGroup);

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

  const crystalGeo = new THREE.OctahedronGeometry(0.35, 0);
  crystalGeo.scale(0.8, 1.35, 0.32);
  const crystalMesh = new THREE.Mesh(crystalGeo, matDiamondCore);
  crystalMesh.position.set(0, 0, 0.02);
  coreGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0x00f0ff, 4.2, 5.5);
  coreLight.position.set(0, 0, 0.3);
  coreGroup.add(coreLight);

  // ==========================================
  // 6. ANIMATION TICK & EW RADAR SWEEP
  // ==========================================
  let currentFlux = 1.0;
  const update = (time: number, delta: number) => {
    const hoverBob = Math.sin(time * 2.2) * 0.03;
    hoverRig.position.y = 0.48 + hoverBob;

    // Continuous 360° Smooth Radar Azimuth Sweep on Turntable
    turntableGroup.rotation.y = time * 0.75 * currentFlux;

    // Subtle Natural Radar Elevation Breathing (Oscillates smoothly around 53° pitch)
    elevationGroup.rotation.x = -Math.PI / 3.4 + Math.sin(time * 1.8) * 0.04;

    // Singularity Core & Conduits Pulse
    const pulse = 1.0 + Math.sin(time * 4.2) * 0.28 * currentFlux;
    matDiamondCore.emissiveIntensity = 4.2 * pulse;
    coreLight.intensity = 4.2 * pulse;
    matCyanConduit.emissiveIntensity = 3.8 + Math.sin(time * 6.5) * 0.9 * currentFlux;
    matCyanPlasma.emissiveIntensity = 4.0 + Math.cos(time * 3.8) * 0.8 * currentFlux;
  };

  const setEnergyFlux = (flux: number) => {
    currentFlux = Math.max(0.1, Math.min(3.0, flux));
  };

  return { root, materials, update, setEnergyFlux };
}

