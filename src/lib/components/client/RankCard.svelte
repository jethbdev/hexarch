<script lang="ts">
	import ProgressBar from '$lib/components/primitives/ProgressBar.svelte';

	interface Props {
		tier: string | number;
		name: string;
		rr: number;
		rrNext: number;
		rrPrev: number;
	}

	let { tier, name, rr, rrNext, rrPrev }: Props = $props();
</script>

<div class="rank-card panel clip-sm accent-purple">
	<div class="rank-tier">RANK TIER {tier}</div>
	<div class="rank-name">{name.toUpperCase()}</div>
	<div class="rank-rr">
		<span>{rr}</span> RR
	</div>
	<div class="rank-progress">
		<div class="rp-label">
			<span>{rrPrev}</span>
			<span>{rrNext}</span>
		</div>
		<ProgressBar value={rr - rrPrev} max={rrNext - rrPrev} color="gold" height={4} />
		<div class="rank-next">
			<span>{rrNext - rr}</span> RR TO NEXT RANK
		</div>
	</div>
</div>

<style>
	.rank-card {
		padding: 12px 14px;
		background: var(--panel);
		border: 1px solid var(--line);
		position: relative;
		overflow: hidden;
	}

	.rank-tier {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-faint);
		letter-spacing: 1.5px;
		margin-bottom: 3px;
		text-transform: uppercase;
	}

	.rank-name {
		font-family: var(--f-display);
		font-size: 20px;
		letter-spacing: 1.5px;
		color: var(--purple);
		text-shadow: 0 0 14px rgba(176, 107, 255, 0.4);
		line-height: 1;
	}

	.rank-rr {
		font-family: var(--f-mono);
		font-size: 11px;
		color: var(--ink-dim);
		margin-top: 4px;
	}

	.rank-rr span {
		color: var(--purple);
		font-weight: 700;
	}

	.rank-progress {
		margin-top: 8px;
	}

	.rp-label {
		display: flex;
		justify-content: space-between;
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-faint);
		letter-spacing: 0.5px;
		margin-bottom: 4px;
	}

	.rank-next {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-faint);
		margin-top: 4px;
		letter-spacing: 0.5px;
	}

	.rank-next span {
		color: var(--purple);
		font-weight: 700;
	}
</style>

