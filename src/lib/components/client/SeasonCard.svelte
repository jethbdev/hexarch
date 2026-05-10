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

<div class="season-card">
	<div class="season-num">SEASON {season}</div>
	<div class="season-name">{name}</div>
	<div class="season-timer-row">
		<StatusDot status="online" pulse />
		<span class="season-timer">{endsIn}</span>
		<span class="season-label">REMAINING</span>
	</div>
	<div class="season-progress">
		<ProgressBar value={68} max={100} color="primary" height={3} />
	</div>
</div>

<style>
	.season-card {
		padding: 12px 14px;
		background: linear-gradient(160deg, #0a1e30, #050e1c, #030a14);
		border: 1px solid var(--border-primary);
		border-radius: 4px;
		box-shadow: var(--panel-shadow);
		position: relative;
		overflow: hidden;
	}

	.season-card::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.45), transparent);
		pointer-events: none;
	}

	.season-num {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.15em;
		margin-bottom: 3px;
	}

	.season-name {
		font-family: var(--font-title);
		font-size: 18px;
		font-weight: 700;
		letter-spacing: 0.12em;
		color: var(--gold);
		text-shadow: 0 0 14px rgba(255, 204, 68, 0.35);
		line-height: 1;
	}

	.season-timer-row {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-top: 8px;
	}

	.season-timer {
		font-family: var(--font-mono);
		font-size: 12px;
		color: var(--primary);
		letter-spacing: 0.08em;
	}

	.season-label {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.1em;
	}

	.season-progress {
		margin-top: 8px;
	}
</style>
