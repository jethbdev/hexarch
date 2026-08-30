<script lang="ts">
	import { onMount } from 'svelte';
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import StatusDot from '$lib/components/primitives/StatusDot.svelte';
	import type { ProtocolInfo } from '$lib/data/protocols';

	let { data }: { data: { protocol: ProtocolInfo; sisterProtocols: ProtocolInfo[] } } = $props();
	const protocol = $derived(data.protocol);
	const sisterProtocols = $derived(data.sisterProtocols);

	let replayKey = $state(0);
	let isSimulating = $state(true);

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

<div class="protocol-detail-page">
	<PageHeader
		title={protocol.name}
		sub="{protocol.category.toUpperCase()} DOCTRINE // TACTICAL DOSSIER"
		backHref="/client/protocols"
		backLabel="PROTOCOLS"
	/>

	<div class="proto-dossier-layout">
		<!-- Left / Center Stage: Tactical Simulation & Combat Specs -->
		<div class="proto-main">
			<!-- Telemetry Status Bar -->
			<div class="proto-tag-bar">
				<div class="ptb-left">
					<span class="ptb-prefix">// CATEGORY</span>
					<span class="ptb-cat cat-{protocol.category}">{protocol.category.toUpperCase()}</span>
					<span class="ptb-name">{protocol.name}</span>
				</div>
				<div class="ptb-right">
					<StatusDot status="online" pulse />
					<span class="ptb-status">DRAFT STATUS: IN-MATCH DRAFTABLE</span>
				</div>
			</div>

			<!-- Tactical Holographic Simulation Viewport -->
			<div class="sim-viewport">
				<div class="sim-grid-bg"></div>
				<div class="sim-scanlines"></div>
				<div class="vp-reticle tl">+</div>
				<div class="vp-reticle tr">+</div>
				<div class="vp-reticle bl">+</div>
				<div class="vp-reticle br">+</div>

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
								<rect x="-35" y="-12" width="70" height="18" fill="var(--cyan)" rx="2" />
								<text x="0" y="1" text-anchor="middle" font-family="var(--f-head)" font-size="9" font-weight="700" fill="#04080c">+1 TILE BONUS</text>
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
							<text x="220" y="110" text-anchor="middle" font-family="var(--f-display)" font-size="18" fill="var(--amber)">🛡 +2</text>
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
							<text x="220" y="110" text-anchor="middle" font-family="var(--f-head)" font-size="12" font-weight="700" fill="var(--ink)">{protocol.heroModifier}</text>
						{/if}
					</svg>
				{/key}

				<!-- Simulation Top Overlay Controls -->
				<div class="sim-ctrls">
					<button class="ghost-btn sim-replay-btn" onclick={restartSim}>
						<span>↺ REPLAY SIMULATION</span>
					</button>
					<span class="sim-speed">ACTIVE DOCTRINE SIMULATION // 60 FPS</span>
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
							<a href="/client/protocols/{sister.id}" class="sister-link ghost-btn">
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

