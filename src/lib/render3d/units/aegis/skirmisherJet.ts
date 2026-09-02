import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface SkirmisherModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 10. Skirmisher (Aegis Faction) - Supersonic Needle-Wing Interceptor
 * Intricately sculpted multi-tiered supersonic fighter fuselage, long sharp needle-nosed
 * faceted cockpit glacis, forward-swept canard winglets with micro-laser apertures,
 * two sculpted jet turbine engine nacelles with articulated titanium vectoring petals,
 * internal glowing cyan turbine fan blades, and solid diamond crystal core.
 */
export function buildAegisSkirmisherJet(): SkirmisherModelInstance {
  const root = new THREE.Group();
  root.name = 'aegis_skirmisher_supersonic_interceptor';
  const materials: THREE.Material[] = [];
  const vectorPetals: THREE.Group[] = [];
  const turbineFans: THREE.Mesh[] = [];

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

  const matCyanConduit = new THREE.MeshStandardMaterial({
    color: 0x00f0ff,
    emissive: 0x4dd9ff,
    emissiveIntensity: 3.5,
    roughness: 0.2,
  });
  materials.push(matCyanConduit);

  const matCyanPlasma = new THREE.MeshStandardMaterial({
    color: 0x4dd9ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 4.2,
    transparent: true,
    opacity: 0.88,
  });
  materials.push(matCyanPlasma);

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

  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.5;
  root.add(hoverRig);

  // ==========================================
  // 2. SUPERSONIC FIGHTER FUSELAGE
  // ==========================================
  // Lower Dark Navy Ventral Keel
  const keelShape = new THREE.Shape();
  keelShape.moveTo(0, 3.4);        // Long needle nose tip
  keelShape.lineTo(0.65, 1.2);
  keelShape.lineTo(0.95, -1.8);
  keelShape.lineTo(0, -1.5);
  keelShape.lineTo(-0.95, -1.8);
  keelShape.lineTo(-0.65, 1.2);
  keelShape.closePath();

  const keelGeo = new THREE.ExtrudeGeometry(keelShape, { depth: 0.35, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06 });
  keelGeo.center();
  keelGeo.rotateX(-Math.PI / 2);
  addPart(hoverRig, keelGeo, matDarkNavy, true);

  // Main Sculpted Ceramic White Fuselage Shell
  const fuseShape = new THREE.Shape();
  fuseShape.moveTo(0, 3.1);
  fuseShape.lineTo(0.55, 1.0);
  fuseShape.lineTo(0.75, -1.6);
  fuseShape.lineTo(0, -1.3);
  fuseShape.lineTo(-0.75, -1.6);
  fuseShape.lineTo(-0.55, 1.0);
  fuseShape.closePath();

  const fuseGeo = new THREE.ExtrudeGeometry(fuseShape, { depth: 0.3, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
  fuseGeo.center();
  fuseGeo.rotateX(-Math.PI / 2);
  fuseGeo.translate(0, 0.22, 0);
  addPart(hoverRig, fuseGeo, matCeramicWhite, true);

  // Dorsal Titanium Spine Ridge & Canopy Cowl
  const spineGeo = new THREE.BoxGeometry(0.45, 0.28, 2.6);
  spineGeo.translate(0, 0.42, -0.2);
  addPart(hoverRig, spineGeo, matTitaniumSilver, true);

  // Ventral Anti-Gravity Repulsor Emitters
  const ventralPad = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 3.2), matCyanPlasma);
  ventralPad.position.set(0, -0.22, 0);
  hoverRig.add(ventralPad);

  // ==========================================
  // 3. FORWARD-SWEPT CANARDS & MICRO-LASER APERTURES
  // ==========================================
  [-0.75, 0.75].forEach((canardX) => {
    const canardShape = new THREE.Shape();
    canardShape.moveTo(0, 0);
    canardShape.lineTo(canardX > 0 ? 1.45 : -1.45, 0.6);
    canardShape.lineTo(canardX > 0 ? 1.05 : -1.05, 1.15);
    canardShape.lineTo(0, 0.5);
    canardShape.closePath();

    const canardGeo = new THREE.ExtrudeGeometry(canardShape, { depth: 0.08, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 });
    canardGeo.center();
    canardGeo.rotateX(-Math.PI / 2);
    canardGeo.translate(canardX, 0.12, 0.85);
    addPart(hoverRig, canardGeo, matCeramicWhite, true);

    // Integrated Micro-Laser Aperture Lens at Canard Tip
    const laserTip = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.25, 8), matChrome);
    laserTip.rotation.x = Math.PI / 2;
    laserTip.position.set(canardX > 0 ? 1.85 : -1.85, 0.12, 1.45);
    hoverRig.add(laserTip);

    const laserLens = new THREE.Mesh(new THREE.CircleGeometry(0.04, 8), matCyanConduit);
    laserLens.position.set(canardX > 0 ? 1.85 : -1.85, 0.12, 1.58);
    hoverRig.add(laserLens);

    // Cyan Speed Line along Canard Leading Edge
    const speedLine = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 1.2), matCyanConduit);
    speedLine.rotateY(canardX > 0 ? -0.45 : 0.45);
    speedLine.position.set(canardX > 0 ? 1.3 : -1.3, 0.18, 1.1);
    hoverRig.add(speedLine);
  });

  // ==========================================
  // 4. JET TURBINE NACELLES WITH VECTORING PETALS & INTERNAL FANS
  // ==========================================
  [-1.35, 1.35].forEach((podX) => {
    const engineGroup = new THREE.Group();
    engineGroup.position.set(podX, 0.18, -0.65);
    hoverRig.add(engineGroup);

    // Main Sculpted Turbine Housing
    const podGeo = new THREE.BoxGeometry(0.85, 0.8, 3.4);
    addPart(engineGroup, podGeo, matDarkNavy, true);

    const podCowl = new THREE.BoxGeometry(0.78, 0.26, 2.8);
    podCowl.translate(0, 0.48, 0);
    addPart(engineGroup, podCowl, matCeramicWhite, true);

    // Intake Cooling Louvers on Outer Flank
    for (let l = 0; l < 4; l++) {
      const louver = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.35), matGunmetal);
      louver.position.set(podX > 0 ? 0.44 : -0.44, 0.15, 0.4 + l * 0.25);
      engineGroup.add(louver);
    }

    // Front Titanium Intake Lip
    const lipGeo = new THREE.CylinderGeometry(0.38, 0.42, 0.45, 16);
    lipGeo.rotateX(Math.PI / 2);
    lipGeo.translate(0, 0, 1.75);
    addPart(engineGroup, lipGeo, matTitaniumSilver, true);

    // Internal Glowing Cyan Turbine Fan Blades
    const fanGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.08, 12);
    fanGeo.rotateX(Math.PI / 2);
    const fanMesh = new THREE.Mesh(fanGeo, matCyanConduit);
    fanMesh.position.set(0, 0, 1.55);
    engineGroup.add(fanMesh);
    turbineFans.push(fanMesh);

    // Articulated Titanium Vectoring Thrust Petals (Rear Nozzle)
    const nozzleGroup = new THREE.Group();
    nozzleGroup.position.set(0, 0, -1.75);
    engineGroup.add(nozzleGroup);
    vectorPetals.push(nozzleGroup);

    for (let p = 0; p < 6; p++) {
      const angle = (p / 6) * Math.PI * 2;
      const petalGeo = new THREE.BoxGeometry(0.16, 0.06, 0.5);
      petalGeo.rotateZ(angle);
      petalGeo.translate(Math.cos(angle) * 0.32, Math.sin(angle) * 0.32, -0.25);
      addPart(nozzleGroup, petalGeo, matTitaniumSilver, true);
    }

    // Interior Cyan Plasma Jet Exhaust Stream
    const exhaustFlame = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.18, 0.35, 16), matCyanPlasma);
    exhaustFlame.rotation.x = Math.PI / 2;
    exhaustFlame.position.set(0, 0, -0.45);
    nozzleGroup.add(exhaustFlame);
  });

  // ==========================================
  // 5. CORE FOCAL POINT: SOLID DIAMOND CORE IN NOSE GLACIS
  // ==========================================
  const coreGroup = new THREE.Group();
  coreGroup.position.set(0, 0.24, 1.75);
  coreGroup.rotation.x = -Math.PI / 5;
  hoverRig.add(coreGroup);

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

  const crystalGeo = new THREE.OctahedronGeometry(0.36, 0);
  crystalGeo.scale(0.8, 1.35, 0.32);
  const crystalMesh = new THREE.Mesh(crystalGeo, matDiamondCore);
  crystalMesh.position.set(0, 0, 0.02);
  coreGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0x00f0ff, 3.8, 5.0);
  coreLight.position.set(0, 0, 0.3);
  coreGroup.add(coreLight);

  // Speed lines running down dorsal spine
  const dorsalLine = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 2.8), matCyanConduit);
  dorsalLine.position.set(0, 0.45, -0.2);
  hoverRig.add(dorsalLine);

  // ==========================================
  // 6. ANIMATION TICK & SUPERSONIC HOVER
  // ==========================================
  let currentFlux = 1.0;
  const update = (time: number, delta: number) => {
    const hoverBob = Math.sin(time * 4.2) * 0.045;
    const hoverRoll = Math.cos(time * 3.2) * 0.025;
    hoverRig.position.y = 0.5 + hoverBob;
    hoverRig.rotation.z = hoverRoll;
    hoverRig.rotation.x = Math.sin(time * 2.5) * 0.015;

    // Spinning turbine fan blades
    turbineFans.forEach((fan) => {
      fan.rotation.z = time * 25.0;
    });

    // Articulated thrust vectoring deflection
    vectorPetals.forEach((petal, idx) => {
      petal.rotation.y = Math.sin(time * 3.0 + idx * 0.5) * 0.14;
      petal.rotation.x = Math.cos(time * 2.5) * 0.08;
    });

    const pulse = 1.0 + Math.sin(time * 4.5) * 0.28 * currentFlux;
    matDiamondCore.emissiveIntensity = 3.8 * pulse;
    coreLight.intensity = 3.8 * pulse;
    matCyanConduit.emissiveIntensity = 3.5 + Math.sin(time * 6.5) * 0.8 * currentFlux;
    matCyanPlasma.emissiveIntensity = 4.2 + Math.cos(time * 4.2) * 0.8 * currentFlux;
  };

  const setEnergyFlux = (flux: number) => {
    currentFlux = Math.max(0.1, Math.min(3.0, flux));
  };

  return { root, materials, update, setEnergyFlux };
}
