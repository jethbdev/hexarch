<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { getState, setState } from '$lib/engine/state/gameState.svelte';
	import { dispatch } from '$lib/engine/core/CommandDispatcher';
	import { gameEventBus } from '$lib/engine/core/EventBus';
	import { HexNavalRenderer, type CameraConfig } from '$lib/render3d/HexNavalRenderer';
	import type { HexCoord } from '$lib/engine/state/types';

	const gs = getState();

	let containerEl = $state<HTMLDivElement | null>(null);
	let renderer: HexNavalRenderer | null = null;
	const unsubscribes: Array<() => void> = [];

	let isConfigOpen = $state(false);
	let cameraConfig = $state<CameraConfig>({
		pitchDeg: 43.1,
		azimuthDeg: 0.0,
		fov: 42,
		distance: 27,
		polarAngle: 43.1 * (Math.PI / 180),
		azimuthAngle: 0
	});

	// ---------------------------------------------------------------------------
	// Interaction handlers
	// ---------------------------------------------------------------------------

	function handleHexClick(q: number, r: number) {
		const { selectedUnit, movableHexes, attackableHexes, pendingAction } = gs.ui;
		const key = `${q},${r}`;

		// Setup phase placement
		if (gs.turn.phase === 'setup') {
			const player = gs.turn.currentPlayer;
			const isDeployCol =
				player === 0
					? q >= 0 && q <= 4
					: q >= 15 && q <= 19;

			const tile = gs.map.tiles.get(key);
			if (isDeployCol && tile && tile.terrain !== 'island' && tile.terrain !== 'high_terrain') {
				const existingUnit = gs.units.find((u) => u.hex.q === q && u.hex.r === r);
				if (!existingUnit) {
					// Default auto deploy next available or destroyer
					dispatch({
						type: 'DEPLOY_UNIT',
						unitType: 'destroyer',
						hex: { q, r },
						playerId: player
					});
					return;
				}
			}
		}

		// Pending action: MOVE
		if (pendingAction?.type === 'move' && movableHexes.has(key)) {
			const res = dispatch({
				type: 'MOVE_UNIT',
				unitId: pendingAction.unitId,
				targetHex: { q, r }
			});
			if (res.success) {
				clearPendingAction();
				return;
			}
		}

		// Pending action: ATTACK
		if (pendingAction?.type === 'attack') {
			const targetUnit = gs.units.find((u) => u.hex.q === q && u.hex.r === r);
			if (targetUnit && attackableHexes.has(key)) {
				const res = dispatch({
					type: 'ATTACK',
					attackerId: pendingAction.unitId,
					targetId: targetUnit.id
				});
				if (res.success) {
					clearPendingAction();
					return;
				}
			}
		}

		// Pending action: ABILITY
		if (pendingAction?.type === 'ability') {
			const res = dispatch({
				type: 'USE_ABILITY',
				unitId: pendingAction.unitId,
				abilityTarget: { q, r }
			});
			if (res.success) {
				clearPendingAction();
				return;
			}
		}

		// Legacy: direct move/attack without pending action
		if (selectedUnit && movableHexes.has(key)) {
			if (dispatch({ type: 'MOVE_UNIT', unitId: selectedUnit, targetHex: { q, r } }).success) {
				return;
			}
		}

		const unitOnHex = gs.units.find((u) => u.hex.q === q && u.hex.r === r);

		if (selectedUnit && unitOnHex && attackableHexes.has(key)) {
			dispatch({ type: 'ATTACK', attackerId: selectedUnit, targetId: unitOnHex.id });
			return;
		}

		// Default: select / deselect
		if (unitOnHex) {
			gs.ui.selectedUnit = unitOnHex.id;
			gs.ui.selectedHex = { q, r };
		} else {
			gs.ui.selectedUnit = null;
			gs.ui.selectedHex = { q, r };
		}

		setState((s) => {
			s.ui.pendingAction = null;
			s.ui.movableHexes = new Set();
			s.ui.attackableHexes = new Set();
		});
	}

	function handleHexHover(q: number, r: number) {
		gs.ui.hoveredHex = { q, r };
	}

	function clearPendingAction() {
		setState((s) => {
			s.ui.pendingAction = null;
			s.ui.movableHexes = new Set();
			s.ui.attackableHexes = new Set();
		});
	}

	// ---------------------------------------------------------------------------
	// Lifecycle
	// ---------------------------------------------------------------------------

	onMount(() => {
		if (!containerEl) return;

		renderer = new HexNavalRenderer(containerEl, {
			onHexClick: handleHexClick,
			onHexHover: handleHexHover,
			onCameraChange: (cfg) => {
				cameraConfig = cfg;
			}
		});

		// Subscribe to Game Events to drive 3D Visual Effects
		unsubscribes.push(
			gameEventBus.on('unit:moved', (e) => {
				if (renderer && e.path) {
					renderer.startUnitMovement(e.unitId, e.path);
				}
			}),
			gameEventBus.on('unit:attacked', (e) => {
				if (!renderer) return;
				const attacker = gs.units.find((u) => u.id === e.attackerId);
				const target = gs.units.find((u) => u.id === e.targetId);
				if (attacker && target) {
					renderer.triggerAttackEffect(attacker.hex, target.hex, e.damage);
				}
			}),
			gameEventBus.on('ability:barrage', (e) => {
				if (!renderer) return;
				const unit = gs.units.find((u) => u.id === e.unitId);
				if (unit && e.affectedHexes) {
					renderer.triggerNavalBarrageEffect(unit.hex, e.affectedHexes);
				}
			}),
			gameEventBus.on('ability:apocalypse', (e) => {
				if (!renderer) return;
				const unit = gs.units.find((u) => u.id === e.unitId);
				if (unit && e.affectedHexes) {
					renderer.triggerApocalypseEffect(unit.hex, e.affectedHexes);
				}
			}),
			gameEventBus.on('ability:cluster', (e) => {
				if (!renderer) return;
				const unit = gs.units.find((u) => u.id === e.unitId);
				if (unit && e.affectedHexes) {
					renderer.triggerClusterEffect(unit.hex, e.affectedHexes);
				}
			}),
			gameEventBus.on('ability:sonar', (e) => {
				if (!renderer) return;
				const unit = gs.units.find((u) => u.id === e.unitId);
				if (unit) {
					renderer.triggerSonarSweepEffect(unit.hex);
				}
			}),
			gameEventBus.on('ability:dive', (e) => {
				if (!renderer) return;
				const unit = gs.units.find((u) => u.id === e.unitId);
				if (unit) {
					renderer.triggerDiveEffect(unit.hex);
				}
			}),
			gameEventBus.on('ability:drone_recon', (e) => {
				if (!renderer) return;
				const unit = gs.units.find((u) => u.id === e.unitId);
				if (unit && e.targetHex) {
					renderer.triggerDroneReconEffect(unit.hex, e.targetHex);
				}
			}),
			gameEventBus.on('ability:emp', (e) => {
				if (!renderer) return;
				const unit = gs.units.find((u) => u.id === e.unitId);
				const target = gs.units.find((u) => u.id === e.targetId);
				if (unit && target) {
					renderer.triggerEmpPulseEffect(unit.hex, target.hex);
				}
			}),
			gameEventBus.on('ability:airstrike', (e) => {
				if (!renderer) return;
				const unit = gs.units.find((u) => u.id === e.unitId);
				if (unit && e.targetHex) {
					renderer.triggerAirstrikeEffect(unit.hex, e.targetHex);
				}
			}),
			gameEventBus.on('ability:napalm', (e) => {
				if (!renderer) return;
				const unit = gs.units.find((u) => u.id === e.unitId);
				if (unit && e.affectedHexes && e.affectedHexes.length > 0) {
					renderer.triggerNapalmEffect(unit.hex, e.affectedHexes[0]);
				}
			}),
			gameEventBus.on('ability:radar_breach', (e) => {
				if (!renderer) return;
				const unit = gs.units.find((u) => u.id === e.unitId);
				const target = gs.units.find((u) => u.id === e.targetId);
				if (unit && target) {
					renderer.triggerRadarBreachEffect(unit.hex, target.hex);
				}
			}),
			gameEventBus.on('ability:drone_jam', (e) => {
				if (!renderer) return;
				const unit = gs.units.find((u) => u.id === e.unitId);
				if (unit && e.affectedHexes) {
					renderer.triggerDroneJamEffect(unit.hex, e.affectedHexes);
				}
			}),
			gameEventBus.on('ability:armor_push', (e) => {
				if (!renderer) return;
				const unit = gs.units.find((u) => u.id === e.unitId);
				const target = gs.units.find((u) => u.id === e.targetId);
				if (unit && target) {
					renderer.triggerArmorPushEffect(unit.hex, target.hex);
				}
			}),
			gameEventBus.on('unit:defending', (e) => {
				if (!renderer) return;
				const unit = gs.units.find((u) => u.id === e.unitId);
				if (unit) {
					renderer.triggerDefendShieldEffect(unit.hex);
				}
			})
		);

		renderer.updateState(gs);
	});

	onDestroy(() => {
		unsubscribes.forEach((unsub) => unsub());
		if (renderer) {
			renderer.destroy();
			renderer = null;
		}
	});

	// Reactive synchronization with Svelte 5 state
	$effect(() => {
		if (renderer && gs) {
			// Trigger updateState on reactive changes to units, turn, map, or UI
			const _dummyDeps = [
				gs.units.length,
				gs.turn.currentPlayer,
				gs.turn.phase,
				gs.ui.selectedUnit,
				gs.ui.selectedHex,
				gs.ui.hoveredHex?.q,
				gs.ui.hoveredHex?.r,
				gs.ui.movableHexes.size,
				gs.ui.attackableHexes.size
			];
			renderer.updateState(gs);
		}
	});
