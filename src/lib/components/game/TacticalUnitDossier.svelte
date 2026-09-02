<script lang="ts">
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { resolveSkin } from '$lib/skins/registry/SkinRegistry';
	import { Shield, Swords, Crosshair, Zap, Navigation, Eye, AlertTriangle } from 'lucide-svelte';
	import type { UnitState } from '$lib/engine/state/types';

	const gs = getState();

	const activeUnitId = $derived(gs.ui.selectedUnit);
	const hoveredHex = $derived(gs.ui.hoveredHex);

	const unitOnHover = $derived.by(() => {
		if (!hoveredHex) return null;
		return gs.units.find((u) => u.hex.q === hoveredHex.q && u.hex.r === hoveredHex.r) ?? null;
	});

	const selectedUnit = $derived.by(() => {
		if (activeUnitId) {
			return gs.units.find((u) => u.id === activeUnitId) ?? null;
		}
		return unitOnHover;
	});

	const isAllied = $derived(selectedUnit?.playerId === gs.turn.currentPlayer);
	const isEnemy = $derived(selectedUnit && selectedUnit.playerId !== gs.turn.currentPlayer);

	const SkinComponent = $derived(
		selectedUnit ? resolveSkin(selectedUnit.type, selectedUnit.faction, selectedUnit.skin) : null
	);

	function formatUnitType(type: string): { title: string; codename: string } {
		switch (type) {
			case 'destroyer':
				return { title: 'STRIKER', codename: 'VIPER-X' };
			case 'cruiser':
				return { title: 'VANGUARD', codename: 'AEGIS-09' };
			case 'battleship':
				return { title: 'TITAN', codename: 'ARCHON-PRIME' };
			case 'carrier':
				return { title: 'HIVE CARRIER', codename: 'CELESTIAL-IV' };
			case 'submarine':
				return { title: 'INFILTRATOR', codename: 'PHANTOM-ECHO' };
			case 'corvette':
				return { title: 'INTERCEPTOR', codename: 'VALKYRIE-7' };
			case 'dreadnought':
				return { title: 'SOVEREIGN', codename: 'APEX-ZERO' };
			case 'hacker_ship':
				return { title: 'ELECTRONIC WAR', codename: 'CYBER-SERAPH' };
			default:
				return { title: type.replace(/_/g, ' ').toUpperCase(), codename: 'FRAME-TX' };
		}
	}
</script>

