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

	let gameMode = $state<'RANKED' | 'CASUAL' | 'TRAINING'>('RANKED');
	let activeShipIndex = $state(0);

	const flagshipRoster = [
		{
			id: 'dreadnought',
			name: 'TITAN // DREADNOUGHT',
			class: 'HEAVY CAPITAL WARSHIP',
			serial: 'BBG-902',
			hull: 100,
			speed: '32 KTS',
			range: '4 TILES',
			armament: '3× 460mm HEAVY RAILGUN + 8× VLS MISSILE SILOS',
			special: 'POINT DEFENSE MATRIX // OVERCHARGE'
		},
		{
			id: 'carrier',
			name: 'ARCHON // FLEET CARRIER',
			class: 'STRIKE CARRIER VESSEL',
			serial: 'CVN-88',
			hull: 100,
			speed: '30 KTS',
			range: 'GLOBAL',
			armament: '24× COMBAT STRIKE DRONES + 4× DUAL CIWS TURRETS',
			special: 'AIR SUPREMACY // RECON SWEEP'
		},
		{
			id: 'destroyer',
			name: 'SPECTRE // DESTROYER',
			class: 'FAST ATTACK ESCORT',
			serial: 'DDG-514',
			hull: 100,
			speed: '38 KTS',
			range: '3 TILES',
			armament: '2× 127mm RAPID CANNON + 6× HARPOON MISSILES',
			special: 'ACTIVE SONAR PING // HIGH MOBILITY'
		},
		{
			id: 'submarine',
			name: 'GHOST // ATTACK SUBMARINE',
			class: 'SUB-SURFACE HUNTER',
			serial: 'SSN-774',
			hull: 100,
			speed: '26 KTS',
			range: '2 TILES',
			armament: '6× 533mm HEAVY GUIDED TORPEDOES',
			special: 'ACOUSTIC CLOAK // AMBUSH STRIKE'
		},
		{
			id: 'hacker',
			name: 'CIPHER // EW CRUISER',
			class: 'TACTICAL DISRUPTION SHIP',
			serial: 'EWC-301',
			hull: 100,
			speed: '34 KTS',
			range: '3 TILES',
			armament: 'PHASED ION PULSAR + BROADBAND JAMMING ARRAY',
			special: 'COOLDOWN DISRUPTION // SYSTEM LOCK'
		}
	];

	const currentShip = $derived(flagshipRoster[activeShipIndex]);

	function prevShip() {
		activeShipIndex = (activeShipIndex - 1 + flagshipRoster.length) % flagshipRoster.length;
	}

	function nextShip() {
		activeShipIndex = (activeShipIndex + 1) % flagshipRoster.length;
	}
</script>

