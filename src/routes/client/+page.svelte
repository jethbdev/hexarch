<script lang="ts">
	import MatchRow from '$lib/components/client/MatchRow.svelte';
	import StatusDot from '$lib/components/primitives/StatusDot.svelte';
	import ProgressBar from '$lib/components/primitives/ProgressBar.svelte';
	import { formatDate } from '$lib/format';

	let { data }: { data: any } = $props();
	const profile = $derived(data?.profile);
	const stats = $derived(data?.stats ?? { wins: 0, losses: 0, totalMatches: 0, winStreak: 0, avgTurns: 0, rr: 0 });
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
			armament: '3× 460mm HEAVY RAILGUN + 8× VLS MISSILES',
			special: 'POINT DEFENSE OVERCHARGE',
			color: 'var(--cyan)'
		},
		{
			id: 'carrier',
			name: 'ARCHON // FLEET CARRIER',
			class: 'STRIKE CARRIER VESSEL',
			serial: 'CVN-88',
			hull: 100,
			speed: '30 KTS',
			range: 'GLOBAL',
			armament: '24× COMBAT DRONES + 4× DUAL CIWS',
			special: 'AIR SUPREMACY RECON',
			color: 'var(--cyan)'
		},
		{
			id: 'destroyer',
			name: 'SPECTRE // DESTROYER',
			class: 'FAST ATTACK ESCORT',
			serial: 'DDG-514',
			hull: 100,
			speed: '38 KTS',
			range: '3 TILES',
			armament: '2× 127mm RAPID CANNON + 6× HARPOONS',
			special: 'ACTIVE SONAR PING',
			color: 'var(--cyan)'
		},
		{
			id: 'submarine',
			name: 'GHOST // ATTACK SUBMARINE',
			class: 'SUB-SURFACE HUNTER',
			serial: 'SSN-774',
			hull: 100,
			speed: '26 KTS',
			range: '2 TILES',
			armament: '6× 533mm GUIDED TORPEDOES',
			special: 'ACOUSTIC AMBUSH CLOAK',
			color: 'var(--purple)'
		},
		{
			id: 'hacker',
			name: 'CIPHER // EW CRUISER',
			class: 'TACTICAL DISRUPTION SHIP',
			serial: 'EWC-301',
			hull: 100,
			speed: '34 KTS',
			range: '3 TILES',
			armament: 'PHASED ION PULSAR + JAMMING ARRAY',
			special: 'SYSTEM COOLDOWN LOCK',
			color: 'var(--green)'
		}
	];

	const currentShip = $derived(flagshipRoster[activeShipIndex]);

	function prevShip() {
		activeShipIndex = (activeShipIndex - 1 + flagshipRoster.length) % flagshipRoster.length;
	}

	function nextShip() {
		activeShipIndex = (activeShipIndex + 1) % flagshipRoster.length;
	}

	const winRate = $derived(
		stats.totalMatches > 0 ? Math.round((stats.wins / stats.totalMatches) * 100) : 0
	);
</script>

