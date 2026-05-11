<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { dispatch } from '$lib/engine/core/CommandDispatcher';
	import { setContext } from 'svelte';
	import type { UnitState, TurnState } from '$lib/engine/state/types';
	import type { ActionDescriptor } from './actionTypes';

	const gs = getState();

	const selectedUnit = $derived(
		gs.units.find((u) => u.id === gs.ui.selectedUnit) ?? null
	);

	const isOwnUnit = $derived(
		selectedUnit !== null && selectedUnit.playerId === gs.turn.currentPlayer
	);

	const availableActions = $derived(computeAvailableActions(selectedUnit, gs.turn));

	function computeAvailableActions(
		unit: UnitState | null,
		turn: TurnState
	): ActionDescriptor[] {
		if (!unit || unit.playerId !== turn.currentPlayer) return [];
		if (turn.ap <= 0) return [];

		const actions: ActionDescriptor[] = [];

		if (!unit.hasMoved && turn.ap >= 1) {
			actions.push({
				id: 'move',
				label: 'MOVE',
				cost: 1,
				color: 'blue',
				available: true
			});
		}
		if (!unit.hasActed && turn.ap >= 1) {
			actions.push({
				id: 'attack',
				label: 'ATTACK',
				cost: 1,
				color: 'red',
				available: true
			});
			actions.push({
				id: 'ability',
				label: unit.abilityName.toUpperCase(),
				cost: unit.abilityCost,
				color: 'gold',
				available: unit.currentCooldown === 0 && turn.ap >= unit.abilityCost,
				cooldown: unit.currentCooldown
			});
			actions.push({
				id: 'scan',
				label: 'SCAN',
				cost: 1,
				color: 'blue',
				available: true
			});
		}
		if (!unit.isDefending && !unit.hasActed && turn.ap >= 1) {
			actions.push({
				id: 'defend',
				label: 'DEFEND',
				cost: 1,
				color: 'green',
				available: true
			});
		}

		return actions;
	}

	setContext('actionCommand', {
		get selectedUnit() {
			return selectedUnit;
		},
		get isOwnUnit() {
			return isOwnUnit;
		},
		get availableActions() {
			return availableActions;
		},
		dispatch
	});
</script>
