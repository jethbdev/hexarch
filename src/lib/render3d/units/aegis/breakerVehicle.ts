import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface BreakerModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 02. Breaker (Aegis Faction) - Cantilevered Rail-Mortar Hoverframe (AAA Redesign)
 * STRICTLY A FUTURISTIC HOVER VEHICLE (Zero treads/wheels, zero humanoid anatomy).
 * Elongated multi-stepped Mag-Lev repulsor skids with laser cyan plasma levitation emitters,
 * magnetic stabilizer deflector fins, rear hydraulic gantry pivot with dual chrome elevation cylinders,
 * massive curved overhead rail-mortar armature with structural ribbing brackets and collimator muzzle,
 * and a solid polished translucent cyan gemstone prism core.
 */
export function buildAegisBreakerVehicle(): BreakerModelInstance {
  const root = new THREE.Group();
  root.name = 'aegis_breaker_siege_hoverframe';

  const materials: THREE.Material[] = [];
  const repulsorPlasmaPads: THREE.Mesh[] = [];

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

  const matChromeHydraulics = createAnimeCelMaterial({
    color: 0xe2e8f0,
    roughness: 0.08,
    metalness: 0.95,
  });
  materials.push(matChromeHydraulics);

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

  // Hover Rig Group (elevated 0.4m above ground for balanced heavy hovering stance)
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.4;
  root.add(hoverRig);

  // ==========================================
  // 2. LOCOMOTION & ELONGATED MAG-LEV REPULSOR SKIDS
  // ==========================================
  const repulsorSkidGroup = new THREE.Group();
  hoverRig.add(repulsorSkidGroup);

  const skidLength = 6.0;
  const skidHeight = 0.8;
  const skidWidth = 1.0;
  const stanceOffset = 1.8;

  [-stanceOffset, stanceOffset].forEach((sideX) => {
    const skidSideGroup = new THREE.Group();
    skidSideGroup.position.set(sideX, 0.35, 0);
    repulsorSkidGroup.add(skidSideGroup);

    // Inner Structural Beam (Custom Extruded)
    const beamShape = new THREE.Shape();
    beamShape.moveTo(-skidLength * 0.46, -skidHeight * 0.35);
    beamShape.lineTo(skidLength * 0.46, -skidHeight * 0.35);
    beamShape.lineTo(skidLength * 0.48, 0);
    beamShape.lineTo(skidLength * 0.44, skidHeight * 0.35);
    beamShape.lineTo(-skidLength * 0.44, skidHeight * 0.35);
    beamShape.closePath();

    const beamGeo = new THREE.ExtrudeGeometry(beamShape, { depth: skidWidth * 0.75, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
    beamGeo.center();
    beamGeo.rotateY(Math.PI / 2);
    addPart(skidSideGroup, beamGeo, matDarkNavyChassis, true);

    // Elongated Ceramic White Armored Side Skirt
    const skirtShape = new THREE.Shape();
    skirtShape.moveTo(-skidLength * 0.48, -skidHeight * 0.36);
    skirtShape.lineTo(skidLength * 0.46, -skidHeight * 0.36);
    skirtShape.lineTo(skidLength * 0.5, 0.1);
    skirtShape.lineTo(skidLength * 0.42, skidHeight * 0.42);
    skirtShape.lineTo(-skidLength * 0.45, skidHeight * 0.42);
    skirtShape.closePath();

    const mainSkirtGeo = new THREE.ExtrudeGeometry(skirtShape, { depth: 0.18, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
    mainSkirtGeo.center();
    mainSkirtGeo.rotateY(Math.PI / 2);
    mainSkirtGeo.translate(sideX > 0 ? skidWidth * 0.48 : -skidWidth * 0.48, 0, 0);
    addPart(skidSideGroup, mainSkirtGeo, matCeramicWhite, true);

    // Forward & Aft Magnetic Stabilizer Deflector Fins
    const finFwdShape = new THREE.Shape();
    finFwdShape.moveTo(-0.45, -0.18);
    finFwdShape.lineTo(0.45, -0.18);
    finFwdShape.lineTo(0.35, 0.22);
    finFwdShape.lineTo(-0.35, 0.22);
    finFwdShape.closePath();

    const finFwd = new THREE.ExtrudeGeometry(finFwdShape, { depth: 0.75, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 });
    finFwd.center();
    finFwd.rotateX(-Math.PI / 6);
    finFwd.translate(0, 0.06, skidLength * 0.46);
    addPart(skidSideGroup, finFwd, matTitaniumSilver, true);

    const finAft = new THREE.ExtrudeGeometry(finFwdShape, { depth: 0.75, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 });
    finAft.center();
    finAft.rotateX(Math.PI / 6);
    finAft.translate(0, 0.06, -skidLength * 0.46);
    addPart(skidSideGroup, finAft, matTitaniumSilver, true);

    // Maintenance Access Latches along Skirts (4 per side)
    for (let m = -1.5; m <= 1.5; m += 1.0) {
      const latchGeo = new THREE.BoxGeometry(0.18, 0.18, 0.42);
      const latchMesh = addPart(skidSideGroup, latchGeo, matTitaniumSilver, true);
      latchMesh.position.set(sideX > 0 ? skidWidth * 0.54 : -skidWidth * 0.54, -0.05, m * 1.2);

      const latchHandle = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 0.04, 0.18),
        matDarkNavyChassis
      );
      latchHandle.position.set(sideX > 0 ? skidWidth * 0.58 : -skidWidth * 0.58, -0.05, m * 1.2);
      skidSideGroup.add(latchHandle);
    }

    // Ventral Titanium Repulsor Emitter Plates
    const emitterGeo = new THREE.BoxGeometry(skidWidth * 0.84, 0.12, skidLength * 0.84);
    emitterGeo.translate(0, -skidHeight * 0.4, 0);
    addPart(skidSideGroup, emitterGeo, matTitaniumSilver, true);

    // Ventral Laser Cyan Plasma Levitation Cushion Pad (#4DD9FF)
    const plasmaPadGeo = new THREE.BoxGeometry(skidWidth * 0.82, 0.14, skidLength * 0.82);
    const plasmaPad = new THREE.Mesh(plasmaPadGeo, matCyanPlasmaCushion);
    plasmaPad.position.set(0, -skidHeight * 0.54, 0);
    skidSideGroup.add(plasmaPad);
    repulsorPlasmaPads.push(plasmaPad);

    // Glowing Cyan Conduit Line along Skirt Cowl
    const conduitMesh = new THREE.Mesh(
      new THREE.BoxGeometry(skidWidth * 0.98, 0.04, skidLength * 0.88),
      matCyanConduit
    );
    conduitMesh.position.set(0, 0.24, 0);
    skidSideGroup.add(conduitMesh);

    // Hex-bolt Fasteners
    for (let b = -5; b <= 5; b++) {
      const boltGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.2, 6);
      boltGeo.rotateZ(Math.PI / 2);
      const boltMesh = new THREE.Mesh(boltGeo, matTitaniumSilver);
      boltMesh.position.set(sideX > 0 ? skidWidth * 0.56 : -skidWidth * 0.56, 0.3, b * 0.52);
      skidSideGroup.add(boltMesh);
    }
  });

  // ==========================================
  // 3. ELONGATED LOW-PROFILE SIEGE CHASSIS & SLOPED GLACIS
  // ==========================================
  const hullGroup = new THREE.Group();
  hullGroup.position.set(0, 0.75, 0.0);
  hoverRig.add(hullGroup);

  // Main Low-Profile Central Hull (Custom Extruded)
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-1.2, -2.4);
  hullShape.lineTo(1.2, -2.4);
  hullShape.lineTo(1.3, 1.8);
  hullShape.lineTo(0.8, 2.4);
  hullShape.lineTo(-0.8, 2.4);
  hullShape.lineTo(-1.3, 1.8);
  hullShape.closePath();

  const mainHullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.85, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07 });
  mainHullGeo.center();
  mainHullGeo.rotateX(-Math.PI / 2);
  addPart(hullGroup, mainHullGeo, matDarkNavyChassis, true);

  // Titanium Upper Deck Plating
  const deckShape = new THREE.Shape();
  deckShape.moveTo(-1.1, -2.1);
  deckShape.lineTo(1.1, -2.1);
  deckShape.lineTo(1.15, 1.5);
  deckShape.lineTo(0.7, 2.0);
  deckShape.lineTo(-0.7, 2.0);
  deckShape.lineTo(-1.15, 1.5);
  deckShape.closePath();

  const upperDeckPlates = new THREE.ExtrudeGeometry(deckShape, { depth: 0.42, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
  upperDeckPlates.center();
  upperDeckPlates.rotateX(-Math.PI / 2);
  upperDeckPlates.translate(0, 0.55, -0.2);
  addPart(hullGroup, upperDeckPlates, matTitaniumSilver, true);

  // Side Sponson Armor Wings (Ceramic White)
  [-1.3, 1.3].forEach((sponsonX) => {
    const sponsonGeo = new THREE.BoxGeometry(0.3, 0.68, 4.2);
    sponsonGeo.translate(sponsonX, 0.22, -0.2);
    addPart(hullGroup, sponsonGeo, matCeramicWhite, true);
  });

  // Forward Sloped Glacis Armor Plate (Longitudinal Seams)
  const glacisGroup = new THREE.Group();
  glacisGroup.position.set(0, 0.25, 1.9);
  hullGroup.add(glacisGroup);

  const glacisShape = new THREE.Shape();
  glacisShape.moveTo(-1.15, -0.45);
  glacisShape.lineTo(1.15, -0.45);
  glacisShape.lineTo(0.95, 0.7);
  glacisShape.lineTo(0.45, 0.9);
  glacisShape.lineTo(-0.45, 0.9);
  glacisShape.lineTo(-0.95, 0.7);
  glacisShape.closePath();

  const glacisGeo = new THREE.ExtrudeGeometry(glacisShape, {
    depth: 1.05,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.14,
    bevelThickness: 0.16,
  });
  glacisGeo.center();
  glacisGeo.rotateX(-0.35);
  addPart(glacisGroup, glacisGeo, matCeramicWhite, true);

  // Longitudinal Armor Seam Ribs
  [-0.65, 0.65].forEach((seamX) => {
    const seamRibGeo = new THREE.BoxGeometry(0.06, 1.2, 0.14);
    seamRibGeo.rotateX(-0.35);
    seamRibGeo.translate(seamX, 0.06, 0.28);
    addPart(glacisGroup, seamRibGeo, matTitaniumSilver, true);
  });

  // ==========================================
  // 4. CORE FOCAL POINT: GLOWING DIAMOND CRYSTAL CORE (SOLID PRISM)
  // ==========================================
  const coreAnchorGroup = new THREE.Group();
  coreAnchorGroup.position.set(0, 0.15, 0.45);
  glacisGroup.add(coreAnchorGroup);

  // Multi-Tiered Polished Silver-Metallic Bezel
  const bezelOuterShape = new THREE.Shape();
  bezelOuterShape.moveTo(0, 0.65);
  bezelOuterShape.lineTo(0.48, 0);
  bezelOuterShape.lineTo(0, -0.65);
  bezelOuterShape.lineTo(-0.48, 0);
  bezelOuterShape.closePath();

  const bezelHole = new THREE.Path();
  bezelHole.moveTo(0, 0.48);
  bezelHole.lineTo(0.35, 0);
  bezelHole.lineTo(0, -0.48);
  bezelHole.lineTo(-0.35, 0);
  bezelHole.closePath();
  bezelOuterShape.holes.push(bezelHole);

  const bezelGeo = new THREE.ExtrudeGeometry(bezelOuterShape, {
    depth: 0.18,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.045,
    bevelThickness: 0.045,
  });
  bezelGeo.center();
  addPart(coreAnchorGroup, bezelGeo, matTitaniumSilver, true);

  // Solid Diamond Rhomboid Prism Crystal Window (NO WIREFRAME CAGE)
  const crystalGeo = new THREE.OctahedronGeometry(0.44, 0);
  crystalGeo.scale(0.82, 1.35, 0.35);
  const crystalMesh = new THREE.Mesh(crystalGeo, matDiamondCore);
  crystalMesh.position.set(0, 0, 0.02);
  crystalMesh.castShadow = false;
  coreAnchorGroup.add(crystalMesh);

  // Point Light for Intense Cyan Glow Radiance
  const coreLight = new THREE.PointLight(0x00f0ff, 3.2, 5.0);
  coreLight.position.set(0, 0, 0.35);
  coreAnchorGroup.add(coreLight);

  // Laser Cyan Conduit Lines Tracing from Core Bezel
  const conduitCrossX = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.035, 0.04),
    matCyanConduit
  );
  conduitCrossX.position.set(0, 0, 0.3);
  glacisGroup.add(conduitCrossX);

  // ==========================================
  // 5. HIGH-TECH DUAL-BORE LINEAR ORBITAL SIEGE RAILGUN TURRET
  // ==========================================
  const gantryBaseGroup = new THREE.Group();
  gantryBaseGroup.position.set(0, 0.65, -0.6);
  hullGroup.add(gantryBaseGroup);

  // 360° Azimuth Turret Ring Bearing
  const turretRingGeo = new THREE.CylinderGeometry(1.35, 1.45, 0.28, 24);
  addPart(gantryBaseGroup, turretRingGeo, matDarkNavyChassis, true);

  const ringBevel = new THREE.CylinderGeometry(1.25, 1.25, 0.34, 24);
  addPart(gantryBaseGroup, ringBevel, matTitaniumSilver, true);

  // Elevating Siege Weapon Mantlet & Turret Canopy
  const siegeTurretGroup = new THREE.Group();
  siegeTurretGroup.position.set(0, 0.25, 0);
  gantryBaseGroup.add(siegeTurretGroup);

  // Angular Ceramic-White Armored Wedge Turret Cowl
  const turretShape = new THREE.Shape();
  turretShape.moveTo(-0.95, -1.6);
  turretShape.lineTo(0.95, -1.6);
  turretShape.lineTo(1.1, 0.4);
  turretShape.lineTo(0.65, 1.4);
  turretShape.lineTo(-0.65, 1.4);
  turretShape.lineTo(-1.1, 0.4);
  turretShape.closePath();

  const turretGeo = new THREE.ExtrudeGeometry(turretShape, { depth: 0.65, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06 });
  turretGeo.center();
  turretGeo.rotateX(-Math.PI / 2);
  turretGeo.translate(0, 0.35, 0);
  addPart(siegeTurretGroup, turretGeo, matCeramicWhite, true);

  // Titanium Lateral Cheek Deflectors & Side Louvers
  [-1.0, 1.0].forEach((sideX) => {
    const cheekGeo = new THREE.BoxGeometry(0.18, 0.45, 1.8);
    cheekGeo.translate(sideX * 1.02, 0.35, 0);
    addPart(siegeTurretGroup, cheekGeo, matTitaniumSilver, true);

    // Cyan Status Line on Cheek
    const statusLine = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.06, 1.6), matCyanConduit);
    statusLine.position.set(sideX * 1.12, 0.35, 0);
    siegeTurretGroup.add(statusLine);
  });

  // Massive Dual Chrome Hydraulic Elevation Cylinders
  [-0.65, 0.65].forEach((pistonX) => {
    const cylinderGeo = new THREE.CylinderGeometry(0.12, 0.12, 1.1, 12);
    cylinderGeo.rotateX(Math.PI / 3.5);
    cylinderGeo.translate(pistonX, 0.2, 0.3);
    addPart(gantryBaseGroup, cylinderGeo, matDarkNavyChassis, true);

    const pistonRod = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1.2, 12), matChromeHydraulics);
    pistonRod.rotation.x = Math.PI / 3.5;
    pistonRod.position.set(pistonX, 0.45, 0.6);
    gantryBaseGroup.add(pistonRod);
  });

  // Rear Linear Autoloader Breech & Magazine Housing
  const breechGeo = new THREE.BoxGeometry(1.6, 0.55, 1.2);
  breechGeo.translate(0, 0.35, -1.2);
  addPart(siegeTurretGroup, breechGeo, matDarkNavyChassis, true);

  for (let f = 0; f < 5; f++) {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.04, 0.12), matTitaniumSilver);
    vent.position.set(0, 0.65, -0.8 - f * 0.2);
    siegeTurretGroup.add(vent);
  }

  // ==========================================
  // TWIN ENCLOSED LINEAR RAIL-SIEGE BARRELS
  // ==========================================
  const barrelLength = 4.6;
  [-0.38, 0.38].forEach((bx) => {
    // Main Enclosed Linear Barrel Shroud (Pristine Ceramic White)
    const barrelShroudGeo = new THREE.BoxGeometry(0.38, 0.38, barrelLength);
    barrelShroudGeo.translate(bx, 0.35, barrelLength * 0.5 + 0.8);
    addPart(siegeTurretGroup, barrelShroudGeo, matCeramicWhite, true);

    // Inner Magnetic Gunmetal Bore Liner
    const boreGeo = new THREE.CylinderGeometry(0.12, 0.12, barrelLength * 1.05, 12);
    boreGeo.rotateX(Math.PI / 2);
    boreGeo.translate(bx, 0.35, barrelLength * 0.5 + 0.8);
    addPart(siegeTurretGroup, boreGeo, matGunmetalSteel, true);

    // Laser Cyan Conduit Recessed Channel along Top & Side of Barrel
    const conduitTop = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, barrelLength * 0.85), matCyanConduit);
    conduitTop.position.set(bx, 0.55, barrelLength * 0.5 + 0.8);
    siegeTurretGroup.add(conduitTop);

    // Titanium Stepped Reinforcement Collars along Barrel Length
    for (let c = 0; c < 3; c++) {
      const collarGeo = new THREE.BoxGeometry(0.44, 0.44, 0.35);
      collarGeo.translate(bx, 0.35, 1.6 + c * 1.2);
      addPart(siegeTurretGroup, collarGeo, matTitaniumSilver, true);
    }

    // Heavy Titanium Muzzle Brake Compensator at Barrel Tip
    const muzzleGeo = new THREE.BoxGeometry(0.48, 0.48, 0.65);
    muzzleGeo.translate(bx, 0.35, barrelLength + 0.9);
    addPart(siegeTurretGroup, muzzleGeo, matTitaniumSilver, true);

    // Slotted Recoil Gas Vents
    [-0.14, 0.14].forEach((slotX) => {
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.32, 0.35), matCyanConduit);
      slot.position.set(bx + slotX, 0.35, barrelLength + 0.9);
      siegeTurretGroup.add(slot);
    });
  });

  // Rear Mag-Lev Hover Thruster Stabilizers
  [-1.05, 1.05].forEach((thrusterX) => {
    const thrusterGeo = new THREE.CylinderGeometry(0.26, 0.32, 0.45, 12);
    thrusterGeo.rotateX(Math.PI / 2);
    thrusterGeo.translate(thrusterX, 0.1, -2.5);
    addPart(hullGroup, thrusterGeo, matTitaniumSilver, true);

    const thrusterGlow = new THREE.Mesh(
      new THREE.CircleGeometry(0.22, 12),
      matCyanConduit
    );
    thrusterGlow.position.set(thrusterX, 0.1, -2.73);
    thrusterGlow.rotation.y = Math.PI;
    hullGroup.add(thrusterGlow);
  });

  // ==========================================
  // 6. ANIMATION TICK & HOVER OSCILLATION
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Smooth Heavy Siege Hover Physics
    const hoverBob = Math.sin(time * 1.8) * 0.045;
    const hoverPitch = Math.cos(time * 1.5) * 0.008;
    hoverRig.position.y = 0.4 + hoverBob;
    hoverRig.rotation.x = hoverPitch;

    // Diamond Crystal Core & Conduit Flow Pulse
    const pulse = 1.0 + Math.sin(time * 3.5) * 0.25 * currentFlux;
    matDiamondCore.emissiveIntensity = 3.6 * pulse;
    coreLight.intensity = 3.2 * pulse;

    // Linear rail conduit & plasma cushion breathing
    matCyanConduit.emissiveIntensity = 3.2 + Math.sin(time * 5.0) * 0.8 * currentFlux;
    matCyanPlasmaCushion.emissiveIntensity = 4.0 + Math.cos(time * 3.6) * 0.9 * currentFlux;

    // Subtle orbital siege railgun micro-elevation tracking
    siegeTurretGroup.rotation.x = Math.sin(time * 1.2) * 0.025;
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

