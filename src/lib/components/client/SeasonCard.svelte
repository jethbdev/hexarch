<script lang="ts">
	import RankIcon from '$lib/components/primitives/RankIcon.svelte';

	interface Props {
		season: number;
		name: string;
		endsIn: string;
		tier?: string | number;
	}

	let { season, name, endsIn, tier = 5 }: Props = $props();
</script>

<div class="rivals-season-card">
	<!-- Top Header Label -->
	<div class="season-card-hdr">
		<h3 class="season-hdr-title">SEASON 0{season} // CAMPAIGN</h3>
	</div>

	<!-- Main Purple Illustrated Card -->
	<div class="season-card-body">
		<!-- Background Comic Art / Crystal Silhouette Layers -->
		<div class="crystal-bg-overlay">
			<!-- Angular mountain silhouette -->
			<div class="mountain-silhouette"></div>
			<!-- Floating crystal polygon shards -->
			<div class="crystal-shard-1"></div>
			<div class="crystal-shard-2"></div>
			<!-- Center glow -->
			<div class="crystal-glow"></div>
		</div>

		<!-- Center Rank Insignia Crest -->
		<div class="diamond-watermark">
			<RankIcon rank={tier} size="lg" animated={true} glow={true} />
		</div>

		<!-- Central Metallic Ribbon Banner -->
		<div class="season-ribbon-banner">
			<div class="banner-inner">
				<span class="season-banner-title">{name.toUpperCase()}</span>
			</div>
		</div>

		<!-- Timer info -->
		<div class="season-timer-tag">
			<span class="timer-live-pip"></span>
			<span class="timer-text">{endsIn} REMAINING</span>
		</div>

		<!-- Bottom Left Comic Decal Corner Bracket -->
		<div class="corner-decal"></div>
		<!-- Ambient bottom cyan slash -->
		<div class="bottom-slash-glow"></div>
	</div>
</div>

<style>
	.rivals-season-card {
		display: flex;
		flex-direction: column;
		width: 100%;
		height: 100%;
		user-select: none;
		box-shadow: 0 12px 28px rgba(0, 0, 0, 0.5);
	}

	.season-card-hdr {
		padding: 6px 12px;
		background: #172130;
		border: 1px solid #28364a;
		border-bottom: none;
	}

	.season-hdr-title {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		text-transform: uppercase;
		letter-spacing: 0.12em;
		color: #94a3b8;
		margin: 0;
	}

	.season-card-body {
		position: relative;
		flex: 1;
		min-height: 200px;
		background: linear-gradient(180deg, #6b46c1 0%, #553c9a 50%, #322659 100%);
		border: 1px solid #7c3aed;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 16px;
		overflow: hidden;
	}

	.crystal-bg-overlay {
		position: absolute;
		inset: 0;
		opacity: 0.3;
		pointer-events: none;
	}

	.mountain-silhouette {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 110px;
		background: #1e1035;
		clip-path: polygon(0 100%, 0 55%, 25% 45%, 45% 65%, 70% 35%, 100% 60%, 100% 100%);
	}

	.crystal-shard-1 {
		position: absolute;
		top: 20px;
		left: 16px;
		width: 32px;
		height: 50px;
		background: rgba(255, 255, 255, 0.2);
		clip-path: polygon(50% 0, 100% 30%, 80% 100%, 20% 80%, 0 40%);
	}

	.crystal-shard-2 {
		position: absolute;
		top: 40px;
		right: 20px;
		width: 40px;
		height: 60px;
		background: rgba(255, 255, 255, 0.15);
		clip-path: polygon(50% 0, 100% 50%, 60% 100%, 0 70%);
	}

	.crystal-glow {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: 140px;
		height: 140px;
		background: rgba(192, 132, 252, 0.15);
		border-radius: 50%;
		filter: blur(24px);
	}

	.diamond-watermark {
		width: 60px;
		min-height: 80px;
		margin-bottom: 8px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.season-ribbon-banner {
		position: relative;
		z-index: 10;
		padding: 6px 20px;
		background: rgba(44, 26, 77, 0.95);
		border: 1px solid rgba(192, 132, 252, 0.5);
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.6);
		transform: skewX(-12deg);
	}

	.banner-inner {
		transform: skewX(12deg);
	}

	.season-banner-title {
		font-family: var(--f-hud);
		font-size: 16px;
		font-weight: 900;
		font-style: italic;
		color: #f3e8ff;
		letter-spacing: 0.08em;
		text-shadow: 0 2px 4px rgba(0, 0, 0, 0.8);
	}

	.season-timer-tag {
		position: relative;
		z-index: 10;
		margin-top: 12px;
		display: flex;
		align-items: center;
		gap: 6px;
		background: rgba(15, 23, 42, 0.6);
		padding: 2px 8px;
		border: 1px solid rgba(255, 255, 255, 0.1);
	}

	.timer-live-pip {
		width: 6px;
		height: 6px;
		background: #34d399;
		border-radius: 50%;
		box-shadow: 0 0 6px #34d399;
	}

	.timer-text {
		font-family: var(--f-mono);
		font-size: 10px;
		font-weight: 700;
		color: #e2e8f0;
		letter-spacing: 0.05em;
	}

	.corner-decal {
		position: absolute;
		bottom: 6px;
		left: 6px;
		width: 14px;
		height: 14px;
		background: #38bdf8;
		clip-path: polygon(0 100%, 0 0, 30% 0, 30% 70%, 100% 70%, 100% 100%);
	}

	.bottom-slash-glow {
		position: absolute;
		bottom: -10px;
		left: 0;
		right: 0;
		height: 24px;
		background: rgba(56, 189, 248, 0.25);
		filter: blur(8px);
		pointer-events: none;
	}
</style>


