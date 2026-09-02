<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { gameEventBus } from '$lib/engine/core/EventBus';
	import { getState } from '$lib/engine/state/gameState.svelte';
	import { ChevronUp, ChevronDown, Radio, Activity } from 'lucide-svelte';

	interface LogEntry {
		id: string;
		time: string;
		type: 'move' | 'attack' | 'ability' | 'defend' | 'system';
		text: string;
	}

	let isOpen = $state(true);
	let logs = $state<LogEntry[]>([
		{ id: '1', time: 'T01', type: 'system', text: 'NEURAL LINK SYNCHRONIZED — SPACE HUB SECTOR-07' },
		{ id: '2', time: 'T01', type: 'system', text: 'TACTICAL MATRIX INITIALIZED // FLEET ACTIVE' }
	]);

	const unsubscribes: Array<() => void> = [];

	onMount(() => {
		unsubscribes.push(
			gameEventBus.on('unit:moved', (e) => {
				const gs = getState();
				const unit = gs.units.find((u) => u.id === e.unitId);
				const name = unit ? unit.type.replace(/_/g, ' ').toUpperCase() : 'UNIT';
				addLog('move', `${name} repositioned across sector grid.`);
			}),
			gameEventBus.on('unit:attacked', (e) => {
				const gs = getState();
				const attacker = gs.units.find((u) => u.id === e.attackerId);
				const target = gs.units.find((u) => u.id === e.targetId);
				const atkName = attacker ? attacker.type.replace(/_/g, ' ').toUpperCase() : 'UNIT';
				const tgtName = target ? target.type.replace(/_/g, ' ').toUpperCase() : 'TARGET';
				addLog('attack', `${atkName} fired particle salvo on ${tgtName} (-${e.damage} HP)!`);
			}),
			gameEventBus.on('unit:defending', (e) => {
				const gs = getState();
				const unit = gs.units.find((u) => u.id === e.unitId);
				const name = unit ? unit.type.replace(/_/g, ' ').toUpperCase() : 'UNIT';
				addLog('defend', `${name} braced kinetic defense matrix (+25% armor).`);
			}),
			gameEventBus.on('turn:ended', (e) => {
				addLog('system', `Player ${e.playerId + 1} turn concluded. Energy cells cycled.`);
			})

		);
	});

	onDestroy(() => {
		unsubscribes.forEach((u) => u());
	});

	function addLog(type: LogEntry['type'], text: string) {
		const d = new Date();
		const timeStr = `${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}`;
		logs = [
			{ id: Math.random().toString(36).substring(2, 9), time: timeStr, type, text },
			...logs.slice(0, 7)
		];
	}
</script>

<aside class="combat-log-panel" role="complementary" aria-label="Combat Telemetry Feed">
	<button
		type="button"
		class="log-header"
		onclick={() => (isOpen = !isOpen)}
		title="Toggle Combat Telemetry Feed"
	>
		<div class="log-title-row">
			<Activity class="w-3.5 h-3.5 text-[#4dd9ff]" />
			<span class="log-title">COMBAT TELEMETRY FEED</span>
		</div>
		{#if isOpen}
			<ChevronDown class="w-3.5 h-3.5 text-slate-400" />
		{:else}
			<ChevronUp class="w-3.5 h-3.5 text-slate-400" />
		{/if}
	</button>

	{#if isOpen}
		<div class="log-body">
			{#each logs as log (log.id)}
				<div class="log-item log-{log.type}">
					<span class="log-time">{log.time}</span>
					<span class="log-text">{log.text}</span>
				</div>
			{/each}
		</div>
	{/if}
</aside>

<style>
	.combat-log-panel {
		position: absolute;
		right: 16px;
		bottom: 90px;
		width: 290px;
		background: rgba(10, 16, 26, 0.9);
		border: 1px solid rgba(56, 189, 248, 0.3);
		clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
		backdrop-filter: blur(14px);
		box-shadow: 0 8px 28px rgba(0, 0, 0, 0.7);
		z-index: 25;
		pointer-events: auto;
		user-select: none;
	}

	.log-header {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 8px 12px;
		background: #111a28;
		border: none;
		border-bottom: 1px solid rgba(56, 189, 248, 0.2);
		color: #ffffff;
		cursor: pointer;
	}

	.log-title-row {
		display: flex;
		align-items: center;
		gap: 6px;
	}

	.log-title {
		font-family: 'Rajdhani', sans-serif;
		font-size: 11px;
		font-weight: 800;
		color: #4dd9ff;
		letter-spacing: 0.08em;
	}

	.log-body {
		max-height: 140px;
		overflow-y: auto;
		padding: 8px;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.log-item {
		display: flex;
		align-items: baseline;
		gap: 6px;
		padding: 4px 6px;
		background: rgba(17, 26, 40, 0.6);
		border-left: 2px solid #38bdf8;
		border-radius: 2px;
		font-family: 'Rajdhani', monospace;
		font-size: 10px;
	}

	.log-item.log-attack {
		border-left-color: #f43f5e;
		background: rgba(244, 63, 94, 0.08);
	}

	.log-item.log-defend {
		border-left-color: #22c55e;
	}

	.log-item.log-ability {
		border-left-color: #facc15;
	}

	.log-time {
		font-weight: 800;
		color: #64748b;
	}

	.log-text {
		color: #cbd5e1;
		font-weight: 600;
		line-height: 1.3;
	}
</style>
