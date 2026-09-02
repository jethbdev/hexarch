<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { getState, setState } from '$lib/engine/state/gameState.svelte';
	import { dispatch } from '$lib/engine/core/CommandDispatcher';
	import { gameEventBus } from '$lib/engine/core/EventBus';
	import { getMovableHexes } from '$lib/engine/units/UnitMovement';
	import { getAttackableHexes } from '$lib/engine/units/UnitCombat';
	import { HexNavalRenderer, type CameraConfig } from '$lib/render3d/HexNavalRenderer';
	import { isInPlayerDeploymentZone } from '$lib/engine/helpers/hexUtils';
	import type { HexCoord, UnitType } from '$lib/engine/state/types';

	const gs = getState();

	let containerEl = $state<HTMLDivElement | null>(null);
	let renderer: HexNavalRenderer | null = null;
	const unsubscribes: Array<() => void> = [];


	// ---------------------------------------------------------------------------
	// Interaction handlers
	// ---------------------------------------------------------------------------

	function handleHexClick(q: number, r: number) {
		const { selectedUnit, movableHexes, attackableHexes, pendingAction } = gs.ui;
		const key = `${q},${r}`;

		// Setup phase placement
		if (gs.turn.phase === 'setup') {
			const player = gs.turn.currentPlayer;
			const isDeployable = isInPlayerDeploymentZone({ q, r }, player) || gs.debug.enabled;

			const tile = gs.map.tiles.get(key);
			if (isDeployable && tile && tile.terrain !== 'island') {
				const existingUnit = gs.units.find((u) => u.hex.q === q && u.hex.r === r);
				if (!existingUnit) {
					const playerUnits = gs.units.filter((u) => u.playerId === player);
					const squadOrder: UnitType[] = [
						'tank',
						'artillery',
						'anti_air',
						'recon',
						'submarine',
						'destroyer',
						'mine_layer'
					];
					const nextType = squadOrder[playerUnits.length % squadOrder.length];
					dispatch({
						type: 'DEPLOY_UNIT',
						unitType: nextType,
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
			const isOwn = unitOnHex.playerId === gs.turn.currentPlayer;
			const isBattle = gs.turn.phase === 'battle';
			const movable = isOwn && isBattle && !unitOnHex.hasMoved && gs.turn.ap >= 1
				? getMovableHexes(getState(), unitOnHex.id)
				: new Set<string>();
			const attackable = isOwn && isBattle && !unitOnHex.hasActed && gs.turn.ap >= 1
				? getAttackableHexes(getState(), unitOnHex.id)
				: new Set<string>();

			setState((s) => {
				s.ui.selectedUnit = unitOnHex.id;
				s.ui.selectedHex = { q, r };
				s.ui.pendingAction = null;
				s.ui.movableHexes = movable;
				s.ui.attackableHexes = attackable;
			});
		} else {
			setState((s) => {
				s.ui.selectedUnit = null;
				s.ui.selectedHex = { q, r };
				s.ui.pendingAction = null;
				s.ui.movableHexes = new Set();
				s.ui.attackableHexes = new Set();
			});
		}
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
			onHexHover: handleHexHover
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
				if (unit) {
					renderer.triggerDroneReconEffect(unit.hex, unit.hex);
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
				if (unit && e.targetHex) {
					renderer.triggerDroneJamEffect(unit.hex, [e.targetHex]);
				}
			}),
			gameEventBus.on('ability:armor_push', (e) => {
				if (!renderer) return;
				const unit = gs.units.find((u) => u.id === e.unitId);
				if (unit) {
					renderer.triggerArmorPushEffect(unit.hex, unit.hex);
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

<div class="map-3d-root" bind:this={containerEl}></div>

<style>
	.map-3d-root {
		width: 100%;
		height: 100%;
		position: relative;
		overflow: hidden;
		background: #050b14;
	}
</style>

