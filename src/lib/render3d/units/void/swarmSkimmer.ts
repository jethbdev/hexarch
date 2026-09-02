import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface VoidSwarmModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 11. Swarm (Void Faction) - Brood-Scarab Hive Host Carrier (Master Insectoid Overhaul)
 * DISTINCTIVE SILHOUETTE: Heavy Armored Scarab Beetle Carrier with Split Carapace & Orbiting Micro-Drones.
 * 100% INSECTOID PREDATOR DNA (Zero Propeller/Toy drone parts):
 * - Heavy domed scarab beetle carapace shell mechanically split open to reveal the glowing hive well
 * - Central incubator crucible cradling the solid polished translucent amethyst diamond core
 * - 4 autonomous razor-winged micro-scarab drones actively orbiting the mothership in 3D paths
 * - Frontal armored scarab horn with chrome ramming fangs and dual side pincer mandibles
 * - Ventral multi-pad Mag-Lev repulsor skids with violent amethyst plasma cushions
 */
export function buildVoidSwarmSkimmer(): VoidSwarmModelInstance {
  const root = new THREE.Group();
  root.name = 'void_swarm_brood_scarab_carrier';
  const materials: THREE.Material[] = [];
  const orbitingDrones: THREE.Group[] = [];

  // ==========================================
  // 1. PALETTE & MATERIALS (Anime Cel Shaded & High Specular)
  // ==========================================
  const matDarkSlate = createAnimeCelMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.45 });
  materials.push(matDarkSlate);

  const matRoyalViolet = createAnimeCelMaterial({ color: 0x8b5cf6, roughness: 0.22, metalness: 0.28 });
  materials.push(matRoyalViolet);

  const matBurnishedSteel = createAnimeCelMaterial({ color: 0x475569, roughness: 0.18, metalness: 0.85 });
  materials.push(matBurnishedSteel);

  const matChrome = createAnimeCelMaterial({ color: 0xd1d5db, roughness: 0.08, metalness: 0.95 });
  materials.push(matChrome);

  // Anodized Indigo Steel / Violet Titanium (#6D28D9)
  const matBronze = createAnimeCelMaterial({ color: 0x6d28d9, roughness: 0.22, metalness: 0.85 });
  materials.push(matBronze);

  // Glowing Electric Magenta Incubator Pathways (#E879F9)
  const matElectricMagenta = new THREE.MeshStandardMaterial({
    color: 0xe879f9,
    emissive: 0xe879f9,
    emissiveIntensity: 4.0,
    roughness: 0.2,
    metalness: 0.1,
  });
  materials.push(matElectricMagenta);

  // Violent Amethyst Plasma Thruster & Levitation Material (#C084FC)
  const matAmethystPlasma = new THREE.MeshStandardMaterial({
    color: 0xc084fc,
    emissive: 0x9333ea,
    emissiveIntensity: 4.2,
    roughness: 0.1,
    transparent: true,
    opacity: 0.88,
  });
  materials.push(matAmethystPlasma);

  // Solid Polished Amethyst Diamond Singularity Crystal Prism (#C084FC)
  const matAmethystCore = new THREE.MeshPhysicalMaterial({
    color: 0xc084fc,
    emissive: 0x9333ea,
    emissiveIntensity: 4.5,
    roughness: 0.04,
    metalness: 0.1,
    transmission: 0.65,
    thickness: 1.2,
    ior: 1.88,
    transparent: true,
    opacity: 0.95,
  });
  materials.push(matAmethystCore);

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

  // Hover Rig Group (elevated 0.52m for heavy mothership hover)
  const hoverRig = new THREE.Group();
  hoverRig.position.y = 0.52;
  root.add(hoverRig);

  // ==========================================
  // 2. MAIN SCARAB CHASSIS & FRONTAL HORN
  // ==========================================
  const carrierGroup = new THREE.Group();
  hoverRig.add(carrierGroup);

  // Base Scarab Thorax Hull (Broad rounded beetle form)
  const baseShape = new THREE.Shape();
  baseShape.moveTo(0, 1.8);             // Head Glacis
  baseShape.lineTo(1.4, 1.1);           // Shoulder Flare Right
  baseShape.lineTo(1.6, -0.6);          // Mid Carapace Right
  baseShape.lineTo(0.9, -1.8);          // Rear Carapace Right
  baseShape.lineTo(-0.9, -1.8);         // Rear Carapace Left
  baseShape.lineTo(-1.6, -0.6);         // Mid Carapace Left
  baseShape.lineTo(-1.4, 1.1);          // Shoulder Flare Left
  baseShape.closePath();

  const baseGeo = new THREE.ExtrudeGeometry(baseShape, { depth: 0.45, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06 });
  baseGeo.center();
  baseGeo.rotateX(-Math.PI / 2);
  baseGeo.translate(0, 0.12, 0);
  addPart(carrierGroup, baseGeo, matDarkSlate, true);

  // Heavy Frontal Scarab Horn (z = +3.2m)
  const hornShape = new THREE.Shape();
  hornShape.moveTo(0, 0);
  hornShape.lineTo(0.35, 0.8);
  hornShape.lineTo(0.12, 2.2);          // Horn Apex
  hornShape.lineTo(-0.12, 2.2);
  hornShape.lineTo(-0.35, 0.8);
  hornShape.closePath();

  const hornGeo = new THREE.ExtrudeGeometry(hornShape, { depth: 0.22, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 });
  hornGeo.center();
  hornGeo.rotateX(-Math.PI / 2.3);
  hornGeo.translate(0, 0.38, 2.1);
  addPart(carrierGroup, hornGeo, matBurnishedSteel, true);

  const hornTip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.65, 4), matChrome);
  hornTip.rotateX(Math.PI / 2.3);
  hornTip.position.set(0, 0.58, 2.9);
  carrierGroup.add(hornTip);

  // Dual Side Pincer Mandibles
  [-1.0, 1.0].forEach((mandX) => {
    const mand = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.85, 4), matChrome);
    mand.rotateX(Math.PI / 2);
    mand.rotateY(mandX > 0 ? -0.4 : 0.4);
    mand.position.set(mandX * 1.1, 0.15, 2.1);
    carrierGroup.add(mand);
  });

  // ==========================================
  // 3. SPLIT DORSAL SHELL & HIVE INCUBATOR WELL
  // ==========================================
  // Left & Right Split Wing-Cover Shells (Elytra)
  [-1.0, 1.0].forEach((elytraX) => {
    const elytraShape = new THREE.Shape();
    elytraShape.moveTo(0, 1.0);
    elytraShape.lineTo(elytraX > 0 ? 0.95 : -0.95, 0.6);
    elytraShape.lineTo(elytraX > 0 ? 1.05 : -1.05, -1.2);
    elytraShape.lineTo(0, -1.5);
    elytraShape.closePath();

    const elytraGeo = new THREE.ExtrudeGeometry(elytraShape, { depth: 0.18, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 });
    elytraGeo.center();
    elytraGeo.rotateX(-Math.PI / 2);
    elytraGeo.rotateZ(elytraX > 0 ? -0.22 : 0.22); // Split open angle
    elytraGeo.translate(elytraX * 0.72, 0.48, -0.2);
    addPart(carrierGroup, elytraGeo, matRoyalViolet, true);

    // Glowing Bronze Ribbing along Elytra Edge
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 2.2), matBronze);
    rib.rotation.z = elytraX > 0 ? -0.22 : 0.22;
    rib.position.set(elytraX * 1.15, 0.45, -0.2);
    carrierGroup.add(rib);
  });

  // Central Hive Incubator Well & Core
  const hiveWellGeo = new THREE.CylinderGeometry(0.68, 0.58, 0.32, 8);
  hiveWellGeo.translate(0, 0.32, -0.1);
  addPart(carrierGroup, hiveWellGeo, matBurnishedSteel, true);

  // 4 Hive Deployment Tubes
  for (let t = 0; t < 4; t++) {
    const angle = (t / 4) * Math.PI * 2;
    const tx = Math.cos(angle) * 0.52;
    const tz = Math.sin(angle) * 0.52 - 0.1;

    const tube = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.03, 6, 12), matElectricMagenta);
    tube.position.set(tx, 0.42, tz);
    tube.rotation.x = Math.PI / 2;
    carrierGroup.add(tube);
  }

  // Solid Polished Amethyst Diamond Singularity Crystal Prism (NO WIREFRAME CAGE)
  const crystalGeo = new THREE.OctahedronGeometry(0.35, 0);
  crystalGeo.scale(0.8, 1.35, 0.32);
  const crystalMesh = new THREE.Mesh(crystalGeo, matAmethystCore);
  crystalMesh.position.set(0, 0.48, -0.1);
  carrierGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0xc084fc, 4.5, 5.5);
  coreLight.position.set(0, 0.72, -0.1);
  carrierGroup.add(coreLight);

  // ==========================================
  // 4. VENTRAL MAG-LEV REPULSOR PADS
  // ==========================================
  [-1.1, 1.1].forEach((padX) => {
    const padGeo = new THREE.BoxGeometry(0.32, 0.12, 2.8);
    padGeo.translate(padX, -0.18, -0.1);
    addPart(carrierGroup, padGeo, matBurnishedSteel, true);

    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 2.6), matAmethystPlasma);
    pad.position.set(padX, -0.26, -0.1);
    carrierGroup.add(pad);
  });

  // ==========================================
  // 5. 4 AUTONOMOUS ORBITING MICRO-SCARAB DRONES
  // ==========================================
  for (let d = 0; d < 4; d++) {
    const droneGroup = new THREE.Group();
    root.add(droneGroup);
    orbitingDrones.push(droneGroup);

    // Micro-Scarab Body
    const bodyGeo = new THREE.ConeGeometry(0.08, 0.32, 4);
    bodyGeo.rotateX(Math.PI / 2);
    addPart(droneGroup, bodyGeo, matRoyalViolet, true);

    // Razor Wings
    [-1.0, 1.0].forEach((wx) => {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.12), matChrome);
      wing.position.set(wx * 0.14, 0.02, 0);
      droneGroup.add(wing);
    });

    // Glowing Micro-Singularity Core
    const microCore = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), matElectricMagenta);
    microCore.position.set(0, 0.03, 0);
    droneGroup.add(microCore);
  }

  // ==========================================
  // 6. ANIMATION TICK & BROOD-SCARAB HIVE FLIGHT
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Heavy carrier hovering motion
    const hoverBob = Math.sin(time * 2.8) * 0.03;
    const hoverRoll = Math.cos(time * 2.0) * 0.018;
    const hoverPitch = Math.sin(time * 1.5) * 0.015;
    hoverRig.position.y = 0.52 + hoverBob;
    hoverRig.rotation.z = hoverRoll;
    hoverRig.rotation.x = hoverPitch;

    // 4 Orbiting Micro-Scarab Drones on 3D Elliptical Flight Paths
    orbitingDrones.forEach((drone, idx) => {
      const orbitSpeed = 1.8 * currentFlux;
      const orbitAngle = time * orbitSpeed + (idx / 4) * Math.PI * 2;
      const radiusX = 2.4 + Math.sin(time * 1.2 + idx) * 0.3;
      const radiusZ = 2.2 + Math.cos(time * 1.2 + idx) * 0.3;

      drone.position.x = Math.cos(orbitAngle) * radiusX;
      drone.position.z = Math.sin(orbitAngle) * radiusZ;
      drone.position.y = 0.52 + Math.sin(time * 3.5 + idx * 1.5) * 0.35;

      // Face velocity direction
      drone.rotation.y = -orbitAngle + Math.PI / 2;
      drone.rotation.z = Math.sin(time * 4.0 + idx) * 0.2;
    });

    // Singularity Core, Hive Well & Plasma Breathing Pulse
    const pulse = 1.0 + Math.sin(time * 4.2) * 0.28 * currentFlux;
    matAmethystCore.emissiveIntensity = 4.5 * pulse;
    coreLight.intensity = 4.5 * pulse;

    matElectricMagenta.emissiveIntensity = 4.0 + Math.sin(time * 6.5) * 0.9 * currentFlux;
    matAmethystPlasma.emissiveIntensity = 4.2 + Math.cos(time * 3.8) * 0.8 * currentFlux;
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

