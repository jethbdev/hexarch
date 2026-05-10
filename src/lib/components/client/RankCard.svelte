<script lang="ts">
	import ProgressBar from '$lib/components/primitives/ProgressBar.svelte';

	interface Props {
		tier: string;
		name: string;
		rr: number;
		rrNext: number;
		rrPrev: number;
	}

	let { tier, name, rr, rrNext, rrPrev }: Props = $props();
</script>

<div class="rank-card">
	<div class="rank-tier">{tier}</div>
	<div class="rank-name">{name}</div>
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
		background: linear-gradient(160deg, rgba(168, 85, 247, 0.06), #050e1c, #030a14);
		border: 1px solid rgba(168, 85, 247, 0.2);
		border-radius: 4px;
		position: relative;
		overflow: hidden;
	}

	.rank-card::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.45), transparent);
		pointer-events: none;
	}

	.rank-tier {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.15em;
		margin-bottom: 3px;
	}

	.rank-name {
		font-family: var(--font-title);
		font-size: 18px;
		font-weight: 700;
		letter-spacing: 0.15em;
		color: var(--purple);
		text-shadow: 0 0 14px rgba(168, 85, 247, 0.4);
		line-height: 1;
	}

	.rank-rr {
		font-family: var(--font-mono);
		font-size: 12px;
		color: var(--text-muted);
		margin-top: 4px;
	}

	.rank-rr span {
		color: var(--purple);
	}

	.rank-progress {
		margin-top: 8px;
	}

	.rp-label {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		letter-spacing: 0.08em;
		margin-bottom: 4px;
	}

	.rank-next {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		margin-top: 4px;
		letter-spacing: 0.06em;
	}

	.rank-next span {
		color: var(--purple);
	}
</style>
