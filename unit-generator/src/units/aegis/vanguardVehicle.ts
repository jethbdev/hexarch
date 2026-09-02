import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';
import { getAegisArmorTexture, getSciFiNormalMap, getCarbonFiberTexture } from '../../utils/proceduralTextures';

export interface VanguardModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 01. Vanguard (Aegis Faction) - Fortress Bulwark Hoverframe (AAA Redesign)
 * STRICTLY A FUTURISTIC HOVER VEHICLE (Zero treads/wheels, zero humanoid anatomy).
 * Features multi-tiered mecha topology: interlocking chamfered ceramic composite armor,
 * dual heavy Mag-Lev repulsor skids with directional ionization louvers and titanium emitter plates,
 * massive convex bulwark shield prow with compound ballistic bevels, recessed cooling air intakes,
 * lifting eyes, dorsal sensor mast, and a solid polished translucent cyan gemstone prism core.
 */
export function buildAegisVanguardVehicle(): VanguardModelInstance {
  const root = new THREE.Group();
  root.name = 'aegis_vanguard_fortress_hoverframe';

  const materials: THREE.Material[] = [];
  const repulsorPlasmaPlates: THREE.Mesh[] = [];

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

  const matDarkNavyChassis = createAnimeCelMaterial({
    color: 0x0e1522,
    roughness: 0.72,
    metalness: 0.15,
    map: getCarbonFiberTexture(),
  });
  materials.push(matDarkNavyChassis);

  const matGunmetalSteel = createAnimeCelMaterial({
    color: 0x1e293b,
    roughness: 0.68,
    metalness: 0.25,
    map: getCarbonFiberTexture(),
  });
  materials.push(matGunmetalSteel);

  const matIntakeGrill = createAnimeCelMaterial({
    color: 0x070b12,
    roughness: 0.8,
    metalness: 0.2,
  });
  materials.push(matIntakeGrill);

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

  // Solid Polished Diamond Gemstone Crystal Prism (#4DD9FF) - STRICTLY SOLID (NO WIREFRAME)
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

  // Hover Rig Group (elevated 0.4m above ground for pure hover stance)
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.4;
  root.add(hoverRig);

  // ==========================================
  // 2. LOCOMOTION & UNDERCARRIAGE (Dual Multi-Stepped Mag-Lev Repulsor Skids)
  // ==========================================
  const repulsorSkidGroup = new THREE.Group();
  hoverRig.add(repulsorSkidGroup);

  const skidLength = 5.2;
  const skidHeight = 0.8;
  const skidWidth = 1.0;
  const stanceOffset = 1.8;

  [-stanceOffset, stanceOffset].forEach((sideX) => {
    const skidSideGroup = new THREE.Group();
    skidSideGroup.position.set(sideX, 0.35, 0.1);
    repulsorSkidGroup.add(skidSideGroup);

    // Inner Mag-Lev Heavy Chassis Core with chamfered geometry
    const coreShape = new THREE.Shape();
    coreShape.moveTo(-skidLength * 0.45, -skidHeight * 0.35);
    coreShape.lineTo(skidLength * 0.45, -skidHeight * 0.35);
    coreShape.lineTo(skidLength * 0.48, 0);
    coreShape.lineTo(skidLength * 0.42, skidHeight * 0.35);
    coreShape.lineTo(-skidLength * 0.42, skidHeight * 0.35);
    coreShape.lineTo(-skidLength * 0.48, 0);
    coreShape.closePath();

    const innerCoreGeo = new THREE.ExtrudeGeometry(coreShape, {
      depth: skidWidth * 0.7,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.04,
      bevelThickness: 0.04,
    });
    innerCoreGeo.center();
    innerCoreGeo.rotateY(Math.PI / 2);
    addPart(skidSideGroup, innerCoreGeo, matDarkNavyChassis, true);

    // Multi-Layered Chamfered Ceramic Armored Side-Cowls
    const outerCowlShape = new THREE.Shape();
    outerCowlShape.moveTo(-skidLength * 0.5, -skidHeight * 0.38);
    outerCowlShape.lineTo(skidLength * 0.44, -skidHeight * 0.38);
    outerCowlShape.lineTo(skidLength * 0.52, 0.05);
    outerCowlShape.lineTo(skidLength * 0.42, skidHeight * 0.48);
    outerCowlShape.lineTo(-skidLength * 0.45, skidHeight * 0.48);
    outerCowlShape.lineTo(-skidLength * 0.5, 0);
    outerCowlShape.closePath();

    const cowlGeo = new THREE.ExtrudeGeometry(outerCowlShape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelSegments: 3,
      bevelSize: 0.06,
      bevelThickness: 0.06,
    });
    cowlGeo.center();
    cowlGeo.rotateY(Math.PI / 2);
    cowlGeo.translate(sideX > 0 ? skidWidth * 0.46 : -skidWidth * 0.46, 0.02, 0);
    addPart(skidSideGroup, cowlGeo, matCeramicWhite, true);

    // Titanium Forward & Aft Deflector Cowl Bevels
    const deflectorFwdShape = new THREE.Shape();
    deflectorFwdShape.moveTo(-0.45, -0.2);
    deflectorFwdShape.lineTo(0.45, -0.2);
    deflectorFwdShape.lineTo(0.35, 0.25);
    deflectorFwdShape.lineTo(-0.35, 0.25);
    deflectorFwdShape.closePath();

    const deflectorFwd = new THREE.ExtrudeGeometry(deflectorFwdShape, { depth: 0.7, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
    deflectorFwd.center();
    deflectorFwd.rotateX(-Math.PI / 5);
    deflectorFwd.translate(0, 0.08, skidLength * 0.46);
    addPart(skidSideGroup, deflectorFwd, matTitaniumSilver, true);

    const deflectorAft = new THREE.ExtrudeGeometry(deflectorFwdShape, { depth: 0.7, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
    deflectorAft.center();
    deflectorAft.rotateX(Math.PI / 5);
    deflectorAft.translate(0, 0.08, -skidLength * 0.46);
    addPart(skidSideGroup, deflectorAft, matTitaniumSilver, true);

    // Ventral Titanium Repulsor Emitter Plates (Underside of each skid)
    const emitterPlateShape = new THREE.Shape();
    emitterPlateShape.moveTo(-skidLength * 0.42, -skidWidth * 0.38);
    emitterPlateShape.lineTo(skidLength * 0.42, -skidWidth * 0.38);
    emitterPlateShape.lineTo(skidLength * 0.42, skidWidth * 0.38);
    emitterPlateShape.lineTo(-skidLength * 0.42, skidWidth * 0.38);
    emitterPlateShape.closePath();

    const emitterPlateGeo = new THREE.ExtrudeGeometry(emitterPlateShape, { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 });
    emitterPlateGeo.center();
    emitterPlateGeo.rotateX(Math.PI / 2);
    emitterPlateGeo.translate(0, -skidHeight * 0.4, 0);
    addPart(skidSideGroup, emitterPlateGeo, matTitaniumSilver, true);

    // Ventral Directional Ionization Louvers
    for (let l = 0; l < 8; l++) {
      const louverShape = new THREE.Shape();
      louverShape.moveTo(-skidWidth * 0.36, -0.02);
      louverShape.lineTo(skidWidth * 0.36, -0.02);
      louverShape.lineTo(skidWidth * 0.36, 0.02);
      louverShape.lineTo(-skidWidth * 0.36, 0.02);
      louverShape.closePath();

      const louverGeo = new THREE.ExtrudeGeometry(louverShape, { depth: 0.18, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015 });
      louverGeo.center();
      louverGeo.rotateX(Math.PI / 6);
      louverGeo.translate(0, -skidHeight * 0.46, -skidLength * 0.34 + l * (skidLength * 0.68 / 7));
      addPart(skidSideGroup, louverGeo, matGunmetalSteel, false);
    }

    // Brilliant Neon Cyan-Teal Plasma Levitation Cushion Pad (#4DD9FF)
    const plasmaPadGeo = new THREE.BoxGeometry(skidWidth * 0.82, 0.14, skidLength * 0.82);
    const plasmaPad = new THREE.Mesh(plasmaPadGeo, matCyanPlasmaCushion);
    plasmaPad.position.set(0, -skidHeight * 0.54, 0);
    skidSideGroup.add(plasmaPad);
    repulsorPlasmaPlates.push(plasmaPad);

    // Neon Cyan Laser Conduit Line Tracing Repulsor Cowl Seam
    const cowlConduit = new THREE.Mesh(
      new THREE.BoxGeometry(skidWidth * 0.98, 0.04, skidLength * 0.86),
      matCyanConduit
    );
    cowlConduit.position.set(0, 0.24, 0);
    skidSideGroup.add(cowlConduit);

    // Hex-bolt Fasteners along Skid Perimeter
    for (let b = -4; b <= 4; b++) {
      const boltGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.22, 6);
      boltGeo.rotateZ(Math.PI / 2);
      const boltMesh = new THREE.Mesh(boltGeo, matTitaniumSilver);
      boltMesh.position.set(sideX > 0 ? skidWidth * 0.54 : -skidWidth * 0.54, 0.3, b * 0.5);
      skidSideGroup.add(boltMesh);
    }
  });

  // ==========================================
  // 3. MAIN HULL & MULTI-TIERED ARMORED CHASSIS
  // ==========================================
  const hullGroup = new THREE.Group();
  hullGroup.position.set(0, 0.75, 0.1);
  hoverRig.add(hullGroup);

  // Central Low-Profile Core Hull (Custom Extruded Chamfered Shape)
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-1.25, -1.9);
  hullShape.lineTo(1.25, -1.9);
  hullShape.lineTo(1.35, 1.4);
  hullShape.lineTo(0.9, 2.1);
  hullShape.lineTo(-0.9, 2.1);
  hullShape.lineTo(-1.35, 1.4);
  hullShape.closePath();

  const centralHullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.85, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 });
  centralHullGeo.center();
  centralHullGeo.rotateX(-Math.PI / 2);
  addPart(hullGroup, centralHullGeo, matDarkNavyChassis, true);

  // Titanium Upper Deck Foundation
  const deckShape = new THREE.Shape();
  deckShape.moveTo(-1.15, -1.7);
  deckShape.lineTo(1.15, -1.7);
  deckShape.lineTo(1.2, 1.1);
  deckShape.lineTo(0.75, 1.6);
  deckShape.lineTo(-0.75, 1.6);
  deckShape.lineTo(-1.2, 1.1);
  deckShape.closePath();

  const upperDeckGeo = new THREE.ExtrudeGeometry(deckShape, { depth: 0.45, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06 });
  upperDeckGeo.center();
  upperDeckGeo.rotateX(-Math.PI / 2);
  upperDeckGeo.translate(0, 0.58, -0.15);
  addPart(hullGroup, upperDeckGeo, matTitaniumSilver, true);

  // Side Sponson Wings (Ceramic White)
  [-1.35, 1.35].forEach((sponsonX) => {
    const sponsonShape = new THREE.Shape();
    sponsonShape.moveTo(0, -1.6);
    sponsonShape.lineTo(0.35 * (sponsonX > 0 ? 1 : -1), -1.4);
    sponsonShape.lineTo(0.35 * (sponsonX > 0 ? 1 : -1), 1.2);
    sponsonShape.lineTo(0, 1.5);
    sponsonShape.closePath();

    const sponsonGeo = new THREE.ExtrudeGeometry(sponsonShape, { depth: 0.7, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
    sponsonGeo.center();
    sponsonGeo.rotateX(-Math.PI / 2);
    sponsonGeo.translate(sponsonX, 0.22, -0.1);
    addPart(hullGroup, sponsonGeo, matCeramicWhite, true);

    // Recessed Intake Louvers
    const louverBoxGeo = new THREE.BoxGeometry(0.34, 0.32, 0.95);
    louverBoxGeo.translate(sponsonX, 0.22, -0.6);
    addPart(hullGroup, louverBoxGeo, matIntakeGrill, false);

    for (let f = 0; f < 5; f++) {
      const finGeo = new THREE.BoxGeometry(0.36, 0.03, 0.16);
      finGeo.rotateX(Math.PI / 6);
      finGeo.translate(sponsonX, 0.1 + f * 0.06, -0.6);
      addPart(hullGroup, finGeo, matTitaniumSilver, false);
    }
  });

  // ==========================================
  // 4. IMMENSE CONVEX COMPOSITE BULWARK SHIELD PROW
  // ==========================================
  const shieldProwGroup = new THREE.Group();
  shieldProwGroup.position.set(0, 0.35, 1.45);
  hullGroup.add(shieldProwGroup);

  // Central Convex Forward Prow Shell (Faceted Compound Ballistic Bevels)
  const prowShape = new THREE.Shape();
  prowShape.moveTo(-1.45, -0.75);
  prowShape.lineTo(1.45, -0.75);
  prowShape.lineTo(1.25, 1.15);
  prowShape.lineTo(0.65, 1.4);
  prowShape.lineTo(-0.65, 1.4);
  prowShape.lineTo(-1.25, 1.15);
  prowShape.closePath();

  const shieldProwGeo = new THREE.ExtrudeGeometry(prowShape, {
    depth: 1.05,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 2,
    bevelSize: 0.2,
    bevelThickness: 0.24,
  });
  shieldProwGeo.center();
  shieldProwGeo.rotateX(-0.18);
  addPart(shieldProwGroup, shieldProwGeo, matCeramicWhite, true);

  // Interlocking Ballistic Bevels & Reinforced Perimeter Cowls
  [-1.3, 1.3].forEach((cowlX) => {
    const cowlGeo = new THREE.BoxGeometry(0.38, 1.85, 0.48);
    cowlGeo.rotateZ(cowlX > 0 ? -0.2 : 0.2);
    cowlGeo.rotateY(cowlX > 0 ? -0.2 : 0.2);
    cowlGeo.translate(cowlX, 0.1, 0.38);
    addPart(shieldProwGroup, cowlGeo, matTitaniumSilver, true);
  });

  // Heavy Lifting Eye Lugs & Tow Brackets at Lower Prow
  [-1.0, 1.0].forEach((lugX) => {
    const lugMountGeo = new THREE.BoxGeometry(0.3, 0.36, 0.36);
    lugMountGeo.translate(lugX, -0.68, 0.58);
    addPart(shieldProwGroup, lugMountGeo, matDarkNavyChassis, true);

    const lugRingGeo = new THREE.TorusGeometry(0.13, 0.04, 8, 16);
    lugRingGeo.rotateY(Math.PI / 2);
    lugRingGeo.translate(lugX, -0.68, 0.76);
    addPart(shieldProwGroup, lugRingGeo, matTitaniumSilver, true);
  });

  // Hex-bolt Fasteners on Shield Perimeter
  [-1.05, 1.05].forEach((sideSign) => {
    for (let h = -2; h <= 2; h++) {
      const hexGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.08, 6);
      hexGeo.rotateX(Math.PI / 2);
      const hexMesh = new THREE.Mesh(hexGeo, matTitaniumSilver);
      hexMesh.position.set(sideSign * 1.2, h * 0.35 + 0.1, 0.52);
      shieldProwGroup.add(hexMesh);
    }
  });

  // ==========================================
  // 5. CORE FOCAL POINT: GLOWING DIAMOND CRYSTAL CORE (SOLID PRISM)
  // ==========================================
  const coreAnchorGroup = new THREE.Group();
  coreAnchorGroup.position.set(0, 0.35, 0.62);
  shieldProwGroup.add(coreAnchorGroup);

  // Multi-Tiered Polished Silver-Metallic Bezel
  const bezelOuterShape = new THREE.Shape();
  bezelOuterShape.moveTo(0, 0.68);
  bezelOuterShape.lineTo(0.5, 0);
  bezelOuterShape.lineTo(0, -0.68);
  bezelOuterShape.lineTo(-0.5, 0);
  bezelOuterShape.closePath();

  const bezelHole = new THREE.Path();
  bezelHole.moveTo(0, 0.5);
  bezelHole.lineTo(0.36, 0);
  bezelHole.lineTo(0, -0.5);
  bezelHole.lineTo(-0.36, 0);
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

  // Inner Silver Step Rim
  const innerRimGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.12, 4);
  innerRimGeo.rotateY(Math.PI / 4);
  innerRimGeo.rotateX(Math.PI / 2);
  innerRimGeo.scale(1.0, 1.36, 1.0);
  addPart(coreAnchorGroup, innerRimGeo, matCeramicWhite, true);

  // Solid Diamond Rhomboid Prism Crystal Window (NO WIREFRAME CAGE)
  const crystalGeo = new THREE.OctahedronGeometry(0.45, 0);
  crystalGeo.scale(0.85, 1.38, 0.35);
  const crystalMesh = new THREE.Mesh(crystalGeo, matDiamondCore);
  crystalMesh.position.set(0, 0, 0.02);
  crystalMesh.castShadow = false;
  coreAnchorGroup.add(crystalMesh);

  // Laser Cyan Conduit Lines Tracing from Bezel
  const conduitCrossX = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.035, 0.04),
    matCyanConduit
  );
  conduitCrossX.position.set(0, 0, 0.45);
  shieldProwGroup.add(conduitCrossX);

  const conduitVerticalY = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 2.0, 0.04),
    matCyanConduit
  );
  conduitVerticalY.position.set(0, 0.1, 0.45);
  shieldProwGroup.add(conduitVerticalY);

  // Point Light for Intense Cyan Glow Radiance
  const coreLight = new THREE.PointLight(0x00f0ff, 3.2, 5.0);
  coreLight.position.set(0, 0, 0.35);
  coreAnchorGroup.add(coreLight);

  // ==========================================
  // 6. UPPER DECK, TELEMETRY SENSOR & RIGID ANTENNA MAST
  // ==========================================
  const upperDeckGroup = new THREE.Group();
  upperDeckGroup.position.set(0, 0.85, -0.4);
  hullGroup.add(upperDeckGroup);

  // Command Sensor Cupola (Custom Extruded)
  const cupolaShape = new THREE.Shape();
  cupolaShape.moveTo(-0.48, -0.48);
  cupolaShape.lineTo(0.48, -0.48);
  cupolaShape.lineTo(0.55, 0.4);
  cupolaShape.lineTo(-0.55, 0.4);
  cupolaShape.closePath();

  const cupolaGeo = new THREE.ExtrudeGeometry(cupolaShape, { depth: 0.38, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
  cupolaGeo.center();
  cupolaGeo.rotateX(-Math.PI / 2);
  addPart(upperDeckGroup, cupolaGeo, matCeramicWhite, true);

  // Sensor Visor Strip (Cyan glow)
  const visorStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 0.08, 0.12),
    matCyanConduit
  );
  visorStrip.position.set(0, 0.06, 0.45);
  upperDeckGroup.add(visorStrip);

  // Rigid Telemetry Sensor Mast
  const antennaBaseGeo = new THREE.CylinderGeometry(0.12, 0.16, 0.18, 8);
  antennaBaseGeo.translate(0.3, 0.25, -0.2);
  addPart(upperDeckGroup, antennaBaseGeo, matTitaniumSilver, true);

  const antennaMastGeo = new THREE.CylinderGeometry(0.03, 0.04, 0.7, 8);
  const antennaMast = addPart(upperDeckGroup, antennaMastGeo, matTitaniumSilver, true);
  antennaMast.position.set(0.3, 0.62, -0.2);

  const antennaTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 8, 8),
    matCyanConduit
  );
  antennaTip.position.set(0.3, 1.0, -0.2);
  upperDeckGroup.add(antennaTip);

  // Dual Rear Stabilizer Aero Fins
  [-0.7, 0.7].forEach((finX) => {
    const finShape = new THREE.Shape();
    finShape.moveTo(0, 0);
    finShape.lineTo(0.06, 0.65);
    finShape.lineTo(0.65, 0.55);
    finShape.lineTo(0.8, 0);
    finShape.closePath();

    const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 });
    finGeo.center();
    finGeo.rotateX(-Math.PI / 8);
    finGeo.translate(finX, 0.35, -0.75);
    addPart(upperDeckGroup, finGeo, matCeramicWhite, true);
  });

  // Rear Mag-Lev Thruster Exhausts with Cyan Glow
  [-0.6, 0.6].forEach((ventX) => {
    const exhaustPortGeo = new THREE.CylinderGeometry(0.26, 0.24, 0.35, 12);
    exhaustPortGeo.rotateX(Math.PI / 2);
    exhaustPortGeo.translate(ventX, 0.1, -1.95);
    addPart(hullGroup, exhaustPortGeo, matTitaniumSilver, true);

    const exhaustGlow = new THREE.Mesh(
      new THREE.CircleGeometry(0.2, 12),
      matCyanConduit
    );
    exhaustGlow.position.set(ventX, 0.1, -2.13);
    exhaustGlow.rotation.y = Math.PI;
    hullGroup.add(exhaustGlow);
  });

  // ==========================================
  // 7. ANIMATION TICK & HOVER OSCILLATION
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Smooth Mag-Lev Hover Physics (0.4m elevation + subtle oscillation)
    const hoverBob = Math.sin(time * 2.0) * 0.05;
    const hoverPitch = Math.cos(time * 1.6) * 0.01;
    hoverRig.position.y = 0.4 + hoverBob;
    hoverRig.rotation.x = hoverPitch;

    // Diamond Crystal Core & Conduit Pulse
    const pulse = 1.0 + Math.sin(time * 3.5) * 0.25 * currentFlux;
    matDiamondCore.emissiveIntensity = 3.6 * pulse;
    coreLight.intensity = 3.2 * pulse;

    // Conduits & Repulsor Cushion Glow Breathing
    matCyanConduit.emissiveIntensity = 3.2 + Math.sin(time * 5.0) * 0.8 * currentFlux;
    matCyanPlasmaCushion.emissiveIntensity = 4.0 + Math.cos(time * 3.8) * 0.9 * currentFlux;

    // Antenna Telemetry Micro-Wobble
    antennaMast.rotation.z = Math.sin(time * 2.0) * 0.025;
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

