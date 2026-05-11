<script lang="ts">
	import { dispatch } from '$lib/engine/core/CommandDispatcher';
	import { getState, setState } from '$lib/engine/state/gameState.svelte';
	import { getAttackableHexes } from '$lib/engine/units/UnitCombat';
	import { getMovableHexes } from '$lib/engine/units/UnitMovement';
	import { SCAN_CAPABLE_TYPES } from '$lib/engine/state/constants';
	import ActionCard from '$lib/components/ui/ActionCard.svelte';
	import PlanningOverlay from '$lib/components/planning/PlanningOverlay.svelte';

	const gs = getState();

	const selectedUnitData = $derived(
		gs.ui.selectedUnit ? (gs.units.find((u) => u.id === gs.ui.selectedUnit) ?? null) : null
	);

	const isBattle = $derived(gs.turn.phase === 'battle');
	const selectedUnitIsOwn = $derived(
		selectedUnitData !== null && selectedUnitData.playerId === gs.turn.currentPlayer
	);

	const terrainLegend = [
		{ name: 'OPEN SEA', color: 'rgba(10,32,64,0.8)', stroke: 'rgba(59,130,246,0.2)' },
		{ name: 'ISLAND', color: 'rgba(26,53,32,0.8)', stroke: 'rgba(34,200,100,0.3)' },
		{ name: 'STORM', color: 'rgba(26,16,53,0.8)', stroke: 'rgba(120,80,255,0.4)' },
		{ name: 'CURRENT', color: 'rgba(5,48,48,0.8)', stroke: 'rgba(0,180,220,0.4)' },
		{ name: 'HIGH TERRAIN', color: 'rgba(42,26,16,0.8)', stroke: '#4a3020' }
	];

	type ActionId = 'move' | 'attack' | 'ability' | 'scan' | 'defend';
	type ActionLabelColor = 'blue' | 'red' | 'gold' | 'green';

	const pendingActionType = $derived(gs.ui.pendingAction?.type ?? null);

	const availableActions = $derived.by(() => {
		if (!isBattle || !selectedUnitData || !selectedUnitIsOwn) return [];
		if (gs.turn.ap < 1) return [];

		const unit = selectedUnitData;
		const actions: Array<{
			id: ActionId;
			label: string;
			cost: string;
			desc: string;
			color: ActionLabelColor;
		}> = [];

		// MOVE: major action if not moved yet.
		if (!unit.hasMoved) {
			actions.push({
				id: 'move',
				label: 'MOVE',
				cost: '1 AP',
				desc: 'Reposition unit',
				color: 'blue'
			});
		}

		// ATTACK / ABILITY / SCAN: only if major action not spent yet.
		if (!unit.hasActed) {
			actions.push({
				id: 'attack',
				label: 'ATTACK',
				cost: '1 AP',
				desc: 'Strike enemy unit',
				color: 'red'
			});

			const abilityReady =
				!unit.isDisabled && unit.currentCooldown === 0 && gs.turn.ap >= unit.abilityCost;
			if (abilityReady) {
				actions.push({
					id: 'ability',
					label: unit.abilityName.toUpperCase(),
					cost: `${unit.abilityCost} AP`,
					desc: 'Use unit ability',
					color: 'gold'
				});
			}

			const scanReady = (SCAN_CAPABLE_TYPES as readonly string[]).includes(unit.type);
			if (scanReady) {
				actions.push({
					id: 'scan',
					label: 'SCAN',
					cost: '1 AP',
					desc: 'Reveal fogged tiles',
					color: 'blue'
				});
			}
		}

		// DEFEND: only if not already defending and no major action spent yet.
		if (!unit.isDefending && !unit.hasActed) {
			actions.push({
				id: 'defend',
				label: 'DEFEND',
				cost: '1 AP',
				desc: 'Reduce incoming damage',
				color: 'green'
			});
		}

		return actions;
	});

	function clearBattleTargeting() {
		setState((s) => {
			s.ui.pendingAction = null;
			s.ui.movableHexes = new Set();
			s.ui.attackableHexes = new Set();
		});
	}

	function startMoveTargeting() {
		if (!selectedUnitData) return;
		const movable = getMovableHexes(getState(), selectedUnitData.id);
		setState((s) => {
			s.ui.pendingAction = { type: 'move', unitId: selectedUnitData.id };
			s.ui.movableHexes = movable;
			s.ui.attackableHexes = new Set();
		});
	}

	function startAttackTargeting() {
		if (!selectedUnitData) return;
		const attackable = getAttackableHexes(getState(), selectedUnitData.id);
		setState((s) => {
			s.ui.pendingAction = { type: 'attack', unitId: selectedUnitData.id };
			s.ui.attackableHexes = attackable;
			s.ui.movableHexes = new Set();
		});
	}

	function startAbilityTargeting() {
		if (!selectedUnitData) return;
		setState((s) => {
			s.ui.pendingAction = { type: 'ability', unitId: selectedUnitData.id };
			s.ui.movableHexes = new Set();
			s.ui.attackableHexes = new Set();
		});
	}

	function onActionClicked(actionId: ActionId) {
		if (!selectedUnitData || selectedUnitData.playerId !== gs.turn.currentPlayer) return;

		// Clicking the same action while targeting cancels it.
		if (gs.ui.pendingAction && gs.ui.pendingAction.type === actionId) {
			clearBattleTargeting();
			return;
		}

		switch (actionId) {
			case 'move':
				startMoveTargeting();
				return;
			case 'attack':
				startAttackTargeting();
				return;
			case 'ability':
				startAbilityTargeting();
				return;
			case 'scan':
				clearBattleTargeting();
				dispatch({ type: 'SCAN', unitId: selectedUnitData.id });
				return;
			case 'defend':
				clearBattleTargeting();
				dispatch({ type: 'DEFEND', unitId: selectedUnitData.id });
				return;
			default:
				return;
		}
	}
