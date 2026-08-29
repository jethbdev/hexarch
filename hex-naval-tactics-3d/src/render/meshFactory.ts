import * as THREE from 'three';
import { PlayerId, TerrainType, UnitType } from '../types/game';
import { HEX_RADIUS } from '../game/hexMath';

// Seeded pseudo-random generator based on coords
export function pseudoRandom(seed: number): number {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

// Flat-top Hexagon 2D Shape
export function createFlatTopHexShape(radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i;
    const x = radius * Math.cos(angle);
    const y = radius * Math.sin(angle);
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

// Procedural Hex Base Geometry
export const hexBaseGeometry = new THREE.CylinderGeometry(
  HEX_RADIUS,
  HEX_RADIUS * 0.98,
  0.25,
  6,
  1
);
// Rotate cylinder so flat top matches 0 deg
hexBaseGeometry.rotateY(Math.PI / 6);

// Procedural Island Geometry: Natural rock peaks & sandy/grassy mounds
export function createIslandGeometry(seed: number): THREE.Group {
  const group = new THREE.Group();

  const numPeaks = 3 + Math.floor(pseudoRandom(seed * 11) * 3);
  for (let i = 0; i < numPeaks; i++) {
    const rX = (pseudoRandom(seed * 7 + i * 3) - 0.5) * (HEX_RADIUS * 0.7);
    const rZ = (pseudoRandom(seed * 13 + i * 5) - 0.5) * (HEX_RADIUS * 0.7);
    const height = 0.5 + pseudoRandom(seed * 19 + i * 7) * 0.9;
    const baseRadius = 0.25 + pseudoRandom(seed * 23 + i * 9) * 0.35;

    const coneGeo = new THREE.ConeGeometry(baseRadius, height, 5);
    // Displace vertices slightly for organic low-poly feel
    const posAttr = coneGeo.attributes.position;
    for (let v = 0; v < posAttr.count; v++) {
      const vx = posAttr.getX(v);
      const vy = posAttr.getY(v);
      const vz = posAttr.getZ(v);
      const noise = (pseudoRandom(seed + v * 3 + i) - 0.5) * 0.08;
      posAttr.setXYZ(v, vx + noise, vy, vz + noise);
    }
    coneGeo.computeVertexNormals();

    const rockMat = new THREE.MeshStandardMaterial({
      color: i === 0 ? 0x2e5c38 : 0x5a5448, // Lush mountain peak with rocky slopes
      roughness: 0.85,
      metalness: 0.1,
      flatShading: true,
    });

    const mesh = new THREE.Mesh(coneGeo, rockMat);
    mesh.position.set(rX, height / 2 + 0.1, rZ);
    mesh.rotation.y = pseudoRandom(seed * 31 + i) * Math.PI;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  // Add shore mound
  const moundGeo = new THREE.CylinderGeometry(HEX_RADIUS * 0.85, HEX_RADIUS * 0.95, 0.2, 6);
  moundGeo.rotateY(Math.PI / 6);
  const sandMat = new THREE.MeshStandardMaterial({
    color: 0xc8b27c,
    roughness: 0.9,
    flatShading: true,
  });
  const mound = new THREE.Mesh(moundGeo, sandMat);
  mound.position.y = 0.1;
  mound.receiveShadow = true;
  group.add(mound);

  return group;
}

// Procedural High Terrain Geometry: Jagged rocky cliffs and ridges
export function createHighTerrainGeometry(seed: number): THREE.Group {
  const group = new THREE.Group();

  const numCliffs = 4 + Math.floor(pseudoRandom(seed * 17) * 2);
  for (let i = 0; i < numCliffs; i++) {
    const rX = (pseudoRandom(seed * 3 + i * 7) - 0.5) * (HEX_RADIUS * 0.75);
    const rZ = (pseudoRandom(seed * 29 + i * 11) - 0.5) * (HEX_RADIUS * 0.75);
    const width = 0.35 + pseudoRandom(seed * 5 + i) * 0.3;
    const height = 0.8 + pseudoRandom(seed * 7 + i * 3) * 0.9;
    const depth = 0.35 + pseudoRandom(seed * 11 + i) * 0.3;

    const boxGeo = new THREE.BoxGeometry(width, height, depth, 2, 3, 2);
    const pos = boxGeo.attributes.position;
    for (let v = 0; v < pos.count; v++) {
      const py = pos.getY(v);
      const px = pos.getX(v);
      const pz = pos.getZ(v);
      // Taper at the top
      const factor = 1 - (py / height) * 0.3;
      pos.setXYZ(v, px * factor + (pseudoRandom(seed + v) - 0.5) * 0.05, py, pz * factor);
    }
    boxGeo.computeVertexNormals();

    const cliffMat = new THREE.MeshStandardMaterial({
      color: 0x474b54, // Dark jagged granite ridge
      roughness: 0.95,
      metalness: 0.15,
      flatShading: true,
    });

    const mesh = new THREE.Mesh(boxGeo, cliffMat);
    mesh.position.set(rX, height / 2 + 0.1, rZ);
    mesh.rotation.y = pseudoRandom(seed * 41 + i) * Math.PI;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  return group;
}

// Procedural Storm Volume: Translucent vortex/swirl
export function createStormMesh(): THREE.Group {
  const group = new THREE.Group();

  const outerGeo = new THREE.CylinderGeometry(HEX_RADIUS * 0.8, HEX_RADIUS * 0.6, 0.8, 12, 1, true);
  const outerMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.4,
    transparent: true,
    opacity: 0.45,
    side: THREE.DoubleSide,
  });
  const outer = new THREE.Mesh(outerGeo, outerMat);
  outer.position.y = 0.5;
  group.add(outer);

  const innerGeo = new THREE.TorusGeometry(HEX_RADIUS * 0.5, 0.12, 8, 16);
  const innerMat = new THREE.MeshBasicMaterial({
    color: 0x93c5fd,
    transparent: true,
    opacity: 0.6,
    wireframe: true,
  });
  const inner = new THREE.Mesh(innerGeo, innerMat);
  inner.rotation.x = Math.PI / 2;
  inner.position.y = 0.5;
  group.add(inner);

  // Lightning core spark
  const sparkGeo = new THREE.OctahedronGeometry(0.15, 0);
  const sparkMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const spark = new THREE.Mesh(sparkGeo, sparkMat);
  spark.position.y = 0.55;
  group.add(spark);

  return group;
}

// Procedural Current Tile: Flow arrows pointing East
export function createCurrentMesh(): THREE.Group {
  const group = new THREE.Group();

  // Draw 2 chevron arrows pointing East (+X in local world)
  for (let i = -1; i <= 1; i += 2) {
    const arrowShape = new THREE.Shape();
    arrowShape.moveTo(-0.25, 0.2);
    arrowShape.lineTo(0.05, 0);
    arrowShape.lineTo(-0.25, -0.2);
    arrowShape.lineTo(-0.15, -0.2);
    arrowShape.lineTo(0.15, 0);
    arrowShape.lineTo(-0.15, 0.2);
    arrowShape.closePath();

    const geom = new THREE.ShapeGeometry(arrowShape);
    geom.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(-0.1, 0.14, i * 0.35);
    group.add(mesh);
  }

  return group;
}

// Procedural Control Point Beacon
export function createControlPointBeacon(owner: PlayerId): THREE.Group {
  const group = new THREE.Group();
  const color = owner === 0 ? 0x3b82f6 : 0xef4444;

  // Base ring
  const ringGeo = new THREE.TorusGeometry(HEX_RADIUS * 0.65, 0.05, 8, 24);
  const ringMat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.6,
    metalness: 0.8,
    roughness: 0.2,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.15;
  group.add(ring);

  // Holographic Beacon Pylon
  const pylonGeo = new THREE.CylinderGeometry(0.1, 0.2, 0.9, 6);
  const pylonMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.9,
    roughness: 0.3,
  });
  const pylon = new THREE.Mesh(pylonGeo, pylonMat);
  pylon.position.y = 0.55;
  pylon.castShadow = true;
  group.add(pylon);

  // Floating crystal beacon
  const crystalGeo = new THREE.OctahedronGeometry(0.2, 0);
  const crystalMat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.9,
    roughness: 0.1,
  });
  const crystal = new THREE.Mesh(crystalGeo, crystalMat);
  crystal.position.y = 1.15;
  group.add(crystal);

  return group;
}

