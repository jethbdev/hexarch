<script lang="ts">
	import RankIcon from '$lib/components/primitives/RankIcon.svelte';

	interface Props {
		tier: string | number;
		name: string;
		rr: number;
		rrNext: number;
		rrPrev: number;
	}

	let { tier, name, rr, rrNext, rrPrev }: Props = $props();

	const rrPct = $derived(
		Math.max(0, Math.min(100, ((rr - rrPrev) / Math.max(1, rrNext - rrPrev)) * 100))
	);
</script>

<div class="rivals-rank-card">
	<div class="card-header">
		<span class="header-tag"></span>
		<h3 class="header-title">RANK TIER {tier} // COMPETITIVE</h3>
	</div>

	<div class="rank-body">
		<div class="rank-main-row">
			<RankIcon rank={name} tierNumber={typeof tier === 'number' ? tier : undefined} size="md" glow={true} />

			<div class="rank-info">
				<div class="rank-name">{name.toUpperCase()}</div>
				<div class="rank-rr">
					<span class="rr-val">{rr}</span> <span class="rr-label">RATING POINTS</span>
				</div>
			</div>
		</div>

		<div class="rank-progress-block">
			<div class="rp-label-row">
				<span>{rrPrev} RR</span>
				<span class="rr-delta">+{rrNext - rr} RR TO PROMOTION</span>
				<span>{rrNext} RR</span>
			</div>
			<div class="progress-track">
				<div class="progress-fill" style="width: {rrPct}%;"></div>
			</div>
		</div>
	</div>
</div>

<style>
	.rivals-rank-card {
		background: #121824;
		border: 1px solid #28364a;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
		clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
	}

	.card-header {
		display: flex;
		align-items: center;
		gap: 8px;
		background: #172130;
		border-bottom: 1px solid #28364a;
		padding: 8px 14px;
	}

	.header-tag {
		width: 4px;
		height: 12px;
		background: #a855f7;
		box-shadow: 0 0 8px #a855f7;
	}

	.header-title {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.1em;
		color: #ffffff;
		text-transform: uppercase;
		margin: 0;
	}

	.rank-body {
		padding: 14px;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.rank-main-row {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.rank-badge-diamond {
		width: 42px;
		height: 42px;
		background: linear-gradient(135deg, #a855f7, #6b21a8);
		clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 0 16px rgba(168, 85, 247, 0.4);
		flex-shrink: 0;
	}

	.badge-icon {
		font-size: 18px;
		color: #ffffff;
	}

	.rank-info {
		display: flex;
		flex-direction: column;
	}

	.rank-name {
		font-family: var(--f-hud);
		font-size: 22px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		line-height: 1;
		transform: skewX(-6deg);
		text-shadow: 0 0 12px rgba(168, 85, 247, 0.4);
	}

	.rank-rr {
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 700;
		color: #94a3b8;
		margin-top: 3px;
	}

	.rr-val {
		color: var(--rivals-gold);
		font-weight: 900;
		font-style: italic;
	}

	.rr-label {
		font-size: 10px;
		letter-spacing: 0.08em;
	}

	.rank-progress-block {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.rp-label-row {
		display: flex;
		justify-content: space-between;
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 700;
		color: #64748b;
	}

	.rr-delta {
		color: #38bdf8;
	}

	.progress-track {
		width: 100%;
		height: 5px;
		background: #0d131f;
		border: 1px solid #2b3547;
		overflow: hidden;
	}

	.progress-fill {
		height: 100%;
		background: linear-gradient(90deg, #a855f7, var(--rivals-gold));
		box-shadow: 0 0 8px rgba(245, 197, 24, 0.5);
	}
</style>


