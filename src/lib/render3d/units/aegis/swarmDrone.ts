import * as THREE from 'three';
import { createAnimeCelMaterial, createOutlineMesh } from '../../utils/animeCelShader';

export interface SwarmModelInstance {
  root: THREE.Group;
  materials: THREE.Material[];
  update: (time: number, delta: number) => void;
  setEnergyFlux: (flux: number) => void;
}

/**
 * 11. Swarm (Aegis Faction) - Aerodyne Hive-Prism Carrier Hub (Master AAA Redesign)
 * DISTINCTIVE SILHOUETTE: Hexagonal Aerodyne Drone Carrier Mothership with 4 Autonomous Orbiting Escort Drones.
 * 100% AEGIS AEROSPACE DNA:
 * - Sculpted hexagonal aerodyne carrier hull in Ceramic White, Dark Navy & Titanium Silver
 * - 4 internal magnetic launch bays with glowing laser-cyan launch rails (#00F0FF)
 * - Solid polished translucent cyan diamond singularity crystal prism radiating 4.5 intensity glow
 * - 4 autonomous miniature delta-wing escort fighter drones actively orbiting in 3D combat flight paths
 * - Ventral Mag-Lev levitation ring with cold laser-cyan plasma cushion
 */
export function buildAegisSwarmDrone(): SwarmModelInstance {
  const root = new THREE.Group();
  root.name = 'aegis_swarm_hive_carrier';
  const materials: THREE.Material[] = [];
  const escortDrones: THREE.Group[] = [];

  // ==========================================
  // 1. PALETTE & MATERIALS (Anime Cel Shaded & High Specular)
  // ==========================================
  const matCeramicWhite = createAnimeCelMaterial({ color: 0xffffff, roughness: 0.15, metalness: 0.05 });
  materials.push(matCeramicWhite);

  const matTitaniumSilver = createAnimeCelMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.85 });
  materials.push(matTitaniumSilver);

  const matDarkNavy = createAnimeCelMaterial({ color: 0x0e1522, roughness: 0.45, metalness: 0.3 });
  materials.push(matDarkNavy);

  const matGunmetal = createAnimeCelMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.75 });
  materials.push(matGunmetal);

  const matChrome = createAnimeCelMaterial({ color: 0xd1d5db, roughness: 0.08, metalness: 0.95 });
  materials.push(matChrome);

  // Glowing Laser Cyan Energy Conduits & Launch Rails (#00F0FF / #4DD9FF)
  const matCyanConduit = new THREE.MeshStandardMaterial({
    color: 0x00f0ff,
    emissive: 0x4dd9ff,
    emissiveIntensity: 4.0,
    roughness: 0.2,
    metalness: 0.1,
  });
  materials.push(matCyanConduit);

  // Cold Cyan Plasma Thruster & Levitation Material (#4DD9FF)
  const matCyanPlasma = new THREE.MeshStandardMaterial({
    color: 0x4dd9ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 4.2,
    roughness: 0.1,
    transparent: true,
    opacity: 0.88,
  });
  materials.push(matCyanPlasma);

  // Solid Polished Cyan Diamond Singularity Crystal Prism (#4DD9FF)
  const matDiamondCore = new THREE.MeshPhysicalMaterial({
    color: 0x4dd9ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 4.5,
    roughness: 0.04,
    metalness: 0.1,
    transmission: 0.65,
    thickness: 1.2,
    ior: 1.88,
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
  hoverRig.position.y = 0.5; // Hover 0.5m
  root.add(hoverRig);

  // ==========================================
  // 2. HEXAGONAL AERODYNE MOTHERSHIP HULL
  // ==========================================
  const carrierHull = new THREE.Group();
  hoverRig.add(carrierHull);

  // Lower Dark Navy Foundation Hull
  const baseHullGeo = new THREE.CylinderGeometry(1.4, 1.7, 0.45, 6);
  addPart(carrierHull, baseHullGeo, matDarkNavy, true);

  // Upper Ceramic-White Armor Canopy
  const upperCanopyGeo = new THREE.CylinderGeometry(1.1, 1.45, 0.35, 6);
  upperCanopyGeo.translate(0, 0.35, 0);
  addPart(carrierHull, upperCanopyGeo, matCeramicWhite, true);

  // 4 Perimeter Magnetic Drone Launch Bays (4 Cardinal Points)
  for (let b = 0; b < 4; b++) {
    const angle = (b / 4) * Math.PI * 2;
    const bayGroup = new THREE.Group();
    bayGroup.rotation.y = angle;
    carrierHull.add(bayGroup);

    // Launch Rail Housing
    const bayGeo = new THREE.BoxGeometry(0.35, 0.18, 0.85);
    bayGeo.translate(0, 0.28, 1.3);
    addPart(bayGroup, bayGeo, matTitaniumSilver, true);

    // Glowing Cyan Magnetic Guide Rail
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.75), matCyanConduit);
    rail.position.set(0, 0.38, 1.3);
    bayGroup.add(rail);
  }

  // Ventral Mag-Lev Levitation Ring
  const levRingGeo = new THREE.TorusGeometry(1.1, 0.08, 8, 24);
  levRingGeo.rotateX(Math.PI / 2);
  levRingGeo.translate(0, -0.25, 0);
  addPart(carrierHull, levRingGeo, matTitaniumSilver, true);

  const levPlasma = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.06, 8, 24), matCyanPlasma);
  levPlasma.rotation.x = Math.PI / 2;
  levPlasma.position.set(0, -0.28, 0);
  carrierHull.add(levPlasma);

  // ==========================================
  // 3. CENTRAL DIAMOND SINGULARITY REACTOR
  // ==========================================
  const reactorGroup = new THREE.Group();
  reactorGroup.position.set(0, 0.55, 0);
  carrierHull.add(reactorGroup);

  const collarGeo = new THREE.CylinderGeometry(0.65, 0.8, 0.25, 6);
  addPart(reactorGroup, collarGeo, matTitaniumSilver, true);

  // Solid Polished Cyan Diamond Singularity Crystal Prism (NO WIREFRAME CAGE)
  const crystalGeo = new THREE.OctahedronGeometry(0.38, 0);
  crystalGeo.scale(0.8, 1.35, 0.35);
  const crystalMesh = new THREE.Mesh(crystalGeo, matDiamondCore);
  crystalMesh.position.set(0, 0.25, 0);
  reactorGroup.add(crystalMesh);

  const coreLight = new THREE.PointLight(0x00f0ff, 4.5, 5.5);
  coreLight.position.set(0, 0.45, 0);
  reactorGroup.add(coreLight);

  // ==========================================
  // 4. 4 AUTONOMOUS ORBITING ESCORT FIGHTER DRONES
  // ==========================================
  for (let d = 0; d < 4; d++) {
    const drone = new THREE.Group();
    drone.name = `aegis_escort_drone_${d}`;
    root.add(drone);
    escortDrones.push(drone);

    // Delta-Wing Micro-Fighter Body
    const bodyGeo = new THREE.ConeGeometry(0.18, 0.55, 4);
    bodyGeo.rotateX(Math.PI / 2);
    addPart(drone, bodyGeo, matCeramicWhite, true);

    // Swept Delta Wings
    const wingGeo = new THREE.BoxGeometry(0.65, 0.02, 0.28);
    wingGeo.translate(0, 0, -0.05);
    addPart(drone, wingGeo, matTitaniumSilver, true);

    // Twin Micro-Laser Emitters
    [-0.22, 0.22].forEach((wx) => {
      const laser = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.3, 6), matGunmetal);
      laser.rotation.x = Math.PI / 2;
      laser.position.set(wx, 0, 0.1);
      drone.add(laser);

      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), matCyanConduit);
      tip.position.set(wx, 0, 0.26);
      drone.add(tip);
    });

    // Rear Cyan Plasma Thruster
    const thruster = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.25, 6), matCyanPlasma);
    thruster.rotateX(-Math.PI / 2);
    thruster.position.set(0, 0, -0.35);
    drone.add(thruster);
  }

  // ==========================================
  // 5. ANIMATION TICK & 3D COMBAT ORBIT DYNAMICS
  // ==========================================
  let currentFlux = 1.0;

  const update = (time: number, delta: number) => {
    // Mothership Hovering & Slow Rotation
    const hoverBob = Math.sin(time * 2.8) * 0.035;
    hoverRig.position.y = 0.5 + hoverBob;
    carrierHull.rotation.y = time * 0.4;

    // 4 Escort Fighter Drones 3D Elliptical Combat Orbits
    const orbitRadiusX = 2.4;
    const orbitRadiusZ = 2.4;
    escortDrones.forEach((drone, idx) => {
      const orbitSpeed = 1.8 * currentFlux;
      const angle = time * orbitSpeed + (idx * Math.PI) / 2;
      const altPhase = (idx % 2 === 0 ? 1 : -1);
      const altitude = 0.5 + Math.sin(time * 3.2 + idx * 1.5) * 0.35 * altPhase;

      const px = Math.cos(angle) * orbitRadiusX;
      const pz = Math.sin(angle) * orbitRadiusZ;
      drone.position.set(px, altitude, pz);

      // Point Drones Tangent to their Flight Path with Banking
      drone.rotation.y = -angle + Math.PI / 2;
      drone.rotation.z = Math.sin(time * 3.5 + idx) * 0.35 * altPhase;
      drone.rotation.x = Math.cos(time * 2.5 + idx) * 0.12;
    });

    // Diamond Singularity Core & Plasma Thruster Pulsing
    const pulse = 1.0 + Math.sin(time * 4.0) * 0.25 * currentFlux;
    matDiamondCore.emissiveIntensity = 4.5 * pulse;
    coreLight.intensity = 4.5 * pulse;

    matCyanConduit.emissiveIntensity = 4.0 + Math.sin(time * 5.5) * 0.8 * currentFlux;
    matCyanPlasma.emissiveIntensity = 4.2 + Math.cos(time * 4.2) * 0.8 * currentFlux;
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