<div class="main-body">
	<!-- ════ LEFT COLUMN: UNIFIED COMMANDER DOSSIER ════ -->
	<aside class="left-column panel clip-sm accent-cyan">
		<!-- Season Header -->
		<div class="dossier-section">
			<div class="sec-micro-tag">SEASON 0{profile?.rankTier?.season?.number ?? 4} // ACTIVE</div>
			<div class="dossier-season-name">{profile?.rankTier?.season?.name?.toUpperCase() ?? 'IRON DEPTHS'}</div>
			<div class="season-timer-row">
				<StatusDot status="online" pulse />
				<span class="timer-val">28d REMAINING</span>
			</div>
		</div>

		<div class="panel-divider"></div>

		<!-- Commander Rank -->
		<div class="dossier-section">
			<div class="sec-micro-tag">COMMANDER RANK</div>
			<div class="dossier-rank-row">
				<span class="dossier-rank-title">{profile?.rankTier?.name?.toUpperCase() ?? 'ENSIGN'}</span>
				<span class="dossier-rr-tag">{profile?.rr ?? 0} RR</span>
			</div>
			<div class="rank-bar-wrap">
				<ProgressBar value={profile?.rr ?? 0} max={profile?.rankTier?.maxRR ?? 299} color="cyan" height={4} />
				<div class="rank-thresholds">
					<span>{profile?.rankTier?.minRR ?? 0} RR</span>
					<span>{(profile?.rankTier?.maxRR ?? 299) - (profile?.rr ?? 0)} RR TO NEXT</span>
				</div>
			</div>
		</div>

		<div class="panel-divider"></div>

		<!-- Combat Telemetry Grid -->
		<div class="dossier-section flex-1">
			<div class="sec-micro-tag">COMBAT TELEMETRY</div>
			<div class="telemetry-grid">
				<div class="t-cell">
					<span class="t-val">{stats.totalMatches}</span>
					<span class="t-lbl">MATCHES</span>
				</div>
				<div class="t-cell">
					<span class="t-val hi-green">{stats.wins}</span>
					<span class="t-lbl">VICTORIES</span>
				</div>
				<div class="t-cell">
					<span class="t-val hi-red">{stats.losses}</span>
					<span class="t-lbl">DEFEATS</span>
				</div>
				<div class="t-cell">
					<span class="t-val hi-cyan">{winRate}%</span>
					<span class="t-lbl">WIN RATE</span>
				</div>
				<div class="t-cell">
					<span class="t-val hi-amber">{stats.winStreak}W</span>
					<span class="t-lbl">WIN STREAK</span>
				</div>
				<div class="t-cell">
					<span class="t-val">{stats.avgTurns}</span>
					<span class="t-lbl">AVG TURNS</span>
				</div>
			</div>
		</div>
	</aside>

	<!-- ════ CENTER COLUMN: FLAGSHIP COMMAND DECK ════ -->
	<main class="center-column panel clip accent-cyan">
		<!-- Top Bar: Theatre & Fleet Network -->
		<div class="command-topbar">
			<div class="topbar-pill">
				<span class="tb-key">THEATRE // SECTOR</span>
				<span class="tb-val">PACIFIC STRAIT // SECTOR 04</span>
			</div>
			<div class="topbar-pill">
				<StatusDot status="online" pulse />
				<span class="tb-key">FLEET NETWORK</span>
				<span class="tb-val">1,247 COMMANDERS ACTIVE</span>
			</div>
			<div class="topbar-spacer"></div>
			<div class="topbar-pill">
				<span class="tb-key">SERVER</span>
				<span class="tb-val hi-green">APAC-01 (18ms)</span>
			</div>
		</div>

		<!-- Central Warship Stage -->
		<div class="warship-stage">
			<div class="stage-bg-grid"></div>

			<!-- Top Vessel Title Bar with Compact Switcher -->
			<div class="vessel-header">
				<div class="vessel-title-block">
					<div class="vessel-serial-row">
						<span class="vessel-serial">[ {currentShip.serial} ]</span>
						<span class="vessel-class">{currentShip.class}</span>
					</div>
					<h1 class="vessel-name">{currentShip.name}</h1>
				</div>

				<!-- Sleek Compact Ship Switcher -->
				<div class="vessel-nav-cluster">
					<button class="vessel-arrow" aria-label="Previous ship" onclick={prevShip}>‹</button>
					<div class="vessel-pips">
						{#each flagshipRoster as _, i (i)}
							<button
								class="vessel-pip"
								class:active={i === activeShipIndex}
								onclick={() => (activeShipIndex = i)}
							></button>
						{/each}
					</div>
					<button class="vessel-arrow" aria-label="Next ship" onclick={nextShip}>›</button>
				</div>
			</div>

			<!-- Central Warship Graphic Showcase -->
			<div class="vessel-viewport">
				<!-- Rotating circular radar pedestal -->
				<div class="vessel-pedestal">
					<div class="pedestal-ring r1"></div>
					<div class="pedestal-ring r2"></div>
				</div>

				<!-- Warship SVG Artwork -->
				<div class="vessel-graphic">
					{#if currentShip.id === 'dreadnought'}
						<svg viewBox="0 0 380 130" fill="none" class="ship-vector">
							<path d="M20 75 L65 48 L300 48 L350 65 L365 75 L350 85 L300 102 L65 102 Z" fill="rgba(62, 230, 255, 0.12)" stroke="var(--cyan)" stroke-width="1.8" />
							<path d="M90 32 L200 32 L220 48 L80 48 Z" fill="rgba(62, 230, 255, 0.2)" stroke="var(--cyan)" stroke-width="1.5" />
							<rect x="120" y="16" width="60" height="16" fill="rgba(62, 230, 255, 0.3)" stroke="var(--cyan)" stroke-width="1.5" />
							<rect x="145" y="4" width="14" height="12" fill="var(--cyan)" opacity="0.8" />
							<!-- Turrets -->
							<circle cx="250" cy="60" r="10" fill="rgba(62, 230, 255, 0.5)" stroke="var(--cyan)" stroke-width="1.5" />
							<line x1="250" y1="60" x2="310" y2="60" stroke="var(--cyan)" stroke-width="3.5" stroke-linecap="round" />
							<circle cx="290" cy="65" r="8" fill="rgba(62, 230, 255, 0.5)" stroke="var(--cyan)" stroke-width="1.5" />
							<line x1="290" y1="65" x2="340" y2="65" stroke="var(--cyan)" stroke-width="3" stroke-linecap="round" />
							<circle cx="55" cy="75" r="8" fill="rgba(62, 230, 255, 0.5)" stroke="var(--cyan)" stroke-width="1.5" />
							<line x1="55" y1="75" x2="15" y2="75" stroke="var(--cyan)" stroke-width="3" stroke-linecap="round" />
						</svg>
					{:else if currentShip.id === 'carrier'}
						<svg viewBox="0 0 380 130" fill="none" class="ship-vector">
							<path d="M15 75 L40 50 L340 50 L365 75 L340 98 L40 98 Z" fill="rgba(62, 230, 255, 0.12)" stroke="var(--cyan)" stroke-width="1.8" />
							<line x1="45" y1="74" x2="335" y2="74" stroke="var(--cyan)" stroke-width="1.5" stroke-dasharray="10 5" opacity="0.8" />
							<rect x="250" y="24" width="50" height="26" fill="rgba(62, 230, 255, 0.3)" stroke="var(--cyan)" stroke-width="1.5" />
							<line x1="275" y1="24" x2="275" y2="4" stroke="var(--cyan)" stroke-width="2.5" stroke-linecap="round" />
							<path d="M80 64 L100 56 L112 64 Z" fill="var(--cyan)" opacity="0.85" />
							<path d="M140 64 L160 56 L172 64 Z" fill="var(--cyan)" opacity="0.85" />
							<path d="M200 64 L220 56 L232 64 Z" fill="var(--cyan)" opacity="0.85" />
						</svg>
					{:else if currentShip.id === 'destroyer'}
						<svg viewBox="0 0 380 130" fill="none" class="ship-vector">
							<path d="M25 75 L75 52 L310 52 L355 75 L310 95 L75 95 Z" fill="rgba(62, 230, 255, 0.12)" stroke="var(--cyan)" stroke-width="1.8" />
							<rect x="110" y="34" width="100" height="18" fill="rgba(62, 230, 255, 0.25)" stroke="var(--cyan)" stroke-width="1.5" />
							<polygon points="150,34 160,16 170,34" fill="rgba(62, 230, 255, 0.4)" stroke="var(--cyan)" stroke-width="1.5" />
							<circle cx="280" cy="65" r="8" fill="rgba(62, 230, 255, 0.5)" stroke="var(--cyan)" stroke-width="1.5" />
							<line x1="280" y1="65" x2="325" y2="65" stroke="var(--cyan)" stroke-width="3" stroke-linecap="round" />
						</svg>
					{:else if currentShip.id === 'submarine'}
						<svg viewBox="0 0 380 130" fill="none" class="ship-vector">
							<path d="M35 75 C35 50 85 52 170 52 L315 52 C355 52 365 75 365 75 C365 75 355 98 315 98 L170 98 C85 98 35 100 35 75 Z" fill="rgba(176, 107, 255, 0.12)" stroke="var(--purple)" stroke-width="1.8" />
							<rect x="170" y="28" width="40" height="24" rx="2" fill="rgba(176, 107, 255, 0.3)" stroke="var(--purple)" stroke-width="1.5" />
							<line x1="188" y1="28" x2="188" y2="8" stroke="var(--purple)" stroke-width="2.5" stroke-linecap="round" />
							<line x1="198" y1="28" x2="198" y2="14" stroke="var(--purple)" stroke-width="2" stroke-linecap="round" />
							<circle cx="335" cy="75" r="16" stroke="var(--purple)" stroke-width="1.2" stroke-dasharray="5 3" opacity="0.7" />
						</svg>
					{:else}
						<svg viewBox="0 0 380 130" fill="none" class="ship-vector">
							<path d="M25 75 L75 50 L320 50 L360 75 L320 100 L75 100 Z" fill="rgba(62, 255, 163, 0.12)" stroke="var(--green)" stroke-width="1.8" />
							<rect x="120" y="32" width="90" height="18" fill="rgba(62, 255, 163, 0.25)" stroke="var(--green)" stroke-width="1.5" />
							<circle cx="165" cy="18" r="10" fill="rgba(62, 255, 163, 0.5)" stroke="var(--green)" stroke-width="1.5" />
							<line x1="165" y1="18" x2="195" y2="4" stroke="var(--green)" stroke-width="2.5" stroke-linecap="round" />
						</svg>
					{/if}
				</div>
			</div>

			<!-- Sleek Telemetry Strip -->
			<div class="vessel-telemetry-bar">
				<div class="v-telemetry-item">
					<span class="v-key">ARMAMENT //</span>
					<span class="v-val">{currentShip.armament}</span>
				</div>
				<div class="v-telemetry-item">
					<span class="v-key">SPECIAL //</span>
					<span class="v-val hi-cyan">{currentShip.special}</span>
				</div>
				<div class="v-telemetry-item">
					<span class="v-key">SPEED //</span>
					<span class="v-val">{currentShip.speed}</span>
				</div>
			</div>
		</div>

		<!-- Integrated Mode Switcher & Deploy Action Bar -->
		<div class="command-action-footer">
			<!-- Mode Tabs -->
			<div class="mode-tab-bar">
				<button
					class="mode-tab"
					class:active={gameMode === 'RANKED'}
					onclick={() => (gameMode = 'RANKED')}
				>
					<span class="mt-pill">COMPETITIVE</span>
					<span class="mt-title">RANKED OPERATIONS</span>
				</button>
				<button
					class="mode-tab"
					class:active={gameMode === 'CASUAL'}
					onclick={() => (gameMode = 'CASUAL')}
				>
					<span class="mt-pill">UNRANKED</span>
					<span class="mt-title">CASUAL SKIRMISH</span>
				</button>
				<button
					class="mode-tab"
					class:active={gameMode === 'TRAINING'}
					onclick={() => (gameMode = 'TRAINING')}
				>
					<span class="mt-pill">TACTICS</span>
					<span class="mt-title">COMBAT ACADEMY</span>
				</button>
			</div>

			<!-- Deploy CTA Row -->
			<div class="deploy-row">
				<a href="/tutorial" class="cta-btn deploy-main-btn">
					<span>DEPLOY TO SECTOR</span>
					<span class="deploy-icon">›</span>
				</a>

				<div class="queue-telemetry">
					<div class="q-stat">
						<span class="q-val">0:42</span>
						<span class="q-lbl">AVG QUEUE</span>
					</div>
					<div class="q-sep"></div>
					<div class="q-stat">
						<span class="q-val">89</span>
						<span class="q-lbl">IN QUEUE</span>
					</div>
					<div class="q-sep"></div>
					<div class="q-stat">
						<span class="q-val hi-green">~0:35</span>
						<span class="q-lbl">EST. WAIT</span>
					</div>
				</div>
			</div>
		</div>
	</main>

	<!-- ════ RIGHT COLUMN: UNIFIED DIRECTIVES & LOGS ════ -->
	<aside class="right-column panel clip-sm accent-red">
		<!-- Equipped Doctrine -->
		<div class="intel-section">
			<div class="sec-header">
				<span class="sec-micro-tag">STRATEGIC DOCTRINE</span>
				<a href="/client/protocols" class="sec-action-link">CHANGE ›</a>
			</div>
			<div class="doctrine-box">
				<div class="doc-icon-wrap">
					<svg viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" stroke-width="2">
						<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
					</svg>
				</div>
				<div class="doc-info">
					<div class="doc-name">BLITZ PROTOCOL</div>
					<div class="doc-bonus hi-cyan">+1 MOVE DISTANCE</div>
					<div class="doc-timing">ROUNDS 1–2 // GLOBAL FLEET</div>
				</div>
			</div>
		</div>

		<div class="panel-divider"></div>

		<!-- Daily Combat Directives -->
		<div class="intel-section">
			<div class="sec-header">
				<span class="sec-micro-tag">COMBAT DIRECTIVES</span>
				<span class="timer-tag">24H RESET</span>
			</div>
			<div class="directives-list">
				<div class="directive-box">
					<div class="dir-top">
						<span class="dir-text">Sink 3 Submarines</span>
						<span class="dir-reward hi-cyan">+250 CR</span>
					</div>
					<div class="dir-bar"><div class="dir-fill" style="width: 33%"></div></div>
				</div>
				<div class="directive-box">
					<div class="dir-top">
						<span class="dir-text">Win 2 Fleet Skirmishes</span>
						<span class="dir-reward hi-amber">+100 XP</span>
					</div>
					<div class="dir-bar"><div class="dir-fill" style="width: 50%"></div></div>
				</div>
				<div class="directive-box">
					<div class="dir-top">
						<span class="dir-text">Use 5 Scan Abilities</span>
						<span class="dir-reward hi-green">+150 CR</span>
					</div>
					<div class="dir-bar"><div class="dir-fill" style="width: 60%"></div></div>
				</div>
			</div>
		</div>

		<div class="panel-divider"></div>

		<!-- Operational History -->
		<div class="intel-section flex-1">
			<div class="sec-header">
				<span class="sec-micro-tag">OPERATIONAL LOGS</span>
				<span class="timer-tag">{matches.length} RECENT</span>
			</div>
			{#if matches.length > 0}
				<div class="logs-scroll">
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
			{:else}
				<div class="logs-empty-card">
					<span class="empty-icon">📡</span>
					<span class="empty-head">MAIDEN VOYAGE READY</span>
					<span class="empty-sub">Deploy to Sector 04 to commence telemetry recording.</span>
				</div>
			{/if}
		</div>
	</aside>
</div>

<style>
	/* ════ 3-COLUMN PILLAR LAYOUT ════ */
	.main-body {
		display: grid;
		grid-template-columns: 240px 1fr 270px;
		gap: 12px;
		padding: 12px 16px;
		height: calc(100vh - 56px);
		min-height: 0;
		overflow: hidden;
		background: var(--bg);
		box-sizing: border-box;
	}

	/* ════ UNIFIED LEFT & RIGHT PANELS ════ */
	.left-column,
	.right-column {
		display: flex;
		flex-direction: column;
		background: var(--panel);
		border: 1px solid var(--line);
		padding: 14px;
		min-height: 0;
		overflow: hidden;
	}

	.dossier-section,
	.intel-section {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.flex-1 {
		flex: 1;
		min-height: 0;
	}

	.panel-divider {
		height: 1px;
		background: var(--line);
		margin: 10px 0;
		flex-shrink: 0;
	}

	.sec-micro-tag {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		letter-spacing: 1.5px;
		color: var(--ink-faint);
		text-transform: uppercase;
	}

	.sec-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.sec-action-link {
		font-family: var(--f-mono);
		font-size: 8.5px;
		font-weight: 700;
		color: var(--cyan);
		text-decoration: none;
		letter-spacing: 1px;
	}
	.sec-action-link:hover {
		text-decoration: underline;
	}

	.timer-tag {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
	}

	/* Left Panel Styles */
	.dossier-season-name {
		font-family: var(--f-display);
		font-size: 22px;
		letter-spacing: 1.5px;
		color: var(--amber);
		line-height: 1;
		text-shadow: 0 0 14px rgba(255, 176, 32, 0.35);
	}

	.season-timer-row {
		display: flex;
		align-items: center;
		gap: 6px;
		font-family: var(--f-mono);
		font-size: 9.5px;
		color: var(--ink-dim);
	}

	.timer-val {
		color: var(--ink);
		font-weight: 600;
	}

	.dossier-rank-row {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
	}

	.dossier-rank-title {
		font-family: var(--f-display);
		font-size: 24px;
		letter-spacing: 1.5px;
		color: var(--purple);
		line-height: 1;
		text-shadow: 0 0 14px rgba(176, 107, 255, 0.4);
	}

	.dossier-rr-tag {
		font-family: var(--f-mono);
		font-size: 11px;
		font-weight: 700;
		color: var(--purple);
	}

	.rank-bar-wrap {
		display: flex;
		flex-direction: column;
		gap: 4px;
		margin-top: 2px;
	}

	.rank-thresholds {
		display: flex;
		justify-content: space-between;
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-faint);
	}

	.telemetry-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 6px;
		margin-top: 4px;
	}

	.t-cell {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 6px 4px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.t-val {
		font-family: var(--f-head);
		font-size: 13px;
		font-weight: 700;
		color: var(--ink);
		line-height: 1;
	}

	.t-lbl {
		font-family: var(--f-mono);
		font-size: 7px;
		letter-spacing: 0.8px;
		color: var(--ink-dim);
		margin-top: 2px;
	}

	/* ════ CENTER COLUMN: COMMAND BRIDGE ════ */
	.center-column {
		display: flex;
		flex-direction: column;
		background: var(--panel);
		border: 1px solid var(--line);
		min-height: 0;
		overflow: hidden;
	}

	.command-topbar {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 8px 16px;
		border-bottom: 1px solid var(--line);
		flex-shrink: 0;
		background: linear-gradient(180deg, rgba(62, 230, 255, 0.03), transparent);
	}

	.topbar-pill {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 3px 8px;
		border: 1px solid var(--line);
		background: var(--panel-2);
		font-family: var(--f-mono);
		font-size: 8px;
		letter-spacing: 1px;
		color: var(--ink-dim);
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	.tb-val {
		color: var(--ink);
		font-weight: 700;
	}

	.topbar-spacer {
		flex: 1;
	}

	/* Warship Stage */
	.warship-stage {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
		position: relative;
		overflow: hidden;
		padding: 16px 24px 12px;
		background:
			radial-gradient(ellipse 70% 60% at 50% 50%, rgba(62, 230, 255, 0.05), transparent 75%),
			linear-gradient(180deg, #090c0f 0%, #06080a 100%);
	}

	.stage-bg-grid {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.015) 1px, transparent 1px);
		background-size: 24px 24px;
		pointer-events: none;
	}

	.vessel-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		position: relative;
		z-index: 5;
	}

	.vessel-serial-row {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.vessel-serial {
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 700;
		color: var(--cyan);
		letter-spacing: 1.5px;
	}

	.vessel-class {
		font-family: var(--f-mono);
		font-size: 8px;
		letter-spacing: 1px;
		color: var(--ink-dim);
	}

	.vessel-name {
		font-family: var(--f-display);
		font-size: 32px;
		letter-spacing: 2px;
		color: var(--ink);
		margin: 2px 0 0;
		line-height: 1;
		text-shadow: 0 0 24px rgba(62, 230, 255, 0.4);
	}

	.vessel-nav-cluster {
		display: flex;
		align-items: center;
		gap: 8px;
		background: rgba(14, 18, 21, 0.8);
		border: 1px solid var(--line);
		padding: 4px 8px;
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}

	.vessel-arrow {
		width: 24px;
		height: 24px;
		display: grid;
		place-items: center;
		background: none;
		border: 1px solid var(--line-strong);
		color: var(--ink-dim);
		cursor: pointer;
		font-size: 16px;
		transition: all 0.15s;
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	.vessel-arrow:hover {
		color: var(--cyan);
		border-color: var(--cyan);
	}

	.vessel-pips {
		display: flex;
		gap: 4px;
	}

	.vessel-pip {
		width: 6px;
		height: 6px;
		background: var(--line-strong);
		border: none;
		padding: 0;
		cursor: pointer;
		clip-path: polygon(1px 0, 100% 0, 100% calc(100% - 1px), calc(100% - 1px) 100%, 0 100%, 0 1px);
		transition: all 0.15s;
	}

	.vessel-pip.active {
		width: 14px;
		background: var(--cyan);
		box-shadow: 0 0 6px var(--cyan);
	}

	/* Vessel Viewport */
	.vessel-viewport {
		flex: 1;
		min-height: 0;
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.vessel-pedestal {
		position: absolute;
		width: 440px;
		height: 140px;
		border-radius: 50%;
		border: 1px solid rgba(62, 230, 255, 0.18);
		bottom: 15px;
		transform: rotateX(72deg);
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;
		box-shadow: 0 0 40px rgba(62, 230, 255, 0.12);
	}

	.pedestal-ring {
		position: absolute;
		border-radius: 50%;
		border: 1px dashed rgba(62, 230, 255, 0.25);
	}
	.pedestal-ring.r1 { width: 70%; height: 70%; }
	.pedestal-ring.r2 { width: 45%; height: 45%; }

	.vessel-graphic {
		position: relative;
		z-index: 6;
		width: 82%;
		max-width: 520px;
		display: flex;
		align-items: center;
		justify-content: center;
		filter: drop-shadow(0 0 28px rgba(62, 230, 255, 0.35));
		animation: floatShip 4.5s ease-in-out infinite;
	}

	@keyframes floatShip {
		0%, 100% { transform: translateY(0px); }
		50% { transform: translateY(-8px); }
	}

	.ship-vector {
		width: 100%;
		height: auto;
	}

	/* Telemetry Strip */
	.vessel-telemetry-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		position: relative;
		z-index: 6;
		padding-top: 8px;
		border-top: 1px solid var(--line);
		gap: 16px;
	}

	.v-telemetry-item {
		display: flex;
		align-items: center;
		gap: 6px;
		font-family: var(--f-mono);
		font-size: 8.5px;
	}

	.v-key {
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.v-val {
		color: var(--ink);
		font-weight: 700;
	}

	/* Command Action Footer */
	.command-action-footer {
		display: flex;
		flex-direction: column;
		background: #080a0c;
		border-top: 1px solid var(--line);
		flex-shrink: 0;
	}

	/* Mode Tabs */
	.mode-tab-bar {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		border-bottom: 1px solid var(--line);
	}

	.mode-tab {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 2px;
		padding: 8px 12px;
		background: var(--panel-2);
		border: none;
		border-right: 1px solid var(--line);
		cursor: pointer;
		transition: all 0.15s ease;
		position: relative;
	}
	.mode-tab:last-child {
		border-right: none;
	}

	.mode-tab:hover {
		background: rgba(255, 255, 255, 0.03);
	}

	.mode-tab.active {
		background: rgba(62, 230, 255, 0.08);
	}

	.mode-tab.active::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 2px;
		background: var(--cyan);
		box-shadow: 0 0 8px var(--cyan);
	}

	.mt-pill {
		font-family: var(--f-mono);
		font-size: 7.5px;
		font-weight: 700;
		letter-spacing: 1px;
		color: var(--ink-dim);
	}
	.mode-tab.active .mt-pill {
		color: var(--cyan);
	}

	.mt-title {
		font-family: var(--f-display);
		font-size: 15px;
		letter-spacing: 1.5px;
		color: var(--ink);
	}

	/* Deploy Row */
	.deploy-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 12px 18px;
		gap: 16px;
		background: var(--panel);
	}

	.deploy-main-btn {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 12px 28px;
		font-size: 18px;
		letter-spacing: 2px;
		text-decoration: none;
		flex-shrink: 0;
	}

	.deploy-icon {
		font-size: 16px;
		opacity: 0.7;
	}

	.queue-telemetry {
		display: flex;
		align-items: center;
		gap: 16px;
	}

	.q-stat {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 1px;
	}

	.q-val {
		font-family: var(--f-display);
		font-size: 16px;
		letter-spacing: 1px;
		color: var(--ink);
		line-height: 1;
	}

	.q-lbl {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-dim);
		letter-spacing: 1px;
		text-transform: uppercase;
	}

	.q-sep {
		width: 1px;
		height: 20px;
		background: var(--line);
	}

	/* ════ RIGHT COLUMN STYLES ════ */
	.doctrine-box {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 8px 10px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}

	.doc-icon-wrap {
		width: 32px;
		height: 32px;
		display: grid;
		place-items: center;
		background: rgba(62, 230, 255, 0.1);
		border: 1px solid var(--cyan);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
		flex-shrink: 0;
	}
	.doc-icon-wrap svg { width: 18px; height: 18px; }

	.doc-info {
		display: flex;
		flex-direction: column;
		gap: 1px;
		min-width: 0;
	}

	.doc-name {
		font-family: var(--f-display);
		font-size: 16px;
		letter-spacing: 1px;
		color: var(--ink);
		line-height: 1;
	}

	.doc-bonus {
		font-family: var(--f-head);
		font-size: 9.5px;
		font-weight: 700;
	}

	.doc-timing {
		font-family: var(--f-mono);
		font-size: 7px;
		color: var(--ink-dim);
	}

	.directives-list {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.directive-box {
		display: flex;
		flex-direction: column;
		gap: 3px;
		padding: 6px 8px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.dir-top {
		display: flex;
		justify-content: space-between;
		font-family: var(--f-mono);
		font-size: 8px;
	}

	.dir-text { color: var(--ink); }
	.dir-reward { font-weight: 700; }

	.dir-bar {
		height: 3px;
		background: rgba(255, 255, 255, 0.06);
		border-radius: 1px;
		overflow: hidden;
	}

	.dir-fill {
		height: 100%;
		background: var(--cyan);
		box-shadow: 0 0 6px rgba(62, 230, 255, 0.5);
	}

	.logs-scroll {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.logs-empty-card {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		gap: 4px;
		padding: 10px;
		border: 1px dashed var(--line-strong);
		background: rgba(14, 18, 21, 0.4);
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}

	.empty-icon { font-size: 20px; }
	.empty-head {
		font-family: var(--f-head);
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 1px;
		color: var(--ink-dim);
	}
	.empty-sub {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-faint);
		line-height: 1.35;
	}

	.hi-cyan { color: var(--cyan); }
	.hi-amber { color: var(--amber); }
	.hi-green { color: var(--green); }
	.hi-red { color: var(--red); }
</style>



