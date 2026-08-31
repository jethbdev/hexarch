<script lang="ts">
	import { goto } from '$app/navigation';
	import { formatInt } from '$lib/format';
	import HeroCharacterViewer from '$lib/components/client/HeroCharacterViewer.svelte';
	import { PROTOCOLS } from '$lib/data/protocols';

	let { data }: { data: any } = $props();
	const profile = $derived(data?.profile);
	const stats = $derived(data?.stats);
	const units = $derived(data?.units ?? []);

	const themeColorMap: Record<string, string> = {
		't-blue': '#38bdf8',
		't-cyan': '#22d3ee',
		't-red': '#ef4444',
		't-gold': '#f59e0b',
		't-amber': '#f59e0b',
		't-green': '#10b981',
		't-purple': '#a855f7',
		't-orange': '#f97316',
		't-rose': '#f43f5e',
		't-teal': '#14b8a6'
	};

	let selectedCommanderId = $state<string>('blitz');
	let isCommanderSelectorOpen = $state(false);

	const selectedCommander = $derived(
		PROTOCOLS.find((p) => p.id === selectedCommanderId) || PROTOCOLS[0]
	);

	const activeCommanderModel = $derived(
		selectedCommander.modelUrl || '/models/commanders/vale/idle.fbx'
	);

	const activePedestalColor = $derived(
		themeColorMap[selectedCommander.theme] || '#38bdf8'
	);

	function switchCommander(direction: 'next' | 'prev') {
		const currentIndex = PROTOCOLS.findIndex((p) => p.id === selectedCommanderId);
		let nextIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;
		if (nextIndex >= PROTOCOLS.length) nextIndex = 0;
		if (nextIndex < 0) nextIndex = PROTOCOLS.length - 1;
		selectedCommanderId = PROTOCOLS[nextIndex].id;
	}

	type ModeId = 'SKIRMISH_RANKED' | 'CAMPAIGN_SIEGE' | 'COMMANDER_DUEL' | 'PROVING_GROUNDS';

	interface GameMode {
		id: ModeId;
		name: string;
		shortName: string;
		badge: string;
		badgeColor: string;
		description: string;
		iconSvg: string;
		reward: string;
	}

	const MODES: GameMode[] = [
		{
			id: 'SKIRMISH_RANKED',
			name: 'RANKED 1v1 SKIRMISH',
			shortName: 'RANKED 1v1',
			badge: 'COMPETITIVE RANKED',
			badgeColor: '#f59e0b',
			description: 'Competitive fleet matchmaking against tactical commanders. Earn Rank Rating (RR) and climb the ladder.',
			iconSvg: 'trophy',
			reward: '+120 RR & 250 CR'
		},
		{
			id: 'CAMPAIGN_SIEGE',
			name: 'ARCHIPELAGO CAMPAIGN',
			shortName: 'CAMPAIGN',
			badge: 'STORY MISSIONS',
			badgeColor: '#06b6d4',
			description: 'Sequential combat scenarios requiring coordinated Land, Sea, and Amphibious maneuvers.',
			iconSvg: 'swords',
			reward: 'TACTICAL CRATE'
		},
		{
			id: 'COMMANDER_DUEL',
			name: 'COMMANDER BOSS TRIAL',
			shortName: 'BOSS TRIAL',
			badge: 'ELITE BOSS TRIAL',
			badgeColor: '#a855f7',
			description: 'Face off against legendary Overlords with supreme synergy bonuses and heavy artillery.',
			iconSvg: 'award',
			reward: 'HERO BLUEPRINT'
		},
		{
			id: 'PROVING_GROUNDS',
			name: 'SIMULATION PROVING GROUNDS',
			shortName: 'PROVING GROUNDS',
			badge: 'PRACTICE LAB',
			badgeColor: '#10b981',
			description: 'Test newly unlocked tanks, warships, and doctrine synergies in a sandbox simulation.',
			iconSvg: 'crosshair',
			reward: 'PRACTICE XP'
		}
	];

	let selectedModeId = $state<ModeId>('SKIRMISH_RANKED');
	let isModeSelectorOpen = $state(false);
	let isSearching = $state(false);
	let searchSeconds = $state(0);
	let matchFound = $state(false);
	let acceptTimer = $state(10);

	const currentMode = $derived(MODES.find((m) => m.id === selectedModeId) ?? MODES[0]);
	const playerName = $derived(profile?.name ?? profile?.username ?? 'Crunchwrap');
	const playerLevel = $derived(profile?.level ?? 1);
	const rankRating = $derived(profile?.rankRating ?? 1250);

	let searchInterval: ReturnType<typeof setInterval> | null = null;
	let acceptInterval: ReturnType<typeof setInterval> | null = null;

	function toggleSearch() {
		if (isSearching) {
			cancelSearch();
		} else {
			startSearch();
		}
	}

	function startSearch() {
		isSearching = true;
		searchSeconds = 0;
		matchFound = false;

		searchInterval = setInterval(() => {
			searchSeconds += 1;
			if (searchSeconds >= 3) {
				if (searchInterval) clearInterval(searchInterval);
				matchFound = true;
				acceptTimer = 10;
				startAcceptCountdown();
			}
		}, 1000);
	}

	function cancelSearch() {
		isSearching = false;
		searchSeconds = 0;
		matchFound = false;
		if (searchInterval) clearInterval(searchInterval);
		if (acceptInterval) clearInterval(acceptInterval);
	}

	function startAcceptCountdown() {
		acceptInterval = setInterval(() => {
			acceptTimer -= 1;
			if (acceptTimer <= 0) {
				if (acceptInterval) clearInterval(acceptInterval);
				acceptMatch();
			}
		}, 1000);
	}

	function acceptMatch() {
		if (acceptInterval) clearInterval(acceptInterval);
		if (typeof window !== 'undefined') {
			sessionStorage.setItem('hexarch_selected_commander', selectedCommander.id);
		}
		goto('/game');
	}