<div class="main-body">
	<!-- LEFT COLUMN: COMMANDER DOSSIER & COMBAT RECORD -->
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

	<!-- CENTER COLUMN: FLAGSHIP SHOWCASE & COMBAT OPERATIONS -->
	<div class="center-panel panel clip accent-cyan">
		<!-- Top HUD strip -->
		<div class="hud-strip">
			<div class="hud-pill">
				<span class="hp-key">THEATRE // SECTOR</span>
				<span class="hp-val">PACIFIC STRAIT // SECTOR 04</span>
			</div>
			<div class="hud-pill">
				<StatusDot status="online" pulse />
				<span class="hp-key">FLEET NETWORK</span>
				<span class="hp-val">1,247 ONLINE</span>
			</div>
			<div class="hud-spc"></div>
			<div class="hud-pill latency-pill">
				<span class="hp-key">PING</span>
				<span class="hp-val hi-green">18ms (APAC-01)</span>
			</div>
		</div>

		<!-- Holographic Flagship Showcase -->
		<div class="flagship-stage">
			<!-- Background Radar Coordinate Grid -->
			<div class="stage-grid"></div>
			<div class="stage-scanline"></div>

			<!-- Header Ship Name & Serial -->
			<div class="stage-header">
				<div class="ship-id-wrap">
					<span class="ship-serial">[ {currentShip.serial} ]</span>
					<h2 class="ship-name">{currentShip.name}</h2>
					<span class="ship-class">{currentShip.class}</span>
				</div>
				<div class="ship-readiness">
					<span class="readiness-dot"></span>
					<span>FLEET READINESS: OPTIMAL</span>
				</div>
			</div>

			<!-- Centered Holographic Ship Blueprint Silhouette -->
			<div class="hologram-viewport">
				<!-- Rotating circular radar pedestal -->
				<div class="radar-pedestal">
					<div class="pedestal-ring r1"></div>
					<div class="pedestal-ring r2"></div>
					<div class="pedestal-sweep"></div>
				</div>

				<!-- Warship SVG Graphic -->
				<div class="warship-svg-container">
					{#if currentShip.id === 'dreadnought'}
						<svg viewBox="0 0 320 120" fill="none" class="ship-svg">
							<path d="M20 70 L60 48 L250 48 L290 62 L300 70 L290 78 L250 92 L60 92 Z" fill="rgba(62, 230, 255, 0.12)" stroke="var(--cyan)" stroke-width="1.8" />
							<path d="M80 34 L170 34 L185 48 L70 48 Z" fill="rgba(62, 230, 255, 0.2)" stroke="var(--cyan)" stroke-width="1.5" />
							<rect x="100" y="20" width="50" height="14" fill="rgba(62, 230, 255, 0.25)" stroke="var(--cyan)" stroke-width="1.5" />
							<rect x="120" y="8" width="12" height="12" fill="var(--cyan)" opacity="0.6" />
							<!-- Turrets -->
							<circle cx="210" cy="58" r="8" fill="rgba(62, 230, 255, 0.4)" stroke="var(--cyan)" stroke-width="1.5" />
							<line x1="210" y1="58" x2="255" y2="58" stroke="var(--cyan)" stroke-width="3" stroke-linecap="round" />
							<circle cx="240" cy="62" r="7" fill="rgba(62, 230, 255, 0.4)" stroke="var(--cyan)" stroke-width="1.5" />
							<line x1="240" y1="62" x2="280" y2="62" stroke="var(--cyan)" stroke-width="2.5" stroke-linecap="round" />
							<circle cx="50" cy="70" r="7" fill="rgba(62, 230, 255, 0.4)" stroke="var(--cyan)" stroke-width="1.5" />
							<line x1="50" y1="70" x2="15" y2="70" stroke="var(--cyan)" stroke-width="2.5" stroke-linecap="round" />
						</svg>
					{:else if currentShip.id === 'carrier'}
						<svg viewBox="0 0 320 120" fill="none" class="ship-svg">
							<path d="M15 72 L35 52 L285 52 L305 72 L285 88 L35 88 Z" fill="rgba(62, 230, 255, 0.12)" stroke="var(--cyan)" stroke-width="1.8" />
							<line x1="40" y1="70" x2="280" y2="70" stroke="var(--cyan)" stroke-width="1.2" stroke-dasharray="8 4" opacity="0.7" />
							<rect x="210" y="30" width="40" height="22" fill="rgba(62, 230, 255, 0.25)" stroke="var(--cyan)" stroke-width="1.5" />
							<line x1="230" y1="30" x2="230" y2="12" stroke="var(--cyan)" stroke-width="2" stroke-linecap="round" />
							<path d="M70 62 L85 56 L95 62 Z" fill="var(--cyan)" opacity="0.8" />
							<path d="M120 62 L135 56 L145 62 Z" fill="var(--cyan)" opacity="0.8" />
							<path d="M170 62 L185 56 L195 62 Z" fill="var(--cyan)" opacity="0.8" />
						</svg>
					{:else if currentShip.id === 'destroyer'}
						<svg viewBox="0 0 320 120" fill="none" class="ship-svg">
							<path d="M25 70 L65 54 L255 54 L295 70 L255 86 L65 86 Z" fill="rgba(62, 230, 255, 0.12)" stroke="var(--cyan)" stroke-width="1.8" />
							<rect x="90" y="38" width="80" height="16" fill="rgba(62, 230, 255, 0.2)" stroke="var(--cyan)" stroke-width="1.5" />
							<polygon points="120,38 130,22 140,38" fill="rgba(62, 230, 255, 0.3)" stroke="var(--cyan)" stroke-width="1.5" />
							<circle cx="230" cy="62" r="6" fill="rgba(62, 230, 255, 0.4)" stroke="var(--cyan)" stroke-width="1.5" />
							<line x1="230" y1="62" x2="265" y2="62" stroke="var(--cyan)" stroke-width="2.5" stroke-linecap="round" />
						</svg>
					{:else if currentShip.id === 'submarine'}
						<svg viewBox="0 0 320 120" fill="none" class="ship-svg">
							<path d="M30 70 C30 50 70 52 140 52 L260 52 C295 52 300 70 300 70 C300 70 295 88 260 88 L140 88 C70 88 30 90 30 70 Z" fill="rgba(176, 107, 255, 0.12)" stroke="var(--purple)" stroke-width="1.8" />
							<rect x="140" y="32" width="35" height="20" rx="2" fill="rgba(176, 107, 255, 0.25)" stroke="var(--purple)" stroke-width="1.5" />
							<line x1="155" y1="32" x2="155" y2="16" stroke="var(--purple)" stroke-width="2" stroke-linecap="round" />
							<line x1="162" y1="32" x2="162" y2="20" stroke="var(--purple)" stroke-width="1.5" stroke-linecap="round" />
							<!-- Sonar ripple -->
							<circle cx="280" cy="70" r="14" stroke="var(--purple)" stroke-width="1" stroke-dasharray="4 3" opacity="0.6" />
						</svg>
					{:else}
						<svg viewBox="0 0 320 120" fill="none" class="ship-svg">
							<path d="M20 70 L60 50 L260 50 L295 70 L260 90 L60 90 Z" fill="rgba(62, 255, 163, 0.12)" stroke="var(--green)" stroke-width="1.8" />
							<rect x="100" y="36" width="70" height="14" fill="rgba(62, 255, 163, 0.2)" stroke="var(--green)" stroke-width="1.5" />
							<circle cx="135" cy="24" r="8" fill="rgba(62, 255, 163, 0.4)" stroke="var(--green)" stroke-width="1.5" />
							<line x1="135" y1="24" x2="160" y2="12" stroke="var(--green)" stroke-width="2" stroke-linecap="round" />
						</svg>
					{/if}
				</div>

				<!-- Left and Right Vessel Navigation -->
				<button class="stage-nav nav-l" aria-label="Previous flagship" onclick={prevShip}>‹</button>
				<button class="stage-nav nav-r" aria-label="Next flagship" onclick={nextShip}>›</button>
			</div>

			<!-- Live Telemetry Specs Grid -->
			<div class="ship-specs-bar">
				<div class="spec-cell">
					<span class="sc-key">ARMAMENT</span>
					<span class="sc-val">{currentShip.armament}</span>
				</div>
				<div class="spec-cell">
					<span class="sc-key">DOCTRINE SPECIAL</span>
					<span class="sc-val hi-cyan">{currentShip.special}</span>
				</div>
				<div class="spec-cell-small">
					<span class="sc-key">SPEED</span>
					<span class="sc-val">{currentShip.speed}</span>
				</div>
				<div class="spec-cell-small">
					<span class="sc-key">RANGE</span>
					<span class="sc-val">{currentShip.range}</span>
				</div>
			</div>
		</div>

		<!-- Tactical Combat Modes Selector -->
		<div class="mode-select-deck">
			<button
				class="mode-card"
				class:active={gameMode === 'RANKED'}
				onclick={() => (gameMode = 'RANKED')}
			>
				<div class="mc-accent"></div>
				<div class="mc-header">
					<span class="mc-tag">COMPETITIVE</span>
					<span class="mc-pips">◆◆◆</span>
				</div>
				<div class="mc-title">RANKED FLEET OPS</div>
				<div class="mc-desc">High-stakes matchmaking. Rating rewards and seasonal progression.</div>
			</button>

			<button
				class="mode-card"
				class:active={gameMode === 'CASUAL'}
				onclick={() => (gameMode = 'CASUAL')}
			>
				<div class="mc-accent"></div>
				<div class="mc-header">
					<span class="mc-tag">UNRANKED</span>
					<span class="mc-pips">◆◇◇</span>
				</div>
				<div class="mc-title">CASUAL SKIRMISH</div>
				<div class="mc-desc">Fast-paced engagement. Test new doctrines and fleet formations.</div>
			</button>

			<button
				class="mode-card"
				class:active={gameMode === 'TRAINING'}
				onclick={() => (gameMode = 'TRAINING')}
			>
				<div class="mc-accent"></div>
				<div class="mc-header">
					<span class="mc-tag">SIMULATION</span>
					<span class="mc-pips">◇◇◇</span>
				</div>
				<div class="mc-title">COMBAT ACADEMY</div>
				<div class="mc-desc">AI tactical scenarios, training drills, and system trials.</div>
			</button>
		</div>

		<!-- Main Deploy Action Bar -->
		<div class="action-bar">
			<a href="/tutorial" class="cta-btn deploy-cta">
				<span>DEPLOY TO SECTOR</span>
				<span class="deploy-arrow">›</span>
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
				<span class="fmi-lbl">EST. WAIT</span>
				<span class="fmi-time">~0:35</span>
			</div>
		</div>
	</div>

	<!-- RIGHT COLUMN: DOCTRINE & OPERATIONAL FEED -->
	<div class="right-panel">
		<!-- Equipped Protocol Card -->
		<div class="protocol-equipped-card panel clip-sm accent-cyan">
			<div class="sec-header">
				<span class="blk-title">STRATEGIC DOCTRINE</span>
				<a href="/client/protocols" class="sec-link">CHANGE ›</a>
			</div>
			<div class="eq-body">
				<div class="eq-icon-badge">
					<svg viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" stroke-width="2">
						<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
					</svg>
				</div>
				<div class="eq-info">
					<div class="eq-name">BLITZ PROTOCOL</div>
					<div class="eq-mod hi-cyan">+1 MOVE DISTANCE</div>
					<div class="eq-cond">ROUNDS 1–2 // GLOBAL FLEET</div>
				</div>
			</div>
		</div>

		<!-- Daily Combat Directives (Bounties) -->
		<div class="bounties-card panel clip-sm">
			<div class="sec-header">
				<span class="blk-title">COMBAT DIRECTIVES</span>
				<span class="timer-badge">24H RESET</span>
			</div>
			<div class="bounty-list">
				<div class="bounty-item">
					<div class="bounty-top">
						<span class="b-desc">Sink 3 Submarines in Ranked</span>
						<span class="b-reward hi-cyan">+250 CR</span>
					</div>
					<div class="b-bar"><div class="b-fill" style="width: 33%"></div></div>
				</div>
				<div class="bounty-item">
					<div class="bounty-top">
						<span class="b-desc">Win 2 Fleet Skirmishes</span>
						<span class="b-reward hi-amber">+100 XP</span>
					</div>
					<div class="b-bar"><div class="b-fill" style="width: 50%"></div></div>
				</div>
				<div class="bounty-item">
					<div class="bounty-top">
						<span class="b-desc">Use 5 Scan Abilities</span>
						<span class="b-reward hi-green">+150 CR</span>
					</div>
					<div class="b-bar"><div class="b-fill" style="width: 60%"></div></div>
				</div>
			</div>
		</div>

		<!-- Recent Engagements Feed -->
		<div class="matches-card panel clip-sm accent-red">
			<div class="sec-header">
				<span class="blk-title">OPERATIONAL LOGS</span>
				<span class="log-count">{matches.length} RECENT</span>
			</div>
			{#if matches.length > 0}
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
			{:else}
				<div class="empty-logs-box">
					<div class="empty-radar">📡</div>
					<div class="empty-title">NO RECENT ENGAGEMENTS</div>
					<div class="empty-sub">Deploy to Sector 04 to commence combat telemetry and record combat logs.</div>
				</div>
			{/if}
		</div>
	</div>
</div>

<style>
	/* ═══ 3-COLUMN LAYOUT ═══ */
	.main-body {
		display: grid;
		grid-template-columns: 250px 1fr 280px;
		gap: 10px;
		padding: 10px 14px;
		height: calc(100vh - 56px);
		min-height: 0;
		overflow: hidden;
		background: var(--bg);
		box-sizing: border-box;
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

	/* Top HUD strip */
	.hud-strip {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 8px 16px;
		border-bottom: 1px solid var(--line);
		flex-shrink: 0;
		background: linear-gradient(180deg, rgba(62, 230, 255, 0.04), transparent);
	}

	.hud-pill {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 4px 10px;
		border: 1px solid var(--line);
		background: var(--panel-2);
		font-family: var(--f-mono);
		font-size: 8.5px;
		letter-spacing: 1px;
		color: var(--ink-dim);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.hud-pill .hp-val {
		color: var(--ink);
		font-weight: 700;
	}

	.latency-pill .hi-green {
		color: var(--green);
	}

	.hud-spc {
		flex: 1;
	}

	/* ═══ FLAGSHIP STAGE ═══ */
	.flagship-stage {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
		position: relative;
		overflow: hidden;
		background:
			radial-gradient(ellipse 70% 60% at 50% 50%, rgba(62, 230, 255, 0.05), transparent 75%),
			linear-gradient(180deg, #090c0f 0%, #06080a 100%);
		padding: 14px 20px 10px;
	}

	.stage-grid {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
		background-size: 24px 24px;
		pointer-events: none;
		opacity: 0.6;
	}

	.stage-scanline {
		position: absolute;
		left: 0;
		right: 0;
		height: 20px;
		background: linear-gradient(180deg, transparent, rgba(62, 230, 255, 0.15), transparent);
		animation: scanSweep 6s linear infinite;
		pointer-events: none;
	}

	@keyframes scanSweep {
		0% { top: -20px; }
		100% { top: 100%; }
	}

	.stage-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		position: relative;
		z-index: 5;
	}

	.ship-id-wrap {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.ship-serial {
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 700;
		color: var(--cyan);
		letter-spacing: 1.5px;
	}

	.ship-name {
		font-family: var(--f-display);
		font-size: 28px;
		letter-spacing: 2px;
		color: var(--ink);
		margin: 0;
		line-height: 1;
		text-shadow: 0 0 20px rgba(62, 230, 255, 0.4);
	}

	.ship-class {
		font-family: var(--f-mono);
		font-size: 8.5px;
		letter-spacing: 1.5px;
		color: var(--ink-dim);
		text-transform: uppercase;
	}

	.ship-readiness {
		display: flex;
		align-items: center;
		gap: 6px;
		font-family: var(--f-mono);
		font-size: 8.5px;
		font-weight: 700;
		letter-spacing: 1px;
		color: var(--green);
		background: rgba(62, 255, 163, 0.08);
		border: 1px solid rgba(62, 255, 163, 0.25);
		padding: 4px 8px;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.readiness-dot {
		width: 5px;
		height: 5px;
		background: var(--green);
		box-shadow: 0 0 6px var(--green);
		clip-path: polygon(1px 0, 100% 0, 100% calc(100% - 1px), calc(100% - 1px) 100%, 0 100%, 0 1px);
	}

	/* Viewport center */
	.hologram-viewport {
		flex: 1;
		min-height: 0;
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.radar-pedestal {
		position: absolute;
		width: 380px;
		height: 140px;
		border-radius: 50%;
		border: 1px solid rgba(62, 230, 255, 0.2);
		bottom: 10px;
		transform: rotateX(70deg);
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;
		box-shadow: 0 0 30px rgba(62, 230, 255, 0.15);
	}

	.pedestal-ring {
		position: absolute;
		border-radius: 50%;
		border: 1px dashed rgba(62, 230, 255, 0.3);
	}
	.pedestal-ring.r1 { width: 75%; height: 75%; }
	.pedestal-ring.r2 { width: 50%; height: 50%; }

	.warship-svg-container {
		position: relative;
		z-index: 6;
		width: 80%;
		max-width: 440px;
		display: flex;
		align-items: center;
		justify-content: center;
		filter: drop-shadow(0 0 24px rgba(62, 230, 255, 0.35));
		animation: shipFloat 4s ease-in-out infinite;
	}

	@keyframes shipFloat {
		0%, 100% { transform: translateY(0px); }
		50% { transform: translateY(-8px); }
	}

	.ship-svg {
		width: 100%;
		height: auto;
	}

	.stage-nav {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		z-index: 10;
		width: 36px;
		height: 70px;
		background: var(--panel-2);
		border: 1px solid var(--line-strong);
		color: var(--ink-dim);
		font-size: 24px;
		display: grid;
		place-items: center;
		cursor: pointer;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
		transition: all 0.15s ease;
	}
	.stage-nav:hover {
		color: var(--cyan);
		border-color: var(--cyan);
		box-shadow: 0 0 16px rgba(62, 230, 255, 0.35);
	}
	.stage-nav.nav-l { left: 0; }
	.stage-nav.nav-r { right: 0; }

	/* Ship specs bar */
	.ship-specs-bar {
		display: grid;
		grid-template-columns: 2fr 2fr 1fr 1fr;
		gap: 8px;
		position: relative;
		z-index: 6;
		padding-top: 8px;
		border-top: 1px solid var(--line);
	}

	.spec-cell, .spec-cell-small {
		display: flex;
		flex-direction: column;
		gap: 2px;
		background: rgba(14, 18, 21, 0.7);
		border: 1px solid var(--line);
		padding: 6px 10px;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.sc-key {
		font-family: var(--f-mono);
		font-size: 7.5px;
		letter-spacing: 1px;
		color: var(--ink-dim);
		text-transform: uppercase;
	}

	.sc-val {
		font-family: var(--f-head);
		font-size: 10px;
		font-weight: 700;
		color: var(--ink);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.hi-cyan { color: var(--cyan); }
	.hi-amber { color: var(--amber); }
	.hi-green { color: var(--green); }

	/* ═══ MODE SELECTION DECK ═══ */
	.mode-select-deck {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 8px;
		padding: 10px 16px;
		background: #080a0c;
		border-top: 1px solid var(--line);
		flex-shrink: 0;
	}

	.mode-card {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 10px 12px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
		cursor: pointer;
		position: relative;
		text-align: left;
		transition: all 0.15s ease;
	}

	.mode-card:hover {
		border-color: var(--line-strong);
		transform: translateY(-2px);
	}

	.mode-card.active {
		border-color: var(--cyan);
		background: rgba(62, 230, 255, 0.08);
		box-shadow: 0 0 16px rgba(62, 230, 255, 0.2);
	}

	.mc-accent {
		position: absolute;
		top: 0;
		left: 8px;
		right: 8px;
		height: 2px;
		background: transparent;
	}

	.mode-card.active .mc-accent {
		background: var(--cyan);
		box-shadow: 0 0 8px var(--cyan);
	}

	.mc-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.mc-tag {
		font-family: var(--f-mono);
		font-size: 7.5px;
		font-weight: 700;
		letter-spacing: 1px;
		color: var(--ink-dim);
	}

	.mode-card.active .mc-tag {
		color: var(--cyan);
	}

	.mc-pips {
		font-size: 8px;
		color: var(--ink-dim);
	}

	.mode-card.active .mc-pips {
		color: var(--cyan);
	}

	.mc-title {
		font-family: var(--f-display);
		font-size: 16px;
		letter-spacing: 1px;
		color: var(--ink);
		margin: 0;
	}

	.mc-desc {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		line-height: 1.35;
	}

	/* ═══ ACTION BAR ═══ */
	.action-bar {
		flex-shrink: 0;
		border-top: 1px solid var(--line);
		background: var(--panel);
		padding: 12px 18px;
		display: flex;
		align-items: center;
		gap: 16px;
	}

	.deploy-cta {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 12px 28px;
		font-size: 18px;
		letter-spacing: 2px;
		flex-shrink: 0;
		text-decoration: none;
	}

	.deploy-arrow {
		font-size: 16px;
		opacity: 0.7;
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
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		font-family: var(--f-mono);
		font-size: 8.5px;
		letter-spacing: 1px;
		text-transform: uppercase;
	}

	.fmi-lbl { color: var(--ink-dim); }
	.fmi-time {
		color: var(--green);
		font-weight: 700;
		font-size: 12px;
		margin-top: 1px;
	}

	/* ═══ RIGHT PANEL ═══ */
	.right-panel {
		display: flex;
		flex-direction: column;
		gap: 10px;
		min-height: 0;
		overflow: hidden;
	}

	.sec-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 8px;
	}

	.sec-link {
		font-family: var(--f-mono);
		font-size: 8.5px;
		font-weight: 700;
		color: var(--cyan);
		text-decoration: none;
		letter-spacing: 1px;
	}

	.sec-link:hover {
		text-decoration: underline;
	}

	.timer-badge, .log-count {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	/* Protocol Equipped Card */
	.protocol-equipped-card {
		padding: 12px 14px;
		background: var(--panel);
		border: 1px solid var(--line);
		flex-shrink: 0;
	}

	.eq-body {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.eq-icon-badge {
		width: 36px;
		height: 36px;
		display: grid;
		place-items: center;
		background: rgba(62, 230, 255, 0.1);
		border: 1px solid var(--cyan);
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
		box-shadow: 0 0 12px rgba(62, 230, 255, 0.3);
		flex-shrink: 0;
	}
	.eq-icon-badge svg { width: 20px; height: 20px; }

	.eq-info {
		display: flex;
		flex-direction: column;
		gap: 1px;
		min-width: 0;
	}

	.eq-name {
		font-family: var(--f-display);
		font-size: 16px;
		letter-spacing: 1px;
		color: var(--ink);
		line-height: 1;
	}

	.eq-mod {
		font-family: var(--f-head);
		font-size: 10px;
		font-weight: 700;
	}

	.eq-cond {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-dim);
	}

	/* Directives / Bounties */
	.bounties-card {
		padding: 12px 14px;
		background: var(--panel);
		border: 1px solid var(--line);
		flex-shrink: 0;
	}

	.bounty-list {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.bounty-item {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.bounty-top {
		display: flex;
		justify-content: space-between;
		font-family: var(--f-mono);
		font-size: 8.5px;
	}

	.b-desc { color: var(--ink); }
	.b-reward { font-weight: 700; }

	.b-bar {
		height: 3px;
		background: rgba(255, 255, 255, 0.06);
		border-radius: 1px;
		overflow: hidden;
	}

	.b-fill {
		height: 100%;
		background: var(--cyan);
		box-shadow: 0 0 6px rgba(62, 230, 255, 0.5);
	}

	/* Matches Card */
	.matches-card {
		padding: 12px 14px;
		background: var(--panel);
		border: 1px solid var(--line);
		position: relative;
		overflow: hidden;
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
	}

	.empty-logs-box {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		gap: 6px;
		padding: 12px 8px;
		border: 1px dashed var(--line-strong);
		background: rgba(14, 18, 21, 0.4);
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
		margin-top: 4px;
	}

	.empty-radar { font-size: 22px; }
	.empty-title {
		font-family: var(--f-head);
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 1px;
		color: var(--ink-dim);
	}
	.empty-sub {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-faint);
		line-height: 1.4;
	}
</style>