{#if selectedUnit}
	{@const info = formatUnitType(selectedUnit.type)}
	{@const hpPct = Math.max(0, Math.min(100, (selectedUnit.hp / selectedUnit.maxHp) * 100))}
	<aside class="unit-dossier" class:enemy-dossier={isEnemy} role="complementary" aria-label="Unit Telemetry Dossier">
		<!-- Header -->
		<div class="dossier-header">
			<div class="header-titles">
				<span class="dossier-tag">{isAllied ? 'ALLIED BATTLEFRAME' : 'HOSTILE CORPS INTEL'}</span>
				<div class="unit-name-row">
					<span class="unit-title">{info.title}</span>
					<span class="unit-code">// {info.codename}</span>
				</div>
			</div>
			<div class="unit-type-badge" class:enemy-badge={isEnemy}>
				{#if SkinComponent}
					<SkinComponent size={28} />
				{:else}
					<Shield class="w-5 h-5 text-[#4dd9ff]" />
				{/if}
			</div>
		</div>

		<!-- HP / Armor Integrity -->
		<div class="metric-section">
			<div class="metric-row">
				<span class="m-label">HULL INTEGRITY</span>
				<span class="m-val">{selectedUnit.hp} / {selectedUnit.maxHp} HP</span>
			</div>
			<div class="hp-bar-bg">
				<div class="hp-bar-fill" class:enemy-hp={isEnemy} style="width: {hpPct}%;"></div>
			</div>
		</div>

		<!-- Stats Grid -->
		<div class="stats-matrix">
			<div class="stat-cell">
				<Swords class="w-3.5 h-3.5 text-rose-400" />
				<div>
					<span class="st-label">ATTACK</span>
					<span class="st-val">{selectedUnit.damage} DMG</span>
				</div>
			</div>
			<div class="stat-cell">
				<Crosshair class="w-3.5 h-3.5 text-amber-400" />
				<div>
					<span class="st-label">RANGE</span>
					<span class="st-val">{selectedUnit.range} HEX</span>
				</div>
			</div>
			<div class="stat-cell">
				<Navigation class="w-3.5 h-3.5 text-sky-400" />
				<div>
					<span class="st-label">SPEED</span>
					<span class="st-val">{selectedUnit.move} HEX</span>
				</div>
			</div>
			<div class="stat-cell">
				<Eye class="w-3.5 h-3.5 text-emerald-400" />
				<div>
					<span class="st-label">VISION</span>
					<span class="st-val">{selectedUnit.vision} HEX</span>
				</div>
			</div>
		</div>

		<!-- Weapon & Doctrine Loadout -->
		<div class="loadout-section">
			<div class="loadout-header">
				<Zap class="w-3.5 h-3.5 text-amber-400" />
				<span class="loadout-title">{selectedUnit.abilityName || 'STANDARD LOADOUT'}</span>
				<span class="cd-badge" class:ready={selectedUnit.currentCooldown === 0}>
					{selectedUnit.currentCooldown === 0 ? 'READY' : `CD: ${selectedUnit.currentCooldown}T`}
				</span>
			</div>
		</div>

		<!-- Status Buffs & Modifiers -->
		{#if selectedUnit.isDefending || selectedUnit.isDisabled || selectedUnit.hasMoved || selectedUnit.hasActed}
			<div class="status-chips">
				{#if selectedUnit.isDefending}
					<span class="chip chip-defend">DEFENDING [+25% ARMOR]</span>
				{/if}
				{#if selectedUnit.isDisabled}
					<span class="chip chip-emp">EMP DISABLED</span>
				{/if}
				{#if selectedUnit.hasMoved}
					<span class="chip chip-used">MOVED</span>
				{/if}
				{#if selectedUnit.hasActed}
					<span class="chip chip-used">ATTACKED</span>
				{/if}
			</div>
		{/if}
	</aside>
{/if}

<style>
	.unit-dossier {
		position: absolute;
		left: 16px;
		top: 100px;
		width: 280px;
		background: rgba(10, 16, 26, 0.92);
		border: 1px solid rgba(56, 189, 248, 0.4);
		clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);
		backdrop-filter: blur(14px);
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.8), inset 0 0 18px rgba(56, 189, 248, 0.08);
		padding: 12px;
		display: flex;
		flex-direction: column;
		gap: 10px;
		z-index: 25;
		pointer-events: auto;
		user-select: none;
		animation: fadeIn 0.2s ease-out;
	}

	.enemy-dossier {
		border-color: rgba(244, 63, 94, 0.45);
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.8), inset 0 0 18px rgba(244, 63, 94, 0.08);
	}

	@keyframes fadeIn {
		from { opacity: 0; transform: translateX(-10px); }
		to { opacity: 1; transform: translateX(0); }
	}

	.dossier-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		border-bottom: 1px solid rgba(56, 189, 248, 0.2);
		padding-bottom: 8px;
	}

	.enemy-dossier .dossier-header {
		border-bottom-color: rgba(244, 63, 94, 0.2);
	}

	.dossier-tag {
		font-family: 'Rajdhani', sans-serif;
		font-size: 9px;
		font-weight: 800;
		color: #38bdf8;
		letter-spacing: 0.1em;
	}

	.enemy-dossier .dossier-tag {
		color: #f43f5e;
	}

	.unit-name-row {
		display: flex;
		align-items: baseline;
		gap: 5px;
	}

	.unit-title {
		font-family: 'Chakra Petch', sans-serif;
		font-size: 15px;
		font-weight: 900;
		color: #ffffff;
		letter-spacing: 0.05em;
	}

	.unit-code {
		font-family: 'Rajdhani', monospace;
		font-size: 11px;
		font-weight: 700;
		color: #94a3b8;
	}

	.unit-type-badge {
		width: 36px;
		height: 36px;
		background: #111a28;
		border: 1px solid #38bdf8;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.enemy-badge {
		border-color: #f43f5e;
	}

	/* Metric Section */
	.metric-section {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.metric-row {
		display: flex;
		justify-content: space-between;
		font-family: 'Rajdhani', monospace;
		font-size: 11px;
		font-weight: 700;
	}

	.m-label {
		color: #64748b;
	}

	.m-val {
		color: #ffffff;
	}

	.hp-bar-bg {
		width: 100%;
		height: 6px;
		background: rgba(20, 30, 48, 0.85);
		border: 1px solid rgba(56, 189, 248, 0.25);
		border-radius: 3px;
		overflow: hidden;
	}

	.hp-bar-fill {
		height: 100%;
		background: linear-gradient(90deg, #0284c7, #38bdf8);
		box-shadow: 0 0 8px #38bdf8;
		transition: width 0.2s ease;
	}

	.enemy-hp {
		background: linear-gradient(90deg, #f97316, #ef4444);
		box-shadow: 0 0 8px #ef4444;
	}

	/* Stats Matrix */
	.stats-matrix {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 6px;
	}

	.stat-cell {
		display: flex;
		align-items: center;
		gap: 6px;
		background: #111a28;
		border: 1px solid #1e2b3e;
		border-radius: 4px;
		padding: 4px 6px;
	}

	.st-label {
		display: block;
		font-family: 'Rajdhani', sans-serif;
		font-size: 9px;
		font-weight: 700;
		color: #64748b;
	}

	.st-val {
		display: block;
		font-family: 'Chakra Petch', monospace;
		font-size: 11px;
		font-weight: 800;
		color: #ffffff;
	}

	/* Loadout */
	.loadout-section {
		background: #111a28;
		border: 1px solid #1e2b3e;
		border-radius: 4px;
		padding: 6px 8px;
	}

	.loadout-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 6px;
	}

	.loadout-title {
		font-family: 'Chakra Petch', sans-serif;
		font-size: 11px;
		font-weight: 800;
		color: #ffffff;
		flex: 1;
	}

	.cd-badge {
		font-family: 'Rajdhani', monospace;
		font-size: 10px;
		font-weight: 800;
		color: #64748b;
		padding: 1px 5px;
		border-radius: 2px;
		background: #1e2b3e;
	}

	.cd-badge.ready {
		color: #10b981;
		background: rgba(16, 185, 129, 0.15);
		border: 1px solid rgba(16, 185, 129, 0.4);
	}

	/* Status Chips */
	.status-chips {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
	}

	.chip {
		font-family: 'Rajdhani', monospace;
		font-size: 9px;
		font-weight: 800;
		padding: 2px 6px;
		border-radius: 3px;
		letter-spacing: 0.04em;
	}

	.chip-defend {
		background: rgba(34, 197, 94, 0.15);
		border: 1px solid rgba(34, 197, 94, 0.4);
		color: #22c55e;
	}

	.chip-emp {
		background: rgba(239, 68, 68, 0.15);
		border: 1px solid rgba(239, 68, 68, 0.4);
		color: #ef4444;
	}

	.chip-used {
		background: rgba(100, 116, 139, 0.2);
		border: 1px solid rgba(100, 116, 139, 0.3);
		color: #94a3b8;
	}
</style>
