<script lang="ts">
	import { getState, setState } from '$lib/engine/state/gameState.svelte';
	import { dispatch } from '$lib/engine/core/CommandDispatcher';
	import { getMovableHexes } from '$lib/engine/units/UnitMovement';
	import { getAttackableHexes } from '$lib/engine/units/UnitCombat';
	import { SCAN_CAPABLE_TYPES } from '$lib/engine/state/constants';
	import { updateFogOfWar } from '$lib/engine/map/FogOfWar';
	import { createUnit } from '$lib/engine/units/UnitFactory';
	import type { UnitType } from '$lib/engine/state/types';
	import { Crosshair, Navigation, Shield, Zap, Radio, ChevronRight, X, Sparkles } from 'lucide-svelte';
	import HudButton from '$lib/components/common/HudButton.svelte';

	interface Props {
		roundSeconds?: number;
		onEndTurn?: () => void;
	}

	let { roundSeconds = 45, onEndTurn }: Props = $props();

	const gs = getState();
	const ap = $derived(gs.turn.ap);
	const maxAp = 6;
	const isBattle = $derived(gs.turn.phase === 'battle');
	const isSetup = $derived(gs.turn.phase === 'setup');

	const selectedUnit = $derived(
		gs.ui.selectedUnit ? (gs.units.find((u) => u.id === gs.ui.selectedUnit) ?? null) : null
	);

	const isOwnUnit = $derived(
		selectedUnit !== null && selectedUnit.playerId === gs.turn.currentPlayer
	);

	const pendingAction = $derived(gs.ui.pendingAction?.type ?? null);

	function clearTargeting() {
		setState((s) => {
			s.ui.pendingAction = null;
			s.ui.movableHexes = new Set();
			s.ui.attackableHexes = new Set();
		});
	}

	function startMove() {
		if (!selectedUnit || !isOwnUnit) return;
		if (pendingAction === 'move') {
			clearTargeting();
			return;
		}
		const movable = getMovableHexes(getState(), selectedUnit.id);
		setState((s) => {
			s.ui.pendingAction = { type: 'move', unitId: selectedUnit.id };
			s.ui.movableHexes = movable;
			s.ui.attackableHexes = new Set();
		});
	}

	function startAttack() {
		if (!selectedUnit || !isOwnUnit) return;
		if (pendingAction === 'attack') {
			clearTargeting();
			return;
		}
		const attackable = getAttackableHexes(getState(), selectedUnit.id);
		setState((s) => {
			s.ui.pendingAction = { type: 'attack', unitId: selectedUnit.id };
			s.ui.attackableHexes = attackable;
			s.ui.movableHexes = new Set();
		});
	}

	function startAbility() {
		if (!selectedUnit || !isOwnUnit) return;
		if (pendingAction === 'ability') {
			clearTargeting();
			return;
		}
		setState((s) => {
			s.ui.pendingAction = { type: 'ability', unitId: selectedUnit.id };
			s.ui.movableHexes = new Set();
			s.ui.attackableHexes = new Set();
		});
	}

	function triggerDefend() {
		if (!selectedUnit || !isOwnUnit) return;
		clearTargeting();
		dispatch({ type: 'DEFEND', unitId: selectedUnit.id });
	}

	function triggerScan() {
		if (!selectedUnit || !isOwnUnit) return;
		clearTargeting();
		dispatch({ type: 'SCAN', unitId: selectedUnit.id });
	}

	function deselect() {
		setState((s) => {
			s.ui.selectedUnit = null;
			s.ui.selectedHex = null;
			s.ui.pendingAction = null;
			s.ui.movableHexes = new Set();
			s.ui.attackableHexes = new Set();
		});
	}

	const curPlayerUnits = $derived(gs.units.filter((u) => u.playerId === gs.turn.currentPlayer));
	const curPlayerCount = $derived(curPlayerUnits.length);

	function autoDeployCurrentPlayer() {
		const pid = gs.turn.currentPlayer;
		const faction = gs.players[pid]?.faction ?? (pid === 0 ? 'blue' : 'red');
		
		const p1Squad: Array<{ type: UnitType; hex: { q: number; r: number } }> = [
			{ type: 'tank', hex: { q: 3, r: 4 } },
			{ type: 'artillery', hex: { q: 1, r: 9 } },
			{ type: 'anti_air', hex: { q: 2, r: 8 } },
			{ type: 'recon', hex: { q: 4, r: 3 } },
			{ type: 'submarine', hex: { q: 3, r: 6 } },
			{ type: 'destroyer', hex: { q: 4, r: 5 } },
			{ type: 'mine_layer', hex: { q: 1, r: 10 } }
		];

		const p2Squad: Array<{ type: UnitType; hex: { q: number; r: number } }> = [
			{ type: 'tank', hex: { q: 14, r: 8 } },
			{ type: 'artillery', hex: { q: 16, r: 3 } },
			{ type: 'anti_air', hex: { q: 15, r: 4 } },
			{ type: 'recon', hex: { q: 13, r: 9 } },
			{ type: 'submarine', hex: { q: 14, r: 6 } },
			{ type: 'destroyer', hex: { q: 13, r: 7 } },
			{ type: 'mine_layer', hex: { q: 16, r: 2 } }
		];

		const squad = pid === 0 ? p1Squad : p2Squad;
		setState((s) => {
			s.units = s.units.filter((u) => u.playerId !== pid);
			squad.forEach((f) => s.units.push(createUnit(f.type, pid, faction, f.hex)));
		});
	}

	function startBattleEngagement() {
		// Ensure both players have units if missing
		if (gs.units.length === 0) {
			const p1Faction = gs.players[0]?.faction ?? 'blue';
			const p2Faction = gs.players[1]?.faction ?? 'red';
			const p1Squad: Array<{ type: UnitType; hex: { q: number; r: number } }> = [
				{ type: 'tank', hex: { q: 3, r: 4 } },
				{ type: 'artillery', hex: { q: 1, r: 9 } },
				{ type: 'anti_air', hex: { q: 2, r: 8 } },
				{ type: 'recon', hex: { q: 4, r: 3 } },
				{ type: 'submarine', hex: { q: 3, r: 6 } },
				{ type: 'destroyer', hex: { q: 4, r: 5 } },
				{ type: 'mine_layer', hex: { q: 1, r: 10 } }
			];
			const p2Squad: Array<{ type: UnitType; hex: { q: number; r: number } }> = [
				{ type: 'tank', hex: { q: 14, r: 8 } },
				{ type: 'artillery', hex: { q: 16, r: 3 } },
				{ type: 'anti_air', hex: { q: 15, r: 4 } },
				{ type: 'recon', hex: { q: 13, r: 9 } },
				{ type: 'submarine', hex: { q: 14, r: 6 } },
				{ type: 'destroyer', hex: { q: 13, r: 7 } },
				{ type: 'mine_layer', hex: { q: 16, r: 2 } }
			];
			setState((s) => {
				p1Squad.forEach((f) => s.units.push(createUnit(f.type, 0, p1Faction, f.hex)));
				p2Squad.forEach((f) => s.units.push(createUnit(f.type, 1, p2Faction, f.hex)));
			});
		}

		setState((s) => {
			s.turn.phase = 'battle';
			s.turn.round = 1;
			s.turn.currentPlayer = 0;
			s.turn.ap = 2;
			s.fog = updateFogOfWar(s);
		});
	}

	function handleEndTurnClick() {
		if (onEndTurn) {
			onEndTurn();
		} else {
			dispatch({ type: 'END_TURN' });
		}
	}
