<script lang="ts">
	import { getContext } from 'svelte';
	import { getState, setState } from '$lib/engine/state/gameState.svelte';
	import { dispatch } from '$lib/engine/core/CommandDispatcher';
	import { resolveSkin } from '$lib/skins/registry/SkinRegistry';
	import HpBar from '$lib/components/ui/HpBar.svelte';
	import Button from '$lib/components/primitives/Button.svelte';
	import type { ActionCommandContext, ActionDescriptor } from './actionTypes';

	const gs = getState();
	const cmd = getContext<ActionCommandContext>('actionCommand');

	const selectedUnit = $derived(cmd.selectedUnit);
	const isOwnUnit = $derived(cmd.isOwnUnit);
	const availableActions = $derived(cmd.availableActions);
	const pendingAction = $derived(gs.ui.pendingAction);

	const SkinComponent = $derived(
		selectedUnit ? resolveSkin(selectedUnit.type, selectedUnit.faction, selectedUnit.skin) : null
	);

	function selectAction(actionId: string) {
		if (!selectedUnit) return;

		if (actionId === 'defend') {
			dispatch({ type: 'DEFEND', unitId: selectedUnit.id });
			return;
		}
		if (actionId === 'scan') {
			dispatch({ type: 'SCAN', unitId: selectedUnit.id });
			return;
		}

		// For move/attack/ability: set pending action mode
		setState((s) => {
			s.ui.pendingAction = {
				type: actionId as 'move' | 'attack' | 'ability',
				unitId: selectedUnit.id
			};
		});
	}

	function deselect() {
		setState((s) => {
			s.ui.selectedUnit = null;
			s.ui.selectedHex = null;
			s.ui.movableHexes = new Set();
			s.ui.attackableHexes = new Set();
			s.ui.pendingAction = null;
		});
	}

	function endTurn() {
		dispatch({ type: 'END_TURN' });
	}

	function getActionBorderColor(action: ActionDescriptor): string {
		switch (action.color) {
			case 'red':
				return 'var(--red)';
			case 'gold':
				return 'var(--gold)';
			case 'green':
				return 'var(--green)';
			default:
				return 'var(--primary)';
		}
	}

	function getActionGlow(action: ActionDescriptor): string {
		switch (action.color) {
			case 'red':
				return 'var(--red-glow)';
			case 'gold':
				return 'var(--gold-glow)';
			case 'green':
				return 'rgba(34, 238, 136, 0.15)';
			default:
				return 'var(--primary-glow)';
		}
	}

	function getActionBg(action: ActionDescriptor): string {
		switch (action.color) {
			case 'red':
				return 'rgba(255,51,85,0.08)';
			case 'gold':
				return 'rgba(255,204,68,0.08)';
			case 'green':
				return 'rgba(34,238,136,0.08)';
			default:
				return 'rgba(59,130,246,0.08)';
		}
	}

	const terrainLegend = [
		{ name: 'OPEN SEA', color: 'rgba(10,32,64,0.8)', stroke: 'rgba(59,130,246,0.2)' },
		{ name: 'ISLAND', color: 'rgba(26,53,32,0.8)', stroke: 'rgba(34,200,100,0.3)' },
		{ name: 'STORM', color: 'rgba(26,16,53,0.8)', stroke: 'rgba(120,80,255,0.4)' },
		{ name: 'CURRENT', color: 'rgba(5,48,48,0.8)', stroke: 'rgba(0,180,220,0.4)' },
		{ name: 'HIGH TERRAIN', color: 'rgba(42,26,16,0.8)', stroke: '#4a3020' }
	];
</script>

