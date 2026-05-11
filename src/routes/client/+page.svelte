<script lang="ts">
	import { UNIT_SKIN_MAP } from '$lib/data/unit-skins';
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
	const units = $derived(data?.units ?? []);

	let gameMode = $state<'RANKED' | 'CASUAL' | 'CUSTOM'>('RANKED');

	const loadoutUnits = $derived(units.slice(0, 5));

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
		<SeasonCard season={profile?.rankTier?.season?.number ?? 4} name={profile?.rankTier?.season?.name ?? 'Iron Depths'} endsIn={'28d'} />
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
	<div class="center-panel">
		<div class="hud-strip">
			<div class="hud-pill">
				<span class="hp-key">MAP</span>
				<span class="hp-val">HEX GRID</span>
			</div>
			<div class="hud-pill">
				<StatusDot status="online" pulse />
				<span class="hp-key">PLAYERS ONLINE</span>
				<span class="hp-val">1,247</span>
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
						<stop offset="0%" stop-color="rgba(59,130,246,0.06)" />
						<stop offset="100%" stop-color="transparent" />
					</radialGradient>
				</defs>
				<rect width="600" height="400" fill="url(#mapGlow)" />
				{#each hexGrid as hex (hex.cx + '-' + hex.cy)}
					<polygon
						points="{hex.cx},{hex.cy - 15} {hex.cx + 13},{hex.cy - 7.5} {hex.cx + 13},{hex.cy +
							7.5} {hex.cx},{hex.cy + 15} {hex.cx - 13},{hex.cy + 7.5} {hex.cx - 13},{hex.cy - 7.5}"
						fill="none"
						stroke="rgba(59,130,246,{hex.opacity})"
						stroke-width="0.5"
					/>
				{/each}
			</svg>
			<button class="map-nav map-nav-l">‹</button>
			<button class="map-nav map-nav-r">›</button>
		</div>

		<div class="action-bar">
			<button class="start-btn">
				<span>⚓</span>
				<span>FIND MATCH</span>
				<span class="start-chevron">›</span>
			</button>
			<div class="ab-info">
				<div class="ab-stat">
					<span class="ab-stat-val">0:42</span>
					<span class="ab-stat-key">AVG QUEUE</span>
				</div>
				<div class="ab-sep"></div>
				<div class="ab-stat">
					<span class="ab-stat-val">1,247</span>
					<span class="ab-stat-key">ONLINE</span>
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
		<!-- <div class="loadout-card">
			<div class="slabel">Loadout</div>
			{#each loadoutUnits as unit (unit.id)}
				<div
					class="unit-pill"
					class:sea={unit.category === 'SEA'}
					class:land={unit.category === 'LAND'}
					class:amp={unit.category === 'AMPHIBIOUS'}
				>
					<div class="up-icon">
						{#if UNIT_SKIN_MAP[unit.slug]}
							<svelte:component this={UNIT_SKIN_MAP[unit.slug]} size={24} />
						{/if}
					</div>
					<div class="up-info">
						<div class="up-name">{unit.name}</div>
						<div class="up-role">{unit.role}</div>
					</div>
					<div class="up-hp">
						<div class="up-hp-bar">
							<div class="up-hp-fill" style:width="{(unit.atkStat / 10) * 100}%"></div>
						</div>
						<div class="up-hp-val">ATK {unit.atkStat}</div>
					</div>
				</div>
			{/each}
		</div> -->

		<div class="matches-card">
			<div class="slabel">Recent Matches</div>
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
		grid-template-columns: 220px 1fr 240px;
		gap: 8px;
		padding: 8px;
		height: calc(100vh - 52px);
		min-height: 0;
		overflow: hidden;
	}

	/* ═══ LEFT PANEL ═══ */
	.left-panel {
		display: flex;
		flex-direction: column;
		gap: 7px;
		min-height: 0;
		overflow-y: auto;
		scrollbar-width: thin;
		scrollbar-color: rgba(59, 130, 246, 0.15) transparent;
	}

	/* ═══ CENTER PANEL ═══ */
	.center-panel {
		display: flex;
		flex-direction: column;
		min-height: 0;
		background: linear-gradient(160deg, #0a1e30 0%, #050e1c 60%, #030a14 100%);
		border: 1px solid var(--border-primary);
		border-radius: 4px;
		box-shadow:
			0 0 0 1px rgba(59, 130, 246, 0.07),
			0 8px 32px rgba(0, 0, 0, 0.7),
			inset 0 1px 0 rgba(59, 130, 246, 0.05);
		overflow: hidden;
		position: relative;
	}

	.center-panel::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.5), transparent);
		pointer-events: none;
		z-index: 10;
	}

	/* HUD strip */
	.hud-strip {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 8px 14px;
		border-bottom: 1px solid var(--border-dim);
		flex-shrink: 0;
		background: linear-gradient(180deg, rgba(59, 130, 246, 0.05), transparent);
	}

	.hud-pill {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 3px 10px;
		border: 1px solid var(--border-dim);
		border-radius: 2px;
		background: rgba(2, 9, 18, 0.5);
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.1em;
		color: var(--text-muted);
	}

	.hud-pill .hp-val {
		color: var(--text);
	}

	.hud-spc {
		flex: 1;
	}

	.game-mode-toggle {
		display: flex;
		gap: 4px;
	}

	.gmt-btn {
		padding: 3px 10px;
		border: 1px solid var(--border-dim);
		border-radius: 2px;
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.1em;
		color: var(--text-dim);
		transition: all 0.13s;
		cursor: pointer;
		background: none;
		text-transform: uppercase;
	}

	.gmt-btn:hover {
		border-color: rgba(59, 130, 246, 0.3);
		color: var(--text-muted);
	}

	.gmt-btn.on {
		border-color: rgba(59, 130, 246, 0.4);
		background: rgba(59, 130, 246, 0.1);
		color: var(--primary);
	}

	/* Map area */
	.map-area {
		flex: 1 1 0;
		min-height: 0;
		position: relative;
		overflow: hidden;
		background:
			radial-gradient(ellipse 70% 60% at 55% 45%, rgba(59, 130, 246, 0.04), transparent),
			radial-gradient(ellipse 50% 40% at 30% 60%, rgba(255, 51, 85, 0.03), transparent), #020d1a;
	}

	.map-area::before {
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			0deg,
			transparent,
			transparent 2px,
			rgba(0, 0, 0, 0.07) 3px
		);
		pointer-events: none;
		z-index: 2;
	}

	.map-area::after {
		content: '';
		position: absolute;
		inset: 0;
		background: radial-gradient(
			ellipse 80% 80% at center,
			transparent 45%,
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
		width: 30px;
		height: 30px;
		border-radius: 50%;
		background: rgba(5, 14, 28, 0.85);
		border: 1px solid var(--border-primary);
		color: var(--text-muted);
		font-size: 14px;
		display: grid;
		place-items: center;
		transition: all 0.13s;
		cursor: pointer;
	}

	.map-nav:hover {
		border-color: rgba(59, 130, 246, 0.45);
		color: var(--primary);
		box-shadow: 0 0 10px rgba(59, 130, 246, 0.1);
	}

	.map-nav-l {
		left: 10px;
	}

	.map-nav-r {
		right: 10px;
	}

	/* Action bar */
	.action-bar {
		flex-shrink: 0;
		flex-grow: 0;
		border-top: 1px solid rgba(59, 130, 246, 0.15);
		background: linear-gradient(0deg, rgba(2, 6, 14, 0.95), rgba(5, 14, 28, 0.85));
		padding: 12px 16px;
		display: flex;
		align-items: center;
		gap: 10px;
		box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.5);
	}

	.start-btn {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 12px 32px;
		border: 1px solid rgba(255, 204, 68, 0.55);
		border-radius: 3px;
		background: linear-gradient(135deg, rgba(255, 204, 68, 0.14), rgba(255, 204, 68, 0.05));
		font-family: var(--font-title);
		font-size: 17px;
		font-weight: 700;
		letter-spacing: 0.22em;
		color: var(--gold);
		transition: all 0.18s;
		position: relative;
		overflow: hidden;
		flex-shrink: 0;
		cursor: pointer;
		box-shadow:
			0 0 18px rgba(255, 204, 68, 0.12),
			inset 0 0 20px rgba(255, 204, 68, 0.04);
		text-transform: uppercase;
	}

	.start-btn::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(255, 204, 68, 0.75), transparent);
	}

	.start-btn:hover {
		border-color: rgba(255, 204, 68, 0.8);
		box-shadow:
			0 0 32px rgba(255, 204, 68, 0.2),
			inset 0 0 20px rgba(255, 204, 68, 0.06);
		transform: translateY(-1px);
	}

	.start-chevron {
		font-size: 14px;
		opacity: 0.5;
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
		font-family: var(--font-title);
		font-size: 14px;
		font-weight: 700;
		color: var(--text);
	}

	.ab-stat-key {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		letter-spacing: 0.1em;
	}

	.ab-sep {
		width: 1px;
		height: 28px;
		background: var(--border-dim);
		flex-shrink: 0;
		align-self: center;
	}

	.find-match-info {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-muted);
		text-align: right;
		flex-shrink: 0;
	}

	.fmt-estimate {
		color: var(--green);
	}

	/* ═══ RIGHT PANEL ═══ */
	.right-panel {
		display: flex;
		flex-direction: column;
		gap: 7px;
		min-height: 0;
		overflow: hidden;
	}

	/* Loadout card */
	.loadout-card {
		padding: 12px 14px;
		background: linear-gradient(160deg, #0a1e30, #050e1c, #030a14);
		border: 1px solid var(--border-primary);
		border-radius: 4px;
		box-shadow:
			0 0 0 1px rgba(59, 130, 246, 0.07),
			0 8px 32px rgba(0, 0, 0, 0.7),
			inset 0 1px 0 rgba(59, 130, 246, 0.05);
		position: relative;
		overflow: hidden;
	}

	.loadout-card::after {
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

	.unit-pill {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 6px 8px;
		margin-bottom: 5px;
		border: 1px solid rgba(59, 130, 246, 0.1);
		border-radius: 3px;
		background: rgba(59, 130, 246, 0.03);
		cursor: pointer;
		transition: all 0.12s;
		position: relative;
	}

	.unit-pill:last-child {
		margin-bottom: 0;
	}

	.unit-pill:hover {
		border-color: rgba(59, 130, 246, 0.25);
		background: rgba(59, 130, 246, 0.06);
	}

	.unit-pill::before {
		content: '';
		position: absolute;
		left: 0;
		top: 3px;
		bottom: 3px;
		width: 2px;
		border-radius: 0 2px 2px 0;
	}

	.unit-pill.sea::before {
		background: var(--primary);
		box-shadow: 0 0 5px var(--primary);
	}

	.unit-pill.land::before {
		background: var(--green);
		box-shadow: 0 0 5px var(--green);
	}

	.unit-pill.amp::before {
		background: var(--orange);
		box-shadow: 0 0 5px var(--orange);
	}

	.up-icon {
		width: 28px;
		height: 28px;
		border-radius: 3px;
		background: rgba(59, 130, 246, 0.07);
		border: 1px solid rgba(59, 130, 246, 0.14);
		display: grid;
		place-items: center;
		flex-shrink: 0;
		font-size: 14px;
	}

	.up-info {
		flex: 1;
		min-width: 0;
	}

	.up-name {
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.07em;
		text-transform: uppercase;
		line-height: 1;
	}

	.up-role {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		margin-top: 1px;
		letter-spacing: 0.04em;
	}

	.up-hp {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 2px;
		flex-shrink: 0;
	}

	.up-hp-bar {
		width: 36px;
		height: 3px;
		background: rgba(59, 130, 246, 0.1);
		border-radius: 2px;
		overflow: hidden;
	}

	.up-hp-fill {
		height: 100%;
		background: var(--green);
		border-radius: 2px;
	}

	.up-hp-val {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
	}

	/* Matches card */
	.matches-card {
		padding: 12px 14px;
		background: linear-gradient(160deg, #0a1e30, #050e1c, #030a14);
		border: 1px solid var(--border-primary);
		border-radius: 4px;
		box-shadow:
			0 0 0 1px rgba(59, 130, 246, 0.07),
			0 8px 32px rgba(0, 0, 0, 0.7),
			inset 0 1px 0 rgba(59, 130, 246, 0.05);
		position: relative;
		overflow: hidden;
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		scrollbar-width: thin;
		scrollbar-color: rgba(59, 130, 246, 0.15) transparent;
	}

	.matches-card::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.45), transparent);
		pointer-events: none;
	}
</style>
