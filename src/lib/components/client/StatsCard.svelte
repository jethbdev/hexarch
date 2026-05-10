<script lang="ts">
	interface StatItem {
		key: string;
		val: string;
		cls: string;
		fire?: boolean;
	}

	interface Props {
		stats: StatItem[];
	}

	let { stats }: Props = $props();
</script>

<div class="stats-card">
	<div class="slabel">Combat Stats</div>
	{#each stats as stat (stat.key)}
		<div class="stat-row">
			<span class="stat-key">{stat.key}</span>
			{#if stat.fire}
				<span class="streak-badge">
					<span class="streak-fire">🔥</span>
					<span>{stat.val}</span>
				</span>
			{:else}
				<span
					class="stat-val"
					class:green={stat.cls === 'green'}
					class:gold={stat.cls === 'gold'}
					class:red={stat.cls === 'red'}
					class:blue={stat.cls === 'blue'}
				>
					{stat.val}
				</span>
			{/if}
		</div>
	{/each}
</div>

<style>
	.stats-card {
		padding: 12px 14px;
		background: linear-gradient(160deg, #0a1e30, #050e1c, #030a14);
		border: 1px solid var(--border-primary);
		border-radius: 4px;
		box-shadow: var(--panel-shadow);
		position: relative;
		overflow: hidden;
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		scrollbar-width: thin;
		scrollbar-color: rgba(59, 130, 246, 0.15) transparent;
	}

	.stats-card::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.45), transparent);
		pointer-events: none;
	}

	.slabel {
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.2em;
		color: var(--text-dim);
		text-transform: uppercase;
		display: flex;
		align-items: center;
		gap: 8px;
		margin-bottom: 8px;
	}

	.slabel::after {
		content: '';
		flex: 1;
		height: 1px;
		background: linear-gradient(90deg, var(--border-dim), transparent);
	}

	.stat-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 7px 0;
		border-bottom: 1px solid rgba(59, 130, 246, 0.05);
	}

	.stat-row:last-child {
		border-bottom: none;
	}

	.stat-key {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.1em;
	}

	.stat-val {
		font-family: var(--font-title);
		font-size: 14px;
		font-weight: 700;
		color: var(--text);
	}

	.stat-val.green {
		color: var(--green);
	}

	.stat-val.gold {
		color: var(--gold);
	}

	.stat-val.red {
		color: var(--red);
	}

	.stat-val.blue {
		color: var(--primary);
	}

	.streak-badge {
		display: flex;
		align-items: center;
		gap: 4px;
		font-family: var(--font-title);
		font-size: 14px;
		font-weight: 700;
		color: var(--green);
	}

	.streak-fire {
		font-size: 12px;
	}
</style>
