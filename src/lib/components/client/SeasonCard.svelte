<script lang="ts">
	import StatusDot from '$lib/components/primitives/StatusDot.svelte';
	import ProgressBar from '$lib/components/primitives/ProgressBar.svelte';

	interface Props {
		season: number;
		name: string;
		endsIn: string;
	}

	let { season, name, endsIn }: Props = $props();
</script>

<div class="season-card panel clip-sm accent-amber">
	<div class="season-num">SEASON 0{season} // CAMPAIGN</div>
	<div class="season-name">{name.toUpperCase()}</div>
	<div class="season-timer-row">
		<StatusDot status="online" pulse />
		<span class="season-timer">{endsIn}</span>
		<span class="season-label">REMAINING</span>
	</div>
	<div class="season-progress">
		<ProgressBar value={68} max={100} color="gold" height={3} />
	</div>
</div>

<style>
	.season-card {
		padding: 12px 14px;
		background: var(--panel);
		border: 1px solid var(--line);
		position: relative;
		overflow: hidden;
	}

	.season-num {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-faint);
		letter-spacing: 1.5px;
		margin-bottom: 3px;
		text-transform: uppercase;
	}

	.season-name {
		font-family: var(--f-display);
		font-size: 20px;
		letter-spacing: 1.5px;
		color: var(--amber);
		text-shadow: 0 0 14px rgba(255, 176, 32, 0.35);
		line-height: 1;
	}

	.season-timer-row {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-top: 8px;
	}

	.season-timer {
		font-family: var(--f-mono);
		font-size: 11px;
		color: var(--ink);
		letter-spacing: 0.5px;
	}

	.season-label {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.season-progress {
		margin-top: 8px;
	}
</style>

