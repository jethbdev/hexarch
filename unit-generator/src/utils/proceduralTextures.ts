import * as THREE from 'three';

// Cache generated textures so they are created once and reused across all meshes
const textureCache = new Map<string, THREE.CanvasTexture>();

/**
 * Generates an Aegis Alliance Anime Armor Texture:
 * - Pearlescent white base with soft anime gradient falloff (white to periwinkle)
 * - Inlaid tech panel cut-lines with bevel highlights
 * - Glowing cyan cybernetic circuit traces & telemetry nodes
 * - Subtle hexagonal micro-composite plating
 */
export function getAegisArmorTexture(): THREE.CanvasTexture {
  const cacheKey = 'aegis_armor_diffuse';
  if (textureCache.has(cacheKey)) return textureCache.get(cacheKey)!;

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // 1. Soft Anime Gradient Base (White to soft cool periwinkle)
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0.0, '#ffffff');
  grad.addColorStop(0.5, '#f1f5f9');
  grad.addColorStop(1.0, '#cbd5e1');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // 2. Micro-Hexagon Composite Weave Pattern
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.15)';
  ctx.lineWidth = 1;
  const hexRadius = 16;
  const hexHeight = hexRadius * Math.sqrt(3);
  for (let y = -hexHeight; y < size + hexHeight; y += hexHeight) {
    for (let x = -hexRadius * 3; x < size + hexRadius * 3; x += hexRadius * 3) {
      drawHexagon(ctx, x, y, hexRadius);
      drawHexagon(ctx, x + hexRadius * 1.5, y + hexHeight * 0.5, hexRadius);
    }
  }

  // 3. Tech Armor Panel Seams & Bevel Lines
  drawPanelSeams(ctx, size, '#94a3b8', '#ffffff');

  // 4. Glowing Cybernetic Cyan Circuit Inlays
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.shadowColor = '#00f0ff';
  ctx.shadowBlur = 8;

  // Circuit trace 1
  ctx.beginPath();
  ctx.moveTo(32, 128);
  ctx.lineTo(128, 128);
  ctx.lineTo(192, 192);
  ctx.lineTo(384, 192);
  ctx.stroke();

  // Circuit trace 2
  ctx.beginPath();
  ctx.moveTo(128, 384);
  ctx.lineTo(256, 384);
  ctx.lineTo(320, 320);
  ctx.lineTo(480, 320);
  ctx.stroke();

  // Circuit Nodes / Emissive Dots
  ctx.fillStyle = '#00f0ff';
  [
    { x: 32, y: 128 },
    { x: 192, y: 192 },
    { x: 384, y: 192 },
    { x: 128, y: 384 },
    { x: 320, y: 320 },
    { x: 480, y: 320 },
  ].forEach((pt) => {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.shadowBlur = 0; // Reset shadow

  // 5. Tech Bolts / Rivet Details
  ctx.fillStyle = '#64748b';
  [
    { x: 24, y: 24 },
    { x: size - 24, y: 24 },
    { x: 24, y: size - 24 },
    { x: size - 24, y: size - 24 },
    { x: size / 2, y: 24 },
    { x: size / 2, y: size - 24 },
  ].forEach((pt) => {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
    ctx.fill();
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Generates a Neutral Tournament Arena Hull Texture:
 * - Clean off-white to platinum soft anime gradient
 * - Precision armor panel seams & bevel highlights
 * - Micro-hex composite weave
 * - Titanium rivet dots
 * - 100% NEUTRAL (Zero faction-specific cyan or purple circuit traces)
 */
export function getNeutralArenaTexture(): THREE.CanvasTexture {
  const cacheKey = 'neutral_arena_diffuse';
  if (textureCache.has(cacheKey)) return textureCache.get(cacheKey)!;

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // 1. Soft Neutral Gradient Base (Off-white to cool platinum)
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0.0, '#f8fafc');
  grad.addColorStop(0.5, '#f1f5f9');
  grad.addColorStop(1.0, '#e2e8f0');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // 2. Subtle Micro-Hexagon Weave Pattern
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
  ctx.lineWidth = 1;
  const hexRadius = 16;
  const hexHeight = hexRadius * Math.sqrt(3);
  for (let y = -hexHeight; y < size + hexHeight; y += hexHeight) {
    for (let x = -hexRadius * 3; x < size + hexRadius * 3; x += hexRadius * 3) {
      drawHexagon(ctx, x, y, hexRadius);
      drawHexagon(ctx, x + hexRadius * 1.5, y + hexHeight * 0.5, hexRadius);
    }
  }

  // 3. Tech Armor Panel Cut-Lines & Bevel Highlights (Clean Neutral Lines)
  drawPanelSeams(ctx, size, '#94a3b8', '#ffffff');

  // 4. Subtle Titanium Rivet / Bolt Details
  ctx.fillStyle = '#64748b';
  [
    { x: 24, y: 24 },
    { x: size - 24, y: 24 },
    { x: 24, y: size - 24 },
    { x: size - 24, y: size - 24 },
    { x: size / 2, y: 24 },
    { x: size / 2, y: size - 24 },
  ].forEach((pt) => {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
    ctx.fill();
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Generates a Void Dominion Anime Carapace Texture:
 * - Deep Slate to Royal/Deep Violet organic gradient
 * - Chitin scute seams & armored exoskeleton striations
 * - Inlaid glowing Electric Magenta singularity conduits
 * - Brushed titanium micro-finish
 */
export function getVoidCarapaceTexture(): THREE.CanvasTexture {
  const cacheKey = 'void_carapace_diffuse';
  if (textureCache.has(cacheKey)) return textureCache.get(cacheKey)!;

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // 1. Deep Slate to Royal Violet Gradient
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0.0, '#1e293b');
  grad.addColorStop(0.5, '#2e1065');
  grad.addColorStop(1.0, '#0f172a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // 2. Chitin Plate Striations / Biological Micro-Lines
  ctx.strokeStyle = 'rgba(139, 92, 246, 0.18)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < size; i += 12) {
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.bezierCurveTo(size * 0.35, i + 8, size * 0.65, i - 8, size, i);
    ctx.stroke();
  }

  // 3. Armored Arthropod Exoskeleton Seams
  ctx.strokeStyle = '#090d16';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(size * 0.5, 0);
  ctx.lineTo(size * 0.5, size);
  ctx.moveTo(0, size * 0.5);
  ctx.lineTo(size, size * 0.5);
  ctx.moveTo(0, 0);
  ctx.lineTo(size * 0.5, size * 0.5);
  ctx.lineTo(size, 0);
  ctx.stroke();

  // Chitin Highlight Edge
  ctx.strokeStyle = 'rgba(192, 132, 252, 0.4)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // 4. Glowing Electric Magenta Singularity Conduits
  ctx.strokeStyle = '#e879f9';
  ctx.lineWidth = 3.5;
  ctx.shadowColor = '#d946ef';
  ctx.shadowBlur = 10;

  // Bio-conduit branching
  ctx.beginPath();
  ctx.moveTo(size * 0.5, size * 0.2);
  ctx.lineTo(size * 0.75, size * 0.35);
  ctx.lineTo(size * 0.85, size * 0.65);
  ctx.moveTo(size * 0.5, size * 0.2);
  ctx.lineTo(size * 0.25, size * 0.35);
  ctx.lineTo(size * 0.15, size * 0.65);
  ctx.stroke();

  // Singularity Nodes
  ctx.fillStyle = '#f0abfc';
  [
    { x: size * 0.5, y: size * 0.2 },
    { x: size * 0.75, y: size * 0.35 },
    { x: size * 0.85, y: size * 0.65 },
    { x: size * 0.25, y: size * 0.35 },
    { x: size * 0.15, y: size * 0.65 },
  ].forEach((pt) => {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.shadowBlur = 0;

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Generates a Procedural Normal Map for recessed armor panel seams, bevels, and rivets:
 * Adds real 3D light-catching groove depth across flat polygons.
 */
export function getSciFiNormalMap(): THREE.CanvasTexture {
  const cacheKey = 'scifi_normal_map';
  if (textureCache.has(cacheKey)) return textureCache.get(cacheKey)!;

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Base Flat Normal (RGB 128, 128, 255 -> #8080ff)
  ctx.fillStyle = '#8080ff';
  ctx.fillRect(0, 0, size, size);

  // Recessed Seam Grooves (Left slope: light X/red, Right slope: dark X/red)
  const drawNormalGroove = (x1: number, y1: number, x2: number, y2: number) => {
    ctx.strokeStyle = '#7070ff'; // Indented normal
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.strokeStyle = '#9090ff'; // Raised bevel normal
    ctx.lineWidth = 1.5;
    ctx.stroke();
  };

  drawNormalGroove(64, 0, 64, size);
  drawNormalGroove(size - 64, 0, size - 64, size);
  drawNormalGroove(0, 128, size, 128);
  drawNormalGroove(0, size - 128, size, size - 128);
  drawNormalGroove(128, 128, size - 128, size - 128);
  drawNormalGroove(size - 128, 128, 128, size - 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  textureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Generates a Carbon-Fiber Micro-Weave Pattern for mechanical frames, joints, and vents.
 */
export function getCarbonFiberTexture(): THREE.CanvasTexture {
  const cacheKey = 'carbon_fiber_diffuse';
  if (textureCache.has(cacheKey)) return textureCache.get(cacheKey)!;

  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#111827';
  ctx.fillRect(0, 0, size, size);

  // Cross-hatch carbon weave
  const tileSize = 8;
  for (let y = 0; y < size; y += tileSize) {
    for (let x = 0; x < size; x += tileSize) {
      const isAlt = (x / tileSize + y / tileSize) % 2 === 0;
      ctx.fillStyle = isAlt ? '#1f2937' : '#0f172a';
      ctx.fillRect(x, y, tileSize, tileSize);

      // Fine thread highlight
      ctx.strokeStyle = isAlt ? 'rgba(75, 85, 99, 0.4)' : 'rgba(31, 41, 55, 0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (isAlt) {
        ctx.moveTo(x, y);
        ctx.lineTo(x + tileSize, y + tileSize);
      } else {
        ctx.moveTo(x + tileSize, y);
        ctx.lineTo(x, y + tileSize);
      }
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  textureCache.set(cacheKey, texture);
  return texture;
}

// Helper: Hexagon Drawing
function drawHexagon(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    const hx = x + r * Math.cos(angle);
    const hy = y + r * Math.sin(angle);
    if (i === 0) ctx.moveTo(hx, hy);
    else ctx.lineTo(hx, hy);
  }
  ctx.closePath();
  ctx.stroke();
}

// Helper: Panel Seams
function drawPanelSeams(ctx: CanvasRenderingContext2D, size: number, darkColor: string, lightColor: string) {
  // Dark cut line
  ctx.strokeStyle = darkColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(48, 0);
  ctx.lineTo(48, size);
  ctx.moveTo(size - 48, 0);
  ctx.lineTo(size - 48, size);
  ctx.moveTo(0, 96);
  ctx.lineTo(size, 96);
  ctx.moveTo(0, size - 96);
  ctx.lineTo(size, size - 96);
  ctx.stroke();

  // Bright bevel highlight next to cut line for 3D depth
  ctx.strokeStyle = lightColor;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(50, 0);
  ctx.lineTo(50, size);
  ctx.moveTo(size - 46, 0);
  ctx.lineTo(size - 46, size);
  ctx.moveTo(0, 98);
  ctx.lineTo(size, 98);
  ctx.stroke();
}
