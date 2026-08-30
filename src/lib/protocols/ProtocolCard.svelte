<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		theme?: string;
		protocolId?: string;
		cardId?: string;
		typePill?: string;
		rarity?: number;
		authDots?: number;
		name?: string;
		role?: string;
		flavor?: string;
		stats?: Array<{ val: string; lbl: string }>;
		effects?: Array<{ label: string; value?: string; chips?: string[] }>;
		intensityLabel?: string;
		intensityPct?: number;
		footerLeft?: string;
		scopeBadge?: string;
		icon?: Snippet;
		silhouette?: Snippet;
	}

	let {
		theme = 't-blue',
		protocolId = 'PROT-01',
		cardId = 'HNT-PROT-01',
		typePill = 'Mobility',
		rarity = 1,
		authDots = 2,
		name = 'Protocol',
		role = '',
		flavor = '',
		stats = [],
		effects = [],
		intensityLabel = '',
		intensityPct = 0,
		footerLeft = '',
		scopeBadge = '',
		icon,
		silhouette
	}: Props = $props();

	const cleanCardNum = $derived(cardId.replace(/^[A-Z]+-PROT-0?/, ''));

	// Extract hero stat (first stat or key stat)
	const heroStat = $derived(stats[0] ?? null);
	const secondaryStats = $derived(stats.slice(1));
</script>

