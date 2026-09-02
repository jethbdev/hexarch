<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { goto } from '$app/navigation';
	import { getState, setState } from '$lib/engine/state/gameState.svelte';
	import { dispatch } from '$lib/engine/core/CommandDispatcher';
	import { getMovableHexes } from '$lib/engine/units/UnitMovement';
	import { getAttackableHexes } from '$lib/engine/units/UnitCombat';
	import MapRoot3D from '$lib/components/map/MapRoot3D.svelte';
	import TacticalTopHud from '$lib/components/game/TacticalTopHud.svelte';
	import TacticalUnitDossier from '$lib/components/game/TacticalUnitDossier.svelte';
	import TacticalCommandHud from '$lib/components/game/TacticalCommandHud.svelte';
	import TacticalCombatLog from '$lib/components/game/TacticalCombatLog.svelte';
	import MatchOutcomeModal from '$lib/components/game/MatchOutcomeModal.svelte';
	import TacticalDevPanel from '$lib/components/debug/TacticalDevPanel.svelte';


	const gs = getState();
	let roundSeconds = $state(45);
	let isSettingsOpen = $state(false);
	let timerInterval: ReturnType<typeof setInterval> | null = null;

	const curTurn = $derived(gs.turn.round);
	const matchResult = $derived(gs.matchResult);
	const isTimerPaused = $derived(gs.debug.timerPaused ?? true);


	// Turn countdown timer
	onMount(() => {
		timerInterval = setInterval(() => {
			if (gs.matchResult || isTimerPaused) return;
			if (roundSeconds <= 1) {
				handleEndTurn();
				roundSeconds = 45;
			} else {
				roundSeconds -= 1;
			}
		}, 1000);
	});


	onDestroy(() => {
		if (timerInterval) clearInterval(timerInterval);
	});

	$effect(() => {
		// Reset timer whenever turn round changes
		if (curTurn) {
			roundSeconds = 45;
		}
	});

	function handleEndTurn() {
		dispatch({ type: 'END_TURN' });
		roundSeconds = 45;
	}

	function handleConcede() {
		setState((s) => {
			s.matchResult = { winnerId: 1, condition: 'elimination' };
		});
	}


	// Keyboard shortcuts for tactical actions
	function handleKeyDown(e: KeyboardEvent) {
		if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

		const selectedUnitId = gs.ui.selectedUnit;
		const selectedUnit = selectedUnitId ? gs.units.find((u) => u.id === selectedUnitId) : null;
		const isOwn = selectedUnit && selectedUnit.playerId === gs.turn.currentPlayer;

		if (e.key === 'Escape') {
			setState((s) => {
				s.ui.selectedUnit = null;
				s.ui.selectedHex = null;
				s.ui.pendingAction = null;
				s.ui.movableHexes = new Set();
				s.ui.attackableHexes = new Set();
			});
			return;
		}

		if (e.key === ' ' || e.code === 'Space') {
			e.preventDefault();
			handleEndTurn();
			return;
		}

		if (!selectedUnit || !isOwn || gs.turn.phase !== 'battle') return;

		if (e.key === 'm' || e.key === 'M') {
			if (gs.turn.ap >= 1 && !selectedUnit.hasMoved) {
				const movable = getMovableHexes(getState(), selectedUnit.id);
				setState((s) => {
					s.ui.pendingAction = { type: 'move', unitId: selectedUnit.id };
					s.ui.movableHexes = movable;
					s.ui.attackableHexes = new Set();
				});
			}
		} else if (e.key === 'a' || e.key === 'A') {
			if (gs.turn.ap >= 1 && !selectedUnit.hasActed) {
				const attackable = getAttackableHexes(getState(), selectedUnit.id);
				setState((s) => {
					s.ui.pendingAction = { type: 'attack', unitId: selectedUnit.id };
					s.ui.attackableHexes = attackable;
					s.ui.movableHexes = new Set();
				});
			}
		} else if (e.key === 'd' || e.key === 'D') {
			if (gs.turn.ap >= 1 && !selectedUnit.isDefending && !selectedUnit.hasActed) {
				dispatch({ type: 'DEFEND', unitId: selectedUnit.id });
			}
		} else if (e.key === 'e' || e.key === 'E') {
			if (selectedUnit.abilityName && gs.turn.ap >= selectedUnit.abilityCost && selectedUnit.currentCooldown === 0) {
				setState((s) => {
					s.ui.pendingAction = { type: 'ability', unitId: selectedUnit.id };
					s.ui.movableHexes = new Set();
					s.ui.attackableHexes = new Set();
				});
			}
		} else if (e.key === 's' || e.key === 'S') {
			if (gs.turn.ap >= 1 && !selectedUnit.hasActed) {
				dispatch({ type: 'SCAN', unitId: selectedUnit.id });
			}
		}
	}
</script>

<svelte:window onkeydown={handleKeyDown} />

<div class="battlefield-viewport">
	<!-- FULLSCREEN 3D WEBGL BATTLEFIELD CANVAS -->
	<div class="battlefield-canvas-layer">
		<MapRoot3D />
	</div>

	<!-- TACTICAL CYBER-SERAPH HUD OVERLAY LAYER -->
	<div class="hud-overlay-layer">
		<!-- Top Telemetry & Status HUD Bar -->
		<TacticalTopHud
			{roundSeconds}
			onConcede={handleConcede}
			onSettings={() => (isSettingsOpen = !isSettingsOpen)}
		/>

		<!-- Left Flank Unit Telemetry Dossier -->
		<TacticalUnitDossier />

		<!-- Right Flank Live Combat Telemetry Feed -->
		<TacticalCombatLog />

		<!-- Bottom Action Command Matrix & AP Pool -->
		<TacticalCommandHud
			{roundSeconds}
			onEndTurn={handleEndTurn}
		/>

		<!-- Tactical Dev Studio Panel -->
		{#if gs.debug.enabled}
			<TacticalDevPanel />
		{/if}
	</div>


	<!-- VICTORY / DEFEAT MODAL OVERLAY -->
	{#if matchResult}
		<MatchOutcomeModal
			winnerId={matchResult.winnerId}
			reason={matchResult.condition === 'capture' ? 'Strategic control zone secured' : 'Hostile battleframes eliminated'}
			onReturn={() => goto('/client')}
		/>
	{/if}

</div>

<style>
	.battlefield-viewport {
		width: 100vw;
		height: 100vh;
		position: relative;
		overflow: hidden;
		background: #070b12;
	}

	.battlefield-canvas-layer {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		z-index: 0;
	}

	.hud-overlay-layer {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		z-index: 10;
		pointer-events: none;
	}
</style>
