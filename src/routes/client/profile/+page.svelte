<script lang="ts">
	import SeasonCard from '$lib/components/client/SeasonCard.svelte';
	import { formatInt } from '$lib/format';

	let { data }: { data: any } = $props();
	const profile = $derived(data?.profile);
	const stats = $derived(data?.stats);

	let selectedMode = $state('ALL MODES');
	let selectedSeason = $state('ALL SEASONS');
	let isEditModalOpen = $state(false);
	let copied = $state(false);

	const playerName = $derived(profile?.name ?? profile?.username ?? 'Crunchwrap');
	const playerUid = $derived(profile?.uid ?? '100004135');
	const playerLevel = $derived(profile?.level ?? 1);
	const xpCurrent = $derived(profile?.xp ?? profile?.currentXp ?? 0);
	const xpMax = $derived(profile?.xpMax ?? profile?.maxXp ?? 1000);
	const xpPct = $derived(Math.min(100, Math.max(0, (xpCurrent / xpMax) * 100)));

	// Core stats
	const timePlayedMins = $derived(stats?.timePlayedMins ?? stats?.timePlayed ?? 0);
	const matchesPlayed = $derived(stats?.matchesPlayed ?? stats?.totalMatches ?? 0);
	const wins = $derived(stats?.wins ?? 0);
	const kos = $derived(stats?.kos ?? stats?.kills ?? 0);
	const assists = $derived(stats?.assists ?? 0);
	const bestKoStreak = $derived(stats?.bestKoStreak ?? stats?.winStreak ?? 0);

	const honorTitle = $derived(profile?.honorRank ?? 'Reliable');
	const equippedBadges = $derived(profile?.equippedBadges ?? [null, null]);

	function handleCopyUid() {
		if (typeof navigator !== 'undefined') {
			navigator.clipboard.writeText(playerUid);
			copied = true;
			setTimeout(() => (copied = false), 2000);
		}
	}
</script>

