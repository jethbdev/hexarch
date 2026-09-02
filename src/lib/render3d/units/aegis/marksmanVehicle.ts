import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface MarksmanModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 03. Marksman (Aegis Faction) - Gyro-Stabilized Sniper Mast Hoverframe (AAA Redesign)
 * STRICTLY A FUTURISTIC HOVER VEHICLE (Zero treads/wheels, zero humanoid anatomy).
 * Features circular gyroscopic Mag-Lev base with 3 outrigger thruster pods (120 degrees apart)
 * on cyan plasma cushions, 360-degree rotating turret ring bearing, 3-stage telescoping sensor mast
 * with micro-calibrated rangefinder prisms, multi-lens optics, long precision rail-needle sniper barrel,
 * and a solid polished translucent cyan gemstone prism core.
 */
export function buildAegisMarksmanVehicle(): MarksmanModelInstance {
  const root = new THREE.Group();
  root.name = 'aegis_marksman_sniper_hoverframe';

  const materials: THREE.Material[] = [];
  const repulsorPads: THREE.Mesh[] = [];

  // ==========================================
  // 1. PALETTE & MATERIALS (Anime Cel Shaded)
  // ==========================================
  const matCeramicWhite = createAnimeCelMaterial({
    color: 0xffffff,
    roughness: 0.15,
    metalness: 0.05,
  });
  materials.push(matCeramicWhite);

  const matTitaniumSilver = createAnimeCelMaterial({
    color: 0xcbd5e1,
    roughness: 0.25,
    metalness: 0.85,
  });
  materials.push(matTitaniumSilver);

  const matDarkNavyChassis = createAnimeCelMaterial({
    color: 0x0e1522,
    roughness: 0.45,
    metalness: 0.3,
  });
  materials.push(matDarkNavyChassis);

  const matGunmetalSteel = createAnimeCelMaterial({
    color: 0x1e293b,
    roughness: 0.55,
    metalness: 0.75,
  });
  materials.push(matGunmetalSteel);

  const matChromeOptics = createAnimeCelMaterial({
    color: 0xe2e8f0,
    roughness: 0.08,
    metalness: 0.95,
  });
  materials.push(matChromeOptics);

  // Laser Cyan Energy Conduit Material (#4DD9FF)
  const matCyanConduit = new THREE.MeshStandardMaterial({
    color: 0x00f0ff,
    emissive: 0x4dd9ff,
    emissiveIntensity: 3.2,
    roughness: 0.2,
    metalness: 0.1,
  });
  materials.push(matCyanConduit);

  // Brilliant Neon Cyan Plasma Levitation Cushion Material (#4DD9FF)
  const matCyanPlasmaCushion = new THREE.MeshStandardMaterial({
    color: 0x4dd9ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 4.0,
    roughness: 0.1,
    transparent: true,
    opacity: 0.88,
  });
  materials.push(matCyanPlasmaCushion);

  // Solid Polished Diamond Gemstone Crystal Prism (#4DD9FF) - STRICTLY SOLID
  const matDiamondCore = new THREE.MeshPhysicalMaterial({
    color: 0x4dd9ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 3.6,
    roughness: 0.04,
    metalness: 0.1,
    transmission: 0.65,
    thickness: 1.2,
    ior: 1.85,
    transparent: true,
    opacity: 0.95,
  });
  materials.push(matDiamondCore);

  // Helper to add mesh + inverted hull outline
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

  // Hover Rig Group (elevated 0.45m for stable sniper hover firing platform)
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.45;
  root.add(hoverRig);

  // ==========================================
  // 2. CIRCULAR GYROSCOPIC MAG-LEV BASE & 3 OUTRIGGER PODS (120 DEGREES)
  // ==========================================
  const gyroscopicBaseGroup = new THREE.Group();
  hoverRig.add(gyroscopicBaseGroup);

  // Central Circular Gyroscopic Chassis Core (Custom Extruded)
  const gyroCoreGeo = new THREE.CylinderGeometry(1.65, 1.85, 0.55, 16);
  addPart(gyroscopicBaseGroup, gyroCoreGeo, matDarkNavyChassis, true);

  const gyroDeckGeo = new THREE.CylinderGeometry(1.5, 1.65, 0.22, 16);
  gyroDeckGeo.translate(0, 0.35, 0);
  addPart(gyroscopicBaseGroup, gyroDeckGeo, matTitaniumSilver, true);

  // Central Ventral Main Plasma Levitation Pad
  const centralPlasmaDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 0.95, 0.15, 24),
    matCyanPlasmaCushion
  );
  centralPlasmaDisc.position.set(0, -0.32, 0);
  gyroscopicBaseGroup.add(centralPlasmaDisc);
  repulsorPads.push(centralPlasmaDisc);

  // Three Lateral Magnetic Stabilizer Thruster Pods (120° apart for pinpoint gyroscopic stability)
  const podAngles = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
  const podDistance = 1.95;

  podAngles.forEach((angle) => {
    const podGroup = new THREE.Group();
    podGroup.rotation.y = angle;
    gyroscopicBaseGroup.add(podGroup);

    // Outrigger Pylon Strut
    const pylonGeo = new THREE.BoxGeometry(0.35, 0.3, podDistance * 0.8);
    pylonGeo.translate(0, 0.1, podDistance * 0.45);
    addPart(podGroup, pylonGeo, matTitaniumSilver, true);

    // Lateral Thruster Pod Cowling (Pristine Ceramic White)
    const podCowlGeo = new THREE.CylinderGeometry(0.52, 0.6, 0.55, 16);
    podCowlGeo.translate(0, 0.05, podDistance);
    addPart(podGroup, podCowlGeo, matCeramicWhite, true);

    // Chamfered Aerodynamic Rim Bevel
    const podBevelGeo = new THREE.TorusGeometry(0.55, 0.06, 8, 16);
    podBevelGeo.rotateX(Math.PI / 2);
    podBevelGeo.translate(0, 0.3, podDistance);
    addPart(podGroup, podBevelGeo, matTitaniumSilver, true);

    // Ventral Laser Cyan Thruster Emitter Pad (#4DD9FF)
    const podPlasmaDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.32, 0.14, 16),
      matCyanPlasmaCushion
    );
    podPlasmaDisc.position.set(0, -0.28, podDistance);
    podGroup.add(podPlasmaDisc);
    repulsorPads.push(podPlasmaDisc);

    // Neon Cyan Laser Conduit Line around Thruster Housing
    const podGlowRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.48, 0.035, 8, 16),
      matCyanConduit
    );
    podGlowRing.rotation.x = Math.PI / 2;
    podGlowRing.position.set(0, -0.22, podDistance);
    podGroup.add(podGlowRing);
  });

  // ==========================================
  // 3. HEAVY CIRCULAR ROTATING TURRET-RING BEARING
  // ==========================================
  const turretBaseGroup = new THREE.Group();
  turretBaseGroup.position.set(0, 0.45, 0);
  gyroscopicBaseGroup.add(turretBaseGroup);

  // Circular Azimuth Turret Ring
  const ringBearingGeo = new THREE.CylinderGeometry(1.2, 1.3, 0.28, 32);
  addPart(turretBaseGroup, ringBearingGeo, matGunmetalSteel, true);

  const ringBevelGeo = new THREE.CylinderGeometry(1.1, 1.1, 0.34, 16);
  addPart(turretBaseGroup, ringBevelGeo, matTitaniumSilver, true);

  // Calibration Degree Index Markings
  for (let c = 0; c < 12; c++) {
    const angle = (c / 12) * Math.PI * 2;
    const notchGeo = new THREE.BoxGeometry(0.08, 0.1, 0.25);
    notchGeo.translate(Math.sin(angle) * 1.18, 0.1, Math.cos(angle) * 1.18);
    notchGeo.rotateY(angle);
    const notch = new THREE.Mesh(notchGeo, matCyanConduit);
    turretBaseGroup.add(notch);
  }

  // ==========================================
  // 4. TALL SLENDER MULTI-STAGE TELESCOPING SENSOR-MAST TURRET
  // ==========================================
  const mastTurretGroup = new THREE.Group();
  mastTurretGroup.position.set(0, 0.25, 0);
  turretBaseGroup.add(mastTurretGroup);

  // STAGE 1: Lower Faceted Hexagonal Base & Heat Radiator Fins
  const stage1BaseGeo = new THREE.CylinderGeometry(0.85, 1.05, 0.9, 6);
  stage1BaseGeo.translate(0, 0.45, 0);
  addPart(mastTurretGroup, stage1BaseGeo, matCeramicWhite, true);

  // Chamfered Lower Cowl Plates
  [-0.6, 0.6].forEach((cowlX) => {
    const cowlGeo = new THREE.BoxGeometry(0.25, 0.8, 1.1);
    cowlGeo.translate(cowlX, 0.45, 0);
    addPart(mastTurretGroup, cowlGeo, matTitaniumSilver, true);
  });

  // Rear Heat Radiator Fins
  for (let f = 0; f < 5; f++) {
    const finGeo = new THREE.BoxGeometry(0.85, 0.12, 0.04);
    finGeo.translate(0, 0.25 + f * 0.14, -0.65);
    addPart(mastTurretGroup, finGeo, matGunmetalSteel, false);
  }

  // STAGE 2: Mid Telemetry Tower & Diamond Crystal Core
  const stage2MastGroup = new THREE.Group();
  stage2MastGroup.position.set(0, 0.9, 0);
  mastTurretGroup.add(stage2MastGroup);

  const stage2ColumnGeo = new THREE.BoxGeometry(0.9, 1.8, 0.9);
  stage2ColumnGeo.translate(0, 0.9, 0);
  addPart(stage2MastGroup, stage2ColumnGeo, matCeramicWhite, true);

  // Precision Titanium Corner Splines
  [-0.45, 0.45].forEach((spX) => {
    [-0.45, 0.45].forEach((spZ) => {
      const splineGeo = new THREE.BoxGeometry(0.08, 1.8, 0.08);
      splineGeo.translate(spX, 0.9, spZ);
      addPart(stage2MastGroup, splineGeo, matTitaniumSilver, false);
    });
  });

  // Micro-Calibrated Rangefinder Prisms along Mast Sides
  [-0.52, 0.52].forEach((rfX) => {
    for (let p = 0; p < 3; p++) {
      const prismGeo = new THREE.OctahedronGeometry(0.12, 0);
      prismGeo.scale(0.8, 1.2, 0.8);
      const prismMesh = new THREE.Mesh(prismGeo, matCyanConduit);
      prismMesh.position.set(rfX, 0.45 + p * 0.5, 0);
      stage2MastGroup.add(prismMesh);

      const prismBracket = new THREE.BoxGeometry(0.15, 0.18, 0.25);
      prismBracket.translate(rfX, 0.45 + p * 0.5, 0);
      addPart(stage2MastGroup, prismBracket, matTitaniumSilver, true);
    }
  });

  // ==========================================
  // 5. CORE FOCAL POINT: GLOWING DIAMOND CRYSTAL CORE (#4DD9FF)
  // ==========================================
  const coreAnchorGroup = new THREE.Group();
  coreAnchorGroup.position.set(0, 0.9, 0.46);
  stage2MastGroup.add(coreAnchorGroup);

  // Multi-Tiered Polished Silver-Metallic Bezel
  const bezelShape = new THREE.Shape();
  bezelShape.moveTo(0, 0.58);    // Top apex
  bezelShape.lineTo(0.42, 0);    // Right corner
  bezelShape.lineTo(0, -0.58);   // Bottom apex
  bezelShape.lineTo(-0.42, 0);   // Left corner
  bezelShape.closePath();

  const bezelHole = new THREE.Path();
  bezelHole.moveTo(0, 0.44);
  bezelHole.lineTo(0.3, 0);
  bezelHole.lineTo(0, -0.44);
  bezelHole.lineTo(-0.3, 0);
  bezelHole.closePath();
  bezelShape.holes.push(bezelHole);

  const bezelGeo = new THREE.ExtrudeGeometry(bezelShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.04,
    bevelThickness: 0.04,
  });
  bezelGeo.center();
  addPart(coreAnchorGroup, bezelGeo, matTitaniumSilver, true);

  // Diamond Rhomboid Prism Crystal Window
  const crystalGeo = new THREE.OctahedronGeometry(0.38, 0);
  crystalGeo.scale(0.8, 1.35, 0.32);
  const crystalMesh = new THREE.Mesh(crystalGeo, matDiamondCore);
  crystalMesh.position.set(0, 0, 0.02);
  crystalMesh.castShadow = false;
  coreAnchorGroup.add(crystalMesh);

  // Internal Refractive Wire Lattice
  

  // Point Light for Intense Concentrated Laser Cyan Beam Glow
  const coreLight = new THREE.PointLight(0x00f0ff, 2.8, 4.5);
  coreLight.position.set(0, 0, 0.35);
  coreAnchorGroup.add(coreLight);

  // Cascading Vertical Telemetry Circuit Lines
  const conduitSpineGeo = new THREE.BoxGeometry(0.04, 1.8, 0.04);
  const conduitSpine = new THREE.Mesh(conduitSpineGeo, matCyanConduit);
  conduitSpine.position.set(0, 0.9, 0.46);
  stage2MastGroup.add(conduitSpine);

  // ==========================================
  // 6. STAGE 3: UPPER OPTICAL TARGETING CROWN & PRECISION SNIPER NEEDLE
  // ==========================================
  const stage3HeadGroup = new THREE.Group();
  stage3HeadGroup.position.set(0, 1.8, 0);
  stage2MastGroup.add(stage3HeadGroup);

  // High-Tier Sensor Head Housing
  const sensorHeadGeo = new THREE.BoxGeometry(1.1, 0.55, 1.4);
  sensorHeadGeo.translate(0, 0.28, 0.1);
  addPart(stage3HeadGroup, sensorHeadGeo, matCeramicWhite, true);

  // Multi-Lens Optical Targeting Apertures (Primary & Auxiliary Lenses)
  const mainLensGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.15, 16);
  mainLensGeo.rotateX(Math.PI / 2);
  mainLensGeo.translate(-0.25, 0.28, 0.85);
  addPart(stage3HeadGroup, mainLensGeo, matChromeOptics, true);

  const mainLensGlass = new THREE.Mesh(
    new THREE.CircleGeometry(0.16, 16),
    matCyanConduit
  );
  mainLensGlass.position.set(-0.25, 0.28, 0.93);
  stage3HeadGroup.add(mainLensGlass);

  // Secondary Targeting Sensor Pod
  const auxLensGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.12, 12);
  auxLensGeo.rotateX(Math.PI / 2);
  auxLensGeo.translate(0.28, 0.38, 0.82);
  addPart(stage3HeadGroup, auxLensGeo, matChromeOptics, true);

  const auxLensGlass = new THREE.Mesh(
    new THREE.CircleGeometry(0.08, 12),
    matCyanConduit
  );
  auxLensGlass.position.set(0.28, 0.38, 0.89);
  stage3HeadGroup.add(auxLensGlass);

  // High-Precision Rail-Needle Sniper Barrel extending forward
  const barrelGroup = new THREE.Group();
  barrelGroup.position.set(0.25, 0.22, 0.8);
  stage3HeadGroup.add(barrelGroup);

  const barrelLength = 3.6;
  const barrelGeo = new THREE.CylinderGeometry(0.06, 0.08, barrelLength, 12);
  barrelGeo.rotateX(Math.PI / 2);
  barrelGeo.translate(0, 0, barrelLength * 0.5);
  addPart(barrelGroup, barrelGeo, matTitaniumSilver, true);

  // Laser Collimator Shroud & Muzzle Compensator
  const shroudGeo = new THREE.BoxGeometry(0.26, 0.22, 1.4);
  shroudGeo.translate(0, 0, 0.8);
  addPart(barrelGroup, shroudGeo, matCeramicWhite, true);

  const muzzleCompGeo = new THREE.BoxGeometry(0.18, 0.16, 0.35);
  muzzleCompGeo.translate(0, 0, barrelLength + 0.1);
  addPart(barrelGroup, muzzleCompGeo, matDarkNavyChassis, true);

  const muzzleCore = new THREE.Mesh(
    new THREE.CircleGeometry(0.05, 8),
    matCyanConduit
  );
  muzzleCore.position.set(0, 0, barrelLength + 0.28);
  barrelGroup.add(muzzleCore);

  // Upper Telemetry Blade Antenna
  const topAntennaGeo = new THREE.BoxGeometry(0.04, 0.75, 0.35);
  topAntennaGeo.rotateX(-Math.PI / 8);
  topAntennaGeo.translate(0, 0.85, -0.3);
  addPart(stage3HeadGroup, topAntennaGeo, matTitaniumSilver, true);

  // ==========================================
  // 7. ANIMATION TICK & HOVER OSCILLATION
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Stable Gyroscopic Mag-Lev Hover Physics (0.45m height + subtle gyroscopic micro-leveling)
    const hoverBob = Math.sin(time * 2.2) * 0.045;
    const gyroRoll = Math.cos(time * 1.8) * 0.008;
    const gyroPitch = Math.sin(time * 1.6) * 0.008;
    hoverRig.position.y = 0.45 + hoverBob;
    hoverRig.rotation.z = gyroRoll;
    hoverRig.rotation.x = gyroPitch;

    // Sharp concentrated laser beam pulse on crystal core & lenses
    const pulse = 1.0 + Math.sin(time * 3.8) * 0.25 * currentFlux;
    matDiamondCore.emissiveIntensity = 3.5 * pulse;
    coreLight.intensity = 2.8 * pulse;

    // Sub-facet rotational refraction resonance
    // Cascading circuit flow & thruster pads breathing
    matCyanConduit.emissiveIntensity = 2.8 + Math.sin(time * 5.5) * 0.8 * currentFlux;
    matCyanPlasmaCushion.emissiveIntensity = 3.5 + Math.cos(time * 3.6) * 0.9 * currentFlux;

    // Subtle turret mast precision aiming sweep
    mastTurretGroup.rotation.y = Math.sin(time * 0.6) * 0.05;
    stage3HeadGroup.rotation.x = Math.sin(time * 0.8) * 0.02;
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
