import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../../utils/animeCelShader';

export interface ShadowArchonModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * ⚡ SHADOW ARCHON (Void Dominion Flagship Skin)
 * PRESTIGE ANIME ASPIRANT MECHA: Predatory Cybernetic Shadow Overlord with 4 Spiked Scythe Wings & Crimson Rail Spine.
 * 
 * DESIGN HIGHLIGHTS:
 * - Matte Carbon-Fiber Slate Hull (#0B0F19) with Iridescent Midnight Violet Accents (#4C1D95)
 * - Hyper-Flux Neon Crimson Plasma Conduits & Rail Sockets (#FF1E56, emissive 5.0)
 * - 4 Aerodynamic Spiked Mantis/Scorpion Razor Scythe Wings swept forward in a hunting stance
 * - Overarching Spine-Mounted Crimson Rail Cannon with 4 high-voltage magnetic induction stators
 * - Tri-Horned Demonic Archon Visor with horizontal glowing crimson ocular slit
 * - Solid Polished Blood-Amethyst Gravity Singularity Core (IOR 1.95, emissive 5.2)
 * - 4 Articulated Heavy Quad-Raptor Leg Talons with crimson plasma pads
 */
export function buildShadowArchon(): ShadowArchonModelInstance {
  const root = new THREE.Group();
  root.name = 'void_shadow_archon_flagship';
  const materials: THREE.Material[] = [];
  const scytheWings: { group: THREE.Group; baseYaw: number; basePitch: number; phase: number }[] = [];
  const raptorLegs: { group: THREE.Group; phase: number; baseYaw: number }[] = [];

  // ==========================================
  // 1. PALETTE & MATERIALS (Anime Cel Shaded & High Specular)
  // ==========================================
  // Matte Carbon-Fiber Slate Armor (#0B0F19)
  const matCarbonSlate = createAnimeCelMaterial({ color: 0x0b0f19, roughness: 0.42, metalness: 0.7 });
  materials.push(matCarbonSlate);

  // Iridescent Midnight Violet Chitin (#4C1D95 / #581C87)
  const matMidnightViolet = createAnimeCelMaterial({ color: 0x4c1d95, roughness: 0.2, metalness: 0.45 });
  materials.push(matMidnightViolet);

  // Smoked Gunmetal Titanium Chrome (#334155 / #94A3B8)
  const matGunmetalChrome = createAnimeCelMaterial({ color: 0x94a3b8, roughness: 0.08, metalness: 0.95 });
  materials.push(matGunmetalChrome);

  // Polished Chrome Razor Edge
  const matChrome = createAnimeCelMaterial({ color: 0xd1d5db, roughness: 0.06, metalness: 0.98 });
  materials.push(matChrome);

  // Hyper-Flux Neon Crimson Plasma (#FF1E56)
  const matNeonCrimson = new THREE.MeshStandardMaterial({
    color: 0xff1e56,
    emissive: 0xff1e56,
    emissiveIntensity: 5.0,
    roughness: 0.15,
    metalness: 0.1,
  });
  materials.push(matNeonCrimson);

  // Translucent Crimson Repulsor Cushion Pad
  const matCrimsonPlasmaPad = new THREE.MeshStandardMaterial({
    color: 0xff1e56,
    emissive: 0xe11d48,
    emissiveIntensity: 4.5,
    roughness: 0.08,
    transparent: true,
    opacity: 0.88,
  });
  materials.push(matCrimsonPlasmaPad);

  // Solid Polished Blood-Amethyst Gravity Singularity Core (#E11D48 / #C026D3)
  const matBloodAmethystCore = new THREE.MeshPhysicalMaterial({
    color: 0xe11d48,
    emissive: 0x9f1239,
    emissiveIntensity: 5.2,
    roughness: 0.02,
    metalness: 0.1,
    transmission: 0.68,
    thickness: 1.4,
    ior: 1.95,
    transparent: true,
    opacity: 0.96,
  });
  materials.push(matBloodAmethystCore);

  const addPart = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, addOutline = true) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    if (addOutline) {
      const outline = createOutlineMesh(geometry, 0.02, 0x070104);
      mesh.add(outline);
    }
    return mesh;
  };

  // Hover Rig Group (elevated 0.58m for predatory hunting stance)
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.58;
  root.add(hoverRig);

  // ==========================================
  // 2. THORACIC CHASSIS & PREDATORY ARCHON HULL
  // ==========================================
  const hullGroup = new THREE.Group();
  hoverRig.add(hullGroup);

  // Low-Slung Spiked Carapace Hull (Matte Carbon-Fiber Slate)
  const hullShape = new THREE.Shape();
  hullShape.moveTo(0, 2.2);                                    // Forward Prow Beak (+Z)
  hullShape.lineTo(1.15, 1.4);                                 // Right Front Shoulder
  hullShape.lineTo(1.6, 0.2);                                  // Right Mid Flank
  hullShape.lineTo(1.35, -1.3);                                // Right Rear Hip
  hullShape.lineTo(0.45, -1.9);                                // Tail Socket Right
  hullShape.lineTo(-0.45, -1.9);                               // Tail Socket Left
  hullShape.lineTo(-1.35, -1.3);                               // Left Rear Hip
  hullShape.lineTo(-1.6, 0.2);                                 // Left Mid Flank
  hullShape.lineTo(-1.15, 1.4);                                // Left Front Shoulder
  hullShape.closePath();

  const hullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.6, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 });
  hullGeo.rotateX(-Math.PI / 2);
  addPart(hullGroup, hullGeo, matCarbonSlate, true);

  // Dorsal Midnight Violet Armored Spine Case
  const crestShape = new THREE.Shape();
  crestShape.moveTo(0, 1.85);
  crestShape.lineTo(0.75, 1.0);
  crestShape.lineTo(0.9, -0.8);
  crestShape.lineTo(0.35, -1.5);
  crestShape.lineTo(-0.35, -1.5);
  crestShape.lineTo(-0.9, -0.8);
  crestShape.lineTo(-0.75, 1.0);
  crestShape.closePath();

  const crestGeo = new THREE.ExtrudeGeometry(crestShape, { depth: 0.35, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 });
  crestGeo.rotateX(-Math.PI / 2);
  crestGeo.translate(0, 0.38, 0);
  addPart(hullGroup, crestGeo, matMidnightViolet, true);

  // Glowing Crimson Conduit Ribs along Flanks
  [-1.0, 1.0].forEach((sideX) => {
    for (let r = 0; r < 4; r++) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, 0.28), matNeonCrimson);
      rib.position.set(sideX * (1.1 + r * 0.1), 0.28, 0.8 - r * 0.55);
      rib.rotation.y = sideX > 0 ? -0.3 : 0.3;
      hullGroup.add(rib);
    }
  });

  // ==========================================
  // 3. TRI-HORNED DEMONIC ARCHON VISOR MASK
  // ==========================================
  const visorGroup = new THREE.Group();
  visorGroup.position.set(0, 0.55, 1.6);
  hullGroup.add(visorGroup);

  // Skull Helm Mantlet
  const helmGeo = new THREE.BoxGeometry(0.85, 0.42, 0.75);
  addPart(visorGroup, helmGeo, matCarbonSlate, true);

  // Triple Horn Crest
  // Central Horn
  const centerHorn = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.75, 4), matGunmetalChrome);
  centerHorn.rotation.x = Math.PI / 3.5;
  centerHorn.position.set(0, 0.35, 0.2);
  visorGroup.add(centerHorn);

  // Left & Right Swept Horns
  [-0.32, 0.32].forEach((hx) => {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.65, 4), matGunmetalChrome);
    horn.rotation.x = Math.PI / 3.8;
    horn.rotation.z = hx > 0 ? -Math.PI / 6 : Math.PI / 6;
    horn.position.set(hx, 0.3, 0.1);
    visorGroup.add(horn);
  });

  // Horizontal Glowing Neon Crimson Ocular Visor Slit
  const visorSlit = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.08, 0.1), matNeonCrimson);
  visorSlit.position.set(0, 0.05, 0.38);
  visorGroup.add(visorSlit);

  // ==========================================
  // 4. BLOOD-AMETHYST SINGULARITY CRUCIBLE REACTOR
  // ==========================================
  const reactorGroup = new THREE.Group();
  reactorGroup.position.set(0, 0.75, 0.15);
  hullGroup.add(reactorGroup);

  // Gunmetal Magnetic Crucible Basin
  const crucibleBasin = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 0.24, 8), matGunmetalChrome);
  reactorGroup.add(crucibleBasin);

  // 4 Spiked Chrome Containment Claws
  for (let c = 0; c < 4; c++) {
    const cAngle = (c / 4) * Math.PI * 2;
    const claw = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.22, 0.32), matChrome);
    claw.position.set(Math.cos(cAngle) * 0.58, 0.12, Math.sin(cAngle) * 0.58);
    claw.rotation.y = -cAngle;
    claw.rotation.x = 0.25;
    reactorGroup.add(claw);
  }

  // Solid Polished Blood-Amethyst Gravity Singularity Diamond
  const crystalGeo = new THREE.OctahedronGeometry(0.48, 0);
  crystalGeo.scale(0.85, 1.35, 0.85);
  const crystalMesh = new THREE.Mesh(crystalGeo, matBloodAmethystCore);
  crystalMesh.position.y = 0.25;
  reactorGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0xff1e56, 5.2, 8.5);
  coreLight.position.y = 0.55;
  reactorGroup.add(coreLight);

  // ==========================================
  // 5. 4 AERODYNAMIC SPIKED MANTIS SCYTHE WINGS
  // ==========================================
  const wingConfigs = [
    // Left Flank (2 Wings)
    { id: 0, x: -1.35, z: 0.5, baseYaw: -Math.PI / 4, basePitch: Math.PI / 6, scale: 1.2, phase: 0 },
    { id: 1, x: -1.45, z: -0.5, baseYaw: -Math.PI * 0.6, basePitch: Math.PI / 8, scale: 1.0, phase: Math.PI * 0.5 },
    // Right Flank (2 Wings)
    { id: 2, x: 1.35, z: 0.5, baseYaw: Math.PI / 4, basePitch: Math.PI / 6, scale: 1.2, phase: Math.PI * 0.25 },
    { id: 3, x: 1.45, z: -0.5, baseYaw: Math.PI * 0.6, basePitch: Math.PI / 8, scale: 1.0, phase: Math.PI * 0.75 },
  ];

  wingConfigs.forEach((wc) => {
    const wingBase = new THREE.Group();
    wingBase.position.set(wc.x, 0.35, wc.z);
    wingBase.rotation.y = wc.baseYaw;
    wingBase.rotation.x = wc.basePitch;
    hullGroup.add(wingBase);
    scytheWings.push({ group: wingBase, baseYaw: wc.baseYaw, basePitch: wc.basePitch, phase: wc.phase });

    // Armored Ball Shoulder Joint
    const joint = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), matGunmetalChrome);
    wingBase.add(joint);

    // Carbon Wing Spar
    const sparLength = 1.4 * wc.scale;
    const sparGeo = new THREE.BoxGeometry(0.16, 0.16, sparLength);
    sparGeo.translate(0, 0, sparLength * 0.5);
    addPart(wingBase, sparGeo, matCarbonSlate, true);

    // Chrome Razor Scythe Blade
    const scytheShape = new THREE.Shape();
    scytheShape.moveTo(0, 0);
    scytheShape.quadraticCurveTo(0.4, 0.8, 0.1, 1.8 * wc.scale);
    scytheShape.lineTo(0.02, 1.8 * wc.scale);
    scytheShape.quadraticCurveTo(0.15, 0.8, 0, 0);
    scytheShape.closePath();

    const scytheGeo = new THREE.ExtrudeGeometry(scytheShape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 });
    scytheGeo.rotateX(Math.PI / 2);
    scytheGeo.translate(0, 0.08, sparLength * 0.4);
    addPart(wingBase, scytheGeo, matChrome, true);

    // Glowing Neon Crimson Energy Edge on Scythe
    const edgeGeo = new THREE.BoxGeometry(0.04, 0.08, sparLength * 0.9);
    edgeGeo.translate(0.12, 0.04, sparLength * 0.5);
    const edgeMesh = new THREE.Mesh(edgeGeo, matNeonCrimson);
    wingBase.add(edgeMesh);
  });

  // ==========================================
  // 6. OVERARCHING SPINE-MOUNTED CRIMSON RAIL CANNON
  // ==========================================
  const cannonGroup = new THREE.Group();
  cannonGroup.position.set(0, 0.85, -0.6);
  hullGroup.add(cannonGroup);

  // Heavy Breech Elevator Base
  const breechGeo = new THREE.BoxGeometry(0.42, 0.38, 1.1);
  breechGeo.translate(0, 0, 0.2);
  addPart(cannonGroup, breechGeo, matCarbonSlate, true);

  // Long Forward-Reaching Rail Cannon Barrel (z = +3.6m)
  const barrelLength = 3.6;
  const barrelGeo = new THREE.CylinderGeometry(0.11, 0.14, barrelLength, 10);
  barrelGeo.rotateX(Math.PI / 2);
  barrelGeo.translate(0, 0, barrelLength * 0.5 + 0.6);
  addPart(cannonGroup, barrelGeo, matMidnightViolet, true);

  // Glowing Crimson Longitudinal Induction Rails
  [-0.12, 0.12].forEach((ry) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, barrelLength - 0.4), matNeonCrimson);
    rail.position.set(0, ry, barrelLength * 0.5 + 0.6);
    cannonGroup.add(rail);
  });

  // 4 Crimson Magnetic Stator Induction Rings
  [1.3, 2.0, 2.7, 3.4].forEach((rz) => {
    const stator = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.035, 6, 16), matGunmetalChrome);
    stator.position.set(0, 0, rz);
    cannonGroup.add(stator);

    const glowStator = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.015, 6, 16), matNeonCrimson);
    glowStator.position.set(0, 0, rz);
    cannonGroup.add(glowStator);
  });

  // Heavy Quad-Ported Chrome Muzzle Compensator
  const muzzleGeo = new THREE.BoxGeometry(0.32, 0.32, 0.55);
  muzzleGeo.translate(0, 0, barrelLength + 0.85);
  addPart(cannonGroup, muzzleGeo, matChrome, true);

  // ==========================================
  // 7. 4 ARMORED QUAD-RAPTOR LEG TALONS
  // ==========================================
  const legConfigs = [
    { side: -1, x: -1.2, z: 0.9, yaw: -Math.PI / 4.5, phase: 0 },
    { side: -1, x: -1.35, z: -0.9, yaw: -Math.PI * 0.75, phase: Math.PI },
    { side: 1, x: 1.2, z: 0.9, yaw: Math.PI / 4.5, phase: Math.PI },
    { side: 1, x: 1.35, z: -0.9, yaw: Math.PI * 0.75, phase: 0 },
  ];

  legConfigs.forEach((lc) => {
    const legBase = new THREE.Group();
    legBase.position.set(lc.x, 0, lc.z);
    legBase.rotation.y = lc.yaw;
    hullGroup.add(legBase);
    raptorLegs.push({ group: legBase, phase: lc.phase, baseYaw: lc.yaw });

    // Armored Coxa Hip Socket
    const hip = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), matGunmetalChrome);
    legBase.add(hip);

    // Femur Arm
    const femurLength = 0.85;
    const femurGroup = new THREE.Group();
    femurGroup.rotation.x = Math.PI / 5.2;
    legBase.add(femurGroup);

    const femurGeo = new THREE.BoxGeometry(0.18, 0.18, femurLength);
    femurGeo.translate(0, 0, femurLength * 0.5);
    addPart(femurGroup, femurGeo, matCarbonSlate, true);

    // Knee Knuckle
    const knee = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.2, 10), matGunmetalChrome);
    knee.rotation.z = Math.PI / 2;
    knee.position.set(0, 0, femurLength);
    femurGroup.add(knee);

    // Tibia Segment
    const tibiaLength = 0.95;
    const tibiaGroup = new THREE.Group();
    tibiaGroup.position.set(0, 0, femurLength);
    tibiaGroup.rotation.x = Math.PI / 2.1;
    femurGroup.add(tibiaGroup);

    const tibiaGeo = new THREE.BoxGeometry(0.14, 0.14, tibiaLength);
    tibiaGeo.translate(0, 0, tibiaLength * 0.5);
    addPart(tibiaGroup, tibiaGeo, matMidnightViolet, true);

    // Chrome Raptor Talon Claws
    [-0.04, 0.04].forEach((tx) => {
      const talonGeo = new THREE.ConeGeometry(0.04, 0.35, 4);
      talonGeo.rotateX(Math.PI / 2);
      talonGeo.rotateZ(tx > 0 ? -Math.PI / 8 : Math.PI / 8);
      talonGeo.translate(tx, 0, tibiaLength + 0.14);
      addPart(tibiaGroup, talonGeo, matChrome, true);
    });

    // Crimson Plasma Levitation Cushion
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.05, 0.38), matCrimsonPlasmaPad);
    pad.position.set(0, -0.06, tibiaLength + 0.1);
    tibiaGroup.add(pad);
  });

  // ==========================================
  // 8. ANIMATION TICK & PREDATORY HUNTING GAIT
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Low-Slung Predator Hover Bob
    const hoverBob = Math.sin(time * 3.4) * 0.03;
    const hoverRoll = Math.cos(time * 2.4) * 0.015;
    const hoverPitch = Math.sin(time * 2.0) * 0.018;
    hoverRig.position.y = 0.58 + hoverBob;
    hoverRig.rotation.z = hoverRoll;
    hoverRig.rotation.x = hoverPitch;

    // 4 Spiked Scythe Wings Hunting Flex & Flurry
    scytheWings.forEach((wing) => {
      const flex = Math.sin(time * 3.8 + wing.phase) * 0.14;
      const flutter = Math.cos(time * 4.5 + wing.phase) * 0.08;
      wing.group.rotation.y = wing.baseYaw + flex;
      wing.group.rotation.x = wing.basePitch + flutter;
    });

    // Rhythmic Quad Leg Gait
    const gaitSpeed = 4.2 * currentFlux;
    raptorLegs.forEach((leg) => {
      const legStride = Math.sin(time * gaitSpeed + leg.phase) * 0.08;
      const legLift = Math.max(0, Math.cos(time * gaitSpeed + leg.phase)) * 0.04;
      leg.group.rotation.y = leg.baseYaw + legStride;
      leg.group.position.y = legLift;
    });

    // Overarching Cannon Tracking Micro-Adjustment
    cannonGroup.rotation.y = Math.sin(time * 0.8) * 0.04;
    cannonGroup.rotation.x = Math.cos(time * 1.2) * 0.03;

    // Blood-Amethyst Core & Neon Crimson Plasma Breathing Pulse
    const pulse = 1.0 + Math.sin(time * 4.8) * 0.28 * currentFlux;
    matBloodAmethystCore.emissiveIntensity = 5.2 * pulse;
    coreLight.intensity = 5.2 * pulse;

    matNeonCrimson.emissiveIntensity = 5.0 + Math.sin(time * 7.5) * 1.0 * currentFlux;
    matCrimsonPlasmaPad.emissiveIntensity = 4.5 + Math.cos(time * 4.2) * 0.8 * currentFlux;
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
