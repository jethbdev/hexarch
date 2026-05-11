/**
 * Shared map view-box math: full-map bounds + camera pan/zoom for main map & minimap.
 */

import { offsetToAxial, hexToScreen } from '$lib/engine/map/HexMath';

/** 1 = entire map visible (maximum zoom out); larger values zoom in. */
export const MAP_CAM_ZOOM_MIN = 1;
export const MAP_CAM_ZOOM_MAX = 3;

export interface MapViewBox {
	vx: number;
	vy: number;
	vw: number;
	vh: number;
	str: string;
}

export interface MapCamera {
	offsetX: number;
	offsetY: number;
	zoom: number;
}

/** Full-map SVG bounds (same convention as the main map SVG). */
export function computeMapViewBox(cols: number, rows: number, hexRadius: number): MapViewBox {
	let minX = Infinity,
		minY = Infinity,
		maxX = -Infinity,
		maxY = -Infinity;
	const SQRT3 = Math.sqrt(3);
	for (let row = 0; row < rows; row++) {
		for (let col = 0; col < cols; col++) {
			const { q, r } = offsetToAxial(col, row);
			const { x, y } = hexToScreen(q, r, hexRadius);
			minX = Math.min(minX, x - (SQRT3 / 2) * hexRadius);
			minY = Math.min(minY, y - hexRadius);
			maxX = Math.max(maxX, x + (SQRT3 / 2) * hexRadius);
			maxY = Math.max(maxY, y + hexRadius);
		}
	}
	const pad = 4;
	const vx = minX - pad;
	const vy = minY - pad;
	const vw = maxX - minX + pad * 2;
	const vh = maxY - minY + pad * 2;
	return { vx, vy, vw, vh, str: `${vx} ${vy} ${vw} ${vh}` };
}

/**
 * Apply pan/zoom: `zoom` > 1 zooms in (smaller viewBox). Pan offsets shift the focal center in SVG units.
 */
export function applyMapCamera(base: MapViewBox, cam: MapCamera): MapViewBox {
	const z = Math.min(MAP_CAM_ZOOM_MAX, Math.max(MAP_CAM_ZOOM_MIN, cam.zoom || 1));
	const vw1 = base.vw / z;
	const vh1 = base.vh / z;
	const clamped = clampCameraPan(base, { ...cam, zoom: z });
	const cx = base.vx + base.vw * 0.5 + clamped.offsetX;
	const cy = base.vy + base.vh * 0.5 + clamped.offsetY;
	let vx = cx - vw1 * 0.5;
	let vy = cy - vh1 * 0.5;
	vx = Math.max(base.vx, Math.min(vx, base.vx + base.vw - vw1));
	vy = Math.max(base.vy, Math.min(vy, base.vy + base.vh - vh1));
	return { vx, vy, vw: vw1, vh: vh1, str: `${vx} ${vy} ${vw1} ${vh1}` };
}

/** Keep pan offsets within range so the view never leaves the map (at zoom 1, pan is 0). */
export function clampCameraPan(base: MapViewBox, cam: MapCamera): MapCamera {
	const z = Math.min(MAP_CAM_ZOOM_MAX, Math.max(MAP_CAM_ZOOM_MIN, cam.zoom || 1));
	const vw1 = base.vw / z;
	const vh1 = base.vh / z;
	const offXMin = vw1 / 2 - base.vw / 2;
	const offXMax = base.vw / 2 - vw1 / 2;
	const offYMin = vh1 / 2 - base.vh / 2;
	const offYMax = base.vh / 2 - vh1 / 2;
	return {
		zoom: z,
		offsetX: Math.min(offXMax, Math.max(offXMin, cam.offsetX || 0)),
		offsetY: Math.min(offYMax, Math.max(offYMin, cam.offsetY || 0))
	};
}
