<script lang="ts">
	import SeasonCard from '$lib/components/client/SeasonCard.svelte';
	import RankCard from '$lib/components/client/RankCard.svelte';
	import StatsCard from '$lib/components/client/StatsCard.svelte';
	import MatchRow from '$lib/components/client/MatchRow.svelte';
	import StatusDot from '$lib/components/primitives/StatusDot.svelte';
	import { formatDate } from '$lib/format';

	let { data }: { data: any } = $props();
	const profile = $derived(data?.profile);
	const stats = $derived(data?.stats);
	const matches = $derived(data?.matches ?? []);

	let gameMode = $state<'RANKED' | 'CASUAL' | 'CUSTOM'>('RANKED');

	const hexGrid = $derived(
		Array.from({ length: 12 }, (_, row) =>
			Array.from({ length: 16 }, (_, col) => ({
				cx: col * 38 + (row % 2 ? 19 : 0) + 10,
				cy: row * 34 + 10,
				opacity: col % 3 === 0 && row % 2 === 0 ? 0.18 : 0.07
			}))
		).flat()
	);
</script>

<div class="main-body">
	<!-- LEFT COLUMN -->
	<div class="left-panel">
		<SeasonCard
			season={profile?.rankTier?.season?.number ?? 4}
			name={profile?.rankTier?.season?.name ?? 'Iron Depths'}
			endsIn={'28d'}
		/>
		<RankCard
			tier={profile?.rankTier?.sortOrder ?? 0}
			name={profile?.rankTier?.name ?? 'Ensign'}
			rr={profile?.rr ?? 0}
			rrNext={profile?.rankTier?.maxRR ?? 299}
			rrPrev={profile?.rankTier?.minRR ?? 0}
		/>
		<StatsCard stats={stats ?? { wins: 0, losses: 0, totalMatches: 0, winStreak: 0, avgTurns: 0, rr: 0 }} />
	</div>

	<!-- CENTER COLUMN -->
	<div class="center-panel panel clip accent-cyan">
		<div class="hud-strip">
			<div class="hud-pill">
				<span class="hp-key">MAP // SECTOR</span>
				<span class="hp-val">HEX GRID ALPHA</span>
			</div>
			<div class="hud-pill">
				<StatusDot status="online" pulse />
				<span class="hp-key">FLEET NETWORK</span>
				<span class="hp-val">1,247 ONLINE</span>
			</div>
			<div class="hud-spc"></div>
			<div class="game-mode-toggle">
				{#each ['RANKED', 'CASUAL', 'CUSTOM'] as mode (mode)}
					<button
						class="gmt-btn"
						class:on={gameMode === mode}
						onclick={() => (gameMode = mode as 'RANKED' | 'CASUAL' | 'CUSTOM')}
					>
						{mode}
					</button>
				{/each}
			</div>
		</div>

		<div class="map-area">
			<!-- SVG hex grid placeholder -->
			<svg class="map-hex-svg" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid meet">
				<defs>
					<radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
						<stop offset="0%" stop-color="rgba(62,230,255,0.08)" />
						<stop offset="100%" stop-color="transparent" />
					</radialGradient>
				</defs>
				<rect width="600" height="400" fill="url(#mapGlow)" />
				{#each hexGrid as hex (hex.cx + '-' + hex.cy)}
					<polygon
						points="{hex.cx},{hex.cy - 15} {hex.cx + 13},{hex.cy - 7.5} {hex.cx + 13},{hex.cy +
							7.5} {hex.cx},{hex.cy + 15} {hex.cx - 13},{hex.cy + 7.5} {hex.cx - 13},{hex.cy - 7.5}"
						fill="none"
						stroke="rgba(62,230,255,{hex.opacity})"
						stroke-width="0.5"
					/>
				{/each}
			</svg>
			<button class="map-nav map-nav-l">‹</button>
			<button class="map-nav map-nav-r">›</button>
		</div>

		<div class="action-bar">
			<a href="/tutorial" class="cta-btn start-btn">
				<span>DEPLOY TO MATCH</span>
				<span class="start-chevron">›</span>
			</a>
			<div class="ab-info">
				<div class="ab-stat">
					<span class="ab-stat-val">0:42</span>
					<span class="ab-stat-key">AVG QUEUE</span>
				</div>
				<div class="ab-sep"></div>
				<div class="ab-stat">
					<span class="ab-stat-val">1,247</span>
					<span class="ab-stat-key">COMMANDERS</span>
				</div>
				<div class="ab-sep"></div>
				<div class="ab-stat">
					<span class="ab-stat-val">89</span>
					<span class="ab-stat-key">IN QUEUE</span>
				</div>
			</div>
			<div class="find-match-info">
				<div>EST. WAIT</div>
				<div class="fmt-estimate">~0:35</div>
			</div>
		</div>
	</div>

	<!-- RIGHT COLUMN -->
	<div class="right-panel">
		<div class="matches-card panel clip-sm accent-red">
			<div class="blk-title">RECENT ENGAGEMENTS</div>
			{#each matches as match (match.id)}
				<MatchRow
					result={match.result ?? 'DRAW'}
					map={match.map}
					opponent={match.opponent}
					turns={match.turns ?? 0}
					rr={match.rrDelta ?? 0}
					time={formatDate(match.date)}
				/>
			{/each}
		</div>
	</div>
</div>

<style>
	/* ═══ 3-COLUMN GRID ═══ */
	.main-body {
		display: grid;
		grid-template-columns: 240px 1fr 260px;
		gap: 8px;
		padding: 8px;
		height: calc(100vh - 56px);
		min-height: 0;
		overflow: hidden;
		background: var(--bg);
	}

	/* ═══ LEFT PANEL ═══ */
	.left-panel {
		display: flex;
		flex-direction: column;
		gap: 8px;
		min-height: 0;
		overflow-y: auto;
	}

	/* ═══ CENTER PANEL ═══ */
	.center-panel {
		display: flex;
		flex-direction: column;
		min-height: 0;
		background: var(--panel);
		border: 1px solid var(--line);
		overflow: hidden;
		position: relative;
	}

	/* HUD strip */
	.hud-strip {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 10px 16px;
		border-bottom: 1px solid var(--line);
		flex-shrink: 0;
		background: linear-gradient(180deg, rgba(62, 230, 255, 0.05), transparent);
	}

	.hud-pill {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 4px 10px;
		border: 1px solid var(--line);
		background: var(--panel-2);
		font-family: var(--f-mono);
		font-size: 9px;
		letter-spacing: 1px;
		color: var(--ink-dim);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.hud-pill .hp-val {
		color: var(--ink);
		font-weight: 600;
	}

	.hud-spc {
		flex: 1;
	}

	.game-mode-toggle {
		display: flex;
		gap: 4px;
	}

	.gmt-btn {
		padding: 4px 12px;
		border: 1px solid var(--line-strong);
		font-family: var(--f-head);
		font-weight: 600;
		font-size: 10px;
		letter-spacing: 1px;
		color: var(--ink-dim);
		transition: all 0.15s;
		cursor: pointer;
		background: var(--panel-2);
		text-transform: uppercase;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.gmt-btn:hover {
		border-color: var(--cyan);
		color: var(--ink);
	}

	.gmt-btn.on {
		border-color: var(--cyan);
		background: rgba(62, 230, 255, 0.12);
		color: var(--cyan);
		box-shadow: 0 0 12px rgba(62, 230, 255, 0.25);
	}

	/* Map area */
	.map-area {
		flex: 1 1 0;
		min-height: 0;
		position: relative;
		overflow: hidden;
		background:
			radial-gradient(ellipse 70% 60% at 55% 45%, rgba(62, 230, 255, 0.04), transparent),
			radial-gradient(ellipse 50% 40% at 30% 60%, rgba(255, 70, 85, 0.03), transparent),
			#05080c;
	}

	.map-area::before {
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			0deg,
			transparent,
			transparent 2px,
			rgba(0, 0, 0, 0.08) 2px,
			rgba(0, 0, 0, 0.08) 4px
		);
		pointer-events: none;
		z-index: 2;
	}

	.map-area::after {
		content: '';
		position: absolute;
		inset: 0;
		background: radial-gradient(
			ellipse 85% 80% at center,
			transparent 50%,
			rgba(0, 0, 0, 0.55) 100%
		);
		pointer-events: none;
		z-index: 3;
	}

	.map-hex-svg {
		width: 100%;
		height: 100%;
		display: block;
		position: relative;
		z-index: 1;
	}

	.map-nav {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		z-index: 10;
		width: 32px;
		height: 32px;
		background: var(--panel-2);
		border: 1px solid var(--line-strong);
		color: var(--ink-dim);
		font-size: 16px;
		display: grid;
		place-items: center;
		transition: all 0.15s;
		cursor: pointer;
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}

	.map-nav:hover {
		border-color: var(--cyan);
		color: var(--cyan);
		box-shadow: 0 0 12px rgba(62, 230, 255, 0.3);
	}

	.map-nav-l {
		left: 14px;
	}

	.map-nav-r {
		right: 14px;
	}

	/* Action bar */
	.action-bar {
		flex-shrink: 0;
		border-top: 1px solid var(--line);
		background: var(--panel-2);
		padding: 12px 18px;
		display: flex;
		align-items: center;
		gap: 16px;
	}

	.start-btn {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 12px 28px;
		font-size: 18px;
		letter-spacing: 2px;
		flex-shrink: 0;
		text-decoration: none;
	}

	.start-chevron {
		font-size: 16px;
		opacity: 0.6;
	}

	.ab-info {
		flex: 1;
		display: flex;
		gap: 20px;
	}

	.ab-stat {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}

	.ab-stat-val {
		font-family: var(--f-display);
		font-size: 16px;
		letter-spacing: 1px;
		color: var(--ink);
	}

	.ab-stat-key {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 1px;
		text-transform: uppercase;
	}

	.ab-sep {
		width: 1px;
		height: 24px;
		background: var(--line);
		flex-shrink: 0;
		align-self: center;
	}

	.find-match-info {
		font-family: var(--f-mono);
		font-size: 9px;
		color: var(--ink-dim);
		text-align: right;
		flex-shrink: 0;
		letter-spacing: 1px;
		text-transform: uppercase;
	}

	.fmt-estimate {
		color: var(--green);
		font-weight: 700;
		font-size: 11px;
		margin-top: 2px;
	}

	/* ═══ RIGHT PANEL ═══ */
	.right-panel {
		display: flex;
		flex-direction: column;
		gap: 8px;
		min-height: 0;
		overflow: hidden;
	}

	/* Matches card */
	.matches-card {
		padding: 14px;
		background: var(--panel);
		border: 1px solid var(--line);
		position: relative;
		overflow: hidden;
		flex: 1;
		min-height: 0;
		overflow-y: auto;
	}
</style>

