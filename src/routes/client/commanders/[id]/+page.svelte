<script lang="ts">
	import { onMount } from 'svelte';
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import StatusDot from '$lib/components/primitives/StatusDot.svelte';
	import HeroCharacterViewer from '$lib/components/client/HeroCharacterViewer.svelte';
	import type { ProtocolInfo } from '$lib/data/protocols';

	let { data }: { data: { protocol: ProtocolInfo; sisterProtocols: ProtocolInfo[] } } = $props();
	const protocol = $derived(data.protocol);
	const sisterProtocols = $derived(data.sisterProtocols);

	let replayKey = $state(0);
	let isSimulating = $state(true);
	let activeView = $state<'model' | 'simulation'>('model');

	const themeColors: Record<string, string> = {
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

	$effect(() => {
		if (protocol.modelUrl) {
			activeView = 'model';
		} else {
			activeView = 'simulation';
		}
	});

	function restartSim() {
		replayKey++;
		isSimulating = true;
	}

	onMount(() => {
		restartSim();
	});

	// Hex coordinates for the 7x5 tactical simulation grid
	const simHexes = [
		{ q: 0, r: 0, x: 70, y: 55 },
		{ q: 1, r: 0, x: 130, y: 55 },
		{ q: 2, r: 0, x: 190, y: 55 },
		{ q: 3, r: 0, x: 250, y: 55 },
		{ q: 4, r: 0, x: 310, y: 55 },
		{ q: 5, r: 0, x: 370, y: 55 },

		{ q: 0, r: 1, x: 40, y: 105 },
		{ q: 1, r: 1, x: 100, y: 105 },
		{ q: 2, r: 1, x: 160, y: 105 },
		{ q: 3, r: 1, x: 220, y: 105 },
		{ q: 4, r: 1, x: 280, y: 105 },
		{ q: 5, r: 1, x: 340, y: 105 },
		{ q: 6, r: 1, x: 400, y: 105 },

		{ q: 0, r: 2, x: 70, y: 155 },
		{ q: 1, r: 2, x: 130, y: 155 },
		{ q: 2, r: 2, x: 190, y: 155 },
		{ q: 3, r: 2, x: 250, y: 155 },
		{ q: 4, r: 2, x: 310, y: 155 },
		{ q: 5, r: 2, x: 370, y: 155 },

		{ q: 0, r: 3, x: 40, y: 205 },
		{ q: 1, r: 3, x: 100, y: 205 },
		{ q: 2, r: 3, x: 160, y: 205 },
		{ q: 3, r: 3, x: 220, y: 205 },
		{ q: 4, r: 3, x: 280, y: 205 },
		{ q: 5, r: 3, x: 340, y: 205 },
		{ q: 6, r: 3, x: 400, y: 205 }
	];
</script>

<div class="rivals-protocol-detail-page">
	<!-- Split Canvas Background -->
	<div class="split-canvas-bg">
		<div class="canvas-left-mint"></div>
		<div class="canvas-right-emerald">
			<div class="emerald-halftone"></div>
		</div>
		<div class="decal-speedline-1"></div>
		<div class="decal-speedline-2"></div>
	</div>

	<div class="page-content-stage">
		<PageHeader
			title="{protocol.commanderName.toUpperCase()} // {protocol.name}"
			sub="{protocol.commanderTitle} • {protocol.category.toUpperCase()} DOCTRINE"
			backHref="/client/commanders"
			backLabel="COMMANDERS"
		/>

		<div class="proto-dossier-layout">
			<!-- Left / Center Stage: Tactical Simulation & Combat Specs -->
			<div class="proto-main">
			<!-- Telemetry Status Bar -->
			<div class="proto-tag-bar">
				<div class="ptb-left">
					<span class="ptb-prefix">// COMMANDER</span>
					<span class="ptb-cat cat-{protocol.category}">{protocol.commanderName.toUpperCase()}</span>
					<span class="ptb-name">{protocol.name}</span>
				</div>
				<div class="ptb-right">
					<StatusDot status="online" pulse />
					<span class="ptb-status">DRAFT STATUS: IN-MATCH DRAFTABLE</span>
				</div>
			</div>

			<!-- Tactical Holographic Viewport (3D Model / Simulation) -->
			<div class="sim-viewport" class:has-model={activeView === 'model' && protocol.modelUrl}>
				<div class="sim-grid-bg"></div>
				<div class="sim-scanlines"></div>
				<div class="vp-reticle tl">+</div>
				<div class="vp-reticle tr">+</div>
				<div class="vp-reticle bl">+</div>
				<div class="vp-reticle br">+</div>

				{#if activeView === 'model' && protocol.modelUrl}
					<!-- 3D Interactive Commander Character Viewer -->
					<div class="commander-3d-stage">
						<HeroCharacterViewer
							modelUrl={protocol.modelUrl}
							pedestalGlowColor={themeColors[protocol.theme] || '#38bdf8'}
							commanderId={protocol.id}
							commanderCategory={protocol.category}
							commanderName={protocol.commanderName}
						/>
						<div class="model-telemetry-badge">
							<span class="mtb-dot"></span>
							<span class="mtb-text">3D NEURAL RIG // {protocol.commanderName.toUpperCase()} ACTIVE</span>
						</div>
					</div>
				{:else}
					<!-- SVG Tactical Simulation Engine -->
					{#key replayKey}
						<svg class="sim-svg" viewBox="0 0 440 260" xmlns="http://www.w3.org/2000/svg">
							<defs>
								<filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
									<feGaussianBlur stdDeviation="4" result="blur" />
									<feMerge>
										<feMergeNode in="blur" />
										<feMergeNode in="SourceGraphic" />
									</feMerge>
								</filter>
								<radialGradient id="sim-hex-glow" cx="50%" cy="50%" r="50%">
									<stop offset="0%" stop-color="var(--cyan)" stop-opacity="0.35" />
									<stop offset="100%" stop-color="transparent" stop-opacity="0" />
								</radialGradient>
							</defs>

							<!-- Base Hex Tiles -->
							{#each simHexes as hex (hex.q + '-' + hex.r)}
								<polygon
									points="{hex.x}, {hex.y - 25} {hex.x + 22}, {hex.y - 12} {hex.x + 22}, {hex.y + 12} {hex.x}, {hex.y + 25} {hex.x - 22}, {hex.y + 12} {hex.x - 22}, {hex.y - 12}"
									class="sim-base-hex"
								/>
							{/each}

							<!-- Simulation Effect Layers Based on simType -->
							{#if protocol.simType === 'movement_boost'}
								<!-- Blitz: Blue Dash Vector Trajectory -->
								<polygon points="100, 80 122, 93 122, 117 100, 130 78, 117 78, 93" class="hex-active-source" />
								<polygon points="160, 80 182, 93 182, 117 160, 130 138, 117 138, 93" class="hex-active-path p1" />
								<polygon points="220, 80 242, 93 242, 117 220, 130 198, 117 198, 93" class="hex-active-path p2" />
								<polygon points="280, 80 302, 93 302, 117 280, 130 258, 117 258, 93" class="hex-active-target" />

								<!-- Movement Vector Path Line -->
								<path d="M 100 105 L 280 105" class="anim-move-vector" stroke="var(--cyan)" stroke-width="3" stroke-dasharray="6 4" />
								<!-- Moving Ship Marker -->
								<circle cx="100" cy="105" r="9" fill="var(--cyan)" class="anim-ship-marker">
									<animate attributeName="cx" values="100; 160; 220; 280" dur="2.4s" repeatCount="indefinite" />
								</circle>
								<!-- +1 Tile Bonus Callout -->
								<g class="anim-floating-text" transform="translate(280, 75)">
									<rect x="-38" y="-12" width="76" height="20" fill="#38bdf8" rx="2" />
									<text x="0" y="2" text-anchor="middle" font-family="var(--f-hud)" font-size="11" font-weight="900" font-style="italic" fill="#04080c">+1 TILE BONUS</text>
								</g>
							{:else if protocol.simType === 'defense_shield'}
								<!-- Fortress: Golden Defensive Hex Shield -->
								<polygon points="220, 80 242, 93 242, 117 220, 130 198, 117 198, 93" class="hex-flagship" />
								<polygon points="160, 80 182, 93 182, 117 160, 130 138, 117 138, 93" class="hex-shielded s1" />
								<polygon points="280, 80 302, 93 302, 117 280, 130 258, 117 258, 93" class="hex-shielded s2" />
								<polygon points="190, 130 212, 143 212, 167 190, 180 168, 167 168, 143" class="hex-shielded s3" />
								<polygon points="250, 130 272, 143 272, 167 250, 180 228, 167 228, 143" class="hex-shielded s4" />

								<!-- Energy Barrier Ripple -->
								<circle cx="220" cy="105" r="45" fill="none" stroke="var(--amber)" stroke-width="2" class="anim-pulse-shield" />
								<text x="220" y="110" text-anchor="middle" font-family="var(--f-hud)" font-size="18" font-weight="900" fill="var(--rivals-gold)">🛡 +2</text>
							{:else if protocol.simType === 'radar_sweep'}
								<!-- Recon: 360 Sweep Arc -->
								<circle cx="220" cy="105" r="80" fill="none" stroke="rgba(62, 230, 255, 0.3)" stroke-dasharray="4 4" />
								<line x1="220" y1="105" x2="300" y2="105" stroke="var(--cyan)" stroke-width="2" class="anim-radar-line">
									<animateTransform attributeName="transform" type="rotate" from="0 220 105" to="360 220 105" dur="3s" repeatCount="indefinite" />
								</line>
								<!-- Unmasked Enemy Blip -->
								<circle cx="280" cy="155" r="7" fill="var(--red)" class="anim-blip" />
								<text x="280" y="180" text-anchor="middle" font-family="var(--f-mono)" font-size="8" fill="var(--red)">UNCLOAKED</text>
							{:else}
								<!-- Generic Tactical Doctrine Wave -->
								<circle cx="220" cy="105" r="30" fill="none" stroke="var(--cyan)" stroke-width="2" class="anim-generic-pulse" />
								<circle cx="220" cy="105" r="60" fill="none" stroke="var(--cyan)" stroke-width="1.5" stroke-opacity="0.6" class="anim-generic-pulse-2" />
								<polygon points="220, 80 242, 93 242, 117 220, 130 198, 117 198, 93" class="hex-active-source" />
								<text x="220" y="110" text-anchor="middle" font-family="var(--f-hud)" font-size="14" font-weight="900" font-style="italic" fill="#ffffff">{protocol.heroModifier}</text>
							{/if}
						</svg>
					{/key}
				{/if}

				<!-- Viewport Mode Switcher & Controls -->
				<div class="sim-ctrls">
					<div class="viewport-mode-toggle">
						{#if protocol.modelUrl}
							<button
								class="view-tab-btn"
								class:active={activeView === 'model'}
								onclick={() => (activeView = 'model')}
							>
								<span>3D IDLE MODEL</span>
							</button>
						{/if}
						<button
							class="view-tab-btn"
							class:active={activeView === 'simulation'}
							onclick={() => {
								activeView = 'simulation';
								restartSim();
							}}
						>
							<span>TACTICAL SIMULATION</span>
						</button>
					</div>

					{#if activeView === 'simulation'}
						<button class="ghost-btn sim-replay-btn" onclick={restartSim}>
							<span>↺ REPLAY SIM</span>
						</button>
					{/if}
				</div>
			</div>

			<!-- Combat Specs & Trigger Matrix -->
			<div class="proto-specs-grid">
				<!-- Activation & Rules Panel -->
				<div class="spec-panel panel clip-sm accent-cyan">
					<div class="sp-hdr">
						<span class="sp-tag">// ENGAGEMENT & TRIGGER RULES</span>
						<span class="sp-val">{protocol.timing}</span>
					</div>
					<div class="sp-body">
						<div class="rule-block">
							<span class="rb-lbl">TRIGGER CONDITION</span>
							<p class="rb-val">{protocol.trigger}</p>
						</div>
						<div class="rule-block">
							<span class="rb-lbl">DOCTRINE MECHANICAL EFFECT</span>
							<p class="rb-val hi-cyan">{protocol.effect}</p>
						</div>
					</div>
				</div>

				<!-- Modifier & Intensity Panel -->
				<div class="spec-panel panel clip-sm">
					<div class="sp-hdr">
						<span class="sp-tag">// COMBAT MODIFIER MATRIX</span>
						<span class="sp-type">{protocol.category.toUpperCase()}</span>
					</div>
					<div class="sp-body">
						<div class="matrix-row">
							<span class="mr-lbl">HERO MODIFIER</span>
							<span class="mr-val hi-green">{protocol.heroModifier}</span>
						</div>
						<div class="matrix-row">
							<span class="mr-lbl">TACTICAL INTENSITY</span>
							<div class="intensity-bar-wrap">
								<div class="intensity-bar" style="width: {protocol.intensityPct}%;"></div>
							</div>
							<span class="mr-val">{protocol.intensity}</span>
						</div>
						<div class="matrix-row">
							<span class="mr-lbl">DRAFT TIMING</span>
							<span class="mr-val">{protocol.timing}</span>
						</div>
					</div>
				</div>
			</div>

			<!-- Doctrine Lore / Field Manual Quote -->
			<div class="doctrine-quote-box panel clip-sm">
				<span class="dq-tag">// NAVAL DOCTRINE FIELD MANUAL</span>
				<p class="dq-quote">"{protocol.flavor}"</p>
			</div>
		</div>

		<!-- Right Stage: Recommended Synergies & Draft Field Manual -->
		<aside class="proto-synergies-rail">
			<div class="psr-header">
				<div class="psrh-title-wrap">
					<span class="psrh-tag">// TACTICAL SYNERGIES</span>
					<h3 class="psrh-title">RECOMMENDED HULLS</h3>
				</div>
				<span class="psrh-count">{protocol.synergies.length} UNITS</span>
			</div>

			<!-- Synergy Cards List -->
			<div class="synergy-cards-list">
				{#each protocol.synergies as syn (syn.name)}
					<div class="syn-card panel clip-sm">
						<div class="syn-card-top">
							<span class="syn-name">{syn.name}</span>
							<span class="syn-role">{syn.role}</span>
						</div>
						<p class="syn-desc">{syn.desc}</p>
					</div>
				{/each}
			</div>

			<!-- In-Match Draft Advice Box -->
			<div class="draft-strategy-box panel clip-sm accent-amber">
				<div class="dsb-hdr">
					<span class="dsb-icon">💡</span>
					<span class="dsb-title">IN-MATCH DRAFTING STRATEGY</span>
				</div>
				<p class="dsb-text">{protocol.draftTip}</p>
			</div>

			<!-- Sister Protocols in Same Category -->
			{#if sisterProtocols.length > 0}
				<div class="sister-protocols-section">
					<span class="sps-tag">OTHER {protocol.category.toUpperCase()} DOCTRINES</span>
					<div class="sps-list">
						{#each sisterProtocols as sister (sister.id)}
							<a href="/client/commanders/{sister.id}" class="sister-link ghost-btn">
								<span class="sl-name">{sister.name}</span>
								<span class="sl-mod">{sister.heroModifier} ›</span>
							</a>
						{/each}
					</div>
				</div>
			{/if}
		</aside>
	</div>
</div>
</div>

<style>
	.rivals-protocol-detail-page {
		position: relative;
		display: flex;
		flex-direction: column;
		height: 100%;
		overflow: hidden;
		background: #0c1017;
	}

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
		background: linear-gradient(135deg, #100d1c 0%, #0a0812 50%, #05040a 100%);
		background-image: radial-gradient(rgba(139, 92, 246, 0.08) 1.2px, transparent 1.2px);
		background-size: 16px 16px;
		clip-path: polygon(0 0, 68% 0, 56% 100%, 0 100%);
	}

	.canvas-right-emerald {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 40%, #2e1065 100%);
		clip-path: polygon(68% 0, 100% 0, 100% 100%, 56% 100%);
	}

	.emerald-halftone {
		position: absolute;
		inset: 0;
		background-image: radial-gradient(rgba(139, 92, 246, 0.2) 1.5px, transparent 1.5px);
		background-size: 10px 10px;
		opacity: 0.35;
	}

	.decal-speedline-1 {
		position: absolute;
		top: 96px;
		left: 40px;
		width: 18px;
		height: 40px;
		background: rgba(139, 92, 246, 0.5);
		clip-path: polygon(0 0, 100% 50%, 0 100%);
		box-shadow: 0 0 12px rgba(139, 92, 246, 0.4);
	}

	.decal-speedline-2 {
		position: absolute;
		bottom: 112px;
		left: 24px;
		width: 22px;
		height: 44px;
		background: rgba(6, 182, 212, 0.8);
		clip-path: polygon(0 100%, 100% 0, 0 0);
		box-shadow: 0 0 16px rgba(6, 182, 212, 0.5);
	}

	.page-content-stage {
		position: relative;
		z-index: 10;
		display: flex;
		flex-direction: column;
		height: 100%;
		min-height: 0;
	}

	.proto-dossier-layout {
		flex: 1;
		display: flex;
		overflow: hidden;
		min-height: 0;
	}

	/* ── Main Stage ── */
	.proto-main {
		flex: 1;
		overflow-y: auto;
		padding: 16px 24px;
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.proto-tag-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 8px 14px;
		background: #121824;
		border: 1px solid #28364a;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
	}

	.ptb-left {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.ptb-prefix {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #64748b;
		letter-spacing: 0.08em;
	}

	.ptb-cat {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		font-style: italic;
		padding: 2px 8px;
		border: 1px solid #38bdf8;
		color: #38bdf8;
		background: rgba(56, 189, 248, 0.12);
		transform: skewX(-6deg);
	}

	.ptb-name {
		font-family: var(--f-hud);
		font-size: 18px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		transform: skewX(-4deg);
	}

	.ptb-right {
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #94a3b8;
		letter-spacing: 0.06em;
	}

	/* ── Tactical Simulation / 3D Model Viewport ── */
	.sim-viewport {
		width: 100%;
		height: 380px;
		min-height: 380px;
		background:
			radial-gradient(circle at center, rgba(56, 189, 248, 0.1), transparent 70%),
			#080c14;
		border: 1px solid #28364a;
		position: relative;
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: center;
		clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
	}

	.commander-3d-stage {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		z-index: 4;
	}

	.model-telemetry-badge {
		position: absolute;
		top: 12px;
		left: 14px;
		z-index: 10;
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 3px 8px;
		background: rgba(8, 12, 18, 0.85);
		border: 1px solid #223044;
		transform: skewX(-8deg);
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
	}

	.mtb-dot {
		width: 5px;
		height: 5px;
		background: #38bdf8;
		box-shadow: 0 0 8px #38bdf8;
		clip-path: polygon(1px 0, 100% 0, 100% calc(100% - 1px), calc(100% - 1px) 100%, 0 100%, 0 1px);
	}

	.mtb-text {
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 800;
		color: #cbd5e1;
		letter-spacing: 0.5px;
	}

	.viewport-mode-toggle {
		display: flex;
		align-items: center;
		gap: 4px;
		background: rgba(8, 12, 20, 0.88);
		padding: 3px 4px;
		border: 1px solid #202d40;
		transform: skewX(-8deg);
		backdrop-filter: blur(4px);
	}

	.view-tab-btn {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
		color: #94a3b8;
		background: transparent;
		border: none;
		padding: 4px 10px;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.view-tab-btn:hover:not(.active) {
		color: #ffffff;
		background: rgba(255, 255, 255, 0.08);
	}

	.view-tab-btn.active {
		background: var(--rivals-gold);
		color: #000000;
		box-shadow: 0 0 12px rgba(245, 197, 24, 0.5);
	}

	.sim-grid-bg {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
		background-size: 20px 20px;
		pointer-events: none;
	}

	.sim-scanlines {
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			0deg,
			transparent,
			transparent 2px,
			rgba(0, 0, 0, 0.25) 2px,
			rgba(0, 0, 0, 0.25) 4px
		);
		pointer-events: none;
	}

	.vp-reticle {
		position: absolute;
		font-family: var(--f-mono);
		font-size: 11px;
		color: rgba(56, 189, 248, 0.4);
		line-height: 1;
		pointer-events: none;
	}
	.vp-reticle.tl { top: 8px; left: 10px; }
	.vp-reticle.tr { top: 8px; right: 10px; }
	.vp-reticle.bl { bottom: 8px; left: 10px; }
	.vp-reticle.br { bottom: 8px; right: 10px; }

	.sim-svg {
		width: 100%;
		height: 100%;
		max-height: 240px;
		position: relative;
		z-index: 5;
	}

	.sim-base-hex {
		fill: rgba(18, 24, 36, 0.7);
		stroke: rgba(190, 215, 240, 0.1);
		stroke-width: 1;
		transition: all 0.3s ease;
	}

	.hex-active-source {
		fill: rgba(56, 189, 248, 0.35);
		stroke: #38bdf8;
		stroke-width: 2;
		filter: drop-shadow(0 0 8px #38bdf8);
	}

	.hex-active-path {
		fill: rgba(56, 189, 248, 0.15);
		stroke: rgba(56, 189, 248, 0.5);
		stroke-width: 1.5;
	}

	.hex-active-target {
		fill: rgba(16, 185, 129, 0.35);
		stroke: #10b981;
		stroke-width: 2;
		filter: drop-shadow(0 0 8px #10b981);
	}

	.hex-flagship {
		fill: rgba(245, 197, 24, 0.4);
		stroke: var(--rivals-gold);
		stroke-width: 2;
	}

	.hex-shielded {
		fill: rgba(245, 197, 24, 0.18);
		stroke: rgba(245, 197, 24, 0.6);
		stroke-width: 1.5;
	}

	.anim-pulse-shield {
		animation: pulseShield 2s ease-out infinite;
	}

	@keyframes pulseShield {
		0% { r: 30px; opacity: 0.8; }
		100% { r: 75px; opacity: 0; }
	}

	.sim-ctrls {
		position: absolute;
		bottom: 10px;
		left: 14px;
		right: 14px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		z-index: 10;
	}

	.sim-replay-btn {
		padding: 6px 14px;
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
		background: #090d14;
		border: 1px solid var(--rivals-gold);
		color: var(--rivals-gold);
		transform: skewX(-6deg);
	}

	.sim-speed {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: #94a3b8;
		letter-spacing: 0.08em;
	}

	/* ── Specs Grid ── */
	.proto-specs-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 16px;
	}

	.spec-panel {
		background: #121824;
		border: 1px solid #28364a;
		padding: 16px;
		display: flex;
		flex-direction: column;
		gap: 12px;
		clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
	}

	.sp-hdr {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-bottom: 8px;
		border-bottom: 1px solid #28364a;
	}

	.sp-tag {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 900;
		font-style: italic;
		color: var(--rivals-gold);
		letter-spacing: 0.06em;
	}

	.sp-val, .sp-type {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #94a3b8;
		letter-spacing: 0.06em;
	}

	.sp-body {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.rule-block {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.rb-lbl {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #64748b;
		letter-spacing: 0.06em;
	}

	.rb-val {
		font-family: var(--f-mono);
		font-size: 10px;
		color: #cbd5e1;
		line-height: 1.5;
		margin: 0;
	}

	.matrix-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
	}

	.mr-lbl {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #64748b;
		letter-spacing: 0.06em;
	}

	.mr-val {
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
	}

	.intensity-bar-wrap {
		flex: 1;
		height: 6px;
		background: rgba(255, 255, 255, 0.08);
		border-radius: 1px;
		overflow: hidden;
	}

	.intensity-bar {
		height: 100%;
		background: linear-gradient(90deg, #facc15, #ca8a04);
		box-shadow: 0 0 8px rgba(245, 197, 24, 0.5);
	}

	.hi-cyan { color: #38bdf8; }
	.hi-green { color: #10b981; }

	.doctrine-quote-box {
		padding: 14px 18px;
		background: #121824;
		border: 1px solid #28364a;
		display: flex;
		flex-direction: column;
		gap: 6px;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
	}

	.dq-tag {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #64748b;
		letter-spacing: 0.08em;
	}

	.dq-quote {
		font-family: var(--f-mono);
		font-size: 11px;
		font-style: italic;
		color: #cbd5e1;
		margin: 0;
		line-height: 1.5;
	}

	/* ── Right Stage: Synergies Rail ── */
	.proto-synergies-rail {
		width: 320px;
		border-left: 1px solid #28364a;
		background: #121824;
		flex-shrink: 0;
		padding: 16px;
		overflow-y: auto;
		display: flex;
		flex-direction: column;
		gap: 14px;
	}

	.psr-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		padding-bottom: 8px;
		border-bottom: 1px solid #28364a;
	}

	.psrh-title-wrap {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.psrh-tag {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		color: #64748b;
		letter-spacing: 0.08em;
	}

	.psrh-title {
		font-family: var(--f-hud);
		font-size: 22px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		margin: 0;
		line-height: 1;
		transform: skewX(-6deg);
	}

	.psrh-count {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: var(--rivals-gold);
	}

	.synergy-cards-list {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.syn-card {
		padding: 10px 12px;
		background: #090d14;
		border: 1px solid #28364a;
		display: flex;
		flex-direction: column;
		gap: 4px;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
	}

	.syn-card-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.syn-name {
		font-family: var(--f-hud);
		font-size: 14px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		transform: skewX(-4deg);
	}

	.syn-role {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		color: #38bdf8;
		letter-spacing: 0.06em;
	}

	.syn-desc {
		font-family: var(--f-mono);
		font-size: 9px;
		color: #94a3b8;
		line-height: 1.4;
		margin: 0;
	}

	.draft-strategy-box {
		padding: 12px;
		background: rgba(245, 197, 24, 0.08);
		border: 1px solid rgba(245, 197, 24, 0.35);
		display: flex;
		flex-direction: column;
		gap: 6px;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
	}

	.dsb-hdr {
		display: flex;
		align-items: center;
		gap: 6px;
	}

	.dsb-icon { font-size: 14px; }

	.dsb-title {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 900;
		font-style: italic;
		color: var(--rivals-gold);
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.dsb-text {
		font-family: var(--f-mono);
		font-size: 9px;
		color: #cbd5e1;
		line-height: 1.5;
		margin: 0;
	}

	.sister-protocols-section {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding-top: 8px;
		border-top: 1px solid #28364a;
	}

	.sps-tag {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		color: #64748b;
		letter-spacing: 0.08em;
	}

	.sps-list {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.sister-link {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 8px 12px;
		background: #090d14;
		border: 1px solid #28364a;
		text-decoration: none;
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
		transition: all 0.14s ease;
	}

	.sister-link:hover {
		border-color: var(--rivals-gold);
		background: #182232;
	}

	.sl-name {
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
		transform: skewX(-4deg);
	}

	.sl-mod {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: var(--rivals-gold);
	}
</style>
