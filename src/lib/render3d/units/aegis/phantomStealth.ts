import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface PhantomModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 05. Phantom (Aegis Faction) - Chrono-Mirage Refractive Hex-Speeder (Master AAA Redesign)
 * DISTINCTIVE SILHOUETTE: Ultra-Slim Tri-Hull Needle-Dart with Active Variable-Geometry Canards & Mirage Projector.
 * Features:
 * - Central razor-sharp diamond needle fuselage flanked by twin ultra-thin outrigger chine blades
 * - Active articulating variable-geometry split canard vanes that sweep with flight kinetics
 * - Dorsal crystalline holographic mirage projector prism that emits optical decoys
 * - Concealed lateral sponson missile tubes with sawtooth radar-scattering seams
 * - Twin knife-edge triangular scramjet vector exhaust troughs with cold cyan stealth plasma
 * - Solid polished translucent cyan diamond gemstone crystal core mounted in a floating magnetic cradle
 */
export function buildAegisPhantomStealth(): PhantomModelInstance {
  const root = new THREE.Group();
  root.name = 'aegis_phantom_chrono_mirage';
  const materials: THREE.Material[] = [];
  const splitCanards: THREE.Group[] = [];

  // ==========================================
  // 1. PALETTE & MATERIALS (Anime Cel Shaded)
  // ==========================================
  const matMatteWhite = createAnimeCelMaterial({ color: 0xf1f5f9, roughness: 0.35, metalness: 0.15 });
  materials.push(matMatteWhite);

  const matDarkSlate = createAnimeCelMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.35 });
  materials.push(matDarkSlate);

  const matTitaniumSilver = createAnimeCelMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.75 });
  materials.push(matTitaniumSilver);

  const matChrome = createAnimeCelMaterial({ color: 0xe2e8f0, roughness: 0.08, metalness: 0.95 });
  materials.push(matChrome);

  // Cold Cyan Stealth Optical Conduit Material (#38BDF8)
  const matColdCyanConduit = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 2.8,
    roughness: 0.2,
    metalness: 0.1,
  });
  materials.push(matColdCyanConduit);


  // Solid Polished Cyan Diamond Gemstone Crystal Prism (#38BDF8)
  const matDiamondCore = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 3.5,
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

  // Hover Rig Group (elevated 0.45m for low-observable ghost hover)
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.45;
  root.add(hoverRig);

  // ==========================================
  // 2. TRI-HULL NEEDLE-DART FUSELAGE & DIHEDRAL OUTRIGGER CHINES
  // ==========================================
  const fuselageGroup = new THREE.Group();
  hoverRig.add(fuselageGroup);

  // Central Razor Needle Monocock (Reaches forward to z = +3.8m)
  const centerNeedleShape = new THREE.Shape();
  centerNeedleShape.moveTo(0, 3.8);         // Ultra-sharp prow apex
  centerNeedleShape.lineTo(0.55, 1.8);
  centerNeedleShape.lineTo(0.65, -1.8);
  centerNeedleShape.lineTo(0, -2.5);        // Knife-edge tail
  centerNeedleShape.lineTo(-0.65, -1.8);
  centerNeedleShape.lineTo(-0.55, 1.8);
  centerNeedleShape.closePath();

  const centerNeedleGeo = new THREE.ExtrudeGeometry(centerNeedleShape, { depth: 0.45, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06 });
  centerNeedleGeo.center();
  centerNeedleGeo.rotateX(-Math.PI / 2);
  addPart(fuselageGroup, centerNeedleGeo, matDarkSlate, true);

  // Ceramic White Upper Faceted Spine
  const spineShape = new THREE.Shape();
  spineShape.moveTo(0, 3.2);
  spineShape.lineTo(0.42, 1.4);
  spineShape.lineTo(0.48, -1.4);
  spineShape.lineTo(0, -2.1);
  spineShape.lineTo(-0.48, -1.4);
  spineShape.lineTo(-0.42, 1.4);
  spineShape.closePath();

  const spineGeo = new THREE.ExtrudeGeometry(spineShape, { depth: 0.28, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
  spineGeo.center();
  spineGeo.rotateX(-Math.PI / 2);
  spineGeo.translate(0, 0.32, 0);
  addPart(fuselageGroup, spineGeo, matMatteWhite, true);

  // Stepped Titanium Silver Armor Chines
  const chineStepGeo = new THREE.BoxGeometry(0.35, 0.08, 2.6);
  chineStepGeo.translate(0, 0.46, -0.2);
  addPart(fuselageGroup, chineStepGeo, matTitaniumSilver, true);

  // Twin Dihedral Outrigger Chine Blades (Left & Right)
  [-1.35, 1.35].forEach((outX) => {
    const chineGroup = new THREE.Group();
    chineGroup.position.set(outX, 0.08, -0.2);
    fuselageGroup.add(chineGroup);

    // Negative-Camber Wing Connector Bridge
    const bridgeGeo = new THREE.BoxGeometry(0.85, 0.06, 2.2);
    bridgeGeo.rotateZ(outX > 0 ? -0.15 : 0.15);
    bridgeGeo.translate(outX > 0 ? -0.42 : 0.42, 0.04, 0);
    addPart(chineGroup, bridgeGeo, matDarkSlate, true);

    // Outrigger Razor Chine Hull
    const chineShape = new THREE.Shape();
    chineShape.moveTo(0, 2.4);
    chineShape.lineTo(outX > 0 ? 0.35 : -0.35, 0.8);
    chineShape.lineTo(outX > 0 ? 0.25 : -0.25, -2.0);
    chineShape.lineTo(0, -2.3);
    chineShape.lineTo(outX > 0 ? -0.2 : 0.2, -1.2);
    chineShape.closePath();

    const chineGeo = new THREE.ExtrudeGeometry(chineShape, { depth: 0.22, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
    chineGeo.center();
    chineGeo.rotateX(-Math.PI / 2);
    addPart(chineGroup, chineGeo, matMatteWhite, true);

    // Concealed Lateral Sponson Missile Bay Door with Sawtooth Seams
    const bayDoorGeo = new THREE.BoxGeometry(0.26, 0.04, 1.8);
    bayDoorGeo.translate(0, 0.15, -0.2);
    addPart(chineGroup, bayDoorGeo, matTitaniumSilver, true);

    // Twin Triangular Scramjet Vector Exhaust Ports
    const nozGeo = new THREE.ConeGeometry(0.12, 0.65, 3);
    nozGeo.rotateX(-Math.PI / 2);
    nozGeo.translate(0, 0, -2.2);
    addPart(chineGroup, nozGeo, matChrome, true);

    const exhaustPlume = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.45, 3), matColdCyanConduit);
    exhaustPlume.rotation.x = -Math.PI / 2;
    exhaustPlume.position.set(0, 0, -2.5);
    chineGroup.add(exhaustPlume);
  });

  // ==========================================
  // 3. ACTIVE VARIABLE-GEOMETRY FORWARD SPLIT CANARDS
  // ==========================================
  [-0.65, 0.65].forEach((canardX) => {
    const canardPivot = new THREE.Group();
    canardPivot.position.set(canardX, 0.18, 1.2);
    fuselageGroup.add(canardPivot);
    splitCanards.push(canardPivot);

    const canardShape = new THREE.Shape();
    canardShape.moveTo(0, 0);
    canardShape.lineTo(canardX > 0 ? 0.95 : -0.95, -0.45);
    canardShape.lineTo(canardX > 0 ? 0.65 : -0.65, 0.35);
    canardShape.lineTo(0, 0.65);
    canardShape.closePath();

    const canardGeo = new THREE.ExtrudeGeometry(canardShape, { depth: 0.05, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 });
    canardGeo.center();
    canardGeo.rotateX(-Math.PI / 2);
    addPart(canardPivot, canardGeo, matTitaniumSilver, true);
  });

  // ==========================================
  // 4. DORSAL HOLOGRAPHIC MIRAGE PROJECTOR PRISM
  // ==========================================
  const mirageProjector = new THREE.Group();
  mirageProjector.position.set(0, 0.52, -0.4);
  fuselageGroup.add(mirageProjector);

  const projBaseGeo = new THREE.CylinderGeometry(0.18, 0.25, 0.12, 3);
  addPart(mirageProjector, projBaseGeo, matTitaniumSilver, true);

  const projPrism = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), matColdCyanConduit);
  projPrism.position.set(0, 0.12, 0);
  mirageProjector.add(projPrism);

  // ==========================================
  // 5. CORE FOCAL POINT: CYAN DIAMOND CRYSTAL IN FLOATING CRADLE
  // ==========================================
  const coreGroup = new THREE.Group();
  coreGroup.position.set(0, 0.22, 2.4);
  coreGroup.rotation.x = -Math.PI / 5;
  fuselageGroup.add(coreGroup);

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
  addPart(coreGroup, bezelGeo, matDarkSlate, true);

  // Solid Polished Cyan Diamond Rhomboid Prism Crystal (NO WIREFRAME CAGE)
  const crystalGeo = new THREE.OctahedronGeometry(0.35, 0);
  crystalGeo.scale(0.8, 1.35, 0.32);
  const crystalMesh = new THREE.Mesh(crystalGeo, matDiamondCore);
  crystalMesh.position.set(0, 0, 0.02);
  coreGroup.add(crystalMesh);

  // Point Light for Intense Cold-Cyan Mirage Glow
  const coreLight = new THREE.PointLight(0x38bdf8, 3.5, 4.8);
  coreLight.position.set(0, 0, 0.32);
  coreGroup.add(coreLight);

  // ==========================================
  // 6. ANIMATION TICK & CHRONO-MIRAGE KINETICS
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // High-speed ghost glide hover bobbing
    const hoverBob = Math.sin(time * 2.2) * 0.035;
    const hoverRoll = Math.cos(time * 1.8) * 0.02;
    hoverRig.position.y = 0.45 + hoverBob;
    hoverRig.rotation.z = hoverRoll;
    hoverRig.rotation.x = Math.sin(time * 1.5) * 0.012;

    // Active Split Canard Articulation
    splitCanards.forEach((canard, idx) => {
      canard.rotation.y = (idx === 0 ? 1 : -1) * (Math.sin(time * 3.5) * 0.12 - 0.1);
      canard.rotation.z = Math.cos(time * 2.8) * 0.08;
    });

    // Mirage Projector Prism Gyroscopic Spin
    projPrism.rotation.y += delta * 2.8;
    projPrism.rotation.x += delta * 1.4;


    // Diamond Crystal Core & Mirage Conduits Radiance Breathing Pulse
    const pulse = 1.0 + Math.sin(time * 3.2) * 0.25 * currentFlux;
    matDiamondCore.emissiveIntensity = 3.5 * pulse;
    coreLight.intensity = 3.5 * pulse;

    matColdCyanConduit.emissiveIntensity = 2.8 + Math.sin(time * 5.0) * 0.8 * currentFlux;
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