</script>

<main class="rivals-app-root">
	<!-- Dynamic Split-Canvas Background -->
	<div class="split-canvas-bg">
		<div class="canvas-left-mint"></div>
		<div class="canvas-right-emerald">
			<div class="emerald-halftone"></div>
			<div class="emerald-corner-shard"></div>
		</div>
		<div class="decal-speedline-1"></div>
		<div class="decal-speedline-2"></div>
		<div class="decal-speedline-3"></div>
	</div>

	<!-- Top Play Bar: Mode Selector Pill & Server Status -->
	<div class="play-top-bar">
		<div class="mode-pill-container">
			<span class="top-tag">// ACTIVE THEATER OF WAR</span>
			<button class="mode-select-pill-btn" onclick={() => (isModeSelectorOpen = !isModeSelectorOpen)}>
				<div class="pill-dot" style="background: {currentMode.badgeColor};"></div>
				<span class="pill-mode-name">{currentMode.name}</span>
				<span class="pill-arrow">▾</span>
			</button>
		</div>

		<div class="server-status-pill">
			<span class="status-indicator"></span>
			<span class="server-label">SECTOR-07 ONLINE • 24MS</span>
		</div>
	</div>

	<!-- Main Center Stage: 3D Holographic Pedestal & Fleet Flagship Showcase -->
	<div class="play-main-stage">
		<!-- Left Info Panel: Selected Mode Dossier -->
		<div class="stage-left-dossier">
			<div class="dossier-card">
				<div class="dossier-header">
					<span class="dossier-tag" style="color: {currentMode.badgeColor};">// {currentMode.badge}</span>
					<h2 class="dossier-title">{currentMode.name}</h2>
				</div>
				<p class="dossier-desc">{currentMode.description}</p>

				<div class="dossier-metrics">
					<div class="dossier-metric-item">
						<span class="m-label">VICTORY REWARD</span>
						<span class="m-val" style="color: var(--rivals-gold);">{currentMode.reward}</span>
					</div>
					<div class="dossier-metric-item">
						<span class="m-label">COMBAT POWER</span>
						<span class="m-val">{formatInt(rankRating)} RR</span>
					</div>
				</div>

				<button class="change-mode-cta" onclick={() => (isModeSelectorOpen = true)}>
					<span>CHANGE GAME MODE</span>
					<span class="cta-arrow">›</span>
				</button>
			</div>
		</div>

		<!-- Center: Warship / Commander Holographic Showcase -->
		<div class="stage-center-pedestal">

			<!-- Unified Commander Identity & Switch Button Plate -->
			<button
				class="commander-combined-badge-btn"
				onclick={() => (isCommanderSelectorOpen = true)}
				title="Click to Switch Fleet Commander"
			>
				<!-- Left Identity Details -->
				<div class="ccb-info-side">
					<div class="cbc-tag-row">
						<span class="cbc-dot" style="background: {activePedestalColor}; box-shadow: 0 0 8px {activePedestalColor};"></span>
						<span class="cbc-role">{selectedCommander.commanderTitle}</span>
					</div>
					<div class="cbc-name-row">
						<h2 class="cbc-name">{selectedCommander.commanderName.toUpperCase()}</h2>
						<span class="cbc-doctrine-badge">{selectedCommander.name}</span>
					</div>
					<div class="cbc-doctrine-row">
						<span class="cbc-mod-pill" style="border-color: {activePedestalColor}; color: {activePedestalColor};">
							{selectedCommander.heroModifier}
						</span>
					</div>
				</div>

				<!-- Right Integrated Switch Action -->
				<div class="ccb-switch-side">
					<div class="ccb-switch-badge">
						<span class="sc-icon">⇄</span>
						<span class="sc-label">SWITCH</span>
						<span class="sc-arrow">›</span>
					</div>
				</div>
			</button>

			<!-- Center 3D Holographic Commander Showcase -->
			<div class="hero-character-stage-wrap">
				{#key activeCommanderModel}
					<HeroCharacterViewer
						modelUrl={activeCommanderModel}
						pedestalGlowColor={activePedestalColor}
						commanderId={selectedCommander.id}
						commanderCategory={selectedCommander.category}
						commanderName={selectedCommander.commanderName}
					/>
				{/key}
			</div>

			<!-- Center Bottom CTA Action Bar -->
			<div class="matchmaking-action-dock">
				{#if !isSearching && !matchFound}
					<button class="find-match-btn" onclick={toggleSearch}>
						<div class="btn-glow-layer"></div>
						<div class="btn-inner-content">
							<div class="play-icon-shape">▶</div>
							<div class="btn-text-group">
								<span class="btn-main-title">FIND MATCH</span>
								<span class="btn-sub-meta">{currentMode.shortName} • EST. ~0:15</span>
							</div>
						</div>
					</button>
				{:else if isSearching && !matchFound}
					<button class="searching-match-btn" onclick={cancelSearch}>
						<div class="searching-radar-ring"></div>
						<div class="btn-inner-content">
							<div class="searching-spinner"></div>
							<div class="btn-text-group">
								<span class="btn-main-title">SEARCHING... ({searchSeconds}S)</span>
								<span class="btn-sub-meta">CLICK TO CANCEL</span>
							</div>
						</div>
					</button>
				{/if}
			</div>
		</div>

		<!-- Right Stage: Combat Readiness & Fleet Armory Preview -->
		<div class="stage-right-readiness">
			<div class="readiness-card">
				<div class="readiness-hdr">
					<span class="readiness-tag">// FLEET TELEMETRY</span>
					<h3 class="readiness-title">BATTLE READINESS</h3>
				</div>

				<div class="telemetry-rows">
					<div class="telemetry-item">
						<span class="t-name">ARMORED LAND CORPS</span>
						<div class="t-bar-wrap">
							<div class="t-fill" style="width: 85%; background: #ea580c;"></div>
						</div>
						<span class="t-pct">85%</span>
					</div>

					<div class="telemetry-item">
						<span class="t-name">NAVAL SURFACE SQUADRON</span>
						<div class="t-bar-wrap">
							<div class="t-fill" style="width: 100%; background: #0284c7;"></div>
						</div>
						<span class="t-pct">100%</span>
					</div>

					<div class="telemetry-item">
						<span class="t-name">AMPHIBIOUS STRIKE WING</span>
						<div class="t-bar-wrap">
							<div class="t-fill" style="width: 70%; background: #10b981;"></div>
						</div>
						<span class="t-pct">70%</span>
					</div>
				</div>

				<a href="/client/fleet" class="view-armory-btn">
					<span>INSPECT ARMORY</span>
					<span>›</span>
				</a>
			</div>
		</div>
	</div>

	<!-- Mode Selector Modal Popover (Marvel Rivals Redesign) -->
	{#if isModeSelectorOpen}
		<div
			class="mode-modal-backdrop"
			onclick={() => (isModeSelectorOpen = false)}
			role="button"
			tabindex="0"
			onkeydown={(e) => e.key === 'Escape' && (isModeSelectorOpen = false)}
		>
			<div
				class="mode-modal-card"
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
							<h2 class="mhb-title">THEATER OF WAR // MISSION SELECTOR</h2>
							<span class="mhb-sub">SELECT STRATEGIC DEPLOYMENT & COMBAT OBJECTIVES</span>
						</div>
					</div>

					<button class="mhb-close-btn" onclick={() => (isModeSelectorOpen = false)} title="Close (Esc)">
						<span class="close-esc-tag">ESC</span>
						<span class="close-x">✕</span>
					</button>
				</div>

				<!-- Modal Body Grid -->
				<div class="modal-body-content">
					<div class="modal-modes-grid">
						{#each MODES as mode}
							<button
								class="mode-card-option"
								class:selected={selectedModeId === mode.id}
								onclick={() => (selectedModeId = mode.id)}
							>
								<!-- Top Card Header Row -->
								<div class="mco-top-row">
									<div
										class="mode-card-badge"
										style="color: {mode.badgeColor}; border-color: {mode.badgeColor}; background: {mode.badgeColor}15;"
									>
										{mode.badge}
									</div>
									<div class="mco-radio-indicator">
										{#if selectedModeId === mode.id}
											<div class="radio-dot" style="background: var(--rivals-gold);"></div>
										{/if}
									</div>
								</div>

								<!-- Mode Title -->
								<h3 class="mode-card-title">{mode.name}</h3>

								<!-- Mode Description -->
								<p class="mode-card-desc">{mode.description}</p>

								<!-- Mode Metrics Footer -->
								<div class="mode-card-footer">
									<div class="reward-pill">
										<span class="r-label">REWARD:</span>
										<span class="r-val">{mode.reward}</span>
									</div>
									<div class="status-pill">
										<span class="s-dot" style="background: {mode.badgeColor};"></span>
										<span class="s-text">READY</span>
									</div>
								</div>

								{#if selectedModeId === mode.id}
									<div class="selected-corner-bracket"></div>
								{/if}
							</button>
						{/each}
					</div>
				</div>

				<!-- Modal Footer Actions -->
				<div class="modal-footer-bar">
					<button class="modal-cancel-btn" onclick={() => (isModeSelectorOpen = false)}>
						<span>CANCEL</span>
					</button>

					<button
						class="modal-confirm-btn"
						onclick={() => (isModeSelectorOpen = false)}
					>
						<span>CONFIRM MISSION SELECT</span>
						<span class="btn-arrow">›</span>
					</button>
				</div>
			</div>
		</div>
	{/if}

	<!-- Commander Selector Modal Overlay (Marvel Rivals Redesign) -->
	{#if isCommanderSelectorOpen}
		<div
			class="mode-modal-backdrop"
			onclick={() => (isCommanderSelectorOpen = false)}
			role="button"
			tabindex="0"
			onkeydown={(e) => e.key === 'Escape' && (isCommanderSelectorOpen = false)}
		>
			<div
				class="mode-modal-card commander-modal-dialog"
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
							<h2 class="mhb-title">SELECT FLEET COMMANDER // COMBAT ROSTER</h2>
							<span class="mhb-sub">CHOOSE ACTIVE COMMANDER & DOCTRINE FOR COMBAT</span>
						</div>
					</div>

					<button class="mhb-close-btn" onclick={() => (isCommanderSelectorOpen = false)} title="Close (Esc)">
						<span class="close-esc-tag">ESC</span>
						<span class="close-x">✕</span>
					</button>
				</div>

				<!-- Commander Cards Grid -->
				<div class="modal-body-content">
					<div class="commanders-select-grid">
						{#each PROTOCOLS as commander (commander.id)}
							{@const isSelected = selectedCommanderId === commander.id}
							{@const cmdColor = themeColorMap[commander.theme] || '#38bdf8'}
							<button
								class="cmd-select-card"
								class:selected={isSelected}
								onclick={() => {
									selectedCommanderId = commander.id;
									isCommanderSelectorOpen = false;
								}}
							>
								<!-- Portrait / Fallback Stage -->
								<div class="csc-portrait-box">
									{#if commander.portraitUrl}
										<img src={commander.portraitUrl} alt={commander.commanderName} class="csc-photo" />
									{:else}
										<div class="csc-fallback-glyph" style="color: {cmdColor}; text-shadow: 0 0 10px {cmdColor};">
											◈
										</div>
									{/if}

									<!-- 3D Model Badge if available -->
									{#if commander.modelUrl}
										<div class="csc-3d-badge">3D READY</div>
									{/if}
								</div>

								<!-- Info Plate -->
								<div class="csc-info">
									<div class="csc-top-row">
										<span class="csc-name">{commander.commanderName.toUpperCase()}</span>
										<span class="csc-cat" style="color: {cmdColor};">{commander.category.toUpperCase()}</span>
									</div>
									<div class="csc-title">{commander.commanderTitle}</div>
									<div class="csc-doc-row">
										<span class="csc-doc">{commander.name}</span>
										<span class="csc-mod" style="color: {cmdColor}; border-color: {cmdColor};">
											{commander.heroModifier}
										</span>
									</div>
								</div>

								{#if isSelected}
									<div class="selected-corner-bracket"></div>
								{/if}
							</button>
						{/each}
					</div>
				</div>

				<!-- Modal Footer -->
				<div class="modal-footer-bar">
					<button class="modal-cancel-btn" onclick={() => (isCommanderSelectorOpen = false)}>
						<span>CLOSE</span>
					</button>
				</div>
			</div>
		</div>
	{/if}

	<!-- Match Found Modal Overlay (Marvel Rivals Redesign) -->
	{#if matchFound}
		<div class="match-found-backdrop">
			<div class="match-found-dialog">
				<!-- Animated Holographic Header -->
				<div class="mf-header">
					<div class="mf-status-badge">
						<span class="mf-pulse-dot"></span>
						<span>COMBAT ENGAGEMENT INITIALIZED</span>
					</div>
					<h2 class="mf-title">OPPONENT LOCATED</h2>
					<div class="mf-timer-bar">
						<div class="mf-timer-fill" style="width: {(acceptTimer / 10) * 100}%;"></div>
					</div>
				</div>

				<!-- Versus Dual Combatant Cards -->
				<div class="mf-vs-stage">
					<!-- Player Card -->
					<div class="mf-combatant-card left">
						<div class="mf-avatar-box player">
							<span>{playerName.charAt(0).toUpperCase()}</span>
						</div>
						<div class="mf-info-col">
							<span class="mf-tag">// ALLIED COMMAND</span>
							<span class="mf-cname">{playerName}</span>
							<span class="mf-clevel">LV.{playerLevel} • {formatInt(rankRating)} RR</span>
						</div>
					</div>

					<!-- Central VS Emblem -->
					<div class="mf-vs-center">
						<div class="mf-vs-diamond">
							<span>VS</span>
						</div>
					</div>

					<!-- Opponent Card -->
					<div class="mf-combatant-card right">
						<div class="mf-info-col right-align">
							<span class="mf-tag red">// HOSTILE OVERLORD</span>
							<span class="mf-cname">ADMIRAL KORVIN</span>
							<span class="mf-clevel">LV.32 • ABYSSAL ARCHON</span>
						</div>
						<div class="mf-avatar-box opponent">
							<span>K</span>
						</div>
					</div>
				</div>

				<!-- Deployment Action -->
				<div class="mf-actions-row">
					<button class="accept-match-btn" onclick={acceptMatch}>
						<div class="btn-inner">
							<span>DEPLOY TO BATTLE</span>
							<span class="accept-countdown-badge">({acceptTimer}S)</span>
							<span class="btn-arrow">›</span>
						</div>
					</button>
				</div>
			</div>
		</div>
	{/if}

	<!-- Bottom HUD Bar -->
	<footer class="rivals-bottom-bar">
		<a href="/client/inbox" class="chat-trigger-button">
			<div class="chat-icon-badge">
				<svg viewBox="0 0 24 24" width="16" height="16" fill="rgba(56, 189, 248, 0.2)" stroke="#38bdf8" stroke-width="2">
					<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
				</svg>
			</div>
			<div class="chat-text-wrap">
				<span class="chat-text">Press Enter To Chat</span>
			</div>
		</a>

		<a href="/auth/signout" class="esc-back-button">
			<div class="esc-pill-badge">ESC</div>
			<span class="esc-back-text">BACK</span>
		</a>
	</footer>
</main>

<style>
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

	/* Split Canvas Background */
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
		background: linear-gradient(135deg, #0b111c 0%, #070a12 50%, #04060a 100%);
		background-image: radial-gradient(rgba(56, 189, 248, 0.08) 1.2px, transparent 1.2px);
		background-size: 16px 16px;
		clip-path: polygon(0 0, 68% 0, 56% 100%, 0 100%);
	}

	.canvas-right-emerald {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #0284c7 0%, #0369a1 40%, #082f49 100%);
		clip-path: polygon(68% 0, 100% 0, 100% 100%, 56% 100%);
	}

	.emerald-halftone {
		position: absolute;
		inset: 0;
		background-image: radial-gradient(rgba(56, 189, 248, 0.2) 1.5px, transparent 1.5px);
		background-size: 10px 10px;
		opacity: 0.35;
	}

	.emerald-corner-shard {
		position: absolute;
		top: 0;
		right: 0;
		width: 320px;
		height: 180px;
		background: rgba(8, 47, 73, 0.85);
		clip-path: polygon(100% 0, 30% 0, 0 100%, 100% 100%);
	}

	.decal-speedline-1 {
		position: absolute;
		top: 96px;
		left: 40px;
		width: 18px;
		height: 40px;
		background: rgba(56, 189, 248, 0.4);
		clip-path: polygon(0 0, 100% 50%, 0 100%);
		box-shadow: 0 0 12px rgba(56, 189, 248, 0.3);
	}

	.decal-speedline-2 {
		position: absolute;
		bottom: 112px;
		left: 24px;
		width: 22px;
		height: 44px;
		background: rgba(56, 189, 248, 0.8);
		clip-path: polygon(0 100%, 100% 0, 0 0);
		box-shadow: 0 0 16px rgba(56, 189, 248, 0.5);
	}

	.decal-speedline-3 {
		position: absolute;
		top: 144px;
		right: 38%;
		width: 16px;
		height: 48px;
		background: rgba(56, 189, 248, 0.3);
		clip-path: polygon(50% 0, 100% 100%, 0 100%);
	}

	/* Top Play Bar */
	.play-top-bar {
		position: relative;
		z-index: 20;
		padding: 8px 24px 4px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.mode-pill-container {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.top-tag {
		font-family: var(--f-mono);
		font-size: 10px;
		font-weight: 700;
		color: #38bdf8;
		letter-spacing: 1.5px;
	}

	.mode-select-pill-btn {
		display: flex;
		align-items: center;
		gap: 10px;
		background: rgba(19, 26, 38, 0.95);
		border: 1px solid #2d3b52;
		padding: 6px 14px;
		transform: skewX(-12deg);
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.mode-select-pill-btn:hover {
		border-color: #38bdf8;
		background: #25334a;
	}

	.pill-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		box-shadow: 0 0 8px currentColor;
		transform: skewX(12deg);
	}

	.pill-mode-name {
		font-family: var(--f-hud);
		font-size: 15px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
		transform: skewX(12deg);
	}

	.pill-arrow {
		color: #94a3b8;
		font-size: 10px;
		transform: skewX(12deg);
	}

	.server-status-pill {
		display: flex;
		align-items: center;
		gap: 8px;
		background: rgba(19, 26, 38, 0.8);
		border: 1px solid #222d3d;
		padding: 4px 12px;
		transform: skewX(-12deg);
	}

	.status-indicator {
		width: 6px;
		height: 6px;
		background: #10b981;
		border-radius: 50%;
		box-shadow: 0 0 6px #10b981;
		transform: skewX(12deg);
	}

	.server-label {
		font-family: var(--f-mono);
		font-size: 10px;
		font-weight: 700;
		color: #94a3b8;
		transform: skewX(12deg);
	}

	/* Main Center Stage */
	.play-main-stage {
		position: relative;
		z-index: 20;
		flex: 1;
		display: grid;
		grid-template-columns: 280px 1fr 280px;
		gap: 16px;
		padding: 4px 24px;
		align-items: center;
		min-height: 0;
	}

	/* Left Dossier */
	.dossier-card {
		background: rgba(255, 255, 255, 0.95);
		border: 1px solid #cbd5e1;
		padding: 16px;
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
		clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%);
	}

	.dossier-tag {
		font-family: var(--f-mono);
		font-size: 10px;
		font-weight: 900;
		letter-spacing: 1px;
	}

	.dossier-title {
		font-size: 20px;
		font-weight: 900;
		font-style: italic;
		color: #0f172a;
		margin: 4px 0 8px;
		line-height: 1.1;
	}

	.dossier-desc {
		font-size: 12px;
		color: #475569;
		line-height: 1.4;
		margin-bottom: 16px;
	}

	.dossier-metrics {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 10px 0;
		border-top: 1px solid #e2e8f0;
		border-bottom: 1px solid #e2e8f0;
		margin-bottom: 16px;
	}

	.dossier-metric-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.m-label {
		font-family: var(--f-mono);
		font-size: 10px;
		font-weight: 700;
		color: #64748b;
	}

	.m-val {
		font-family: var(--f-hud);
		font-size: 14px;
		font-weight: 900;
		color: #0f172a;
	}

	.change-mode-cta {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		background: #0f172a;
		color: #ffffff;
		border: none;
		padding: 8px 14px;
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.05em;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.change-mode-cta:hover {
		background: #1e293b;
		color: var(--rivals-gold);
	}

	/* Center Pedestal Showcase */
	.stage-center-pedestal {
		position: relative;
		height: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.pedestal-rings {
		position: absolute;
		width: 440px;
		height: 180px;
		bottom: 80px;
		transform: rotateX(72deg);
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;
	}

	.ring-outer {
		position: absolute;
		width: 100%;
		height: 100%;
		border: 2px solid rgba(56, 189, 248, 0.4);
		border-radius: 50%;
		box-shadow: 0 0 30px rgba(56, 189, 248, 0.3);
	}

	.ring-middle {
		position: absolute;
		width: 75%;
		height: 75%;
		border: 1px dashed rgba(56, 189, 248, 0.6);
		border-radius: 50%;
	}

	.ring-inner {
		position: absolute;
		width: 50%;
		height: 50%;
		border: 1px solid rgba(245, 197, 24, 0.5);
		border-radius: 50%;
	}

	.pedestal-hologram-glow {
		position: absolute;
		width: 300px;
		height: 100px;
		background: radial-gradient(ellipse, rgba(56, 189, 248, 0.3) 0%, transparent 70%);
		filter: blur(16px);
	}

	.pulse-fast {
		animation: radarPulse 1.2s infinite ease-out;
	}

	@keyframes radarPulse {
		0% { transform: scale(0.9); opacity: 0.8; }
		100% { transform: scale(1.15); opacity: 0.1; }
	}

	/* Unified Commander Identity & Switch Button Plate */
	.commander-combined-badge-btn {
		position: absolute;
		top: 14px;
		left: 50%;
		transform: translateX(-50%) skewX(-8deg);
		z-index: 40;
		display: flex;
		align-items: center;
		padding: 6px 10px 6px 18px;
		background: linear-gradient(135deg, rgba(12, 16, 25, 0.95), rgba(8, 11, 18, 0.95));
		border: 1px solid #243347;
		cursor: pointer;
		text-align: left;
		transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
		box-shadow: 0 6px 20px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(10px);
		gap: 16px;
	}

	.commander-combined-badge-btn:hover {
		border-color: var(--rivals-gold);
		background: linear-gradient(135deg, rgba(20, 28, 42, 0.98), rgba(12, 18, 28, 0.98));
		box-shadow: 0 8px 26px rgba(0, 0, 0, 0.75), 0 0 18px rgba(245, 197, 24, 0.35);
		transform: translateX(-50%) skewX(-8deg) translateY(-2px);
	}

	.ccb-info-side {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 2px;
	}

	.cbc-tag-row {
		display: flex;
		align-items: center;
		gap: 6px;
		transform: skewX(8deg);
	}

	.cbc-dot {
		width: 5px;
		height: 5px;
		border-radius: 50%;
	}

	.cbc-role {
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 800;
		color: #94a3b8;
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}

	.cbc-name-row {
		display: flex;
		align-items: center;
		gap: 10px;
		transform: skewX(8deg);
	}

	.cbc-name {
		font-family: var(--f-hud);
		font-size: 24px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		line-height: 1;
		margin: 0;
		text-transform: uppercase;
		filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.8));
	}

	.cbc-doctrine-badge {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		font-style: italic;
		letter-spacing: 0.06em;
		color: #cbd5e1;
		text-transform: uppercase;
	}

	.cbc-doctrine-row {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-top: 1px;
		transform: skewX(8deg);
	}

	.cbc-mod-pill {
		font-family: var(--f-hud);
		font-size: 9.5px;
		font-weight: 900;
		font-style: italic;
		padding: 1px 7px;
		background: rgba(0, 0, 0, 0.5);
		border: 1px solid currentColor;
		clip-path: polygon(2px 0, 100% 0, calc(100% - 2px) 100%, 0 100%);
	}

	.ccb-switch-side {
		display: flex;
		align-items: center;
		border-left: 1px solid #1e2c3e;
		padding-left: 12px;
		height: 100%;
	}

	.ccb-switch-badge {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 6px 10px;
		background: rgba(245, 197, 24, 0.12);
		border: 1px solid rgba(245, 197, 24, 0.5);
		transition: all 0.15s ease;
	}

	.commander-combined-badge-btn:hover .ccb-switch-badge {
		background: var(--rivals-gold);
		box-shadow: 0 0 12px rgba(245, 197, 24, 0.6);
	}

	.commander-combined-badge-btn:hover .sc-icon,
	.commander-combined-badge-btn:hover .sc-label,
	.commander-combined-badge-btn:hover .sc-arrow {
		color: #000000;
	}

	.sc-icon {
		font-size: 13px;
		color: var(--rivals-gold);
		transform: skewX(8deg);
		transition: color 0.15s ease;
	}

	.sc-label {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		color: var(--rivals-gold);
		transform: skewX(8deg);
		transition: color 0.15s ease;
	}

	.sc-arrow {
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		color: var(--rivals-gold);
		transform: skewX(8deg);
		transition: color 0.15s ease;
	}

	/* Commander Selector Modal */
	.commander-modal-dialog {
		max-width: 980px;
		max-height: 88vh;
	}

	.commander-modal-dialog .modal-body-content {
		max-height: calc(88vh - 130px);
		overflow-y: auto;
		padding: 16px 20px;
	}

	.commanders-select-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
		gap: 12px;
	}

	.cmd-select-card {
		position: relative;
		display: flex;
		flex-direction: column;
		background: #0d121c;
		border: 1px solid #1e2a3c;
		padding: 0;
		cursor: pointer;
		text-align: left;
		transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
		overflow: hidden;
		clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
	}

	.cmd-select-card:hover {
		transform: translateY(-4px);
		border-color: var(--rivals-gold);
		box-shadow: 0 12px 28px rgba(0, 0, 0, 0.8), 0 0 14px rgba(245, 197, 24, 0.3);
	}

	.cmd-select-card.selected {
		border-color: var(--rivals-gold);
		box-shadow: 0 0 18px rgba(245, 197, 24, 0.45);
		background: #121927;
	}

	.csc-portrait-box {
		position: relative;
		width: 100%;
		height: 140px;
		background: radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.12) 0%, #06090e 80%);
		border-bottom: 1px solid #1a2332;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}

	.csc-photo {
		width: 100%;
		height: 100%;
		object-fit: contain;
		object-position: center bottom;
		transform: scale(0.92);
		filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.7));
		transition: transform 0.25s ease;
	}

	.cmd-select-card:hover .csc-photo {
		transform: scale(0.98);
	}

	.csc-fallback-glyph {
		font-size: 36px;
		font-weight: 900;
	}

	.csc-3d-badge {
		position: absolute;
		top: 6px;
		right: 6px;
		padding: 2px 6px;
		background: rgba(16, 185, 129, 0.2);
		border: 1px solid #10b981;
		color: #10b981;
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 800;
		letter-spacing: 0.5px;
		transform: skewX(-8deg);
		box-shadow: 0 0 8px rgba(16, 185, 129, 0.4);
	}

	.csc-info {
		display: flex;
		flex-direction: column;
		gap: 3px;
		padding: 10px 12px 12px;
	}

	.csc-top-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 6px;
	}

	.csc-name {
		font-family: var(--f-hud);
		font-size: 18px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		line-height: 1;
		transform: skewX(-6deg);
	}

	.csc-cat {
		font-family: var(--f-hud);
		font-size: 9px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
	}

	.csc-title {
		font-family: var(--f-mono);
		font-size: 8.5px;
		font-weight: 700;
		color: #64748b;
		letter-spacing: 0.4px;
		text-transform: uppercase;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.csc-doc-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 4px;
		margin-top: 4px;
		padding-top: 4px;
		border-top: 1px solid #1a2332;
	}

	.csc-doc {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		font-style: italic;
		color: #cbd5e1;
		text-transform: uppercase;
	}

	.csc-mod {
		font-family: var(--f-hud);
		font-size: 8.5px;
		font-weight: 900;
		font-style: italic;
		padding: 1px 5px;
		background: rgba(0, 0, 0, 0.6);
		border: 1px solid;
		clip-path: polygon(2px 0, 100% 0, calc(100% - 2px) 100%, 0 100%);
	}

	.hero-character-stage-wrap {
		position: relative;
		width: 100%;
		height: 100%;
		min-height: 480px;
		max-height: calc(100vh - 220px);
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 20;
		margin-bottom: -30px;
	}

	/* Matchmaking Action Button */
	.matchmaking-action-dock {
		position: relative;
		z-index: 30;
		margin-top: 10px;
	}

	.find-match-btn {
		position: relative;
		background: linear-gradient(135deg, #facc15 0%, #eab308 50%, #ca8a04 100%);
		border: none;
		padding: 12px 36px;
		cursor: pointer;
		transform: skewX(-14deg);
		box-shadow: 0 6px 24px rgba(245, 197, 24, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.6);
		transition: all 0.15s ease;
	}

	.find-match-btn:hover {
		transform: skewX(-14deg) scale(1.04);
		filter: brightness(1.1);
	}

	.btn-inner-content {
		display: flex;
		align-items: center;
		gap: 14px;
		transform: skewX(14deg);
	}

	.play-icon-shape {
		font-size: 20px;
		color: #000000;
	}

	.btn-text-group {
		display: flex;
		flex-direction: column;
		text-align: left;
	}

	.btn-main-title {
		font-family: var(--f-hud);
		font-size: 24px;
		font-weight: 900;
		font-style: italic;
		color: #000000;
		letter-spacing: 0.04em;
		line-height: 1;
	}

	.btn-sub-meta {
		font-family: var(--f-mono);
		font-size: 10px;
		font-weight: 800;
		color: #713f12;
		letter-spacing: 0.05em;
		margin-top: 2px;
	}

	/* Searching button */
	.searching-match-btn {
		position: relative;
		background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
		border: 1px solid #38bdf8;
		padding: 12px 36px;
		cursor: pointer;
		transform: skewX(-14deg);
		box-shadow: 0 6px 24px rgba(2, 132, 199, 0.5);
	}

	.searching-match-btn .btn-main-title {
		color: #ffffff;
	}

	.searching-match-btn .btn-sub-meta {
		color: #bae6fd;
	}

	.searching-spinner {
		width: 18px;
		height: 18px;
		border: 3px solid rgba(255, 255, 255, 0.3);
		border-top-color: #ffffff;
		border-radius: 50%;
		animation: spin 0.8s linear infinite;
	}

	@keyframes spin {
		to { transform: rotate(360deg); }
	}

	/* Right Readiness */
	.readiness-card {
		background: rgba(255, 255, 255, 0.95);
		border: 1px solid #cbd5e1;
		padding: 16px;
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
		clip-path: polygon(12px 0, 100% 0, 100% 100%, 0 100%, 0 12px);
	}

	.readiness-tag {
		font-family: var(--f-mono);
		font-size: 10px;
		font-weight: 900;
		color: #38bdf8;
		letter-spacing: 1px;
	}

	.readiness-title {
		font-size: 18px;
		font-weight: 900;
		font-style: italic;
		color: #0f172a;
		margin: 4px 0 12px;
	}

	.telemetry-rows {
		display: flex;
		flex-direction: column;
		gap: 12px;
		margin-bottom: 16px;
	}

	.telemetry-item {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.t-name {
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 700;
		color: #64748b;
	}

	.t-bar-wrap {
		width: 100%;
		height: 6px;
		background: #e2e8f0;
		overflow: hidden;
	}

	.t-fill {
		height: 100%;
	}

	.t-pct {
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 800;
		color: #1e293b;
		text-align: right;
	}

	.view-armory-btn {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		background: #0f172a;
		color: #ffffff;
		text-decoration: none;
		padding: 8px 14px;
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		box-sizing: border-box;
		transition: all 0.15s ease;
	}

	.view-armory-btn:hover {
		background: #1e293b;
		color: var(--rivals-gold);
	}

	/* ── MODE SELECTOR MODAL (Marvel Rivals HUD Style) ── */
	.mode-modal-backdrop {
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

	.mode-modal-card {
		position: relative;
		background: #0b111a;
		border: 1px solid #28374d;
		width: 100%;
		max-width: 860px;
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

	.modal-modes-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 16px;
	}

	.mode-card-option {
		position: relative;
		background: #111a26;
		border: 1px solid #223147;
		padding: 16px;
		text-align: left;
		cursor: pointer;
		transition: all 0.15s ease;
		display: flex;
		flex-direction: column;
		gap: 6px;
		clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%);
	}

	.mode-card-option:hover {
		border-color: #38bdf8;
		background: #162232;
		transform: translateY(-2px);
	}

	.mode-card-option.selected {
		border-color: var(--rivals-gold);
		background: #182436;
		box-shadow: 0 0 20px rgba(245, 197, 24, 0.25), inset 0 0 12px rgba(245, 197, 24, 0.08);
	}

	.mco-top-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.mode-card-badge {
		display: inline-block;
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 900;
		border: 1px solid;
		padding: 2px 8px;
		letter-spacing: 0.5px;
	}

	.mco-radio-indicator {
		width: 14px;
		height: 14px;
		border: 1.5px solid #384962;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.mode-card-option.selected .mco-radio-indicator {
		border-color: var(--rivals-gold);
	}

	.radio-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		box-shadow: 0 0 6px var(--rivals-gold);
	}

	.mode-card-title {
		font-family: var(--f-hud);
		font-size: 18px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
		margin: 2px 0 0;
		letter-spacing: 0.03em;
	}

	.mode-card-desc {
		font-size: 11px;
		color: #94a3b8;
		line-height: 1.4;
		margin: 0 0 8px;
		min-height: 32px;
	}

	.mode-card-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-top: 8px;
		border-top: 1px solid #1c2738;
		margin-top: auto;
	}

	.reward-pill {
		display: flex;
		align-items: center;
		gap: 6px;
		font-family: var(--f-mono);
		font-size: 10px;
	}

	.r-label {
		color: #64748b;
		font-weight: 700;
	}

	.r-val {
		color: var(--rivals-gold);
		font-weight: 900;
	}

	.status-pill {
		display: flex;
		align-items: center;
		gap: 6px;
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 800;
		color: #cbd5e1;
	}

	.s-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
	}

	.selected-corner-bracket {
		position: absolute;
		top: 0;
		right: 0;
		width: 14px;
		height: 14px;
		background: var(--rivals-gold);
		clip-path: polygon(100% 0, 0 0, 100% 100%);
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

	/* ── MATCH FOUND DIALOG (Marvel Rivals HUD Style) ── */
	.match-found-backdrop {
		position: fixed;
		inset: 0;
		z-index: 300;
		background: rgba(4, 7, 14, 0.92);
		backdrop-filter: blur(16px);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 24px;
	}

	.match-found-dialog {
		background: linear-gradient(180deg, #111a28 0%, #0a0f18 100%);
		border: 2px solid var(--rivals-gold);
		padding: 28px 36px;
		box-shadow: 0 0 64px rgba(245, 197, 24, 0.45), 0 24px 48px rgba(0, 0, 0, 0.8);
		max-width: 680px;
		width: 100%;
		clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
		text-align: center;
	}

	.mf-header {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 6px;
		margin-bottom: 20px;
	}

	.mf-status-badge {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		background: rgba(245, 197, 24, 0.12);
		border: 1px solid var(--rivals-gold);
		padding: 3px 12px;
		font-family: var(--f-mono);
		font-size: 11px;
		font-weight: 900;
		color: var(--rivals-gold);
		letter-spacing: 1.5px;
	}

	.mf-pulse-dot {
		width: 6px;
		height: 6px;
		background: var(--rivals-gold);
		border-radius: 50%;
		box-shadow: 0 0 8px var(--rivals-gold);
		animation: pulseDot 1s infinite alternate;
	}

	@keyframes pulseDot {
		from { opacity: 0.4; transform: scale(0.8); }
		to { opacity: 1; transform: scale(1.2); }
	}

	.mf-title {
		font-family: var(--f-hud);
		font-size: 34px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
		letter-spacing: 0.04em;
		margin: 2px 0;
	}

	.mf-timer-bar {
		width: 100%;
		height: 4px;
		background: #172334;
		overflow: hidden;
		margin-top: 4px;
	}

	.mf-timer-fill {
		height: 100%;
		background: linear-gradient(90deg, #38bdf8, var(--rivals-gold));
		transition: width 1s linear;
	}

	.mf-vs-stage {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		gap: 16px;
		align-items: center;
		background: rgba(0, 0, 0, 0.4);
		border: 1px solid #1e2c40;
		padding: 20px;
		margin-bottom: 24px;
	}

	.mf-combatant-card {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.mf-combatant-card.right {
		justify-content: flex-end;
	}

	.mf-avatar-box {
		width: 52px;
		height: 52px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: var(--f-hud);
		font-size: 24px;
		font-weight: 900;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
	}

	.mf-avatar-box.player {
		background: linear-gradient(135deg, var(--rivals-gold), #ca8a04);
		color: #000000;
	}

	.mf-avatar-box.opponent {
		background: linear-gradient(135deg, #ef4444, #991b1b);
		color: #ffffff;
	}

	.mf-info-col {
		display: flex;
		flex-direction: column;
		gap: 2px;
		text-align: left;
	}

	.mf-info-col.right-align {
		text-align: right;
	}

	.mf-tag {
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 900;
		color: #38bdf8;
		letter-spacing: 1px;
	}

	.mf-tag.red {
		color: #f87171;
	}

	.mf-cname {
		font-family: var(--f-hud);
		font-size: 20px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
		line-height: 1;
	}

	.mf-clevel {
		font-family: var(--f-mono);
		font-size: 11px;
		font-weight: 700;
		color: #94a3b8;
	}

	.mf-vs-center {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.mf-vs-diamond {
		width: 44px;
		height: 44px;
		background: #141f30;
		border: 1.5px solid var(--rivals-gold);
		transform: rotate(45deg);
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 0 16px rgba(245, 197, 24, 0.4);
	}

	.mf-vs-diamond span {
		transform: rotate(-45deg);
		font-family: var(--f-hud);
		font-size: 16px;
		font-weight: 900;
		font-style: italic;
		color: var(--rivals-gold);
	}

	.mf-actions-row {
		display: flex;
		justify-content: center;
	}

	.accept-match-btn {
		width: 100%;
		background: linear-gradient(135deg, var(--rivals-gold), #ca8a04);
		border: none;
		padding: 14px 28px;
		cursor: pointer;
		transform: skewX(-12deg);
		box-shadow: 0 6px 28px rgba(245, 197, 24, 0.5);
		transition: all 0.15s ease;
	}

	.accept-match-btn .btn-inner {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 12px;
		transform: skewX(12deg);
		font-family: var(--f-hud);
		font-size: 22px;
		font-weight: 900;
		font-style: italic;
		color: #000000;
		letter-spacing: 0.04em;
	}

	.accept-countdown-badge {
		font-family: var(--f-mono);
		font-size: 14px;
		font-weight: 900;
		background: rgba(0, 0, 0, 0.2);
		padding: 2px 8px;
	}

	.accept-match-btn:hover {
		filter: brightness(1.1);
		transform: skewX(-12deg) scale(1.02);
	}

	/* Bottom HUD Bar */
	.rivals-bottom-bar {
		position: relative;
		z-index: 30;
		padding: 8px 24px 10px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.chat-trigger-button {
		display: flex;
		align-items: center;
		background: rgba(16, 20, 29, 0.9);
		border: 1px solid #2b3548;
		text-decoration: none;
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
	}

	.esc-pill-badge {
		padding: 2px 8px;
		background: #ffffff;
		color: #000000;
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 900;
		border-radius: 2px;
	}

	.esc-back-text {
		font-family: var(--f-hud);
		font-size: 15px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}
</style>