<div class="proto-card {theme}">
	<!-- Background layers -->
	<div class="card-bg"></div>
	<div class="card-grid-pattern"></div>
	<div class="card-scanlines"></div>
	<div class="foil-sheen"></div>

	<!-- Holographic Visual Header Viewport -->
	<div class="holo-viewport">
		<div class="holo-grid"></div>
		<div class="holo-scanline"></div>
		
		<!-- Top Bar within Viewport -->
		<div class="holo-topbar">
			<span class="type-pill">{typePill}</span>
			<div class="holo-serial">
				<span class="doc-code">DOC // 0{cleanCardNum}</span>
				<div class="rarity-stars">
					{#each Array(3) as _, i (i)}
						<span class="star" class:active={i < rarity}>★</span>
					{/each}
				</div>
			</div>
		</div>

		<!-- Hologram Center Art -->
		<div class="holo-art-container">
			{#if silhouette}
				<div class="holo-silhouette">
					{@render silhouette()}
				</div>
			{/if}
			{#if icon}
				<div class="holo-icon-badge">
					{@render icon()}
				</div>
			{/if}
		</div>

		<!-- Reticle Corner Accents -->
		<div class="reticle-tl"></div>
		<div class="reticle-tr"></div>
		<div class="reticle-bl"></div>
		<div class="reticle-br"></div>
	</div>

	<!-- Main Content Body -->
	<div class="card-body">
		<!-- Identity Row: Bebas Neue Title + Role Subtitle -->
		<div class="identity-block">
			<h3 class="card-title">{name}</h3>
			{#if role}
				<div class="card-role">{role}</div>
			{/if}
		</div>

		<!-- Hero Modifier Banner (Immediate visual readout of what this card gives) -->
		{#if heroStat}
			<div class="hero-modifier-banner">
				<div class="hm-val">{heroStat.val}</div>
				<div class="hm-lbl">{heroStat.lbl.toUpperCase()}</div>
			</div>
		{/if}

		<!-- Directives & Rules Section -->
		<div class="directives-section">
			{#each effects as effect (effect.label)}
				<div class="directive-row">
					<div class="directive-header">
						<span class="directive-tag">{effect.label}</span>
						<span class="directive-line"></span>
					</div>
					{#if effect.chips}
						<div class="unit-chips-wrap">
							{#each effect.chips as chip (chip)}
								<span class="unit-chip">{chip}</span>
							{/each}
						</div>
					{:else if effect.value}
						<div class="directive-text">{@html effect.value}</div>
					{/if}
				</div>
			{/each}
		</div>

		<!-- Telemetry Chips Row (Secondary Stats) -->
		{#if secondaryStats.length > 0}
			<div class="telemetry-chips-row">
				{#each secondaryStats as stat (stat.lbl + stat.val)}
					<div class="t-chip">
						<span class="t-val">{stat.val}</span>
						<span class="t-lbl">{stat.lbl}</span>
					</div>
				{/each}
			</div>
		{/if}

		<!-- Footer Security & Scope Bar -->
		<div class="card-footer">
			<div class="footer-condition">
				<span class="cond-dot"></span>
				<span class="cond-text">{footerLeft || 'ACTIVE'}</span>
			</div>
			<div class="scope-pill">{scopeBadge || 'GLOBAL'}</div>
		</div>
	</div>
</div>

<style>
	/* ── CARD SHELL ── */
	.proto-card {
		--c: var(--cyan);
		--c-dim: #22c7e0;
		--c-glow: rgba(62, 230, 255, 0.25);
		--c-border: rgba(62, 230, 255, 0.25);
		--c-bg: rgba(62, 230, 255, 0.06);

		position: relative;
		width: 100%;
		height: 480px;
		min-height: 480px;
		max-height: 480px;
		display: flex;
		flex-direction: column;
		background: var(--panel);
		border: 1px solid var(--line);
		clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
		box-shadow:
			0 12px 28px -12px rgba(0, 0, 0, 0.7),
			inset 0 1px 0 rgba(255, 255, 255, 0.03);
		transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.2s ease, border-color 0.2s ease;
		cursor: pointer;
		overflow: hidden;
		user-select: none;
		box-sizing: border-box;
	}


	/* Corner Bracket decorations */
	.proto-card::after {
		content: '';
		position: absolute;
		inset: 6px;
		pointer-events: none;
		opacity: 0.45;
		background:
			linear-gradient(var(--line-strong), var(--line-strong)) top right / 10px 1px no-repeat,
			linear-gradient(var(--line-strong), var(--line-strong)) top right / 1px 10px no-repeat,
			linear-gradient(var(--line-strong), var(--line-strong)) bottom left / 10px 1px no-repeat,
			linear-gradient(var(--line-strong), var(--line-strong)) bottom left / 1px 10px no-repeat;
		z-index: 8;
	}

	.proto-card:hover {
		transform: translateY(-5px);
		border-color: var(--line-strong);
		box-shadow:
			0 20px 45px -12px rgba(0, 0, 0, 0.9),
			0 0 18px rgba(255, 255, 255, 0.06),
			inset 0 1px 0 rgba(255, 255, 255, 0.08);
	}

	.proto-card:hover .foil-sheen {
		opacity: 1;
	}

	.proto-card:hover .holo-scanline {
		animation-duration: 2s;
	}


	/* ── BACKGROUND LAYERS ── */
	.card-bg {
		position: absolute;
		inset: 0;
		background: linear-gradient(160deg, #101518 0%, #0c1013 50%, #07090b 100%);
		z-index: 1;
	}

	.card-grid-pattern {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.018) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.018) 1px, transparent 1px);
		background-size: 18px 18px;
		opacity: 0.4;
		z-index: 2;
		pointer-events: none;
	}

	.card-scanlines {
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			0deg,
			transparent,
			transparent 3px,
			rgba(0, 0, 0, 0.12) 3px,
			rgba(0, 0, 0, 0.12) 4px
		);
		z-index: 2;
		pointer-events: none;
	}


	.foil-sheen {
		position: absolute;
		inset: 0;
		opacity: 0;
		background: linear-gradient(
			115deg,
			transparent 30%,
			rgba(255, 255, 255, 0.06) 45%,
			rgba(255, 255, 255, 0.14) 50%,
			rgba(255, 255, 255, 0.06) 55%,
			transparent 70%
		);
		transition: opacity 0.3s ease;
		pointer-events: none;
		z-index: 9;
	}

	/* ── HOLOGRAPHIC VIEWPORT ── */
	.holo-viewport {
		position: relative;
		z-index: 5;
		height: 120px;
		background: radial-gradient(ellipse at 50% 60%, var(--c-bg) 0%, rgba(6, 10, 14, 0.95) 75%);
		border-bottom: 1px solid var(--line-strong);
		padding: 8px 10px;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		overflow: hidden;
	}

	.holo-grid {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(60deg, transparent 0 20px, var(--c-bg) 20px 21px),
			linear-gradient(-60deg, transparent 0 20px, var(--c-bg) 20px 21px);
		opacity: 0.35;
		pointer-events: none;
	}

	.holo-scanline {
		position: absolute;
		left: 0;
		right: 0;
		height: 20px;
		top: -20px;
		background: linear-gradient(180deg, transparent, var(--c-glow), transparent);
		animation: holoScan 4s linear infinite;
		pointer-events: none;
		opacity: 0.5;
	}

	@keyframes holoScan {
		0% { top: -20px; }
		100% { top: 100%; }
	}

	.holo-topbar {
		position: relative;
		z-index: 6;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.type-pill {
		font-family: var(--f-head);
		font-size: 8.5px;
		font-weight: 700;
		letter-spacing: 1.2px;
		text-transform: uppercase;
		padding: 3px 8px;
		background: rgba(0, 0, 0, 0.6);
		border: 1px solid var(--c-border);
		color: var(--c);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
		text-shadow: 0 0 8px var(--c);
	}

	.holo-serial {
		display: flex;
		align-items: center;
		gap: 6px;
		background: rgba(0, 0, 0, 0.5);
		padding: 2px 6px;
		border: 1px solid var(--line);
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	.doc-code {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		letter-spacing: 1px;
		color: var(--ink-dim);
	}

	.rarity-stars {
		display: flex;
		gap: 1px;
	}

	.star {
		font-size: 9px;
		line-height: 1;
		color: var(--ink-faint);
		opacity: 0.4;
	}

	.star.active {
		color: var(--c);
		opacity: 1;
		text-shadow: 0 0 6px var(--c);
	}

	/* Hologram Art Centerpiece */
	.holo-art-container {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;
		z-index: 4;
	}

	.holo-silhouette {
		position: absolute;
		width: 130px;
		height: 60px;
		opacity: 0.28;
		filter: drop-shadow(0 0 10px var(--c));
		transition: opacity 0.2s ease, transform 0.2s ease;
	}

	:global(.holo-silhouette svg) {
		width: 100%;
		height: 100%;
	}

	.proto-card:hover .holo-silhouette {
		opacity: 0.45;
		transform: scale(1.05);
	}

	.holo-icon-badge {
		position: relative;
		z-index: 6;
		width: 46px;
		height: 46px;
		display: grid;
		place-items: center;
		background: rgba(0, 0, 0, 0.4);
		border: 1px solid var(--c-border);
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
		box-shadow:
			0 0 20px var(--c-glow),
			inset 0 0 12px var(--c-bg);
	}

	:global(.holo-icon-badge svg) {
		width: 26px;
		height: 26px;
		filter: drop-shadow(0 0 8px var(--c));
	}

	/* Reticle Corner Marks */
	.reticle-tl, .reticle-tr, .reticle-bl, .reticle-br {
		position: absolute;
		width: 6px;
		height: 6px;
		border-color: var(--c);
		opacity: 0.6;
		pointer-events: none;
	}
	.reticle-tl { top: 4px; left: 4px; border-top: 1px solid; border-left: 1px solid; }
	.reticle-tr { top: 4px; right: 4px; border-top: 1px solid; border-right: 1px solid; }
	.reticle-bl { bottom: 4px; left: 4px; border-bottom: 1px solid; border-left: 1px solid; }
	.reticle-br { bottom: 4px; right: 4px; border-bottom: 1px solid; border-right: 1px solid; }

	/* ── MAIN CONTENT BODY ── */
	.card-body {
		position: relative;
		z-index: 6;
		padding: 12px 14px 10px;
		display: flex;
		flex-direction: column;
		gap: 8px;
		flex: 1;
		min-height: 0;
		box-sizing: border-box;
	}

	.identity-block {
		display: flex;
		flex-direction: column;
		gap: 2px;
		flex-shrink: 0;
	}

	.card-title {
		font-family: var(--f-display);
		font-size: 24px;
		letter-spacing: 1.5px;
		color: var(--ink);
		line-height: 0.95;
		margin: 0;
		text-transform: uppercase;
		text-shadow: 0 0 18px rgba(255, 255, 255, 0.15);
	}

	.card-role {
		font-family: var(--f-head);
		font-size: 9.5px;
		font-weight: 700;
		letter-spacing: 1px;
		color: var(--c);
		text-transform: uppercase;
	}

	/* ── HERO MODIFIER BANNER ── */
	.hero-modifier-banner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 6px 10px;
		background: linear-gradient(90deg, var(--c-bg) 0%, rgba(0, 0, 0, 0.3) 100%);
		border: 1px solid var(--c-border);
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
		box-shadow: inset 0 0 10px var(--c-bg);
		flex-shrink: 0;
	}

	.hm-val {
		font-family: var(--f-display);
		font-size: 18px;
		letter-spacing: 1.5px;
		color: var(--c);
		line-height: 1;
		text-shadow: 0 0 10px var(--c);
	}

	.hm-lbl {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		letter-spacing: 1px;
		color: var(--ink);
	}

	/* ── DIRECTIVES & RULES SECTION ── */
	.directives-section {
		display: flex;
		flex-direction: column;
		gap: 6px;
		flex: 1;
		min-height: 0;
		overflow: hidden;
	}


	.directive-row {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.directive-header {
		display: flex;
		align-items: center;
		gap: 6px;
	}

	.directive-tag {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		letter-spacing: 1.2px;
		color: var(--c);
		text-transform: uppercase;
	}

	.directive-line {
		flex: 1;
		height: 1px;
		background: linear-gradient(90deg, var(--c-border), transparent);
	}

	.directive-text {
		font-family: var(--f-mono);
		font-size: 9px;
		line-height: 1.45;
		color: var(--ink-dim);
		padding-left: 2px;
	}

	:global(.directive-text strong) {
		color: var(--ink);
		font-weight: 600;
	}

	:global(.hi) {
		color: var(--c);
		font-weight: 700;
		text-shadow: 0 0 8px var(--c-glow);
	}

	.unit-chips-wrap {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
		margin-top: 2px;
	}

	.unit-chip {
		font-family: var(--f-mono);
		font-size: 8px;
		padding: 2px 6px;
		background: var(--panel-2);
		border: 1px solid var(--line-strong);
		color: var(--ink);
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	/* ── TELEMETRY CHIPS ROW ── */
	.telemetry-chips-row {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 4px;
		margin-top: auto;
		padding-top: 4px;
		flex-shrink: 0;
	}

	.t-chip {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 3px 2px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
		text-align: center;
	}

	.t-val {
		font-family: var(--f-head);
		font-size: 10.5px;
		font-weight: 700;
		color: var(--ink);
		line-height: 1;
	}

	.t-lbl {
		font-family: var(--f-mono);
		font-size: 6.5px;
		letter-spacing: 0.5px;
		color: var(--ink-dim);
		text-transform: uppercase;
		margin-top: 1px;
	}

	/* ── FOOTER ── */
	.card-footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-top: 6px;
		border-top: 1px solid var(--line);
		margin-top: auto;
		flex-shrink: 0;
	}


	.footer-condition {
		display: flex;
		align-items: center;
		gap: 5px;
	}

	.cond-dot {
		width: 4px;
		height: 4px;
		background: var(--c);
		box-shadow: 0 0 6px var(--c);
		clip-path: polygon(1px 0, 100% 0, 100% calc(100% - 1px), calc(100% - 1px) 100%, 0 100%, 0 1px);
	}

	.cond-text {
		font-family: var(--f-mono);
		font-size: 7.5px;
		letter-spacing: 0.8px;
		color: var(--ink-dim);
		text-transform: uppercase;
	}

	.scope-pill {
		font-family: var(--f-head);
		font-size: 7.5px;
		font-weight: 700;
		letter-spacing: 0.8px;
		text-transform: uppercase;
		padding: 1px 6px;
		background: var(--panel-2);
		border: 1px solid var(--c-border);
		color: var(--c);
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	/* ── COLOR THEMES ── */
	:global(.proto-card.t-blue),
	:global(.proto-card.t-cyan) {
		--c: var(--cyan);
		--c-dim: #22c7e0;
		--c-glow: rgba(62, 230, 255, 0.4);
		--c-border: rgba(62, 230, 255, 0.4);
		--c-bg: rgba(62, 230, 255, 0.12);
	}
	:global(.proto-card.t-red) {
		--c: var(--red);
		--c-dim: #d93846;
		--c-glow: rgba(255, 70, 85, 0.4);
		--c-border: rgba(255, 70, 85, 0.4);
		--c-bg: rgba(255, 70, 85, 0.12);
	}
	:global(.proto-card.t-gold),
	:global(.proto-card.t-amber) {
		--c: var(--amber);
		--c-dim: #d4931a;
		--c-glow: rgba(255, 176, 32, 0.4);
		--c-border: rgba(255, 176, 32, 0.4);
		--c-bg: rgba(255, 176, 32, 0.12);
	}
	:global(.proto-card.t-green) {
		--c: var(--green);
		--c-dim: #2ed687;
		--c-glow: rgba(62, 255, 163, 0.4);
		--c-border: rgba(62, 255, 163, 0.4);
		--c-bg: rgba(62, 255, 163, 0.12);
	}
	:global(.proto-card.t-purple) {
		--c: var(--purple);
		--c-dim: #934ce0;
		--c-glow: rgba(176, 107, 255, 0.4);
		--c-border: rgba(176, 107, 255, 0.4);
		--c-bg: rgba(176, 107, 255, 0.12);
	}
	:global(.proto-card.t-orange) {
		--c: #ff7820;
		--c-dim: #d96214;
		--c-glow: rgba(255, 120, 32, 0.4);
		--c-border: rgba(255, 120, 32, 0.4);
		--c-bg: rgba(255, 120, 32, 0.12);
	}
	:global(.proto-card.t-rose) {
		--c: #ff4b82;
		--c-dim: #d43767;
		--c-glow: rgba(255, 75, 130, 0.4);
		--c-border: rgba(255, 75, 130, 0.4);
		--c-bg: rgba(255, 75, 130, 0.12);
	}
	:global(.proto-card.t-teal) {
		--c: #20e8d0;
		--c-dim: #18bfa9;
		--c-glow: rgba(32, 232, 208, 0.4);
		--c-border: rgba(32, 232, 208, 0.4);
		--c-bg: rgba(32, 232, 208, 0.12);
	}
</style>

