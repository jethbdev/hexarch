import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../../utils/animeCelShader';

export interface GenesisSeraphimModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 🌟 GENESIS SERAPHIM (Aegis Alliance Flagship Skin)
 * PRESTIGE ANIME ASPIRANT MECHA: Divine Celestial Seraphim Battleframe with 6 Floating Blade Funnels & Celestial Halo.
 * 
 * DESIGN HIGHLIGHTS:
 * - Glossy Porcelain White Ceramic Hull (#F8FAFC) with Imperial Polished Gold Trim (#F59E0B)
 * - Radiant Turquoise Hyper-Plasma Emitters & Energy Conduits (#2DD4BF, emissive 4.8)
 * - 6 Autonomous Floating Seraph Blade Funnels hovering and undulating in a dynamic dorsal arc
 * - Concentric Golden Celestial Halo Ring Drive floating above the dorsal reactor well
 * - Twin Holy Particle Beam Lances with gold stator collars & fluted accelerator barrels
 * - Solid Polished Aquamarine Diamond Singularity Core (IOR 1.92, emissive 4.8)
 * - Quad Mag-Lev Wing Repulsors generating brilliant turquoise plasma cushions
 */
export function buildGenesisSeraphim(): GenesisSeraphimModelInstance {
  const root = new THREE.Group();
  root.name = 'aegis_genesis_seraphim_flagship';
  const materials: THREE.Material[] = [];
  const floatingFunnels: { group: THREE.Group; baseAngle: number; radius: number; height: number; phase: number }[] = [];

  // ==========================================
  // 1. PALETTE & MATERIALS (Anime Cel Shaded & High Specular)
  // ==========================================
  // Glossy Porcelain White Armor
  const matPorcelainWhite = createAnimeCelMaterial({ color: 0xf8fafc, roughness: 0.12, metalness: 0.05 });
  materials.push(matPorcelainWhite);

  // Imperial Polished Gold Filigree & Trim (#F59E0B)
  const matImperialGold = createAnimeCelMaterial({ color: 0xf59e0b, roughness: 0.15, metalness: 0.95 });
  materials.push(matImperialGold);

  // Celestial Deep Navy Armor Frame (#0F172A)
  const matCelestialNavy = createAnimeCelMaterial({ color: 0x0f172a, roughness: 0.28, metalness: 0.55 });
  materials.push(matCelestialNavy);

  // Mirror Polished Platinum Chrome
  const matPlatinumChrome = createAnimeCelMaterial({ color: 0xe2e8f0, roughness: 0.06, metalness: 0.98 });
  materials.push(matPlatinumChrome);

  // Radiant Turquoise Hyper-Plasma (#2DD4BF)
  const matTurquoisePlasma = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    emissive: 0x2dd4bf,
    emissiveIntensity: 4.8,
    roughness: 0.15,
    metalness: 0.1,
  });
  materials.push(matTurquoisePlasma);

  // Translucent Turquoise Repulsor Cushion Pad
  const matPlasmaPad = new THREE.MeshStandardMaterial({
    color: 0x2dd4bf,
    emissive: 0x14b8a6,
    emissiveIntensity: 4.2,
    roughness: 0.08,
    transparent: true,
    opacity: 0.88,
  });
  materials.push(matPlasmaPad);

  // Solid Polished Pristine Aquamarine Diamond Core (#2DD4BF / #38BDF8)
  const matAquamarineCore = new THREE.MeshPhysicalMaterial({
    color: 0x2dd4bf,
    emissive: 0x0d9488,
    emissiveIntensity: 4.8,
    roughness: 0.02,
    metalness: 0.05,
    transmission: 0.72,
    thickness: 1.3,
    ior: 1.92,
    transparent: true,
    opacity: 0.96,
  });
  materials.push(matAquamarineCore);

  const addPart = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, addOutline = true) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    if (addOutline) {
      const outline = createOutlineMesh(geometry, 0.02, 0x041322);
      mesh.add(outline);
    }
    return mesh;
  };

  // Hover Rig Group (elevated 0.65m for regal hovering stance)
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.65;
  root.add(hoverRig);

  // ==========================================
  // 2. SERAPHIM HULL & KNIGHTLY CARAPACE PROW
  // ==========================================
  const hullGroup = new THREE.Group();
  hoverRig.add(hullGroup);

  // Swept Knightly Prow Carapace (Porcelain White with Gold Trim)
  const hullShape = new THREE.Shape();
  hullShape.moveTo(0, 2.4);                                    // Forward Spear Apex (+Z)
  hullShape.quadraticCurveTo(1.2, 1.8, 1.55, 0.5);             // Right Flank
  hullShape.lineTo(1.65, -0.6);                                // Right Wing Tip
  hullShape.lineTo(1.2, -1.4);                                 // Rear Right Wing
  hullShape.quadraticCurveTo(0.6, -1.2, 0, -1.1);              // Rear Center Socket
  hullShape.quadraticCurveTo(-0.6, -1.2, -1.2, -1.4);          // Rear Left Wing
  hullShape.lineTo(-1.65, -0.6);                               // Left Wing Tip
  hullShape.quadraticCurveTo(-1.2, 1.8, 0, 2.4);               // Left Flank to Apex
  hullShape.closePath();

  const hullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.62, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 });
  hullGeo.rotateX(-Math.PI / 2);
  addPart(hullGroup, hullGeo, matPorcelainWhite, true);

  // Dorsal Armored Spine Crest in Celestial Navy Blue
  const spineShape = new THREE.Shape();
  spineShape.moveTo(0, 2.0);
  spineShape.lineTo(0.75, 0.8);
  spineShape.lineTo(0.85, -0.9);
  spineShape.lineTo(-0.85, -0.9);
  spineShape.lineTo(-0.75, 0.8);
  spineShape.closePath();

  const spineGeo = new THREE.ExtrudeGeometry(spineShape, { depth: 0.35, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
  spineGeo.rotateX(-Math.PI / 2);
  spineGeo.translate(0, 0.38, 0);
  addPart(hullGroup, spineGeo, matCelestialNavy, true);

  // Imperial Polished Gold Filigree Armor Edges & Chevrons
  [-1.0, 1.0].forEach((sideX) => {
    // Gold Wing Trim
    const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.2, 2.1), matImperialGold);
    goldTrim.rotation.y = sideX > 0 ? -0.28 : 0.28;
    goldTrim.position.set(sideX * 1.35, 0.22, 0.35);
    hullGroup.add(goldTrim);

    // Glowing Turquoise Wing Prow Stripe
    const glowStripe = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 1.8), matTurquoisePlasma);
    glowStripe.rotation.y = sideX > 0 ? -0.28 : 0.28;
    glowStripe.position.set(sideX * 1.38, 0.32, 0.35);
    hullGroup.add(glowStripe);
  });

  // ==========================================
  // 3. CENTRAL REACTOR WELL & AQUAMARINE DIAMOND CORE
  // ==========================================
  const reactorGroup = new THREE.Group();
  reactorGroup.position.set(0, 0.72, 0.2);
  hullGroup.add(reactorGroup);

  // Gold Crucible Reactor Well Collar
  const crucibleWell = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.75, 0.25, 12), matImperialGold);
  reactorGroup.add(crucibleWell);

  // Platinum Clamping Struts
  for (let s = 0; s < 4; s++) {
    const angle = (s / 4) * Math.PI * 2;
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 0.28), matPlatinumChrome);
    strut.position.set(Math.cos(angle) * 0.62, 0.1, Math.sin(angle) * 0.62);
    strut.rotation.y = -angle;
    reactorGroup.add(strut);
  }

  // Solid Polished Aquamarine Diamond Singularity Core
  const coreGeo = new THREE.OctahedronGeometry(0.48, 0);
  coreGeo.scale(0.85, 1.35, 0.85);
  const coreMesh = new THREE.Mesh(coreGeo, matAquamarineCore);
  coreMesh.position.y = 0.22;
  reactorGroup.add(coreMesh);

  const coreLight = new THREE.PointLight(0x2dd4bf, 4.8, 8.0);
  coreLight.position.y = 0.55;
  reactorGroup.add(coreLight);

  // ==========================================
  // 4. CELESTIAL HALO DRIVE RING (FLOATING)
  // ==========================================
  const haloGroup = new THREE.Group();
  haloGroup.position.set(0, 1.45, 0.1);
  hullGroup.add(haloGroup);

  // Concentric Imperial Gold Halo Rings
  const outerHalo = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.035, 8, 32), matImperialGold);
  outerHalo.rotation.x = Math.PI / 2;
  haloGroup.add(outerHalo);

  const innerHalo = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.02, 6, 24), matTurquoisePlasma);
  innerHalo.rotation.x = Math.PI / 2;
  haloGroup.add(innerHalo);

  // 4 Cardinal Gold Halo Focus Emitters
  for (let h = 0; h < 4; h++) {
    const hAngle = (h / 4) * Math.PI * 2;
    const emitter = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.22), matImperialGold);
    emitter.position.set(Math.cos(hAngle) * 0.95, 0, Math.sin(hAngle) * 0.95);
    emitter.rotation.y = -hAngle;
    haloGroup.add(emitter);
  }

  // ==========================================
  // 5. 6 AUTONOMOUS FLOATING SERAPH BLADE FUNNELS
  // ==========================================
  const funnelConfigs = [
    // Left Wing Funnels (3 Blades)
    { id: 0, baseAngle: Math.PI * 0.65, radius: 2.1, height: 0.8, phase: 0 },
    { id: 1, baseAngle: Math.PI * 0.85, radius: 2.4, height: 1.25, phase: Math.PI * 0.33 },
    { id: 2, baseAngle: Math.PI * 1.05, radius: 2.0, height: 1.65, phase: Math.PI * 0.66 },
    // Right Wing Funnels (3 Blades)
    { id: 3, baseAngle: Math.PI * 0.35, radius: 2.1, height: 0.8, phase: Math.PI * 0.5 },
    { id: 4, baseAngle: Math.PI * 0.15, radius: 2.4, height: 1.25, phase: Math.PI * 0.83 },
    { id: 5, baseAngle: -Math.PI * 0.05, radius: 2.0, height: 1.65, phase: Math.PI * 1.16 },
  ];

  funnelConfigs.forEach((cfg) => {
    const funnelGroup = new THREE.Group();
    funnelGroup.position.set(
      Math.cos(cfg.baseAngle) * cfg.radius,
      cfg.height,
      Math.sin(cfg.baseAngle) * cfg.radius - 0.4
    );
    hullGroup.add(funnelGroup);
    floatingFunnels.push({ group: funnelGroup, baseAngle: cfg.baseAngle, radius: cfg.radius, height: cfg.height, phase: cfg.phase });

    // Porcelain White Aerodynamic Blade Body
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0.85);        // Sharp Blade Tip
    bladeShape.lineTo(0.16, 0.2);
    bladeShape.lineTo(0.22, -0.65);    // Base Flange
    bladeShape.lineTo(-0.22, -0.65);
    bladeShape.lineTo(-0.16, 0.2);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, { depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 });
    bladeGeo.rotateZ(Math.PI);
    addPart(funnelGroup, bladeGeo, matPorcelainWhite, true);

    // Imperial Gold Central Spine
    const bladeSpine = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.2, 0.16), matImperialGold);
    bladeSpine.position.set(0, 0, 0.06);
    funnelGroup.add(bladeSpine);

    // Glowing Turquoise Blade Rail
    const bladeGlow = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.95, 0.18), matTurquoisePlasma);
    bladeGlow.position.set(0, 0, 0.06);
    funnelGroup.add(bladeGlow);
  });

  // ==========================================
  // 6. TWIN HOLY PARTICLE BEAM LANCES (Z = +3.6M)
  // ==========================================
  const lanceLength = 3.2;
  [-0.95, 0.95].forEach((lx) => {
    const lanceGroup = new THREE.Group();
    lanceGroup.position.set(lx, 0.35, 0.4);
    hullGroup.add(lanceGroup);

    // Heavy Gold Breech Pivot Housing
    const breechGeo = new THREE.BoxGeometry(0.32, 0.32, 0.85);
    breechGeo.translate(0, 0, 0.35);
    addPart(lanceGroup, breechGeo, matImperialGold, true);

    // Fluted Porcelain White Lance Barrel
    const barrelGeo = new THREE.CylinderGeometry(0.09, 0.11, lanceLength, 10);
    barrelGeo.rotateX(Math.PI / 2);
    barrelGeo.translate(0, 0, lanceLength * 0.5 + 0.6);
    addPart(lanceGroup, barrelGeo, matPorcelainWhite, true);

    // Glowing Turquoise Energy Channel Rails
    [-0.1, 0.1].forEach((ry) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, lanceLength - 0.4), matTurquoisePlasma);
      rail.position.set(0, ry, lanceLength * 0.5 + 0.6);
      lanceGroup.add(rail);
    });

    // 3 Gold Halo Stator Rings along the Barrel
    [1.3, 2.1, 2.9].forEach((ringZ) => {
      const stator = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.025, 6, 16), matImperialGold);
      stator.position.set(0, 0, ringZ);
      lanceGroup.add(stator);

      const statorGlow = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.012, 6, 16), matTurquoisePlasma);
      statorGlow.position.set(0, 0, ringZ);
      lanceGroup.add(statorGlow);
    });

    // Platinum Lance Tip Emitter
    const tipGeo = new THREE.ConeGeometry(0.08, 0.6, 6);
    tipGeo.rotateX(-Math.PI / 2);
    tipGeo.translate(0, 0, lanceLength + 0.85);
    addPart(lanceGroup, tipGeo, matPlatinumChrome, true);
  });

  // ==========================================
  // 7. QUAD MAG-LEV WING REPULSORS & THRUSTERS
  // ==========================================
  const repulsorConfigs = [
    { x: -1.35, z: 0.9, yaw: -Math.PI / 6 },
    { x: 1.35, z: 0.9, yaw: Math.PI / 6 },
    { x: -1.45, z: -0.7, yaw: -Math.PI * 0.65 },
    { x: 1.45, z: -0.7, yaw: Math.PI * 0.65 },
  ];

  repulsorConfigs.forEach((rc) => {
    const repGroup = new THREE.Group();
    repGroup.position.set(rc.x, -0.15, rc.z);
    repGroup.rotation.y = rc.yaw;
    hullGroup.add(repGroup);

    // Gold Repulsor Pylon
    const pylonGeo = new THREE.BoxGeometry(0.24, 0.22, 0.65);
    addPart(repGroup, pylonGeo, matImperialGold, true);

    // Radiant Turquoise Repulsor Pad
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.08, 12), matPlasmaPad);
    pad.position.set(0, -0.12, 0);
    repGroup.add(pad);
  });

  // ==========================================
  // 8. ANIMATION TICK & SERAPHIC FLIGHT DYNAMICS
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Divine Hover Floating Undulation
    const hoverBob = Math.sin(time * 2.8) * 0.035;
    const hoverRoll = Math.cos(time * 1.8) * 0.015;
    const hoverPitch = Math.sin(time * 2.1) * 0.012;
    hoverRig.position.y = 0.65 + hoverBob;
    hoverRig.rotation.z = hoverRoll;
    hoverRig.rotation.x = hoverPitch;

    // Celestial Halo Ring Rotation & Levitation
    haloGroup.rotation.y = time * 1.2 * currentFlux;
    haloGroup.position.y = 1.45 + Math.sin(time * 3.5) * 0.04;

    // 6 Floating Blade Funnels Dynamic Wing Undulation & Breathing Arc
    floatingFunnels.forEach((funnel, index) => {
      const breath = Math.sin(time * 3.0 + funnel.phase) * 0.12;
      const sway = Math.cos(time * 2.2 + funnel.phase) * 0.08;
      const angle = funnel.baseAngle + sway * 0.05;
      const r = funnel.radius + breath * 0.15;

      funnel.group.position.x = Math.cos(angle) * r;
      funnel.group.position.y = funnel.height + Math.sin(time * 2.5 + funnel.phase) * 0.08;
      funnel.group.position.z = Math.sin(angle) * r - 0.4;

      // Funnels bank gracefully toward the horizon
      funnel.group.rotation.z = Math.sin(time * 2.8 + funnel.phase) * 0.15 + (index < 3 ? -0.2 : 0.2);
      funnel.group.rotation.x = 0.25 + Math.cos(time * 2.2 + funnel.phase) * 0.1;
    });

    // Core & Plasma Emitter Breathing Pulse
    const pulse = 1.0 + Math.sin(time * 4.2) * 0.25 * currentFlux;
    matAquamarineCore.emissiveIntensity = 4.8 * pulse;
    coreLight.intensity = 4.8 * pulse;

    matTurquoisePlasma.emissiveIntensity = 4.8 + Math.sin(time * 6.0) * 0.8 * currentFlux;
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
