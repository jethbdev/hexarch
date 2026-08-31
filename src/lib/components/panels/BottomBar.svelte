<script lang="ts">
	import { dispatch } from '$lib/engine/core/CommandDispatcher';
	import { getState, setState } from '$lib/engine/state/gameState.svelte';
	import { getAttackableHexes } from '$lib/engine/units/UnitCombat';
	import { getMovableHexes } from '$lib/engine/units/UnitMovement';
	import { SCAN_CAPABLE_TYPES } from '$lib/engine/state/constants';
	import PlanningOverlay from '$lib/components/planning/PlanningOverlay.svelte';

	const gs = getState();

	const selectedUnitData = $derived(
		gs.ui.selectedUnit ? (gs.units.find((u) => u.id === gs.ui.selectedUnit) ?? null) : null
	);

	const isBattle = $derived(gs.turn.phase === 'battle');
	const selectedUnitIsOwn = $derived(
		selectedUnitData !== null && selectedUnitData.playerId === gs.turn.currentPlayer
	);

	type ActionId = 'move' | 'attack' | 'ability' | 'scan' | 'defend';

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
			color: 'cyan' | 'red' | 'amber' | 'green';
			key: string;
		}> = [];

		// MOVE
		if (!unit.hasMoved) {
			actions.push({
				id: 'move',
				label: 'MOVE',
				cost: '1 AP',
				desc: 'Reposition unit',
				color: 'cyan',
				key: 'M'
			});
		}

		// ATTACK / ABILITY / SCAN
		if (!unit.hasActed) {
			actions.push({
				id: 'attack',
				label: 'ATTACK',
				cost: '1 AP',
				desc: 'Strike enemy unit',
				color: 'red',
				key: 'A'
			});

			const abilityReady =
				!unit.isDisabled && unit.currentCooldown === 0 && gs.turn.ap >= unit.abilityCost;
			if (abilityReady) {
				actions.push({
					id: 'ability',
					label: unit.abilityName.toUpperCase(),
					cost: `${unit.abilityCost} AP`,
					desc: 'Unit ability',
					color: 'amber',
					key: 'E'
				});
			}

			const scanReady = (SCAN_CAPABLE_TYPES as readonly string[]).includes(unit.type);
			if (scanReady) {
				actions.push({
					id: 'scan',
					label: 'SCAN',
					cost: '1 AP',
					desc: 'Reveal fogged tiles',
					color: 'cyan',
					key: 'S'
				});
			}
		}

		// DEFEND
		if (!unit.isDefending && !unit.hasActed) {
			actions.push({
				id: 'defend',
				label: 'DEFEND',
				cost: '1 AP',
				desc: 'Brace armor',
				color: 'green',
				key: 'D'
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

<div class="actions panel clip">
	<div class="actions-head">
		<span>◆ COMBAT ACTIONS</span>
		<span class="sel-tag">
			{#if pendingActionType}
				TARGETING: {pendingActionType.toUpperCase()}
			{:else if selectedUnitData}
				{selectedUnitData.type.replace(/_/g, ' ').toUpperCase()}
			{:else}
				SELECT A UNIT...
			{/if}
		</span>
	</div>

	{#if gs.turn.phase === 'setup'}
		<PlanningOverlay />
	{:else if isBattle}
		{#if selectedUnitData === null}
			<div class="actions-body">
				Select a friendly unit to review its loadout and issue tactical commands.
			</div>
		{:else if !selectedUnitIsOwn}
			<div class="actions-body">
				Hostile vessel targeted. Awaiting friendly turn actions.
			</div>
		{:else if availableActions.length === 0}
			<div class="actions-body">
				All actions spent for <b>{selectedUnitData.type.replace(/_/g, ' ').toUpperCase()}</b> this turn.
			</div>
		{:else}
			<div class="action-chips">
				{#each availableActions as action (action.id)}
					<button
						class="act-chip"
						class:active={pendingActionType === action.id}
						class:cyan={action.color === 'cyan'}
						class:red={action.color === 'red'}
						class:amber={action.color === 'amber'}
						class:green={action.color === 'green'}
						onclick={() => onActionClicked(action.id)}
					>
						<span class="act-name">{action.label}</span>
						<span class="act-cost">{action.cost}</span>
					</button>
				{/each}
			</div>
		{/if}
	{/if}
</div>

<style>
	.actions {
		grid-area: actions;
		display: flex;
		flex-direction: column;
		justify-content: center;
		padding: 0 16px;
		background: #121824;
		border-left: 3px solid var(--rivals-gold);
		box-shadow: inset 3px 0 12px -6px rgba(245, 197, 24, 0.4);
		overflow: hidden;
		height: 100%;
	}

	.actions-head {
		display: flex;
		justify-content: space-between;
		gap: 10px;
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		letter-spacing: 0.08em;
		color: #64748b;
		text-transform: uppercase;
		margin-bottom: 5px;
	}

	.sel-tag {
		color: var(--rivals-gold);
		font-weight: 900;
		font-style: italic;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.actions-body {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 800;
		color: #94a3b8;
		line-height: 1.4;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.actions-body b {
		color: #ffffff;
		font-style: italic;
	}

	.action-chips {
		display: flex;
		gap: 8px;
		align-items: center;
		overflow-x: auto;
	}

	.act-chip {
		display: flex;
		align-items: center;
		gap: 8px;
		background: #090d14;
		border: 1px solid #28364a;
		padding: 7px 14px;
		cursor: pointer;
		color: #cbd5e1;
		font-family: var(--f-hud);
		font-weight: 900;
		font-style: italic;
		font-size: 13px;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		transform: skewX(-8deg);
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
		transition: all 0.15s ease;
		flex-shrink: 0;
	}

	.act-chip span {
		transform: skewX(8deg);
	}

	.act-chip:hover {
		transform: skewX(-8deg) translateY(-2px);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
	}

	.act-chip.cyan:hover,
	.act-chip.cyan.active {
		border-color: #38bdf8;
		color: #ffffff;
		background: rgba(56, 189, 248, 0.2);
		box-shadow: 0 0 14px rgba(56, 189, 248, 0.4);
	}

	.act-chip.red:hover,
	.act-chip.red.active {
		border-color: #ef4444;
		color: #ffffff;
		background: rgba(239, 68, 68, 0.2);
		box-shadow: 0 0 14px rgba(239, 68, 68, 0.4);
	}

	.act-chip.amber:hover,
	.act-chip.amber.active {
		border-color: var(--rivals-gold);
		color: #000000;
		background: linear-gradient(90deg, #facc15, #ca8a04);
		box-shadow: 0 0 16px rgba(245, 197, 24, 0.6);
	}

	.act-chip.green:hover,
	.act-chip.green.active {
		border-color: #10b981;
		color: #ffffff;
		background: rgba(16, 185, 129, 0.2);
		box-shadow: 0 0 14px rgba(16, 185, 129, 0.4);
	}

	.act-cost {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		color: #94a3b8;
		background: rgba(255, 255, 255, 0.08);
		padding: 1px 5px;
		border-radius: 1px;
	}
</style>

