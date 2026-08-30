<script lang="ts">
	import StatusDot from '$lib/components/primitives/StatusDot.svelte';
	import RankIcon from '$lib/components/primitives/RankIcon.svelte';

	let { data }: { data: any } = $props();
	const profile = $derived(data?.profile);


	let gameMode = $state<'RANKED' | 'CASUAL' | 'TRAINING'>('RANKED');
	let activeShipIndex = $state(0);

	const flagshipRoster = [
		{
			id: 'dreadnought',
			name: 'TITAN',
			class: 'DREADNOUGHT CLASS // HEAVY CAPITAL',
			serial: 'BBG-902',
			status: 'COMBAT READY',
			color: 'var(--cyan)'
		},
		{
			id: 'carrier',
			name: 'ARCHON',
			class: 'FLEET CARRIER // STRIKE WING',
			serial: 'CVN-88',
			status: 'COMBAT READY',
			color: 'var(--cyan)'
		},
		{
			id: 'destroyer',
			name: 'SPECTRE',
			class: 'DESTROYER // FAST ATTACK',
			serial: 'DDG-514',
			status: 'COMBAT READY',
			color: 'var(--cyan)'
		},
		{
			id: 'submarine',
			name: 'GHOST',
			class: 'ATTACK SUBMARINE // STEALTH',
			serial: 'SSN-774',
			status: 'SUBMERGED',
			color: 'var(--purple)'
		},
		{
			id: 'hacker',
			name: 'CIPHER',
			class: 'EW CRUISER // DISRUPTION',
			serial: 'EWC-301',
			status: 'COMBAT READY',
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
</script>

<div class="lobby-container">
	<!-- Top Sector Header -->
	<header class="lobby-header">
		<div class="theatre-tag">
			<span class="theatre-prefix">// THEATRE</span>
			<span class="theatre-name">PACIFIC STRAIT · SECTOR 04</span>
		</div>
		<div class="theatre-season">
			<span class="season-badge">SEASON 0{profile?.rankTier?.season?.number ?? 4}</span>
			<span class="season-title">{profile?.rankTier?.season?.name?.toUpperCase() ?? 'IRON DEPTHS'}</span>
		</div>
		<a href="/client/leaderboard?tab=tiers" class="rank-dossier-link" title="View All Rank Tiers & Required RR">
			<div class="rank-dossier-pill">
				<RankIcon rank={profile?.rankTier?.name ?? 'Ensign'} size="sm" />
				<div class="rd-info">
					<span class="rd-tier">{profile?.rankTier?.name?.toUpperCase() ?? 'ENSIGN'}</span>
					<span class="rd-rr">{profile?.rr ?? 0} RR</span>
				</div>

				<div class="rd-bar">
					<div
						class="rd-fill"
						style="width: {Math.min(100, Math.max(0, (((profile?.rr ?? 0) - (profile?.rankTier?.minRR ?? 0)) / Math.max(1, (profile?.rankTier?.maxRR ?? 299) - (profile?.rankTier?.minRR ?? 0))) * 100))}%"
					></div>
				</div>
				<span class="rd-view-hint">›</span>
			</div>
		</a>

		<div class="theatre-status">
			<StatusDot status="online" pulse />
			<span class="online-count">1,247 ONLINE</span>
		</div>
	</header>


	<!-- Center Cinematic Flagship Hero -->
	<main class="hero-stage">
		<!-- Ship Title & Serial Callout -->
		<div class="ship-callout">
			<div class="ship-meta">
				<span class="ship-serial">[ {currentShip.serial} ]</span>
				<span class="ship-status">
					<span class="status-pip"></span>
					{currentShip.status}
				</span>
			</div>
			<h1 class="ship-title">{currentShip.name}</h1>
			<div class="ship-class">{currentShip.class}</div>
		</div>

		<!-- Flagship Holographic Showcase -->
		<div class="ship-display-area">
			<!-- Subtle Radar Pedestal Rings -->
			<div class="pedestal-rings">
				<div class="ring outer"></div>
				<div class="ring inner"></div>
			</div>

			<!-- Warship SVG Graphic -->
			<div class="ship-artwork">
				{#if currentShip.id === 'dreadnought'}
					<svg viewBox="0 0 460 140" fill="none" class="ship-svg">
						<path d="M25 80 L75 48 L360 48 L420 70 L435 80 L420 90 L360 112 L75 112 Z" fill="rgba(62, 230, 255, 0.1)" stroke="var(--cyan)" stroke-width="1.8" />
						<path d="M105 30 L240 30 L265 48 L95 48 Z" fill="rgba(62, 230, 255, 0.2)" stroke="var(--cyan)" stroke-width="1.5" />
						<rect x="145" y="14" width="70" height="16" fill="rgba(62, 230, 255, 0.3)" stroke="var(--cyan)" stroke-width="1.5" />
						<rect x="175" y="2" width="16" height="12" fill="var(--cyan)" opacity="0.8" />
						<!-- Turrets -->
						<circle cx="300" cy="62" r="11" fill="rgba(62, 230, 255, 0.5)" stroke="var(--cyan)" stroke-width="1.5" />
						<line x1="300" y1="62" x2="375" y2="62" stroke="var(--cyan)" stroke-width="3.5" stroke-linecap="round" />
						<circle cx="350" cy="68" r="9" fill="rgba(62, 230, 255, 0.5)" stroke="var(--cyan)" stroke-width="1.5" />
						<line x1="350" y1="68" x2="410" y2="68" stroke="var(--cyan)" stroke-width="3" stroke-linecap="round" />
						<circle cx="65" cy="80" r="9" fill="rgba(62, 230, 255, 0.5)" stroke="var(--cyan)" stroke-width="1.5" />
						<line x1="65" y1="80" x2="20" y2="80" stroke="var(--cyan)" stroke-width="3" stroke-linecap="round" />
					</svg>
				{:else if currentShip.id === 'carrier'}
					<svg viewBox="0 0 460 140" fill="none" class="ship-svg">
						<path d="M20 80 L50 50 L410 50 L440 80 L410 108 L50 108 Z" fill="rgba(62, 230, 255, 0.1)" stroke="var(--cyan)" stroke-width="1.8" />
						<line x1="55" y1="78" x2="405" y2="78" stroke="var(--cyan)" stroke-width="1.5" stroke-dasharray="12 6" opacity="0.8" />
						<rect x="300" y="20" width="60" height="30" fill="rgba(62, 230, 255, 0.3)" stroke="var(--cyan)" stroke-width="1.5" />
						<line x1="330" y1="20" x2="330" y2="2" stroke="var(--cyan)" stroke-width="2.5" stroke-linecap="round" />
						<path d="M100 68 L124 58 L138 68 Z" fill="var(--cyan)" opacity="0.85" />
						<path d="M170 68 L194 58 L208 68 Z" fill="var(--cyan)" opacity="0.85" />
						<path d="M240 68 L264 58 L278 68 Z" fill="var(--cyan)" opacity="0.85" />
					</svg>
				{:else if currentShip.id === 'destroyer'}
					<svg viewBox="0 0 460 140" fill="none" class="ship-svg">
						<path d="M30 80 L90 54 L375 54 L430 80 L375 104 L90 104 Z" fill="rgba(62, 230, 255, 0.1)" stroke="var(--cyan)" stroke-width="1.8" />
						<rect x="130" y="34" width="120" height="20" fill="rgba(62, 230, 255, 0.25)" stroke="var(--cyan)" stroke-width="1.5" />
						<polygon points="180,34 192,14 204,34" fill="rgba(62, 230, 255, 0.4)" stroke="var(--cyan)" stroke-width="1.5" />
						<circle cx="340" cy="68" r="9" fill="rgba(62, 230, 255, 0.5)" stroke="var(--cyan)" stroke-width="1.5" />
						<line x1="340" y1="68" x2="395" y2="68" stroke="var(--cyan)" stroke-width="3" stroke-linecap="round" />
					</svg>
				{:else if currentShip.id === 'submarine'}
					<svg viewBox="0 0 460 140" fill="none" class="ship-svg">
						<path d="M40 80 C40 52 100 54 200 54 L380 54 C430 54 440 80 440 80 C440 80 430 106 380 106 L200 106 C100 106 40 108 40 80 Z" fill="rgba(176, 107, 255, 0.1)" stroke="var(--purple)" stroke-width="1.8" />
						<rect x="205" y="28" width="50" height="26" rx="2" fill="rgba(176, 107, 255, 0.3)" stroke="var(--purple)" stroke-width="1.5" />
						<line x1="225" y1="28" x2="225" y2="6" stroke="var(--purple)" stroke-width="2.5" stroke-linecap="round" />
						<circle cx="405" cy="80" r="18" stroke="var(--purple)" stroke-width="1.2" stroke-dasharray="6 4" opacity="0.7" />
					</svg>
				{:else}
					<svg viewBox="0 0 460 140" fill="none" class="ship-svg">
						<path d="M30 80 L90 52 L390 52 L435 80 L390 108 L90 108 Z" fill="rgba(62, 255, 163, 0.1)" stroke="var(--green)" stroke-width="1.8" />
						<rect x="145" y="32" width="110" height="20" fill="rgba(62, 255, 163, 0.25)" stroke="var(--green)" stroke-width="1.5" />
						<circle cx="200" cy="18" r="12" fill="rgba(62, 255, 163, 0.5)" stroke="var(--green)" stroke-width="1.5" />
						<line x1="200" y1="18" x2="235" y2="4" stroke="var(--green)" stroke-width="2.5" stroke-linecap="round" />
					</svg>
				{/if}
			</div>

			<!-- Sleek Minimal Vessel Navigation Controls -->
			<div class="ship-switcher">
				<button class="nav-btn" aria-label="Previous flagship" onclick={prevShip}>‹</button>
				<div class="nav-pips">
					{#each flagshipRoster as _, i (i)}
						<button
							class="nav-pip"
							class:active={i === activeShipIndex}
							onclick={() => (activeShipIndex = i)}
						></button>
					{/each}
				</div>
				<button class="nav-btn" aria-label="Next flagship" onclick={nextShip}>›</button>
			</div>
		</div>
	</main>

	<!-- Bottom Central Deploy Deck -->
	<footer class="deploy-deck">
		<!-- Mode Selector Pills -->
		<div class="mode-pills">
			<button
				class="mode-pill"
				class:active={gameMode === 'RANKED'}
				onclick={() => (gameMode = 'RANKED')}
			>
				<span class="mode-pip">◆</span>
				<span class="mode-name">RANKED</span>
				<span class="mode-sub">COMPETITIVE</span>
			</button>

			<button
				class="mode-pill"
				class:active={gameMode === 'CASUAL'}
				onclick={() => (gameMode = 'CASUAL')}
			>
				<span class="mode-pip">◇</span>
				<span class="mode-name">CASUAL</span>
				<span class="mode-sub">SKIRMISH</span>
			</button>

			<button
				class="mode-pill"
				class:active={gameMode === 'TRAINING'}
				onclick={() => (gameMode = 'TRAINING')}
			>
				<span class="mode-pip">◇</span>
				<span class="mode-name">ACADEMY</span>
				<span class="mode-sub">TRAINING</span>
			</button>
		</div>

		<!-- Grand Deploy Action Button -->
		<div class="deploy-action-wrap">
			<a href="/tutorial" class="hero-deploy-btn">
				<span class="btn-glow"></span>
				<span class="btn-text">DEPLOY TO SECTOR</span>
				<span class="btn-chevron">▶</span>
			</a>
		</div>

		<!-- Matchmaking Telemetry -->
		<div class="matchmaking-info">
			<span class="info-item"><span class="info-key">AVG QUEUE</span> <span class="info-val">0:42</span></span>
			<span class="info-sep">·</span>
			<span class="info-item"><span class="info-key">IN QUEUE</span> <span class="info-val">89</span></span>
			<span class="info-sep">·</span>
			<span class="info-item"><span class="info-key">EST. WAIT</span> <span class="info-val hi-green">~0:35</span></span>
		</div>
	</footer>
</div>

<style>
	/* ════ MINIMALIST CINEMATIC LOBBY ════ */
	.lobby-container {
		display: flex;
		flex-direction: column;
		height: calc(100vh - 56px);
		min-height: 0;
		overflow: hidden;
		background: var(--bg);
		box-sizing: border-box;
		padding: 16px 28px 24px;
		position: relative;
	}

	/* ════ TOP HEADER ════ */
	.lobby-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-bottom: 12px;
		border-bottom: 1px solid var(--line);
		flex-shrink: 0;
	}

	.theatre-tag {
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: var(--f-mono);
		font-size: 9px;
		letter-spacing: 1.5px;
	}

	.theatre-prefix {
		color: var(--cyan);
		font-weight: 700;
	}

	.theatre-name {
		color: var(--ink);
		font-weight: 600;
	}

	.theatre-season {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.season-badge {
		font-family: var(--f-mono);
		font-size: 8px;
		padding: 2px 6px;
		background: rgba(255, 176, 32, 0.12);
		border: 1px solid rgba(255, 176, 32, 0.3);
		color: var(--amber);
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	.season-title {
		font-family: var(--f-display);
		font-size: 16px;
		letter-spacing: 1.5px;
		color: var(--amber);
		text-shadow: 0 0 12px rgba(255, 176, 32, 0.4);
	}

	.rank-dossier-link {
		text-decoration: none;
		color: inherit;
		display: block;
		cursor: pointer;
	}

	.rank-dossier-pill {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 4px 12px;
		background: rgba(176, 107, 255, 0.08);
		border: 1px solid rgba(176, 107, 255, 0.3);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
		transition: all 0.15s ease;
	}

	.rank-dossier-link:hover .rank-dossier-pill {
		background: rgba(176, 107, 255, 0.18);
		border-color: var(--purple);
		box-shadow: 0 0 14px rgba(176, 107, 255, 0.35);
		transform: translateY(-1px);
	}

	.rd-view-hint {
		font-family: var(--f-mono);
		font-size: 11px;
		color: var(--purple);
		font-weight: 700;
		transition: transform 0.15s ease;
	}

	.rank-dossier-link:hover .rd-view-hint {
		transform: translateX(2px);
	}

	.rd-info {
		display: flex;
		align-items: baseline;
		gap: 6px;
	}

	.rd-tier {
		font-family: var(--f-display);
		font-size: 15px;
		letter-spacing: 1px;
		color: var(--purple);
		line-height: 1;
	}

	.rd-rr {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		color: var(--ink-dim);
	}

	.rd-bar {
		width: 48px;
		height: 3px;
		background: rgba(255, 255, 255, 0.1);
		border-radius: 1px;
		overflow: hidden;
	}


	.rd-fill {
		height: 100%;
		background: var(--purple);
		box-shadow: 0 0 6px var(--purple);
	}

	.theatre-status {
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: var(--f-mono);
		font-size: 9px;
		letter-spacing: 1px;
		color: var(--ink-dim);
	}

	.online-count {
		color: var(--ink);
		font-weight: 600;
	}


	/* ════ HERO STAGE ════ */
	.hero-stage {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		position: relative;
	}

	.ship-callout {
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-bottom: 8px;
		z-index: 10;
	}

	.ship-meta {
		display: flex;
		align-items: center;
		gap: 12px;
		font-family: var(--f-mono);
		font-size: 9px;
		letter-spacing: 1.5px;
	}

	.ship-serial {
		color: var(--cyan);
		font-weight: 700;
	}

	.ship-status {
		display: flex;
		align-items: center;
		gap: 5px;
		color: var(--green);
		font-weight: 700;
	}

	.status-pip {
		width: 5px;
		height: 5px;
		background: var(--green);
		box-shadow: 0 0 6px var(--green);
		border-radius: 50%;
	}

	.ship-title {
		font-family: var(--f-display);
		font-size: 56px;
		letter-spacing: 4px;
		color: var(--ink);
		margin: 2px 0;
		line-height: 1;
		text-shadow: 0 0 32px rgba(62, 230, 255, 0.45);
	}

	.ship-class {
		font-family: var(--f-mono);
		font-size: 9.5px;
		letter-spacing: 2px;
		color: var(--ink-dim);
		text-transform: uppercase;
	}

	.ship-display-area {
		position: relative;
		width: 100%;
		max-width: 680px;
		height: 220px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.pedestal-rings {
		position: absolute;
		width: 540px;
		height: 160px;
		border-radius: 50%;
		bottom: 10px;
		transform: rotateX(74deg);
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;
	}

	.pedestal-rings .ring {
		position: absolute;
		border-radius: 50%;
	}

	.pedestal-rings .outer {
		width: 100%;
		height: 100%;
		border: 1px solid rgba(62, 230, 255, 0.2);
		box-shadow: 0 0 50px rgba(62, 230, 255, 0.15);
	}

	.pedestal-rings .inner {
		width: 65%;
		height: 65%;
		border: 1px dashed rgba(62, 230, 255, 0.35);
	}

	.ship-artwork {
		position: relative;
		z-index: 6;
		width: 90%;
		display: flex;
		align-items: center;
		justify-content: center;
		filter: drop-shadow(0 0 36px rgba(62, 230, 255, 0.4));
		animation: shipFloat 5s ease-in-out infinite;
	}

	@keyframes shipFloat {
		0%, 100% { transform: translateY(0px); }
		50% { transform: translateY(-10px); }
	}

	.ship-svg {
		width: 100%;
		height: auto;
	}

	/* Ship Switcher */
	.ship-switcher {
		position: absolute;
		bottom: 0;
		display: flex;
		align-items: center;
		gap: 12px;
		z-index: 10;
		background: rgba(14, 18, 21, 0.85);
		border: 1px solid var(--line);
		padding: 4px 12px;
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}

	.nav-btn {
		background: none;
		border: none;
		color: var(--ink-dim);
		font-size: 18px;
		cursor: pointer;
		padding: 0 4px;
		transition: color 0.15s;
		line-height: 1;
	}

	.nav-btn:hover {
		color: var(--cyan);
	}

	.nav-pips {
		display: flex;
		gap: 6px;
	}

	.nav-pip {
		width: 6px;
		height: 6px;
		background: var(--line-strong);
		border: none;
		padding: 0;
		cursor: pointer;
		clip-path: polygon(1px 0, 100% 0, 100% calc(100% - 1px), calc(100% - 1px) 100%, 0 100%, 0 1px);
		transition: all 0.15s;
	}

	.nav-pip.active {
		width: 16px;
		background: var(--cyan);
		box-shadow: 0 0 8px var(--cyan);
	}

	/* ════ DEPLOY DECK ════ */
	.deploy-deck {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 14px;
		flex-shrink: 0;
		z-index: 10;
	}

	/* Mode Selector Pills */
	.mode-pills {
		display: flex;
		gap: 10px;
	}

	.mode-pill {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 8px 20px;
		background: var(--panel);
		border: 1px solid var(--line);
		cursor: pointer;
		transition: all 0.15s ease;
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}

	.mode-pill:hover {
		border-color: var(--line-strong);
		background: var(--panel-2);
	}

	.mode-pill.active {
		border-color: var(--cyan);
		background: rgba(62, 230, 255, 0.1);
		box-shadow: 0 0 16px rgba(62, 230, 255, 0.25);
	}

	.mode-pip {
		font-size: 9px;
		color: var(--ink-dim);
	}

	.mode-pill.active .mode-pip {
		color: var(--cyan);
	}

	.mode-name {
		font-family: var(--f-display);
		font-size: 16px;
		letter-spacing: 1.5px;
		color: var(--ink);
	}

	.mode-sub {
		font-family: var(--f-mono);
		font-size: 7.5px;
		letter-spacing: 1px;
		color: var(--ink-dim);
	}

	.mode-pill.active .mode-sub {
		color: var(--cyan);
	}

	/* Hero Deploy Button */
	.deploy-action-wrap {
		width: 100%;
		max-width: 420px;
		display: flex;
		justify-content: center;
	}

	.hero-deploy-btn {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 12px;
		padding: 16px 36px;
		background: linear-gradient(135deg, rgba(62, 230, 255, 0.95), rgba(0, 195, 230, 0.95));
		color: #04080c;
		font-family: var(--f-display);
		font-size: 24px;
		letter-spacing: 3px;
		font-weight: 700;
		text-decoration: none;
		position: relative;
		overflow: hidden;
		clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
		box-shadow: 0 0 32px rgba(62, 230, 255, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.5);
		transition: all 0.2s ease;
	}

	.hero-deploy-btn:hover {
		transform: translateY(-2px);
		box-shadow: 0 0 44px rgba(62, 230, 255, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.7);
		background: linear-gradient(135deg, #4ef0ff, #00d6fd);
	}

	.btn-chevron {
		font-size: 18px;
		opacity: 0.85;
	}

	/* Matchmaking Telemetry */
	.matchmaking-info {
		display: flex;
		align-items: center;
		gap: 12px;
		font-family: var(--f-mono);
		font-size: 8.5px;
		letter-spacing: 1px;
		color: var(--ink-dim);
	}

	.info-key {
		color: var(--ink-faint);
		text-transform: uppercase;
	}

	.info-val {
		color: var(--ink);
		font-weight: 700;
	}

	.hi-green { color: var(--green); }
</style>