</script>

<div class="map-3d-root" bind:this={containerEl}>
	<!-- 3D Camera Controls HUD -->
	<div class="camera-hud" role="group" aria-label="3D Tactical Camera Controls">
		<!-- Telemetry / Config Toggle Button -->
		<button
			type="button"
			class="cam-badge"
			class:active={isConfigOpen}
			onclick={() => (isConfigOpen = !isConfigOpen)}
			title="Toggle 3D Camera Configuration & Telemetry"
		>
			<span class="badge-icon">⚙</span>
			<span class="badge-text">{cameraConfig.pitchDeg.toFixed(1)}° / {cameraConfig.azimuthDeg.toFixed(0)}° ({cameraConfig.distance.toFixed(0)}u)</span>
		</button>

		<div class="hud-divider"></div>

		<!-- Quick Camera Controls -->
		<button
			type="button"
			class="cam-btn"
			onclick={() => renderer?.setAzimuthRotation(Math.PI / 8)}
			title="Rotate Camera Left (Azimuth -22.5°)"
		>
			↺
		</button>
		<button
			type="button"
			class="cam-btn"
			onclick={() => renderer?.setAzimuthRotation(-Math.PI / 8)}
			title="Rotate Camera Right (Azimuth +22.5°)"
		>
			↻
		</button>
		<button
			type="button"
			class="cam-btn"
			onclick={() => renderer?.setPolarAngleDelta(-0.05)}
			title="Tilt Camera Higher (Top-down Angle)"
		>
			▲
		</button>
		<button
			type="button"
			class="cam-btn"
			onclick={() => renderer?.setPolarAngleDelta(0.05)}
			title="Tilt Camera Flatter (Cinematic Angle)"
		>
			▼
		</button>
		<button
			type="button"
			class="cam-btn"
			onclick={() => renderer?.zoom(-4)}
			title="Zoom In (-4 units)"
		>
			+
		</button>
		<button
			type="button"
			class="cam-btn"
			onclick={() => renderer?.zoom(4)}
			title="Zoom Out (+4 units)"
		>
			-
		</button>
		<button
			type="button"
			class="cam-btn cam-btn-reset"
			onclick={() => renderer?.resetCamera()}
			title="Reset to True Isometric (Pitch 54.7°, Azimuth 45°, FOV 38°, Dist 24)"
		>
			ISO RESET
		</button>
	</div>

	<!-- Expandable Detailed Camera Configuration & Live Telemetry Panel -->
	{#if isConfigOpen}
		<div class="camera-config-panel">
			<div class="config-header">
				<div class="config-title-wrap">
					<span class="config-title">3D Camera Configuration</span>
					<span class="config-tag">Flat-Topped Hex Grid</span>
				</div>
				<button
					type="button"
					class="config-close-btn"
					onclick={() => (isConfigOpen = false)}
					title="Close Configuration Panel"
				>
					✕
				</button>
			</div>

			<div class="config-body">
				<!-- Pitch Angle (Elevation) -->
				<div class="config-row">
					<div class="config-label-row">
						<span class="config-label">Pitch Angle (Elevation)</span>
						<span class="config-value">{cameraConfig.pitchDeg.toFixed(1)}° <span class="sub-val">({(90 - cameraConfig.pitchDeg).toFixed(1)}° from ground)</span></span>
					</div>
					<input
						type="range"
						min="15"
						max="85"
						step="0.5"
						value={cameraConfig.pitchDeg}
						oninput={(e) => renderer?.setPitchDeg(parseFloat(e.currentTarget.value))}
						class="config-slider"
					/>
					<div class="config-hint">True Isometric: 54.7° (arcsin(tan(30°)) = 35.26° elevation)</div>
				</div>

				<!-- Azimuth Angle (Orbit Rotation) -->
				<div class="config-row">
					<div class="config-label-row">
						<span class="config-label">Azimuth Angle (Orbit)</span>
						<span class="config-value">{cameraConfig.azimuthDeg.toFixed(1)}° <span class="sub-val">({(cameraConfig.azimuthDeg * Math.PI / 180).toFixed(2)} rad)</span></span>
					</div>
					<input
						type="range"
						min="0"
						max="360"
						step="1"
						value={cameraConfig.azimuthDeg}
						oninput={(e) => renderer?.setAzimuthDeg(parseFloat(e.currentTarget.value))}
						class="config-slider"
					/>
					<div class="config-hint">Default: 45.0° (π/4 rad) • Click & drag horizontally to orbit</div>
				</div>

				<!-- Field of View (FOV) -->
				<div class="config-row">
					<div class="config-label-row">
						<span class="config-label">Field of View (FOV)</span>
						<span class="config-value">{cameraConfig.fov.toFixed(1)}°</span>
					</div>
					<input
						type="range"
						min="20"
						max="75"
						step="1"
						value={cameraConfig.fov}
						oninput={(e) => renderer?.setFov(parseFloat(e.currentTarget.value))}
						class="config-slider"
					/>
					<div class="config-hint">Default: 38° vertical FOV (cinematic orthographic feel)</div>
				</div>

				<!-- Distance / Radius -->
				<div class="config-row">
					<div class="config-label-row">
						<span class="config-label">Distance / Radius</span>
						<span class="config-value">{cameraConfig.distance.toFixed(1)} <span class="sub-val">units from (0,0,0)</span></span>
					</div>
					<input
						type="range"
						min="10"
						max="60"
						step="0.5"
						value={cameraConfig.distance}
						oninput={(e) => renderer?.setCameraDistance(parseFloat(e.currentTarget.value))}
						class="config-slider"
					/>
					<div class="config-hint">Default: 24.0 units • Mouse wheel or +/- to zoom</div>
				</div>

				<!-- Quick Presets -->
				<div class="config-presets">
					<span class="presets-label">Tactical Presets:</span>
					<div class="preset-buttons">
						<button
							type="button"
							class="preset-btn"
							onclick={() => renderer?.resetCamera()}
						>
							Tactical Standard (57.6°, 0°, 42° FOV, 24u)
						</button>
						<button
							type="button"
							class="preset-btn"
							onclick={() => {
								renderer?.setPitchDeg(54.7);
								renderer?.setAzimuthDeg(45);
								renderer?.setFov(38);
								renderer?.setCameraDistance(26);
							}}
						>
							Isometric Diagonal (54.7°, 45°, 38° FOV, 26u)
						</button>
						<button
							type="button"
							class="preset-btn"
							onclick={() => {
								renderer?.setPitchDeg(75);
								renderer?.setAzimuthDeg(0);
								renderer?.setFov(42);
								renderer?.setCameraDistance(28);
							}}
						>
							Top-Down Overview (75°, 0°, 28u)
						</button>
						<button
							type="button"
							class="preset-btn"
							onclick={() => {
								renderer?.setPitchDeg(45);
								renderer?.setAzimuthDeg(90);
								renderer?.setFov(42);
								renderer?.setCameraDistance(24);
							}}
						>
							Flank Profile (45°, 90°, 24u)
						</button>
					</div>
				</div>
			</div>
		</div>
	{/if}
</div>

<style>
	.map-3d-root {
		width: 100%;
		height: 100%;
		position: relative;
		overflow: hidden;
		background: #050b14;
		cursor: grab;
	}
	.map-3d-root:active {
		cursor: grabbing;
	}

	.camera-hud {
		position: absolute;
		bottom: 16px;
		right: 16px;
		display: flex;
		align-items: center;
		gap: 6px;
		background: rgba(8, 20, 38, 0.88);
		border: 1px solid rgba(56, 189, 248, 0.35);
		border-radius: 6px;
		padding: 5px 8px;
		backdrop-filter: blur(8px);
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.65);
		z-index: 10;
	}

	.hud-divider {
		width: 1px;
		height: 20px;
		background: rgba(56, 189, 248, 0.25);
		margin: 0 2px;
	}

	.cam-badge {
		display: flex;
		align-items: center;
		gap: 6px;
		background: rgba(15, 23, 42, 0.85);
		border: 1px solid rgba(56, 189, 248, 0.25);
		color: #38bdf8;
		border-radius: 4px;
		padding: 4px 8px;
		font-size: 11px;
		font-family: monospace;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.cam-badge:hover,
	.cam-badge.active {
		background: rgba(30, 58, 138, 0.8);
		border-color: #38bdf8;
		color: #ffffff;
		box-shadow: 0 0 10px rgba(56, 189, 248, 0.4);
	}

	.cam-btn {
		background: rgba(15, 23, 42, 0.8);
		border: 1px solid rgba(56, 189, 248, 0.2);
		color: #93c5fd;
		border-radius: 4px;
		padding: 4px 8px;
		font-size: 13px;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.cam-btn:hover {
		background: rgba(30, 58, 138, 0.7);
		border-color: #38bdf8;
		color: #ffffff;
		box-shadow: 0 0 8px rgba(56, 189, 248, 0.4);
	}

	.cam-btn-reset {
		font-size: 10px;
		letter-spacing: 0.05em;
		padding: 5px 6px;
		color: #facc15;
		border-color: rgba(250, 204, 21, 0.3);
	}

	.cam-btn-reset:hover {
		background: rgba(161, 98, 7, 0.6);
		border-color: #facc15;
		color: #fef08a;
		box-shadow: 0 0 10px rgba(250, 204, 21, 0.4);
	}

	/* Detailed Configuration Popover */
	.camera-config-panel {
		position: absolute;
		bottom: 60px;
		right: 16px;
		width: 320px;
		background: rgba(6, 16, 32, 0.94);
		border: 1px solid rgba(56, 189, 248, 0.4);
		border-radius: 8px;
		padding: 14px;
		backdrop-filter: blur(12px);
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.75);
		z-index: 15;
		color: #e2e8f0;
	}

	.config-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		border-bottom: 1px solid rgba(56, 189, 248, 0.2);
		padding-bottom: 8px;
		margin-bottom: 12px;
	}

	.config-title {
		font-size: 13px;
		font-weight: 700;
		color: #38bdf8;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		display: block;
	}

	.config-tag {
		font-size: 10px;
		color: #94a3b8;
		font-family: monospace;
		display: block;
		margin-top: 2px;
	}

	.config-close-btn {
		background: transparent;
		border: none;
		color: #94a3b8;
		font-size: 13px;
		cursor: pointer;
		padding: 2px 6px;
		border-radius: 4px;
	}

	.config-close-btn:hover {
		color: #ffffff;
		background: rgba(255, 255, 255, 0.1);
	}

	.config-body {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.config-row {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.config-label-row {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		font-size: 12px;
	}

	.config-label {
		font-weight: 600;
		color: #cbd5e1;
	}

	.config-value {
		font-family: monospace;
		font-weight: 700;
		color: #38bdf8;
	}

	.sub-val {
		font-size: 10px;
		color: #64748b;
		font-weight: 400;
	}

	.config-slider {
		width: 100%;
		accent-color: #38bdf8;
		cursor: pointer;
		height: 4px;
	}

	.config-hint {
		font-size: 10px;
		color: #64748b;
	}

	.config-presets {
		margin-top: 4px;
		border-top: 1px solid rgba(56, 189, 248, 0.15);
		padding-top: 10px;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.presets-label {
		font-size: 11px;
		font-weight: 600;
		color: #94a3b8;
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}

	.preset-buttons {
		display: flex;
		flex-direction: column;
		gap: 5px;
	}

	.preset-btn {
		background: rgba(15, 23, 42, 0.85);
		border: 1px solid rgba(56, 189, 248, 0.25);
		color: #bae6fd;
		border-radius: 4px;
		padding: 5px 8px;
		font-size: 11px;
		text-align: left;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.preset-btn:hover {
		background: rgba(30, 58, 138, 0.7);
		border-color: #38bdf8;
		color: #ffffff;
	}
</style>
