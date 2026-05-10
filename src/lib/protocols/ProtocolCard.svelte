<script lang="ts">
	import type { Snippet } from 'svelte';

	// ProtocolCard.svelte — reusable base component for all protocol cards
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
		effects?: Array<{ label: string; value: string; chips?: string[] }>;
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

	const TOTAL_PIPS = 3;
	const TOTAL_DOTS = 3;
</script>

<div class="proto-card {theme}">
	<!-- Background layers -->
	<div class="card-bg"></div>
	<div class="card-bg-hex"></div>
	<div class="card-scanlines"></div>
	<div class="card-vignette"></div>
	<div class="card-top-glow"></div>
	<div class="card-bottom-fade"></div>
	<div class="foil-sheen"></div>
	<div class="card-edge-top"></div>
	<div class="card-edge-left"></div>
	<div class="corner corner-tl"></div>
	<div class="corner corner-tr"></div>
	<div class="corner corner-bl"></div>
	<div class="corner corner-br"></div>

	<!-- Silhouette slot (bottom-right watermark) -->
	<div class="card-silhouette">
		{@render silhouette?.()}
	</div>

	<!-- Main content -->
	<div class="card-inner">
		<!-- Classified stripe -->
		<!-- <div class="classified-stripe">
			<span class="cs-block">{protocolId}</span>COMMAND AUTHORIZATION
			<div class="cs-dots">
				{#each Array(TOTAL_DOTS) as _, i (i)}
					<div class="cs-dot" class:active={i < authDots}></div>
				{/each}
			</div>
		</div> -->

		<!-- Header row -->
		<div class="card-header">
			<span class="type-pill">{typePill}</span>
			<div class="card-id-cluster">
				<span class="card-id">{cardId}</span>
				<div class="rarity-pips">
					{#each Array(TOTAL_PIPS) as _, i (i)}
						<div class="rarity-pip" class:on={i < rarity}></div>
					{/each}
				</div>
			</div>
		</div>

		<!-- Identity: icon + title block -->
		<div class="card-identity">
			<div class="card-icon-wrap">
				{@render icon?.()}
			</div>
			<div class="card-title-block">
				<div class="card-name">{name}</div>
				<div class="card-role">{role}</div>
				<div class="card-flavor">"{flavor}"</div>
			</div>
		</div>

		<!-- Stats bar -->
		<div class="stats-bar">
			{#each stats as stat (stat.lbl + stat.val)}
				<div class="stat-block">
					<div class="stat-val">{stat.val}</div>
					<div class="stat-lbl">{stat.lbl}</div>
				</div>
			{/each}
		</div>

		<div class="card-divider"></div>

		<!-- Effect block -->
		<div class="card-effect">
			{#each effects as effect (effect.label)}
				<div class="effect-row">
					<span class="effect-label">{effect.label}</span>
					{#if effect.chips}
						<div>
							<div class="applies-chips">
								{#each effect.chips as chip (chip)}
									<span class="chip">{chip}</span>
								{/each}
							</div>
						</div>
					{:else}
						<span class="effect-value">{@html effect.value}</span>
					{/if}
				</div>
			{/each}

			{#if intensityLabel}
				<div class="effect-bar-wrap">
					<div class="bar-header">
						<span>Intensity</span><span>{intensityLabel}</span>
					</div>
					<div class="bar-track">
						<div class="bar-fill" style="width:{intensityPct}%"></div>
					</div>
				</div>
			{/if}
		</div>

		<!-- Footer -->
		<div class="card-footer">
			<span class="footer-left">{footerLeft}</span>
			<div class="footer-dot"></div>
			<span class="scope-badge">{scopeBadge}</span>
		</div>
	</div>
</div>

<style>
	@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Share+Tech+Mono&family=Exo+2:wght@300;400;600;700;900&display=swap');

	:global(:root) {
		--bg-deep: #020912;
		--text: #e8f4ff;
		--text-muted: #6a9ab8;
		--text-dim: #3a6a88;
		--font-ui: 'Exo 2', sans-serif;
		--font-mono: 'Share Tech Mono', monospace;
		--font-title: 'Rajdhani', sans-serif;
	}

	/* ── CARD SHELL ── */
	.proto-card {
		--c: #3b82f6;
		--c-dim: #2563eb;
		--c-glow: rgba(59, 130, 246, 0.18);
		--c-border: rgba(59, 130, 246, 0.24);
		--c-bg: rgba(59, 130, 246, 0.05);
		position: relative;
		width: 100%;
		aspect-ratio: 5 / 7.6;
		min-height: 0;
		border-radius: 6px;
		overflow: hidden;
		cursor: pointer;
		transition:
			transform 0.22s cubic-bezier(0.22, 0.68, 0, 1.2),
			box-shadow 0.22s ease;
		box-shadow:
			0 0 0 1px var(--c-border),
			0 8px 32px rgba(0, 0, 0, 0.75),
			0 0 28px var(--c-glow),
			inset 0 1px 0 rgba(255, 255, 255, 0.04);
	}
	.proto-card:hover {
		transform: translateY(-6px) scale(1.018);
		box-shadow:
			0 0 0 1px var(--c-border),
			0 20px 60px rgba(0, 0, 0, 0.85),
			0 0 50px var(--c-glow),
			inset 0 1px 0 rgba(255, 255, 255, 0.06);
	}
	.proto-card:hover :global(.foil-sheen) {
		opacity: 1;
	}
	.proto-card:hover :global(.card-silhouette) {
		opacity: 0.22;
	}

	/* ── BACKGROUND LAYERS ── */
	.card-bg {
		position: absolute;
		inset: 0;
		background: linear-gradient(160deg, #0c2035 0%, #060f1d 55%, #030a14 100%);
	}
	.card-bg-hex {
		position: absolute;
		inset: 0;
		opacity: 0.055;
		background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='37'%3E%3Cpolygon points='16,1 31,9 31,27 16,35 1,27 1,9' fill='none' stroke='%233b82f6' stroke-width='0.6'/%3E%3C/svg%3E");
		background-size: 32px 37px;
	}
	.card-scanlines {
		position: absolute;
		inset: 0;
		pointer-events: none;
		background: repeating-linear-gradient(
			0deg,
			transparent,
			transparent 3px,
			rgba(0, 0, 0, 0.07) 3px,
			rgba(0, 0, 0, 0.07) 4px
		);
		z-index: 1;
	}
	.card-vignette {
		position: absolute;
		inset: 0;
		pointer-events: none;
		background: radial-gradient(
			ellipse 85% 85% at 50% 50%,
			transparent 40%,
			rgba(0, 0, 0, 0.55) 100%
		);
		z-index: 2;
	}
	.card-top-glow {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 90px;
		pointer-events: none;
		background: linear-gradient(180deg, var(--c-bg), transparent);
		z-index: 2;
	}
	.card-bottom-fade {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 60px;
		pointer-events: none;
		background: linear-gradient(0deg, rgba(2, 6, 18, 0.6), transparent);
		z-index: 2;
	}
	.foil-sheen {
		position: absolute;
		inset: 0;
		pointer-events: none;
		opacity: 0;
		background: linear-gradient(
			115deg,
			transparent 20%,
			rgba(255, 255, 255, 0.025) 40%,
			rgba(255, 255, 255, 0.05) 50%,
			rgba(255, 255, 255, 0.025) 60%,
			transparent 80%
		);
		transition: opacity 0.3s;
		z-index: 3;
	}
	.card-edge-top {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		pointer-events: none;
		background: linear-gradient(90deg, transparent 5%, var(--c) 50%, transparent 95%);
		opacity: 0.7;
		z-index: 5;
	}
	.card-edge-left {
		position: absolute;
		top: 12%;
		bottom: 12%;
		left: 0;
		width: 2px;
		pointer-events: none;
		background: linear-gradient(180deg, transparent, var(--c), transparent);
		box-shadow: 0 0 8px var(--c);
		opacity: 0.8;
		z-index: 5;
	}
	.corner {
		position: absolute;
		width: 14px;
		height: 14px;
		z-index: 5;
		pointer-events: none;
		opacity: 0.6;
	}
	.corner-tl {
		top: 7px;
		left: 7px;
		border-top: 1px solid var(--c);
		border-left: 1px solid var(--c);
	}
	.corner-tr {
		top: 7px;
		right: 7px;
		border-top: 1px solid var(--c);
		border-right: 1px solid var(--c);
	}
	.corner-bl {
		bottom: 7px;
		left: 7px;
		border-bottom: 1px solid var(--c);
		border-left: 1px solid var(--c);
	}
	.corner-br {
		bottom: 7px;
		right: 7px;
		border-bottom: 1px solid var(--c);
		border-right: 1px solid var(--c);
	}

	/* ── SILHOUETTE ── */
	.card-silhouette {
		position: absolute;
		bottom: 28px;
		right: 8px;
		width: 90px;
		height: 60px;
		pointer-events: none;
		z-index: 3;
		opacity: 0.13;
		filter: drop-shadow(0 0 6px var(--c));
		transition: opacity 0.22s ease;
	}
	:global(.card-silhouette svg) {
		width: 100%;
		height: 100%;
	}

	/* ── CARD INNER ── */
	.card-inner {
		position: absolute;
		inset: 0;
		z-index: 4;
		display: flex;
		flex-direction: column;
		padding: 10px 11px 10px;
		overflow: hidden;
	}

	/* ── CLASSIFIED STRIPE ── */
	.classified-stripe {
		display: flex;
		align-items: center;
		gap: 0;
		margin-bottom: 10px;
		font-family: var(--font-mono);
		font-size: 7px;
		letter-spacing: 0.22em;
		color: var(--text-dim);
		text-transform: uppercase;
		border-bottom: 1px solid rgba(255, 255, 255, 0.04);
		padding-bottom: 8px;
	}
	.cs-block {
		padding: 1px 5px;
		background: var(--c-bg);
		border: 1px solid var(--c-border);
		border-radius: 2px;
		color: var(--c);
		margin-right: 8px;
		letter-spacing: 0.14em;
	}
	.cs-dots {
		display: flex;
		gap: 3px;
		margin-left: auto;
	}
	.cs-dot {
		width: 3px;
		height: 3px;
		border-radius: 50%;
		background: var(--text-dim);
	}
	.cs-dot.active {
		background: var(--c);
		box-shadow: 0 0 4px var(--c);
	}

	/* ── HEADER ROW ── */
	.card-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 10px;
	}
	.type-pill {
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		padding: 2px 8px;
		border-radius: 2px;
		border: 1px solid var(--c-border);
		background: var(--c-bg);
		color: var(--c);
	}
	.card-id-cluster {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 3px;
	}
	.card-id {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		letter-spacing: 0.12em;
	}
	.rarity-pips {
		display: flex;
		gap: 3px;
	}
	.rarity-pip {
		width: 5px;
		height: 5px;
		border-radius: 50%;
		border: 1px solid var(--c-border);
		background: var(--c-bg);
	}
	.rarity-pip.on {
		background: var(--c);
		box-shadow: 0 0 5px var(--c);
		border-color: var(--c);
	}

	/* ── IDENTITY ── */
	.card-identity {
		display: flex;
		align-items: flex-start;
		gap: 12px;
		margin-bottom: 10px;
	}
	.card-icon-wrap {
		flex-shrink: 0;
		width: 40px;
		height: 40px;
		border-radius: 4px;
		background: var(--c-bg);
		border: 1px solid var(--c-border);
		display: grid;
		place-items: center;
		box-shadow:
			0 0 18px var(--c-glow),
			inset 0 0 10px var(--c-bg),
			inset 0 1px 0 rgba(255, 255, 255, 0.04);
		position: relative;
		overflow: hidden;
	}
	.card-icon-wrap::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, var(--c), transparent);
		opacity: 0.6;
	}
	:global(.card-icon-wrap svg) {
		width: 22px;
		height: 22px;
	}
	.card-title-block {
		flex: 1;
		min-width: 0;
		padding-top: 2px;
	}
	.card-name {
		font-family: var(--font-title);
		font-size: 13px;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		line-height: 1.1;
		text-shadow: 0 0 20px var(--c-glow);
		color: var(--text);
	}
	.card-role {
		font-family: var(--font-mono);
		font-size: 7px;
		letter-spacing: 0.14em;
		color: var(--c);
		text-transform: uppercase;
		margin-top: 3px;
		text-shadow: 0 0 10px var(--c-glow);
	}
	.card-flavor {
		font-family: var(--font-mono);
		font-size: 7px;
		letter-spacing: 0.04em;
		color: var(--text-dim);
		margin-top: 4px;
		font-style: italic;
		line-height: 1.4;
	}

	/* ── STATS BAR ── */
	.stats-bar {
		display: flex;
		gap: 5px;
		margin-bottom: 10px;
	}
	.stat-block {
		flex: 1;
		background: rgba(0, 0, 0, 0.28);
		border: 1px solid rgba(255, 255, 255, 0.05);
		border-radius: 3px;
		padding: 5px 4px;
		text-align: center;
		position: relative;
		overflow: hidden;
	}
	.stat-block::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, var(--c-border), transparent);
	}
	.stat-val {
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 700;
		color: var(--c);
		line-height: 1;
		text-shadow: 0 0 10px var(--c-glow);
	}
	.stat-lbl {
		font-family: var(--font-mono);
		font-size: 7px;
		letter-spacing: 0.14em;
		color: var(--text-dim);
		text-transform: uppercase;
		margin-top: 2px;
	}

	/* ── DIVIDER ── */
	.card-divider {
		height: 1px;
		margin-bottom: 9px;
		flex-shrink: 0;
		background: linear-gradient(
			90deg,
			transparent,
			var(--c-border) 40%,
			var(--c-border) 60%,
			transparent
		);
		position: relative;
	}
	.card-divider::before {
		content: '';
		position: absolute;
		left: 50%;
		top: -2.5px;
		transform: translateX(-50%);
		width: 5px;
		height: 5px;
		border-radius: 50%;
		background: var(--c);
		box-shadow: 0 0 6px var(--c);
		opacity: 0.8;
	}

	/* ── EFFECT BLOCK ── */
	.card-effect {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 7px;
		overflow: hidden;
	}
	.effect-row {
		display: flex;
		gap: 7px;
		align-items: flex-start;
	}
	.effect-label {
		font-family: var(--font-mono);
		font-size: 7.5px;
		letter-spacing: 0.14em;
		color: var(--text-dim);
		text-transform: uppercase;
		flex-shrink: 0;
		padding-top: 1px;
		min-width: 44px;
	}
	.effect-value {
		font-family: var(--font-ui);
		font-size: 10px;
		color: var(--text-muted);
		line-height: 1.45;
	}
	:global(.effect-value strong) {
		color: var(--text);
		font-weight: 600;
	}
	:global(.hi) {
		color: var(--c);
		font-weight: 700;
		text-shadow: 0 0 8px var(--c-glow);
	}
	.applies-chips {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
		margin-top: 2px;
	}
	.chip {
		font-family: var(--font-mono);
		font-size: 7.5px;
		letter-spacing: 0.06em;
		padding: 2px 6px;
		border-radius: 2px;
		border: 1px solid var(--c-border);
		background: var(--c-bg);
		color: var(--text-muted);
	}

	/* ── INTENSITY BAR ── */
	.effect-bar-wrap {
		margin-top: 3px;
	}
	.bar-header {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 7px;
		color: var(--text-dim);
		letter-spacing: 0.1em;
		text-transform: uppercase;
		margin-bottom: 3px;
	}
	.bar-track {
		height: 3px;
		background: rgba(255, 255, 255, 0.04);
		border-radius: 2px;
		overflow: hidden;
	}
	.bar-fill {
		height: 100%;
		border-radius: 2px;
		background: linear-gradient(90deg, var(--c-dim), var(--c));
		box-shadow: 0 0 6px var(--c-glow);
		position: relative;
	}
	.bar-fill::after {
		content: '';
		position: absolute;
		top: 0;
		right: 0;
		width: 3px;
		height: 100%;
		background: rgba(255, 255, 255, 0.5);
		border-radius: 2px;
	}

	/* ── FOOTER ── */
	.card-footer {
		margin-top: auto;
		padding-top: 9px;
		flex-shrink: 0;
		border-top: 1px solid rgba(255, 255, 255, 0.05);
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		gap: 6px;
	}
	.footer-left {
		font-family: var(--font-mono);
		font-size: 7.5px;
		letter-spacing: 0.12em;
		color: var(--text-dim);
		text-transform: uppercase;
	}
	.footer-dot {
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background: var(--c-border);
		margin: 0 auto;
	}
	.scope-badge {
		font-family: var(--font-mono);
		font-size: 7.5px;
		letter-spacing: 0.12em;
		padding: 2px 8px;
		border-radius: 2px;
		text-align: right;
		border: 1px solid var(--c-border);
		background: var(--c-bg);
		color: var(--c);
		text-transform: uppercase;
	}

	/* ── COLOR THEMES ── */
	:global(.proto-card.t-blue) {
		--c: #3b82f6;
		--c-dim: #2563eb;
		--c-glow: rgba(59, 130, 246, 0.2);
		--c-border: rgba(59, 130, 246, 0.25);
		--c-bg: rgba(59, 130, 246, 0.05);
	}
	:global(.proto-card.t-red) {
		--c: #ff3355;
		--c-dim: #cc2244;
		--c-glow: rgba(255, 51, 85, 0.2);
		--c-border: rgba(255, 51, 85, 0.25);
		--c-bg: rgba(255, 51, 85, 0.05);
	}
	:global(.proto-card.t-gold) {
		--c: #ffcc44;
		--c-dim: #d4a72c;
		--c-glow: rgba(255, 204, 68, 0.2);
		--c-border: rgba(255, 204, 68, 0.25);
		--c-bg: rgba(255, 204, 68, 0.05);
	}
	:global(.proto-card.t-green) {
		--c: #22ee88;
		--c-dim: #16b866;
		--c-glow: rgba(34, 238, 136, 0.2);
		--c-border: rgba(34, 238, 136, 0.25);
		--c-bg: rgba(34, 238, 136, 0.05);
	}
	:global(.proto-card.t-purple) {
		--c: #a855f7;
		--c-dim: #7c3aed;
		--c-glow: rgba(168, 85, 247, 0.2);
		--c-border: rgba(168, 85, 247, 0.25);
		--c-bg: rgba(168, 85, 247, 0.05);
	}
	:global(.proto-card.t-cyan) {
		--c: #06d6f8;
		--c-dim: #0ea5e9;
		--c-glow: rgba(6, 214, 248, 0.2);
		--c-border: rgba(6, 214, 248, 0.25);
		--c-bg: rgba(6, 214, 248, 0.05);
	}
	:global(.proto-card.t-orange) {
		--c: #f97316;
		--c-dim: #ea5a0c;
		--c-glow: rgba(249, 115, 22, 0.2);
		--c-border: rgba(249, 115, 22, 0.25);
		--c-bg: rgba(249, 115, 22, 0.05);
	}
	:global(.proto-card.t-rose) {
		--c: #fb7185;
		--c-dim: #f43f5e;
		--c-glow: rgba(251, 113, 133, 0.2);
		--c-border: rgba(251, 113, 133, 0.25);
		--c-bg: rgba(251, 113, 133, 0.05);
	}
	:global(.proto-card.t-teal) {
		--c: #2dd4bf;
		--c-dim: #0d9488;
		--c-glow: rgba(45, 212, 191, 0.2);
		--c-border: rgba(45, 212, 191, 0.25);
		--c-bg: rgba(45, 212, 191, 0.05);
	}
	:global(.proto-card.t-amber) {
		--c: #fbbf24;
		--c-dim: #d97706;
		--c-glow: rgba(251, 191, 36, 0.2);
		--c-border: rgba(251, 191, 36, 0.25);
		--c-bg: rgba(251, 191, 36, 0.05);
	}
</style>