</script>

<div class="bottom-bar">
	<!-- Terrain legend -->
	<div class="legend-strip">
		{#each terrainLegend as t (t.name)}
			<div class="legend-chip">
				<div class="legend-swatch" style:background={t.color} style:border-color={t.stroke}></div>
				<span class="l-name">{t.name}</span>
			</div>
		{/each}
	</div>

	{#if gs.turn.phase === 'setup'}
		<PlanningOverlay />
	{/if}

	{#if isBattle}
		<div class="actions-area">
			<div class="actions-header">
				<div class="actions-label">◈ Combat Actions</div>
				<div class="actions-sub-label">
					{#if pendingActionType}
						Targeting: {pendingActionType.toUpperCase()}
					{:else}
						{#if selectedUnitData === null}SELECT A UNIT...{:else if !selectedUnitIsOwn}WAIT FOR YOUR TURN{:else}CHOOSE A COMMAND{/if}
					{/if}
				</div>
			</div>

			{#if selectedUnitData === null}
				<div class="actions-placeholder">SELECT A UNIT...</div>
			{:else if !selectedUnitIsOwn}
				<div class="actions-placeholder">WAIT FOR YOUR TURN</div>
			{:else if availableActions.length === 0}
				<div class="actions-placeholder">NO ACTIONS AVAILABLE</div>
			{:else}
				<div class="action-cards">
					{#each availableActions as action (action.id)}
						<ActionCard
							id={action.id}
							name={action.label}
							cost={action.cost}
							desc={action.desc}
							color={action.color === 'red' ? 'red' : action.color === 'green' ? 'blue' : 'blue'}
							selected={pendingActionType === action.id}
							onclick={() => onActionClicked(action.id)}
						/>
					{/each}
				</div>
			{/if}
		</div>
	{/if}
</div>

<style>
	.bottom-bar {
		flex-shrink: 0;
		border-top: 1px solid var(--border-dim);
		background: linear-gradient(0deg, rgba(59, 130, 246, 0.04), transparent);
		box-shadow:
			0 -2px 4px rgba(0, 0, 0, 0.3),
			0 0 0 1px rgba(0, 0, 0, 0.4),
			inset 0 -1px 0 rgba(255, 255, 255, 0.01);
	}

	.legend-strip {
		display: flex;
		gap: 6px;
		padding: 8px 14px;
		border-bottom: 1px solid var(--border-dim);
		flex-wrap: wrap;
	}
	.legend-chip {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 4px 8px;
		border: 1px solid rgba(59, 130, 246, 0.1);
		border-radius: 2px;
		background: rgba(59, 130, 246, 0.03);
	}
	.legend-swatch {
		width: 16px;
		height: 16px;
		border-radius: 2px;
		border-width: 1px;
		border-style: solid;
	}
	.l-name {
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.1em;
		color: var(--text-muted);
		text-transform: uppercase;
	}

	.actions-area {
		padding: 10px 14px 12px;
	}
	.actions-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 8px;
	}
	.actions-label {
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.18em;
		color: var(--text-muted);
		text-transform: uppercase;
	}
	.actions-sub-label {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.actions-placeholder {
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--text-muted);
		letter-spacing: 0.14em;
		text-transform: uppercase;
		padding: 12px 6px;
		border: 1px dashed rgba(59, 130, 246, 0.22);
		border-radius: 3px;
		background: rgba(59, 130, 246, 0.03);
	}

	.action-cards {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: 8px;
	}
</style>