<style>
	.protocol-detail-page {
		display: flex;
		flex-direction: column;
		height: 100%;
		overflow: hidden;
		background: var(--bg);
	}

	.proto-dossier-layout {
		flex: 1;
		display: flex;
		overflow: hidden;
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
		background: var(--panel-2);
		border: 1px solid var(--line);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.ptb-left {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.ptb-prefix {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.ptb-cat {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		padding: 2px 6px;
		border: 1px solid var(--cyan);
		color: var(--cyan);
		background: rgba(62, 230, 255, 0.1);
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	.ptb-name {
		font-family: var(--f-display);
		font-size: 16px;
		letter-spacing: 1px;
		color: var(--ink);
	}

	.ptb-right {
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	/* ── Tactical Simulation Viewport ── */
	.sim-viewport {
		width: 100%;
		height: 240px;
		background:
			radial-gradient(circle at center, rgba(62, 230, 255, 0.07), transparent 70%),
			#060a0f;
		border: 1px solid var(--line);
		position: relative;
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: center;
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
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
		color: rgba(62, 230, 255, 0.35);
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
		fill: rgba(18, 26, 36, 0.6);
		stroke: rgba(190, 215, 240, 0.08);
		stroke-width: 1;
		transition: all 0.3s ease;
	}

	.hex-active-source {
		fill: rgba(62, 230, 255, 0.35);
		stroke: var(--cyan);
		stroke-width: 2;
		filter: drop-shadow(0 0 8px var(--cyan));
	}

	.hex-active-path {
		fill: rgba(62, 230, 255, 0.15);
		stroke: rgba(62, 230, 255, 0.5);
		stroke-width: 1.5;
	}

	.hex-active-target {
		fill: rgba(62, 255, 163, 0.35);
		stroke: var(--green);
		stroke-width: 2;
		filter: drop-shadow(0 0 8px var(--green));
	}

	.hex-flagship {
		fill: rgba(255, 176, 32, 0.4);
		stroke: var(--amber);
		stroke-width: 2;
	}

	.hex-shielded {
		fill: rgba(255, 176, 32, 0.18);
		stroke: rgba(255, 176, 32, 0.6);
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
		padding: 5px 12px;
		font-size: 8.5px;
		letter-spacing: 1px;
		background: rgba(4, 8, 12, 0.8);
		border-color: var(--cyan);
		color: var(--cyan);
	}

	.sim-speed {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	/* ── Specs Grid ── */
	.proto-specs-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 16px;
	}

	.spec-panel {
		background: var(--panel);
		border: 1px solid var(--line);
		padding: 14px;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.sp-hdr {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-bottom: 6px;
		border-bottom: 1px solid var(--line);
	}

	.sp-tag {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		color: var(--cyan);
		letter-spacing: 1px;
	}

	.sp-val, .sp-type {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
	}

	.sp-body {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.rule-block {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.rb-lbl {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
	}

	.rb-val {
		font-family: var(--f-mono);
		font-size: 9px;
		color: var(--ink);
		line-height: 1.4;
		margin: 0;
	}

	.matrix-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
	}

	.mr-lbl {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
	}

	.mr-val {
		font-family: var(--f-mono);
		font-size: 9.5px;
		font-weight: 700;
	}

	.intensity-bar-wrap {
		flex: 1;
		height: 4px;
		background: rgba(255, 255, 255, 0.08);
		border-radius: 1px;
		overflow: hidden;
	}

	.intensity-bar {
		height: 100%;
		background: linear-gradient(90deg, var(--cyan), #8ff2ff);
		box-shadow: 0 0 6px var(--cyan);
	}

	.hi-cyan { color: var(--cyan); }
	.hi-green { color: var(--green); }

	.doctrine-quote-box {
		padding: 12px 16px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.dq-tag {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.dq-quote {
		font-family: var(--f-mono);
		font-size: 9.5px;
		font-style: italic;
		color: var(--silver);
		margin: 0;
	}

	/* ── Right Stage: Synergies Rail ── */
	.proto-synergies-rail {
		width: 320px;
		border-left: 1px solid var(--line);
		background: var(--panel);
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
		border-bottom: 1px solid var(--line);
	}

	.psrh-title-wrap {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.psrh-tag {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		color: var(--cyan);
		letter-spacing: 1px;
	}

	.psrh-title {
		font-family: var(--f-display);
		font-size: 20px;
		letter-spacing: 1.5px;
		color: var(--ink);
		margin: 0;
		line-height: 1;
	}

	.psrh-count {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.synergy-cards-list {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.syn-card {
		padding: 10px 12px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.syn-card-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.syn-name {
		font-family: var(--f-head);
		font-size: 11.5px;
		font-weight: 700;
		color: var(--ink);
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}

	.syn-role {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--cyan);
		letter-spacing: 0.5px;
	}

	.syn-desc {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		line-height: 1.35;
		margin: 0;
	}

	.draft-strategy-box {
		padding: 12px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.dsb-hdr {
		display: flex;
		align-items: center;
		gap: 6px;
	}

	.dsb-icon { font-size: 12px; }

	.dsb-title {
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		color: var(--amber);
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}

	.dsb-text {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		line-height: 1.4;
		margin: 0;
	}

	.sister-protocols-section {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding-top: 8px;
		border-top: 1px solid var(--line);
	}

	.sps-tag {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.sps-list {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.sister-link {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 7px 10px;
		font-size: 9px;
		text-decoration: none;
	}

	.sl-name {
		font-family: var(--f-head);
		font-weight: 700;
		color: var(--ink);
	}

	.sl-mod {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--cyan);
	}
</style>