<main class="rivals-app-root">
	<!-- 
		========================================================================
		DYNAMIC SPLIT-CANVAS BACKGROUND (EXACT 1:1 RECREATION)
		========================================================================
	-->
	<div class="split-canvas-bg">
		<!-- Left/Center Canvas: Light Clean Mint/Cyan Gradient with Comic Halftone -->
		<div class="canvas-left-mint"></div>

		<!-- Right Stage: Vibrant Emerald Green Cell-Shaded Gradient -->
		<div class="canvas-right-emerald">
			<!-- Halftone texture overlay in green area -->
			<div class="emerald-halftone"></div>

			<!-- Dark geometric comic shapes in top right corner -->
			<div class="emerald-corner-shard"></div>
		</div>

		<!-- Comic Speed Line Decal Elements across the Left/Center Canvas -->
		<div class="decal-speedline-1"></div>
		<div class="decal-speedline-2"></div>
		<div class="decal-speedline-3"></div>
	</div>

	<!-- 
		========================================================================
		PLAYER PROFILE BAR (EXACT 1:1 RECREATION)
		========================================================================
	-->
	<div class="player-profile-bar-wrap">
		<div class="profile-left-group">
			<div class="profile-filters-tag">// MISSION ARCHIVE</div>
			<!-- Filters: ALL SEASONS & ALL MODES -->
			<div class="profile-filters-group">
				<button class="filter-btn">
					<span>{selectedSeason}</span>
					<span class="filter-arrow">▾</span>
				</button>
				<button class="filter-btn">
					<span>{selectedMode}</span>
					<span class="filter-arrow">▾</span>
				</button>
			</div>
		</div>

		<!-- Right Side Hero Switch CTA -->
		<div class="profile-right-group">
			<a href="/tutorial" class="switch-hero-cta">
				<span>DEPLOY FLEET</span>
				<span class="cta-arrow">›</span>
			</a>
		</div>
	</div>

	<!-- 
		========================================================================
		MAIN CONTENT STAGE (SEASON CARD + BASIC STATS + HERO STAGE)
		========================================================================
	-->
	<div class="main-hud-content-grid">
		<!-- Left Column: ALL SEASONS Card -->
		<div class="col-season-card">
			<div class="season-card-container">
				<!-- Header -->
				<div class="season-card-hdr">
					<h3 class="season-hdr-text">ALL SEASONS</h3>
				</div>

				<!-- Main Purple Illustrated Card -->
				<div class="season-card-purple-body">
					<!-- Background Silhouettes -->
					<div class="purple-silhouette-bg">
						<div class="mountain-poly"></div>
						<div class="crystal-poly-1"></div>
						<div class="crystal-poly-2"></div>
						<div class="center-purple-glow"></div>
					</div>

					<!-- Diamond Emblem Watermark -->
					<div class="purple-diamond-watermark">
						<svg viewBox="0 0 24 24" class="w-10 h-10 text-purple-300 opacity-30" fill="none" stroke="currentColor" stroke-width="2">
							<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
						</svg>
					</div>

					<!-- Central Metallic Ribbon Banner -->
					<div class="season-data-ribbon">
						<div class="ribbon-text-inner">
							<span class="ribbon-title">No Season Data</span>
						</div>
					</div>

					<!-- Corner Bracket Decal & Glow -->
					<div class="cyan-corner-bracket"></div>
					<div class="ambient-cyan-slash"></div>
				</div>
			</div>
		</div>

		<!-- Center Column: BASIC STATS 3x2 Grid + Badges + Honor (1:1 Exact Frosted White) -->
		<div class="col-basic-stats">
			<div class="basic-stats-card-root">
				<!-- Top Header: "BASIC STATS" -->
				<div class="stats-panel-header">
					<h3 class="stats-panel-title">BASIC STATS</h3>
					<button
						onclick={() => (isEditModalOpen = true)}
						class="customize-stats-btn"
					>
						Customize Stats
					</button>
				</div>

				<!-- 3x2 Grid for the 6 Core Metrics (Exact 1:1 SVG Glyphs and Layout) -->
				<div class="stats-3x2-grid">
					<!-- Metric 1: Time Played -->
					<div class="stat-cell border-b-cell">
						<div class="stat-glyph-wrap">
							<svg viewBox="0 0 100 100" class="w-10 h-10 sm:w-11 sm:h-11" fill="none">
								<circle cx="50" cy="53" r="38" stroke="#475569" stroke-width="8" stroke-dasharray="180 50" stroke-linecap="round" />
								<path d="M50 10L50 20" stroke="#475569" stroke-width="8" stroke-linecap="round" />
								<path d="M50 53L68 35" stroke="#475569" stroke-width="8" stroke-linecap="round" />
								<circle cx="50" cy="53" r="6" fill="#475569" />
								<path d="M30 22L22 30" stroke="#475569" stroke-width="6" stroke-linecap="round" />
								<path d="M70 22L78 30" stroke="#475569" stroke-width="6" stroke-linecap="round" />
								<path d="M18 53L26 53" stroke="#475569" stroke-width="6" stroke-linecap="round" />
								<path d="M50 85L50 77" stroke="#475569" stroke-width="6" stroke-linecap="round" />
							</svg>
						</div>
						<div class="stat-text-col">
							<span class="stat-label">Time Played</span>
							<div class="stat-value-row">
								<span class="stat-value">{timePlayedMins}</span>
								<span class="stat-unit">MINS</span>
							</div>
						</div>
					</div>

					<!-- Metric 2: Matches Played -->
					<div class="stat-cell border-b-cell">
						<div class="stat-glyph-wrap">
							<svg viewBox="0 0 100 100" class="w-10 h-10 sm:w-11 sm:h-11" fill="none">
								<circle cx="50" cy="50" r="40" stroke="#475569" stroke-width="7" />
								<path d="M20 66L38 40L50 52L62 34L80 66Z" fill="#475569" />
								<path d="M20 72H80" stroke="#475569" stroke-width="6" stroke-linecap="round" />
							</svg>
						</div>
						<div class="stat-text-col">
							<span class="stat-label">Matches Played</span>
							<span class="stat-value">{matchesPlayed}</span>
						</div>
					</div>

					<!-- Metric 3: Wins -->
					<div class="stat-cell border-b-cell">
						<div class="stat-glyph-wrap">
							<svg viewBox="0 0 100 100" class="w-10 h-10 sm:w-11 sm:h-11" fill="none">
								<path d="M20 22L50 12L80 22V52C80 72 50 88 50 88C50 88 20 72 20 52V22Z" stroke="#475569" stroke-width="7" stroke-linejoin="round" />
								<path d="M36 28V72" stroke="#475569" stroke-width="6" stroke-linecap="round" />
								<path d="M38 32H68L58 45L68 58H38V32Z" fill="#475569" />
							</svg>
						</div>
						<div class="stat-text-col">
							<span class="stat-label">Wins</span>
							<span class="stat-value">{wins}</span>
						</div>
					</div>

					<!-- Metric 4: KOs -->
					<div class="stat-cell">
						<div class="stat-glyph-wrap">
							<svg viewBox="0 0 100 100" class="w-10 h-10 sm:w-11 sm:h-11" fill="none">
								<circle cx="50" cy="50" r="38" stroke="#475569" stroke-width="6" stroke-dasharray="50 15" />
								<path d="M24 76L32 68L68 32L76 24M76 24L82 30L68 44L60 36L76 24Z" fill="#475569" stroke="#475569" stroke-width="4" stroke-linejoin="round" />
								<path d="M76 76L68 68L32 32L24 24M24 24L18 30L32 44L40 36L24 24Z" fill="#475569" stroke="#475569" stroke-width="4" stroke-linejoin="round" />
								<circle cx="50" cy="50" r="7" fill="#475569" />
							</svg>
						</div>
						<div class="stat-text-col">
							<span class="stat-label">KOs</span>
							<span class="stat-value">{kos}</span>
						</div>
					</div>

					<!-- Metric 5: Assists -->
					<div class="stat-cell">
						<div class="stat-glyph-wrap">
							<svg viewBox="0 0 100 100" class="w-10 h-10 sm:w-11 sm:h-11" fill="none">
								<circle cx="50" cy="50" r="40" stroke="#475569" stroke-width="6" stroke-dasharray="160 30" />
								<path d="M38 68L36 50C36 44 40 40 46 40H58C64 40 68 44 68 50V68H38Z" fill="#475569" />
								<path d="M36 52C32 50 30 46 32 42C34 38 40 38 44 42L44 48" stroke="#475569" stroke-width="5" stroke-linecap="round" />
								<path d="M62 20L44 46H56L42 78L70 42H54L68 20H62Z" fill="#475569" />
							</svg>
						</div>
						<div class="stat-text-col">
							<span class="stat-label">Assists</span>
							<span class="stat-value">{assists}</span>
						</div>
					</div>

					<!-- Metric 6: Best KO Streak -->
					<div class="stat-cell">
						<div class="stat-glyph-wrap">
							<svg viewBox="0 0 100 100" class="w-10 h-10 sm:w-11 sm:h-11" fill="none">
								<circle cx="50" cy="50" r="38" stroke="#475569" stroke-width="6" />
								<circle cx="50" cy="50" r="22" stroke="#475569" stroke-width="5" stroke-dasharray="20 10" />
								<path d="M50 14V30M50 70V86M14 50H30M70 50H86" stroke="#475569" stroke-width="6" stroke-linecap="round" />
								<path d="M50 34L54 46L66 50L54 54L50 66L46 54L34 50L46 46L50 34Z" fill="#475569" />
							</svg>
						</div>
						<div class="stat-text-col">
							<span class="stat-label">Best KO Streak</span>
							<span class="stat-value">{bestKoStreak}</span>
						</div>
					</div>
				</div>

				<!-- Bottom Sub-Panels: ACHIEVEMENT BADGES & HONOR -->
				<div class="badges-honor-split-row">
					<!-- Left Sub-Section: ACHIEVEMENT BADGES -->
					<div class="sub-section-badges">
						<div class="sub-header-bar">
							<h4 class="sub-header-title">ACHIEVEMENT BADGES</h4>
						</div>

						<div class="badge-slots-row">
							<!-- Slot 1 -->
							<div class="badge-slot-col">
								<div class="diamond-slot-frame">
									<div class="diamond-dashed-border"></div>
									<div class="diamond-inner-pill">
										<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
											<line x1="12" y1="5" x2="12" y2="19"></line>
											<line x1="5" y1="12" x2="19" y2="12"></line>
										</svg>
									</div>
								</div>
								<span class="slot-label">{equippedBadges[0] ?? '--'}</span>
							</div>

							<!-- Divider -->
							<div class="slot-divider"></div>

							<!-- Slot 2 -->
							<div class="badge-slot-col">
								<div class="diamond-slot-frame">
									<div class="diamond-dashed-border"></div>
									<div class="diamond-inner-pill">
										<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
											<line x1="12" y1="5" x2="12" y2="19"></line>
											<line x1="5" y1="12" x2="19" y2="12"></line>
										</svg>
									</div>
								</div>
								<span class="slot-label">{equippedBadges[1] ?? '--'}</span>
							</div>
						</div>
					</div>

					<!-- Right Sub-Section: HONOR -->
					<div class="sub-section-honor">
						<div class="sub-header-bar">
							<h4 class="sub-header-title">HONOR</h4>
						</div>

						<div class="honor-badge-box">
							<!-- Honor Hexagon Badge SVG -->
							<div class="honor-hexagon-wrap">
								<div class="hexagon-border-gradient"></div>
								<div class="hexagon-inner-glow">
									<svg viewBox="0 0 100 100" class="w-8 h-8 text-white" fill="none">
										<path d="M50 15L78 32V68L50 85L22 68V32L50 15Z" stroke="#f5c518" stroke-width="5" />
										<path d="M50 25L70 38V62L50 75L30 62V38L50 25Z" fill="rgba(245,197,24,0.2)" />
										<path d="M50 35L62 43V57L50 65L38 57V43L50 35Z" fill="#f5c518" />
									</svg>
								</div>
							</div>
							<span class="honor-rank-name">{honorTitle}</span>
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- Right Column: Hero Stage Showcase -->
		<div class="col-hero-stage">
			<div class="hero-pedestal-stage">
				<div class="radar-rings">
					<div class="ring-outer"></div>
					<div class="ring-inner"></div>
				</div>

				<!-- Center Warship Showcase Graphic -->
				<div class="stage-ship-vector">
					<svg viewBox="0 0 460 140" fill="none" class="ship-vector-art">
						<path d="M25 80 L75 48 L360 48 L420 70 L435 80 L420 90 L360 112 L75 112 Z" fill="rgba(62, 230, 255, 0.15)" stroke="#38bdf8" stroke-width="1.8" />
						<path d="M105 30 L240 30 L265 48 L95 48 Z" fill="rgba(62, 230, 255, 0.25)" stroke="#38bdf8" stroke-width="1.5" />
						<rect x="145" y="14" width="70" height="16" fill="rgba(62, 230, 255, 0.35)" stroke="#38bdf8" stroke-width="1.5" />
						<rect x="175" y="2" width="16" height="12" fill="#38bdf8" opacity="0.9" />
						<circle cx="300" cy="62" r="11" fill="rgba(62, 230, 255, 0.5)" stroke="#38bdf8" stroke-width="1.5" />
						<line x1="300" y1="62" x2="375" y2="62" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round" />
						<circle cx="350" cy="68" r="9" fill="rgba(62, 230, 255, 0.5)" stroke="#38bdf8" stroke-width="1.5" />
						<line x1="350" y1="68" x2="410" y2="68" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" />
					</svg>
				</div>
			</div>
		</div>
	</div>

	<!-- Dossier Customization Modal (Marvel Rivals HUD Style) -->
	{#if isEditModalOpen}
		<div
			class="profile-modal-backdrop"
			onclick={() => (isEditModalOpen = false)}
			role="button"
			tabindex="0"
			onkeydown={(e) => e.key === 'Escape' && (isEditModalOpen = false)}
		>
			<div
				class="profile-modal-card"
				onclick={(e) => e.stopPropagation()}
				role="dialog"
				aria-modal="true"
				tabindex="-1"
			>
				<!-- Top Header Bar -->
				<div class="modal-header-bar">
					<div class="mhb-left">
						<div class="mhb-icon-box">
							<span class="mhb-icon-glyph">◈</span>
						</div>
						<div class="mhb-title-col">
							<h2 class="mhb-title">DOSSIER CUSTOMIZATION // METRIC SLOTS</h2>
							<span class="mhb-sub">CONFIGURE SHOWCASE TELEMETRY & ACCOLADE INSIGNIAS</span>
						</div>
					</div>

					<button class="mhb-close-btn" onclick={() => (isEditModalOpen = false)} title="Close (Esc)">
						<span class="close-esc-tag">ESC</span>
						<span class="close-x">✕</span>
					</button>
				</div>

				<!-- Modal Body Grid -->
				<div class="modal-body-content">
					<div class="custom-section-title">
						<span class="cst-dot"></span>
						<span>SHOWCASE TELEMETRY METRICS</span>
					</div>

					<div class="stat-metrics-picker-grid">
						<div class="metric-slot active">
							<div class="ms-check">✓</div>
							<div class="ms-info">
								<span class="ms-name">MATCHES PLAYED</span>
								<span class="ms-val">{formatInt(matchesPlayed)}</span>
							</div>
						</div>

						<div class="metric-slot active">
							<div class="ms-check">✓</div>
							<div class="ms-info">
								<span class="ms-name">WIN RATE</span>
								<span class="ms-val">{matchesPlayed > 0 ? ((wins / matchesPlayed) * 100).toFixed(1) : '0.0'}%</span>
							</div>
						</div>

						<div class="metric-slot active">
							<div class="ms-check">✓</div>
							<div class="ms-info">
								<span class="ms-name">TOTAL COMBAT KOS</span>
								<span class="ms-val">{formatInt(kos)}</span>
							</div>
						</div>

						<div class="metric-slot active">
							<div class="ms-check">✓</div>
							<div class="ms-info">
								<span class="ms-name">BEST KO STREAK</span>
								<span class="ms-val">{bestKoStreak}</span>
							</div>
						</div>

						<div class="metric-slot">
							<div class="ms-check empty"></div>
							<div class="ms-info">
								<span class="ms-name">TACTICAL ASSISTS</span>
								<span class="ms-val">{formatInt(assists)}</span>
							</div>
						</div>

						<div class="metric-slot">
							<div class="ms-check empty"></div>
							<div class="ms-info">
								<span class="ms-name">TIME IN COMBAT</span>
								<span class="ms-val">{Math.floor(timePlayedMins / 60)}H {timePlayedMins % 60}M</span>
							</div>
						</div>
					</div>

					<div class="custom-section-title" style="margin-top: 20px;">
						<span class="cst-dot"></span>
						<span>ACCOLADE BADGES</span>
					</div>

					<div class="badge-slots-row">
						<div class="badge-slot equipped">
							<div class="badge-icon">🎖</div>
							<div class="badge-text">
								<span class="b-title">ADMIRALTY VANGUARD</span>
								<span class="b-sub">SEASON 1 VETERAN</span>
							</div>
						</div>

						<div class="badge-slot equipped">
							<div class="badge-icon">⚔️</div>
							<div class="badge-text">
								<span class="b-title">APEX STRIKER</span>
								<span class="b-sub">10+ WIN STREAK</span>
							</div>
						</div>

						<div class="badge-slot empty">
							<span class="b-empty-text">+ UNLOCKED AT LV.20</span>
						</div>
					</div>
				</div>

				<!-- Modal Footer Actions -->
				<div class="modal-footer-bar">
					<button class="modal-cancel-btn" onclick={() => (isEditModalOpen = false)}>
						<span>CANCEL</span>
					</button>

					<button
						class="modal-confirm-btn"
						onclick={() => (isEditModalOpen = false)}
					>
						<span>SAVE DOSSIER PROFILE</span>
						<span class="btn-arrow">›</span>
					</button>
				</div>
			</div>
		</div>
	{/if}

	<!-- 
		========================================================================
		BOTTOM HUD BAR: Chat Prompt & ESC Back (Exact 1:1 Recreation)
		========================================================================
	-->
	<footer class="rivals-bottom-bar">
		<!-- Bottom Left: "Press Enter To Chat" -->
		<a href="/client/inbox" class="chat-trigger-button">
			<div class="chat-icon-badge">
				<svg viewBox="0 0 24 24" width="16" height="16" fill="rgba(56, 189, 248, 0.2)" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
				</svg>
			</div>
			<div class="chat-text-wrap">
				<span class="chat-text">Press Enter To Chat</span>
			</div>
		</a>

		<!-- Bottom Right: "[ESC] BACK" -->
		<a href="/auth/signout" class="esc-back-button">
			<div class="esc-pill-badge">ESC</div>
			<span class="esc-back-text">BACK</span>
		</a>
	</footer>
</main>

<style>
	/* ═══════════════════════════════════════════════════════════
	   MARVEL RIVALS CAREER HUD — 1:1 EXACT STYLING & COLORS
	   ═══════════════════════════════════════════════════════════ */
	.rivals-app-root {
		position: relative;
		width: 100vw;
		height: calc(100vh - 62px);
		min-height: 620px;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		overflow: hidden;
		background: #0c1017;
		font-family: var(--f-hud);
		user-select: none;
		box-sizing: border-box;
	}

	/* ── SPLIT CANVAS BACKGROUND ── */
	.split-canvas-bg {
		position: absolute;
		inset: 0;
		pointer-events: none;
		overflow: hidden;
		z-index: 0;
	}

	.canvas-left-mint {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #d4e4f0 0%, #e2edf5 50%, #c8dceb 100%);
		background-image: radial-gradient(rgba(0, 0, 0, 0.15) 1.2px, transparent 1.2px);
		background-size: 8px 8px;
		clip-path: polygon(0 0, 68% 0, 56% 100%, 0 100%);
	}

	.canvas-right-emerald {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #38a169 0%, #2f855a 50%, #1e5a3c 100%);
		clip-path: polygon(68% 0, 100% 0, 100% 100%, 56% 100%);
	}

	.emerald-halftone {
		position: absolute;
		inset: 0;
		background-image: radial-gradient(rgba(0, 0, 0, 0.18) 1.5px, transparent 1.5px);
		background-size: 8px 8px;
		opacity: 0.25;
	}

	.emerald-corner-shard {
		position: absolute;
		top: 0;
		right: 0;
		width: 320px;
		height: 180px;
		background: rgba(20, 35, 27, 0.8);
		clip-path: polygon(100% 0, 30% 0, 0 100%, 100% 100%);
	}

	.decal-speedline-1 {
		position: absolute;
		top: 96px;
		left: 40px;
		width: 16px;
		height: 32px;
		background: rgba(15, 23, 42, 0.12);
		clip-path: polygon(0 0, 100% 50%, 0 100%);
	}

	.decal-speedline-2 {
		position: absolute;
		bottom: 112px;
		left: 24px;
		width: 20px;
		height: 40px;
		background: rgba(56, 189, 248, 0.8);
		clip-path: polygon(0 100%, 100% 0, 0 0);
	}

	.decal-speedline-3 {
		position: absolute;
		top: 144px;
		right: 38%;
		width: 16px;
		height: 48px;
		background: rgba(255, 255, 255, 0.6);
		clip-path: polygon(50% 0, 100% 100%, 0 100%);
	}

	/* ── PLAYER PROFILE BAR ── */
	.player-profile-bar-wrap {
		position: relative;
		z-index: 20;
		width: 100%;
		padding: 8px 24px 4px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		box-sizing: border-box;
	}

	.profile-left-group {
		display: flex;
		align-items: center;
		gap: 14px;
	}

	.profile-filters-tag {
		font-family: var(--f-mono);
		font-size: 10px;
		font-weight: 700;
		color: #38bdf8;
		letter-spacing: 1.5px;
		text-transform: uppercase;
	}

	.profile-avatar-slate-card {
		position: relative;
		display: flex;
		align-items: stretch;
	}

	.bracket-angle {
		position: absolute;
		left: -12px;
		top: -8px;
		width: 14px;
		height: 14px;
		background: #0f172a;
		clip-path: polygon(0 0, 100% 0, 0 100%);
	}

	.player-avatar-box {
		position: relative;
		z-index: 10;
		width: 68px;
		height: 68px;
		background: linear-gradient(135deg, #facc15 0%, #eab308 50%, #ca8a04 100%);
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
		transition: transform 0.15s ease;
	}

	.player-avatar-box:hover {
		transform: scale(1.05);
	}

	.avatar-highlight {
		position: absolute;
		inset: 2px;
		background: linear-gradient(180deg, rgba(255, 255, 255, 0.3) 0%, transparent 100%);
		pointer-events: none;
	}

	.player-info-slate {
		position: relative;
		background: rgba(26, 33, 48, 0.95);
		border-top: 1px solid #2d3748;
		border-bottom: 1px solid #2d3748;
		border-right: 1px solid #2d3748;
		padding: 8px 20px 8px 16px;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		min-width: 320px;
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
		clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 100%, 0 100%);
	}

	.info-top-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
	}

	.name-edit-wrap {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.player-name-text {
		font-size: 24px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		text-transform: uppercase;
		line-height: 1;
		text-shadow: 0 2px 4px rgba(0, 0, 0, 0.8);
	}

	.edit-btn {
		width: 20px;
		height: 20px;
		background: #283245;
		color: #cbd5e1;
		border: none;
		border-radius: 2px;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.edit-btn:hover {
		background: #3b475e;
		color: #ffffff;
	}

	.uid-copy-btn {
		display: flex;
		align-items: center;
		gap: 4px;
		font-family: var(--f-mono);
		font-size: 11px;
		color: #94a3b8;
		background: none;
		border: none;
		cursor: pointer;
	}

	.uid-copy-btn:hover {
		color: #ffffff;
	}

	.info-bottom-row {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-top: 4px;
	}

	.level-text {
		font-size: 13px;
		font-weight: 900;
		color: #cbd5e1;
		letter-spacing: 0.05em;
	}

	.xp-bar-wrap {
		flex: 1;
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.xp-track {
		flex: 1;
		height: 8px;
		background: #0d131f;
		border: 1px solid #2b3547;
		overflow: hidden;
	}

	.xp-fill {
		height: 100%;
		background: linear-gradient(90deg, #06b6d4 0%, #3b82f6 100%);
	}

	.xp-numbers {
		font-family: var(--f-mono);
		font-size: 10px;
		font-weight: 700;
		color: #94a3b8;
	}

	/* Filters */
	.profile-filters-group {
		display: flex;
		gap: 8px;
	}

	.filter-btn {
		background: rgba(26, 33, 48, 0.95);
		border: 1px solid #2d3748;
		padding: 8px 16px;
		font-family: var(--f-hud);
		font-size: 15px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
		cursor: pointer;
		display: flex;
		align-items: center;
		gap: 8px;
		transform: skewX(-12deg);
		transition: all 0.15s ease;
	}

	.filter-btn span {
		transform: skewX(12deg);
	}

	.filter-btn:hover {
		border-color: #38bdf8;
		background: #252f44;
	}

	.filter-arrow {
		font-size: 11px;
		color: #94a3b8;
	}

	/* Switch Hero CTA */
	.switch-hero-cta {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 8px 20px;
		background: linear-gradient(90deg, #facc15, #ca8a04);
		color: #000000;
		font-family: var(--f-hud);
		font-size: 18px;
		font-weight: 900;
		font-style: italic;
		text-decoration: none;
		transform: skewX(-12deg);
		box-shadow: 0 4px 14px rgba(245, 197, 24, 0.4);
		transition: all 0.15s ease;
	}

	.switch-hero-cta span {
		transform: skewX(12deg);
	}

	.switch-hero-cta:hover {
		filter: brightness(1.1);
		transform: skewX(-12deg) translateY(-1px);
	}

	/* ── MAIN CONTENT GRID ── */
	.main-hud-content-grid {
		position: relative;
		z-index: 20;
		flex: 1;
		width: 100%;
		padding: 8px 24px;
		display: grid;
		grid-template-columns: 280px 1fr 340px;
		gap: 16px;
		align-items: stretch;
		min-height: 0;
		box-sizing: border-box;
	}

	/* Col 1: Season Card */
	.col-season-card {
		display: flex;
		flex-direction: column;
		height: 100%;
		min-height: 0;
	}

	.season-card-container {
		display: flex;
		flex-direction: column;
		width: 100%;
		height: 100%;
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
		overflow: hidden;
	}

	.season-card-hdr {
		padding: 6px 12px;
		background: rgba(219, 227, 235, 0.9);
		border-bottom: 1px solid #cbd5e1;
	}

	.season-hdr-text {
		font-size: 12px;
		font-weight: 900;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: #475569;
		margin: 0;
	}

	.season-card-purple-body {
		position: relative;
		flex: 1;
		background: linear-gradient(180deg, #6b46c1 0%, #553c9a 50%, #322659 100%);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 16px;
		overflow: hidden;
	}

	.purple-silhouette-bg {
		position: absolute;
		inset: 0;
		opacity: 0.25;
		pointer-events: none;
	}

	.mountain-poly {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 120px;
		background: #1e1035;
		clip-path: polygon(0 100%, 0 55%, 25% 45%, 45% 65%, 70% 35%, 100% 60%, 100% 100%);
	}

	.crystal-poly-1 {
		position: absolute;
		top: 30px;
		left: 16px;
		width: 32px;
		height: 54px;
		background: rgba(255, 255, 255, 0.2);
		clip-path: polygon(50% 0, 100% 30%, 80% 100%, 20% 80%, 0 40%);
	}

	.crystal-poly-2 {
		position: absolute;
		top: 60px;
		right: 20px;
		width: 44px;
		height: 72px;
		background: rgba(255, 255, 255, 0.15);
		clip-path: polygon(50% 0, 100% 50%, 60% 100%, 0 70%);
	}

	.center-purple-glow {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: 180px;
		height: 180px;
		background: rgba(192, 132, 252, 0.15);
		border-radius: 50%;
		filter: blur(24px);
	}

	.purple-diamond-watermark {
		width: 72px;
		height: 72px;
		background: rgba(192, 132, 252, 0.15);
		border: 1px solid rgba(216, 180, 254, 0.25);
		clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 12px;
	}

	.season-data-ribbon {
		position: relative;
		z-index: 10;
		padding: 8px 24px;
		background: rgba(44, 26, 77, 0.9);
		border: 1px solid rgba(192, 132, 252, 0.4);
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.6);
		transform: skewX(-12deg);
	}

	.ribbon-text-inner {
		transform: skewX(12deg);
	}

	.ribbon-title {
		font-size: 16px;
		font-weight: 900;
		font-style: italic;
		color: #e9d5ff;
		letter-spacing: 0.08em;
	}

	.cyan-corner-bracket {
		position: absolute;
		bottom: 8px;
		left: 8px;
		width: 18px;
		height: 18px;
		background: #38bdf8;
		clip-path: polygon(0 100%, 0 0, 30% 0, 30% 70%, 100% 70%, 100% 100%);
	}

	.ambient-cyan-slash {
		position: absolute;
		bottom: -12px;
		left: 0;
		right: 0;
		height: 24px;
		background: rgba(56, 189, 248, 0.25);
		filter: blur(8px);
	}

	/* Col 2: Basic Stats Panel (1:1 Exact Frosted White) */
	.col-basic-stats {
		display: flex;
		flex-direction: column;
		height: 100%;
		min-height: 0;
	}

	.basic-stats-card-root {
		display: flex;
		flex-direction: column;
		width: 100%;
		height: 100%;
		background: rgba(255, 255, 255, 0.95);
		border: 1px solid #cbd5e1;
		box-shadow: 0 12px 32px rgba(0, 0, 0, 0.25);
		overflow: hidden;
	}

	.stats-panel-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 8px 16px;
		background: rgba(219, 227, 235, 0.9);
		border-bottom: 1px solid #cbd5e1;
	}

	.stats-panel-title {
		font-size: 14px;
		font-weight: 900;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: #334155;
		margin: 0;
	}

	.customize-stats-btn {
		font-size: 11px;
		font-weight: 800;
		color: #64748b;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		background: none;
		border: none;
		cursor: pointer;
	}

	.customize-stats-btn:hover {
		color: #0f172a;
	}

	/* 3x2 Grid */
	.stats-3x2-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		background: #ffffff;
		border-bottom: 1px solid #cbd5e1;
	}

	.stat-cell {
		padding: 16px 18px;
		display: flex;
		align-items: center;
		gap: 14px;
		border-right: 1px solid #e2e8f0;
		transition: background 0.15s ease;
	}

	.stat-cell:nth-child(3n) {
		border-right: none;
	}

	.stat-cell.border-b-cell {
		border-bottom: 1px solid #e2e8f0;
	}

	.stat-cell:hover {
		background: #f8fafc;
	}

	.stat-glyph-wrap {
		flex-shrink: 0;
	}

	.stat-text-col {
		display: flex;
		flex-direction: column;
	}

	.stat-label {
		font-size: 13px;
		font-weight: 800;
		color: #64748b;
		letter-spacing: 0.04em;
	}

	.stat-value-row {
		display: flex;
		align-items: baseline;
		gap: 4px;
	}

	.stat-value {
		font-size: 32px;
		font-weight: 900;
		color: #1e293b;
		line-height: 1;
		letter-spacing: -0.02em;
	}

	.stat-unit {
		font-size: 12px;
		font-weight: 900;
		color: #475569;
		text-transform: uppercase;
	}

	/* Badges & Honor Row */
	.badges-honor-split-row {
		display: grid;
		grid-template-columns: 2fr 1fr;
		flex: 1;
		background: #ffffff;
	}

	.sub-section-badges {
		display: flex;
		flex-direction: column;
		border-right: 1px solid #cbd5e1;
	}

	.sub-section-honor {
		display: flex;
		flex-direction: column;
	}

	.sub-header-bar {
		padding: 6px 16px;
		background: rgba(219, 227, 235, 0.9);
		border-bottom: 1px solid #cbd5e1;
	}

	.sub-header-title {
		font-size: 12px;
		font-weight: 900;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: #334155;
		margin: 0;
	}

	.badge-slots-row {
		flex: 1;
		padding: 16px;
		display: flex;
		align-items: center;
		justify-content: space-around;
	}

	.badge-slot-col {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
		cursor: pointer;
	}

	.diamond-slot-frame {
		position: relative;
		width: 56px;
		height: 56px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.diamond-dashed-border {
		position: absolute;
		inset: 0;
		border: 2px dashed #94a3b8;
		clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
		background: #f8fafc;
	}

	.diamond-inner-pill {
		position: relative;
		z-index: 10;
		width: 38px;
		height: 38px;
		background: rgba(241, 245, 249, 0.9);
		clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.slot-label {
		font-family: var(--f-mono);
		font-size: 11px;
		font-weight: 700;
		color: #94a3b8;
		letter-spacing: 0.1em;
	}

	.slot-divider {
		width: 1px;
		height: 48px;
		background: #e2e8f0;
	}

	/* Honor Badge Box */
	.honor-badge-box {
		flex: 1;
		padding: 12px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 6px;
	}

	.honor-hexagon-wrap {
		position: relative;
		width: 56px;
		height: 56px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.hexagon-border-gradient {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #a855f7 0%, #6b21a8 100%);
		clip-path: polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%);
		box-shadow: 0 0 12px rgba(168, 85, 247, 0.4);
	}

	.hexagon-inner-glow {
		position: relative;
		z-index: 10;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.honor-rank-name {
		font-size: 14px;
		font-weight: 900;
		color: #1e293b;
		letter-spacing: 0.04em;
	}

	/* Col 3: Hero Stage */
	.col-hero-stage {
		display: flex;
		flex-direction: column;
		height: 100%;
		position: relative;
	}

	.hero-pedestal-stage {
		position: relative;
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.radar-rings {
		position: absolute;
		width: 320px;
		height: 140px;
		border-radius: 50%;
		bottom: 30px;
		transform: rotateX(75deg);
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;
	}

	.ring-outer {
		position: absolute;
		width: 100%;
		height: 100%;
		border: 1px solid rgba(255, 255, 255, 0.3);
		border-radius: 50%;
		box-shadow: 0 0 30px rgba(56, 189, 248, 0.2);
	}

	.ring-inner {
		position: absolute;
		width: 70%;
		height: 70%;
		border: 1px dashed rgba(255, 255, 255, 0.4);
		border-radius: 50%;
	}

	.stage-ship-vector {
		position: relative;
		z-index: 10;
		width: 90%;
		filter: drop-shadow(0 0 24px rgba(56, 189, 248, 0.4));
	}

	.ship-vector-art {
		width: 100%;
		height: auto;
	}

	/* ── BOTTOM HUD BAR ── */
	.rivals-bottom-bar {
		position: relative;
		z-index: 30;
		width: 100%;
		padding: 8px 24px 10px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		box-sizing: border-box;
	}

	.chat-trigger-button {
		display: flex;
		align-items: center;
		background: rgba(16, 20, 29, 0.9);
		border: 1px solid #2b3548;
		text-decoration: none;
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
		clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 100%, 0 100%);
		transition: all 0.15s ease;
	}

	.chat-trigger-button:hover {
		background: #181f2c;
	}

	.chat-icon-badge {
		background: #1f2838;
		padding: 8px 12px;
		border-right: 1px solid #2b3548;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.chat-text-wrap {
		padding: 6px 16px;
	}

	.chat-text {
		font-size: 14px;
		font-weight: 900;
		font-style: italic;
		color: #e2e8f0;
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}

	.esc-back-button {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 4px 12px;
		text-decoration: none;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.esc-pill-badge {
		padding: 2px 8px;
		background: #ffffff;
		color: #000000;
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 900;
		border-radius: 2px;
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
	}

	.esc-back-text {
		font-family: var(--f-hud);
		font-size: 15px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		text-shadow: 0 2px 4px rgba(0, 0, 0, 0.8);
	}

	/* ── DOSSIER CUSTOMIZATION MODAL (Marvel Rivals HUD Style) ── */
	.profile-modal-backdrop {
		position: fixed;
		inset: 0;
		z-index: 200;
		background: rgba(4, 7, 12, 0.85);
		backdrop-filter: blur(12px);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 24px;
	}

	.profile-modal-card {
		position: relative;
		background: #0b111a;
		border: 1px solid #28374d;
		width: 100%;
		max-width: 820px;
		box-shadow: 0 24px 64px rgba(0, 0, 0, 0.9), 0 0 32px rgba(56, 189, 248, 0.15);
		clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px));
		overflow: hidden;
		display: flex;
		flex-direction: column;
	}

	.modal-header-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 12px 20px;
		background: #101826;
		border-bottom: 1px solid #223147;
	}

	.mhb-left {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.mhb-icon-box {
		width: 32px;
		height: 32px;
		background: linear-gradient(135deg, var(--rivals-gold), #ca8a04);
		clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 0 12px rgba(245, 197, 24, 0.4);
	}

	.mhb-icon-glyph {
		color: #000000;
		font-weight: 900;
		font-size: 16px;
	}

	.mhb-title-col {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.mhb-title {
		font-family: var(--f-hud);
		font-size: 20px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
		letter-spacing: 0.04em;
		margin: 0;
		line-height: 1;
	}

	.mhb-sub {
		font-family: var(--f-mono);
		font-size: 10px;
		font-weight: 700;
		color: #38bdf8;
		letter-spacing: 1px;
	}

	.mhb-close-btn {
		display: flex;
		align-items: center;
		gap: 6px;
		background: #182232;
		border: 1px solid #29384e;
		padding: 4px 10px;
		color: #cbd5e1;
		cursor: pointer;
		transform: skewX(-8deg);
		transition: all 0.15s ease;
	}

	.mhb-close-btn:hover {
		border-color: #ef4444;
		color: #ef4444;
		background: rgba(239, 68, 68, 0.15);
	}

	.close-esc-tag {
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 800;
		color: #94a3b8;
		transform: skewX(8deg);
	}

	.close-x {
		font-size: 12px;
		font-weight: 900;
		transform: skewX(8deg);
	}

	.modal-body-content {
		padding: 20px;
		background: #0b111a;
	}

	.custom-section-title {
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: var(--f-mono);
		font-size: 11px;
		font-weight: 900;
		color: #38bdf8;
		letter-spacing: 1.5px;
		margin-bottom: 12px;
	}

	.cst-dot {
		width: 6px;
		height: 6px;
		background: #38bdf8;
	}

	.stat-metrics-picker-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 12px;
	}

	.metric-slot {
		display: flex;
		align-items: center;
		gap: 10px;
		background: #121a28;
		border: 1px solid #223147;
		padding: 12px;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.metric-slot:hover {
		border-color: #38bdf8;
		background: #162232;
	}

	.metric-slot.active {
		border-color: var(--rivals-gold);
		background: #182436;
		box-shadow: inset 0 0 12px rgba(245, 197, 24, 0.1);
	}

	.ms-check {
		width: 20px;
		height: 20px;
		background: var(--rivals-gold);
		color: #000000;
		font-weight: 900;
		font-size: 12px;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.ms-check.empty {
		background: transparent;
		border: 1px solid #334155;
	}

	.ms-info {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.ms-name {
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 700;
		color: #94a3b8;
	}

	.ms-val {
		font-family: var(--f-hud);
		font-size: 16px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
	}

	.badge-slots-row {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 12px;
	}

	.badge-slot {
		display: flex;
		align-items: center;
		gap: 10px;
		background: #121a28;
		border: 1px solid #223147;
		padding: 12px;
	}

	.badge-slot.equipped {
		border-color: #38bdf8;
	}

	.badge-slot.empty {
		border: 1px dashed #334155;
		justify-content: center;
		color: #64748b;
	}

	.badge-icon {
		font-size: 20px;
	}

	.badge-text {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.b-title {
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
	}

	.b-sub {
		font-family: var(--f-mono);
		font-size: 8px;
		color: #38bdf8;
		font-weight: 700;
	}

	.b-empty-text {
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 700;
		color: #64748b;
	}

	.modal-footer-bar {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: 12px;
		padding: 12px 20px;
		background: #0e1520;
		border-top: 1px solid #1c2738;
	}

	.modal-cancel-btn {
		background: transparent;
		border: 1px solid #2d3b50;
		color: #94a3b8;
		padding: 8px 20px;
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		cursor: pointer;
		transform: skewX(-10deg);
		transition: all 0.15s ease;
	}

	.modal-cancel-btn span {
		display: inline-block;
		transform: skewX(10deg);
	}

	.modal-cancel-btn:hover {
		border-color: #94a3b8;
		color: #ffffff;
	}

	.modal-confirm-btn {
		display: flex;
		align-items: center;
		gap: 8px;
		background: linear-gradient(135deg, var(--rivals-gold), #ca8a04);
		border: none;
		color: #000000;
		padding: 8px 24px;
		font-family: var(--f-hud);
		font-size: 14px;
		font-weight: 900;
		font-style: italic;
		cursor: pointer;
		transform: skewX(-10deg);
		box-shadow: 0 4px 16px rgba(245, 197, 24, 0.4);
		transition: all 0.15s ease;
	}

	.modal-confirm-btn span,
	.modal-confirm-btn .btn-arrow {
		transform: skewX(10deg);
	}

	.modal-confirm-btn:hover {
		filter: brightness(1.1);
		transform: skewX(-10deg) scale(1.02);
	}
</style>