</script>

<footer class="bottom-command-hud" role="region" aria-label="Tactical Command Matrix">
	<!-- AP Energy Cells Reservoir -->
	<div class="ap-reservoir">
		<div class="ap-label-row">
			<span class="ap-title">ENERGY CELLS</span>
			<span class="ap-count">{ap} / {maxAp} AP</span>
		</div>
		<div class="ap-cells-row">
			{#each Array(maxAp) as _, i}
				<div class="ap-cell" class:cell-active={i < ap}></div>
			{/each}
		</div>
	</div>

	<!-- Tactical Command Action Matrix -->
	<div class="command-matrix">
		{#if selectedUnit && isOwnUnit && isBattle}
			<!-- MOVE ACTION -->
			<button
				type="button"
				class="cmd-btn"
				class:cmd-active={pendingAction === 'move'}
				disabled={ap < 1 || selectedUnit.hasMoved}
				onclick={startMove}
			>
				<Navigation class="w-4 h-4 text-[#38bdf8]" />
				<div class="cmd-text">
					<span class="cmd-label">MOVE</span>
					<span class="cmd-sub">-1 AP [M]</span>
				</div>
			</button>

			<!-- ATTACK ACTION -->
			<button
				type="button"
				class="cmd-btn cmd-attack"
				class:cmd-active={pendingAction === 'attack'}
				disabled={ap < 1 || selectedUnit.hasActed}
				onclick={startAttack}
			>
				<Crosshair class="w-4 h-4 text-[#f43f5e]" />
				<div class="cmd-text">
					<span class="cmd-label">ATTACK</span>
					<span class="cmd-sub">-1 AP [A]</span>
				</div>
			</button>

			<!-- DEFEND ACTION -->
			<button
				type="button"
				class="cmd-btn cmd-defend"
				class:cmd-active={selectedUnit.isDefending}
				disabled={ap < 1 || selectedUnit.isDefending || selectedUnit.hasActed}
				onclick={triggerDefend}
			>
				<Shield class="w-4 h-4 text-[#22c55e]" />
				<div class="cmd-text">
					<span class="cmd-label">DEFEND</span>
					<span class="cmd-sub">-1 AP [D]</span>
				</div>
			</button>

			<!-- SPECIAL ABILITY -->
			{#if selectedUnit.abilityName}
				<button
					type="button"
					class="cmd-btn cmd-ability"
					class:cmd-active={pendingAction === 'ability'}
					disabled={ap < selectedUnit.abilityCost || selectedUnit.currentCooldown > 0 || selectedUnit.isDisabled}
					onclick={startAbility}
				>
					<Zap class="w-4 h-4 text-[#facc15]" />
					<div class="cmd-text">
						<span class="cmd-label">{selectedUnit.abilityName.toUpperCase()}</span>
						<span class="cmd-sub">-{selectedUnit.abilityCost} AP [E]</span>
					</div>
				</button>
			{/if}

			<!-- SCAN (For Recon Ships / Sensor Units) -->
			{#if (SCAN_CAPABLE_TYPES as readonly string[]).includes(selectedUnit.type)}
				<button
					type="button"
					class="cmd-btn"
					disabled={ap < 1 || selectedUnit.hasActed}
					onclick={triggerScan}
				>
					<Radio class="w-4 h-4 text-[#4dd9ff]" />
					<div class="cmd-text">
						<span class="cmd-label">SCAN</span>
						<span class="cmd-sub">-1 AP [S]</span>
					</div>
				</button>
			{/if}

			<!-- CANCEL / DESELECT -->
			<button type="button" class="cmd-btn cmd-cancel" onclick={deselect} title="Deselect Unit [Esc]">
				<X class="w-4 h-4 text-slate-400" />
			</button>
		{:else if isSetup}
			<div class="setup-controls-row">
				<div class="setup-hint">
					<Sparkles class="w-4 h-4 text-[#facc15]" />
					<span>DEPLOYMENT: {curPlayerCount} / 7 BATTLEFRAMES PLACED (CLICK BASE TILES)</span>
				</div>
				<button
					type="button"
					class="quick-deploy-btn"
					onclick={autoDeployCurrentPlayer}
				>
					<Zap class="w-3.5 h-3.5 text-[#38bdf8]" />
					<span>AUTO-DEPLOY SQUAD</span>
				</button>
			</div>
		{:else}
			<div class="idle-hint">
				<Crosshair class="w-4 h-4 text-[#4dd9ff]" />
				<span>SELECT AN ALLIED BATTLEFRAME TO ISSUE COMMANDS</span>
			</div>
		{/if}
	</div>

	<!-- End Turn / Start Battle Call to Action -->
	<div class="end-turn-wrap">
		{#if isSetup}
			<HudButton
				variant="cta"
				size="md"
				glow
				skew
				onclick={startBattleEngagement}
			>
				<span class="end-btn-text">COMMENCE BATTLE [ENGAGE]</span>
				{#snippet rightIcon()}
					<ChevronRight class="w-4 h-4 text-[#4dd9ff]" />
				{/snippet}
			</HudButton>
		{:else}
			<HudButton
				variant="cta"
				size="md"
				glow
				skew
				onclick={handleEndTurnClick}
			>
				<span class="end-btn-text">END TURN ({roundSeconds}S)</span>
				{#snippet rightIcon()}
					<ChevronRight class="w-4 h-4 text-[#4dd9ff]" />
				{/snippet}
			</HudButton>
		{/if}
	</div>
</footer>

<style>
	.bottom-command-hud {
		position: absolute;
		bottom: 12px;
		left: 16px;
		right: 16px;
		z-index: 30;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		padding: 10px 18px;
		background: rgba(10, 16, 26, 0.9);
		border: 1px solid rgba(56, 189, 248, 0.35);
		clip-path: polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px);
		backdrop-filter: blur(16px);
		box-shadow: 0 12px 36px rgba(0, 0, 0, 0.75), inset 0 0 20px rgba(56, 189, 248, 0.08);
		pointer-events: auto;
		user-select: none;
	}

	/* AP Energy Cells */
	.ap-reservoir {
		display: flex;
		flex-direction: column;
		gap: 5px;
	}

	.ap-label-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-family: 'Rajdhani', sans-serif;
		font-size: 10px;
		font-weight: 800;
		color: #94a3b8;
		letter-spacing: 0.08em;
	}

	.ap-count {
		font-family: 'Chakra Petch', monospace;
		font-size: 13px;
		font-weight: 900;
		color: #4dd9ff;
	}

	.ap-cells-row {
		display: flex;
		align-items: center;
		gap: 4px;
	}

	.ap-cell {
		width: 14px;
		height: 18px;
		background: rgba(17, 26, 40, 0.85);
		border: 1px solid #1e2b3e;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
		transition: all 0.2s ease;
	}

	.ap-cell.cell-active {
		background: #38bdf8;
		border-color: #4dd9ff;
		box-shadow: 0 0 10px #38bdf8;
	}

	/* Command Matrix */
	.command-matrix {
		display: flex;
		align-items: center;
		gap: 8px;
		flex: 1;
		justify-content: center;
	}

	.cmd-btn {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 6px 12px;
		background: #111a28;
		border: 1px solid #28364a;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
		color: #ffffff;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.cmd-btn:hover:not(:disabled) {
		background: #1a273b;
		border-color: #38bdf8;
		box-shadow: 0 0 12px rgba(56, 189, 248, 0.35);
		transform: translateY(-1px);
	}

	.cmd-btn.cmd-active {
		background: rgba(56, 189, 248, 0.2);
		border-color: #4dd9ff;
		box-shadow: 0 0 16px rgba(77, 217, 255, 0.5);
	}

	.cmd-btn:disabled {
		opacity: 0.35;
		cursor: not-allowed;
	}

	.cmd-attack:hover:not(:disabled) {
		border-color: #f43f5e;
		box-shadow: 0 0 12px rgba(244, 63, 94, 0.4);
	}

	.cmd-attack.cmd-active {
		background: rgba(244, 63, 94, 0.2);
		border-color: #f43f5e;
		box-shadow: 0 0 16px rgba(244, 63, 94, 0.5);
	}

	.cmd-defend:hover:not(:disabled) {
		border-color: #22c55e;
		box-shadow: 0 0 12px rgba(34, 197, 94, 0.4);
	}

	.cmd-ability:hover:not(:disabled) {
		border-color: #facc15;
		box-shadow: 0 0 12px rgba(250, 204, 21, 0.4);
	}

	.cmd-cancel {
		padding: 8px 10px;
	}

	.cmd-text {
		display: flex;
		flex-direction: column;
		text-align: left;
	}

	.cmd-label {
		font-family: 'Chakra Petch', sans-serif;
		font-size: 11px;
		font-weight: 800;
		letter-spacing: 0.05em;
	}

	.cmd-sub {
		font-family: 'Rajdhani', monospace;
		font-size: 9px;
		font-weight: 700;
		color: #64748b;
	}

	.setup-controls-row {
		display: flex;
		align-items: center;
		gap: 16px;
	}

	.quick-deploy-btn {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 5px 12px;
		background: rgba(56, 189, 248, 0.15);
		border: 1px solid rgba(56, 189, 248, 0.4);
		clip-path: polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px);
		color: #38bdf8;
		font-family: 'Rajdhani', sans-serif;
		font-size: 11px;
		font-weight: 800;
		letter-spacing: 0.05em;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.quick-deploy-btn:hover {
		background: rgba(56, 189, 248, 0.3);
		border-color: #38bdf8;
		box-shadow: 0 0 12px rgba(56, 189, 248, 0.4);
	}

	.idle-hint, .setup-hint {
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: 'Rajdhani', sans-serif;
		font-size: 12px;
		font-weight: 700;
		color: #94a3b8;
		letter-spacing: 0.06em;
	}

	.setup-hint {
		color: #facc15;
	}

	.end-btn-text {
		font-family: 'Chakra Petch', sans-serif;
		font-weight: 900;
		letter-spacing: 0.08em;
	}
</style>