// --- UNIT 3D MODELS (Stylized Low-Poly Warships) ---

export function createUnitMesh(type: UnitType, owner: PlayerId): THREE.Group {
  const group = new THREE.Group();

  const hullColor = owner === 0 ? 0x1e3a8a : 0x7f1d1d; // Deep Navy vs Crimson Steel
  const trimColor = owner === 0 ? 0x60a5fa : 0xf87171; // Bright Team Accent
  const metalColor = 0x334155;
  const darkDetail = 0x0f172a;

  const hullMat = new THREE.MeshStandardMaterial({
    color: hullColor,
    roughness: 0.45,
    metalness: 0.55,
    flatShading: true,
  });

  const trimMat = new THREE.MeshStandardMaterial({
    color: trimColor,
    roughness: 0.3,
    metalness: 0.7,
    emissive: trimColor,
    emissiveIntensity: 0.2,
    flatShading: true,
  });

  const detailMat = new THREE.MeshStandardMaterial({
    color: metalColor,
    roughness: 0.6,
    metalness: 0.8,
    flatShading: true,
  });

  switch (type) {
    case 'DESTROYER': {
      // Sleek, fast guided-missile destroyer
      const hullGeo = new THREE.BoxGeometry(0.32, 0.18, 1.1);
      const hull = new THREE.Mesh(hullGeo, hullMat);
      hull.position.y = 0.12;
      group.add(hull);

      // Bow wedge
      const bowGeo = new THREE.ConeGeometry(0.22, 0.4, 4);
      bowGeo.rotateX(Math.PI / 2);
      bowGeo.rotateY(Math.PI / 4);
      const bow = new THREE.Mesh(bowGeo, hullMat);
      bow.position.set(0, 0.12, 0.65);
      group.add(bow);

      // Bridge / Superstructure
      const bridgeGeo = new THREE.BoxGeometry(0.22, 0.2, 0.35);
      const bridge = new THREE.Mesh(bridgeGeo, trimMat);
      bridge.position.set(0, 0.28, -0.05);
      group.add(bridge);

      // Radar mast
      const mastGeo = new THREE.CylinderGeometry(0.02, 0.03, 0.4, 4);
      const mast = new THREE.Mesh(mastGeo, detailMat);
      mast.position.set(0, 0.48, -0.05);
      group.add(mast);

      // Gun turret (front)
      const turretGeo = new THREE.CylinderGeometry(0.08, 0.09, 0.08, 6);
      const turret = new THREE.Mesh(turretGeo, detailMat);
      turret.position.set(0, 0.25, 0.35);
      group.add(turret);

      const barrelGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.25, 4);
      barrelGeo.rotateX(Math.PI / 2);
      const barrel = new THREE.Mesh(barrelGeo, detailMat);
      barrel.position.set(0, 0.26, 0.48);
      group.add(barrel);
      break;
    }

    case 'BATTLESHIP': {
      // Heavy armored capital ship with big gun turrets
      const hullGeo = new THREE.BoxGeometry(0.46, 0.24, 1.4);
      const hull = new THREE.Mesh(hullGeo, hullMat);
      hull.position.y = 0.15;
      group.add(hull);

      // Angled bow
      const bowGeo = new THREE.ConeGeometry(0.3, 0.5, 4);
      bowGeo.rotateX(Math.PI / 2);
      bowGeo.rotateY(Math.PI / 4);
      const bow = new THREE.Mesh(bowGeo, hullMat);
      bow.position.set(0, 0.15, 0.85);
      group.add(bow);

      // Multi-tier Superstructure
      const tier1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.5), trimMat);
      tier1.position.set(0, 0.34, 0.0);
      group.add(tier1);

      const tier2 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.25), detailMat);
      tier2.position.set(0, 0.5, 0.05);
      group.add(tier2);

      // Main Artillery Turrets (Front & Rear)
      for (const zPos of [0.45, -0.45]) {
        const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.1, 8), detailMat);
        turret.position.set(0, 0.3, zPos);
        group.add(turret);

        // Triple gun barrels
        for (const xOff of [-0.05, 0, 0.05]) {
          const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.35, 4), detailMat);
          barrel.rotation.x = zPos > 0 ? Math.PI / 2 : -Math.PI / 2;
          barrel.position.set(xOff, 0.32, zPos + (zPos > 0 ? 0.2 : -0.2));
          group.add(barrel);
        }
      }
      break;
    }

    case 'SUBMARINE': {
      // Submersible hull with conning tower
      const subHullGeo = new THREE.CylinderGeometry(0.18, 0.18, 1.2, 10);
      subHullGeo.rotateX(Math.PI / 2);
      const hull = new THREE.Mesh(subHullGeo, hullMat);
      hull.position.y = 0.1;
      group.add(hull);

      // Conning tower (sail)
      const sailGeo = new THREE.BoxGeometry(0.12, 0.22, 0.28);
      const sail = new THREE.Mesh(sailGeo, trimMat);
      sail.position.set(0, 0.26, 0.05);
      group.add(sail);

      // Periscope
      const periGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.18, 4);
      const peri = new THREE.Mesh(periGeo, detailMat);
      peri.position.set(0, 0.42, 0.12);
      group.add(peri);

      // Tail rudder
      const rudderGeo = new THREE.BoxGeometry(0.04, 0.2, 0.15);
      const rudder = new THREE.Mesh(rudderGeo, detailMat);
      rudder.position.set(0, 0.18, -0.55);
      group.add(rudder);
      break;
    }

    case 'CARRIER': {
      // Aircraft Carrier with wide flight deck
      const hull = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, 1.5), hullMat);
      hull.position.y = 0.12;
      group.add(hull);

      // Flight deck
      const deckGeo = new THREE.BoxGeometry(0.65, 0.06, 1.55);
      const deckMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        roughness: 0.8,
        metalness: 0.3,
      });
      const deck = new THREE.Mesh(deckGeo, deckMat);
      deck.position.set(0, 0.24, 0);
      group.add(deck);

      // Island control tower (starboard side)
      const tower = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.28, 0.3), trimMat);
      tower.position.set(0.24, 0.38, 0.1);
      group.add(tower);

      // Runway stripe
      const stripeGeo = new THREE.PlaneGeometry(0.06, 1.4);
      stripeGeo.rotateX(-Math.PI / 2);
      const stripeMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
      const stripe = new THREE.Mesh(stripeGeo, stripeMat);
      stripe.position.set(-0.08, 0.28, 0);
      group.add(stripe);

      // Mini Jet fighter parked on deck
      const jet = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.15, 3), detailMat);
      jet.rotation.x = Math.PI / 2;
      jet.position.set(-0.18, 0.28, 0.35);
      group.add(jet);
      break;
    }

    case 'CORVETTE': {
      // Agile stealth missile corvette
      const hullGeo = new THREE.ConeGeometry(0.28, 1.0, 4);
      hullGeo.rotateX(Math.PI / 2);
      hullGeo.rotateY(Math.PI / 4);
      const hull = new THREE.Mesh(hullGeo, hullMat);
      hull.position.set(0, 0.12, 0.1);
      group.add(hull);

      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.18, 0.25), trimMat);
      bridge.position.set(0, 0.24, -0.05);
      group.add(bridge);

      // EMP emitter dish
      const dishGeo = new THREE.CylinderGeometry(0.12, 0.05, 0.08, 8);
      const dish = new THREE.Mesh(dishGeo, trimMat);
      dish.position.set(0, 0.36, -0.05);
      group.add(dish);
      break;
    }

    case 'HACKER_SHIP': {
      // Tech electronic warfare catamaran
      const hullL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 1.1), hullMat);
      hullL.position.set(-0.18, 0.1, 0);
      group.add(hullL);

      const hullR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 1.1), hullMat);
      hullR.position.set(0.18, 0.1, 0);
      group.add(hullR);

      // Center bridge platform
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.14, 0.5), trimMat);
      bridge.position.set(0, 0.22, 0);
      group.add(bridge);

      // Cyber rotating dish
      const dishMat = new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x10b981,
        emissiveIntensity: 0.5,
      });
      const dish = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.03, 6, 12), dishMat);
      dish.position.set(0, 0.42, 0);
      dish.name = 'radarDish';
      group.add(dish);
      break;
    }

    case 'DREADNOUGHT': {
      // Massive super-capital dreadnought
      const hullGeo = new THREE.BoxGeometry(0.58, 0.3, 1.7);
      const hull = new THREE.Mesh(hullGeo, hullMat);
      hull.position.y = 0.18;
      group.add(hull);

      // Heavy armored prow
      const prow = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.6, 4), hullMat);
      prow.rotation.x = Math.PI / 2;
      prow.rotation.y = Math.PI / 4;
      prow.position.set(0, 0.18, 1.05);
      group.add(prow);

      // Armored citadel
      const citadel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.3, 0.6), trimMat);
      citadel.position.set(0, 0.42, 0);
      group.add(citadel);

      // Mega Twin Apocalypse Railguns
      for (const zPos of [0.55, -0.55]) {
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.14, 8), detailMat);
        base.position.set(0, 0.38, zPos);
        group.add(base);

        for (const xOff of [-0.08, 0.08]) {
          const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 0.6), detailMat);
          barrel.position.set(xOff, 0.42, zPos + (zPos > 0 ? 0.35 : -0.35));
          group.add(barrel);
        }
      }
      break;
    }
  }

  // Add subtle shadow casting
  group.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  // Default facing: Blue faces East (+X or +Z), Red faces West
  group.rotation.y = owner === 0 ? Math.PI / 2 : -Math.PI / 2;

  return group;
}