<div class="action-command-bar">
	{#if selectedUnit && isOwnUnit}
		<!-- Unit info section -->
		<div class="unit-info">
			<div class="unit-portrait">
				{#if SkinComponent}
					<SkinComponent size={36} />
				{/if}
			</div>
			<div class="unit-details">
				<div class="unit-name">{selectedUnit.type.replace(/_/g, ' ').toUpperCase()}</div>
				<div class="unit-hp-row">
					<HpBar current={selectedUnit.hp} max={selectedUnit.maxHp} />
					<span class="hp-text">{selectedUnit.hp}/{selectedUnit.maxHp}</span>
				</div>
				<div class="unit-stat-row">
					<span class="mini-stat">MOV {selectedUnit.move}</span>
					<span class="mini-stat">RNG {selectedUnit.range}</span>
					<span class="mini-stat">DMG {selectedUnit.damage}</span>
				</div>
			</div>
			<div class="ap-pips">
				{#each Array(2) as _, i}
					<div class="pip" class:filled={i < gs.turn.ap}></div>
				{/each}
				<span class="ap-label">AP</span>
			</div>
		</div>

		<!-- Action buttons -->
		<div class="action-buttons">
			{#each availableActions as action (action.id)}
				<button
					class="cmd-btn"
					class:active={pendingAction?.type === action.id}
					class:unavailable={!action.available}
					disabled={!action.available}
					style:--btn-border={getActionBorderColor(action)}
					style:--btn-glow={getActionGlow(action)}
					style:--btn-bg={getActionBg(action)}
					onclick={() => selectAction(action.id)}
				>
					<span class="cmd-label">{action.label}</span>
					<span class="cmd-cost">
						{action.cost} AP
						{#if action.cooldown && action.cooldown > 0}
							<span class="cd-badge">CD {action.cooldown}</span>
						{/if}
					</span>
				</button>
			{/each}
		</div>

		<!-- Right side controls -->
		<div class="bar-controls">
			<Button variant="ghost" size="sm" onclick={deselect}>DESELECT</Button>
			<Button variant="danger" size="sm" onclick={endTurn}>END TURN</Button>
		</div>
	{:else}
		<!-- Default: terrain legend + prompt -->
		<div class="default-bar">
			<div class="legend-strip">
				{#each terrainLegend as t (t.name)}
					<div class="legend-chip">
						<div
							class="legend-swatch"
							style:background={t.color}
							style:border-color={t.stroke}
						></div>
						<span class="l-name">{t.name}</span>
					</div>
				{/each}
			</div>
			<div class="prompt-row">
				<span class="prompt-text">SELECT A UNIT TO COMMAND</span>
				<div class="prompt-controls">
					<Button variant="danger" size="sm" onclick={endTurn}>END TURN</Button>
				</div>
			</div>
		</div>
	{/if}
</div>

<style>
	.action-command-bar {
		flex-shrink: 0;
		border-top: 1px solid var(--border-dim);
		background: linear-gradient(0deg, rgba(59, 130, 246, 0.04), transparent);
		box-shadow:
			0 -2px 4px rgba(0, 0, 0, 0.3),
			0 0 0 1px rgba(0, 0, 0, 0.4),
			inset 0 -1px 0 rgba(255, 255, 255, 0.01);
		padding: 8px 14px;
		display: flex;
		align-items: center;
		gap: 14px;
		min-height: 64px;
	}

	/* Unit info section */
	.unit-info {
		display: flex;
		align-items: center;
		gap: 10px;
		flex-shrink: 0;
	}
	.unit-portrait {
		width: 40px;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		border: 1px solid var(--border-primary);
		border-radius: 3px;
		background: var(--bg-card);
		overflow: hidden;
	}
	.unit-details {
		display: flex;
		flex-direction: column;
		gap: 2px;
		min-width: 100px;
	}
	.unit-name {
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.14em;
		color: var(--text);
	}
	.unit-hp-row {
		display: flex;
		align-items: center;
		gap: 6px;
	}
	.hp-text {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		white-space: nowrap;
	}
	.unit-stat-row {
		display: flex;
		gap: 6px;
	}
	.mini-stat {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		background: var(--bg-raised);
		border: 1px solid var(--border-dim);
		border-radius: 2px;
		padding: 1px 4px;
	}

	/* AP pips */
	.ap-pips {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 3px;
		flex-shrink: 0;
	}
	.pip {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		border: 1.5px solid var(--primary);
		background: transparent;
		transition: background 0.2s;
	}
	.pip.filled {
		background: var(--primary);
		box-shadow: 0 0 6px var(--primary-glow-strong);
	}
	.ap-label {
		font-family: var(--font-mono);
		font-size: 7px;
		color: var(--text-dim);
		letter-spacing: 0.1em;
	}

	/* Action buttons */
	.action-buttons {
		display: flex;
		gap: 6px;
		flex: 1;
		flex-wrap: wrap;
	}
	.cmd-btn {
		min-width: 80px;
		height: 44px;
		padding: 4px 10px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 2px;
		background: var(--btn-bg);
		border: 1px solid var(--btn-border);
		border-radius: 3px;
		cursor: pointer;
		transition:
			all 0.12s,
			box-shadow 0.15s;
	}
	.cmd-btn:hover:not(:disabled) {
		box-shadow: 0 0 14px var(--btn-glow);
		transform: translateY(-1px);
	}
	.cmd-btn.active {
		background: var(--btn-glow);
		box-shadow:
			0 0 18px var(--btn-glow),
			inset 0 0 8px var(--btn-glow);
	}
	.cmd-btn.unavailable {
		opacity: 0.35;
		cursor: not-allowed;
	}
	.cmd-label {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.1em;
		color: var(--text);
		text-transform: uppercase;
	}
	.cmd-cost {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-muted);
		display: flex;
		align-items: center;
		gap: 4px;
	}
	.cd-badge {
		font-size: 8px;
		padding: 1px 4px;
		background: rgba(255, 204, 68, 0.12);
		border: 1px solid rgba(255, 204, 68, 0.3);
		border-radius: 2px;
		color: var(--gold);
	}

	/* Right controls */
	.bar-controls {
		display: flex;
		gap: 6px;
		flex-shrink: 0;
		margin-left: auto;
	}

	/* Default bar (no unit selected) */
	.default-bar {
		display: flex;
		flex-direction: column;
		gap: 8px;
		width: 100%;
	}
	.legend-strip {
		display: flex;
		gap: 6px;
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
	.prompt-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}
	.prompt-text {
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.18em;
		color: var(--text-dim);
		text-transform: uppercase;
	}
	.prompt-controls {
		display: flex;
		gap: 6px;
	}
</style>
