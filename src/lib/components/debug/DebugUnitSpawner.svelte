<script lang="ts">
	import { dispatch } from '$lib/engine/core/CommandDispatcher';
	import { getState, setState } from '$lib/engine/state/gameState.svelte';
	import { MATCH_UNIT_TYPES } from '$lib/engine/state/constants';
	import type { UnitType } from '$lib/engine/state/types';
	import {
		listSkinPacks,
		hasSkin,
		normalizeSkinPack,
		type SkinUnitType
	} from '$lib/skins/registry/SkinRegistry';

	const gameState = getState();

	let selectedType: UnitType = $state('destroyer');
	let playerId: number = $state(0);

	const availableTypes = $derived(MATCH_UNIT_TYPES[gameState.map.type] ?? []);

	const packOptions = $derived.by(() => {
		const p = listSkinPacks();
		return [...p].sort((a, b) => {
			if (a === 'default') return -1;
			if (b === 'default') return 1;
			return a.localeCompare(b);
		});
	});

	function skinKey(pid: number, ut: UnitType | 'control_point'): string {
		return `${pid}:${ut}`;
	}

	function factionFor(pid: number): 'blue' | 'red' {
		return pid === 0 ? 'blue' : 'red';
	}

	function selectablePacks(pid: number, ut: UnitType | 'control_point'): string[] {
		const f = factionFor(pid);
		return packOptions.filter((p) => p === 'default' || hasSkin(ut as SkinUnitType, f, p));
	}

	function prefSkin(pid: number, ut: UnitType | 'control_point'): string {
		return gameState.debug.skinPreferenceByPlayerUnit[skinKey(pid, ut)] ?? 'default';
	}

	function applySkin(pid: number, ut: UnitType | 'control_point', raw: string) {
		const f = factionFor(pid);
		const pack = normalizeSkinPack(ut as SkinUnitType, f, raw);
		const k = skinKey(pid, ut);
		setState((s) => {
			s.debug.skinPreferenceByPlayerUnit = { ...s.debug.skinPreferenceByPlayerUnit, [k]: pack };
			if (ut !== 'control_point') {
				for (const u of s.units) {
					if (u.playerId === pid && u.type === ut) u.skin = pack;
				}
			}
		});
	}

	$effect(() => {
		const types = MATCH_UNIT_TYPES[gameState.map.type] ?? [];
		const first = types[0];
		if (first) selectedType = first;
	});

	function spawnUnit() {
		const hex = gameState.ui.selectedHex;
		if (!hex) return;
		const skin = prefSkin(playerId, selectedType);
		dispatch({ type: 'DEPLOY_UNIT', unitType: selectedType, hex, playerId, skin });
	}

	function formatUnitLabel(ut: UnitType | 'control_point'): string {
		return ut.replace(/_/g, ' ').toUpperCase();
	}
</script>

<div class="debug-section">
	<div class="debug-section-label">UNIT SKINS ({gameState.map.type})</div>
	<p class="skin-hint">Tray, map, and spawn use these packs. Only packs with art for each unit are listed.</p>

	{#each [0, 1] as pid (pid)}
		<div class="skin-player-block">
			<div class="skin-player-label">P{pid + 1}</div>
			<div class="skin-row">
				<span class="skin-unit" title="control_point">CTRL PT</span>
				<select
					class="skin-select"
					value={prefSkin(pid, 'control_point')}
					onchange={(e) =>
						applySkin(pid, 'control_point', (e.currentTarget as HTMLSelectElement).value)}
				>
					{#each selectablePacks(pid, 'control_point') as pack}
						<option value={pack}>{pack}</option>
					{/each}
				</select>
			</div>
			{#each availableTypes as ut (ut)}
				<div class="skin-row">
					<span class="skin-unit" title={ut}>{formatUnitLabel(ut)}</span>
					<select
						class="skin-select"
						value={prefSkin(pid, ut)}
						onchange={(e) => applySkin(pid, ut, (e.currentTarget as HTMLSelectElement).value)}
					>
						{#each selectablePacks(pid, ut) as pack}
							<option value={pack}>{pack}</option>
						{/each}
					</select>
				</div>
			{/each}
		</div>
	{/each}
</div>

<div class="debug-section">
	<div class="debug-section-label">SPAWN UNIT</div>
	<div class="spawn-controls">
		<select class="spawn-select" bind:value={selectedType}>
			{#each availableTypes as ut}
				<option value={ut}>{formatUnitLabel(ut)}</option>
			{/each}
		</select>
		<div class="debug-btn-grid">
			<button class="debug-btn" class:active={playerId === 0} onclick={() => (playerId = 0)}>P1</button>
			<button class="debug-btn" class:active={playerId === 1} onclick={() => (playerId = 1)}>P2</button>
			<button class="debug-btn accent" onclick={spawnUnit} disabled={!gameState.ui.selectedHex}>SPAWN</button>
		</div>
	</div>
</div>

<style>
	.skin-hint {
		margin: 0 0 6px;
		font-size: 8px;
		line-height: 1.35;
		opacity: 0.85;
	}

	.skin-player-block {
		margin-bottom: 8px;
	}
	.skin-player-block:last-child {
		margin-bottom: 0;
	}

	.skin-player-label {
		font-size: 8px;
		letter-spacing: 0.12em;
		color: var(--primary);
		margin-bottom: 4px;
	}

	.skin-row {
		display: flex;
		align-items: center;
		gap: 4px;
		margin-bottom: 3px;
		min-width: 0;
	}

	.skin-unit {
		flex: 1;
		min-width: 0;
		font-size: 7px;
		letter-spacing: 0.04em;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.skin-select {
		flex: 0 0 92px;
		font-family: var(--font-mono);
		font-size: 8px;
		padding: 2px 4px;
		background: rgba(59, 130, 246, 0.04);
		border: 1px solid rgba(59, 130, 246, 0.15);
		color: var(--text-muted);
		border-radius: 2px;
		max-width: 92px;
	}

	.spawn-controls {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}
	.spawn-select {
		font-family: var(--font-mono);
		font-size: 9px;
		padding: 3px 6px;
		background: rgba(59, 130, 246, 0.04);
		border: 1px solid rgba(59, 130, 246, 0.15);
		color: var(--text-muted);
		border-radius: 2px;
	}
	.spawn-select option {
		background: #020912;
		color: var(--text-muted);
	}
</style>
