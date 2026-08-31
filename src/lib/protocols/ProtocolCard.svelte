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
		commanderName?: string;
		commanderTitle?: string;
		portraitUrl?: string;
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
		name = 'Protocol',
		commanderName,
		commanderTitle,
		portraitUrl,
		role = '',
		stats = [],
		icon,
		silhouette
	}: Props = $props();

	const cleanCardNum = $derived(cardId.replace(/^[A-Z]+-PROT-0?/, ''));
	const heroStat = $derived(stats[0] ?? null);
</script>

<div class="commander-card-simple {theme}">
	<!-- Background Base & Glow -->
	<div class="card-bg"></div>
	<div class="card-grid-pattern"></div>
	<div class="foil-sheen"></div>

	<!-- ── 1. PORTRAIT / AVATAR ARENA (DOMINANT ~72%) ── -->
	<div class="portrait-stage">
		<div class="portrait-radial-glow"></div>
		<div class="portrait-scanlines"></div>

		<!-- Top HUD Badge Strip -->
		<div class="portrait-top-strip">
			<div class="cmd-num-tag">
				<span class="cnt-prefix">CMD</span>
				<span class="cnt-val">#{cleanCardNum || '01'}</span>
			</div>

			<div class="cmd-role-pill">
				<span class="crp-text">{typePill.toUpperCase()}</span>
			</div>
		</div>

		<!-- Center Portrait Photo or Hologram Fallback -->
		<div class="portrait-media-wrap">
			{#if portraitUrl}
				<img src={portraitUrl} alt={commanderName ?? name} class="portrait-photo" />
			{:else}
				<div class="portrait-fallback-art">
					{#if silhouette}
						<div class="pfa-silhouette">
							{@render silhouette()}
						</div>
					{/if}
					{#if icon}
						<div class="pfa-icon-badge">
							{@render icon()}
						</div>
					{/if}
				</div>
			{/if}
		</div>

		<!-- Vignette Gradient Mask at Bottom of Art -->
		<div class="portrait-bottom-vignette"></div>

		<!-- Corner Reticle Brackets -->
		<div class="reticle ret-tl"></div>
		<div class="reticle ret-tr"></div>
	</div>

	<!-- ── 2. ESSENTIAL INFO PLATE (CLEAN ~28%) ── -->
	<div class="card-info-plate">
		<!-- Commander Name -->
		<h3 class="commander-title">
			{commanderName ? commanderName.toUpperCase() : name.toUpperCase()}
		</h3>

		<!-- Doctrine & Modifier Row -->
		<div class="doctrine-meta-row">
			<div class="doctrine-label-wrap">
				<span class="dlw-glyph">◈</span>
				<span class="dlw-name">{name}</span>
			</div>

			{#if heroStat}
				<div class="hero-modifier-tag">
					<span class="hmt-val">{heroStat.val}</span>
					<span class="hmt-lbl">{heroStat.lbl.toUpperCase()}</span>
				</div>
			{/if}
		</div>

		<!-- Subtitle Role -->
		{#if commanderTitle || role}
			<div class="commander-subtitle">
				{commanderTitle || role}
			</div>
		{/if}
	</div>
</div>

<style>
	/* ── SIMPLE COMMANDER HERO CARD ── */
	.commander-card-simple {
		--c: #38bdf8;
		--c-dim: #0284c7;
		--c-glow: rgba(56, 189, 248, 0.35);
		--c-border: #1e293b;
		--c-bg: rgba(56, 189, 248, 0.08);

		position: relative;
		width: 100%;
		height: 380px;
		min-height: 380px;
		max-height: 380px;
		display: flex;
		flex-direction: column;
		background: #090d14;
		border: 1px solid #1c2638;
		clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);
		box-shadow:
			0 12px 28px -8px rgba(0, 0, 0, 0.85),
			inset 0 1px 0 rgba(255, 255, 255, 0.06);
		transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
		cursor: pointer;
		overflow: hidden;
		user-select: none;
		box-sizing: border-box;
	}

	.commander-card-simple:hover {
		transform: translateY(-6px);
		border-color: var(--c);
		box-shadow:
			0 20px 40px -10px rgba(0, 0, 0, 0.95),
			0 0 20px var(--c-glow);
	}

	.commander-card-simple:hover .foil-sheen {
		opacity: 1;
	}

	.commander-card-simple:hover .portrait-photo {
		transform: scale(0.98) translateY(0px);
	}

	.commander-card-simple:hover .pfa-icon-badge {
		transform: scale(1.1);
	}

	/* ── BACKGROUND LAYERS ── */
	.card-bg {
		position: absolute;
		inset: 0;
		background: #090d14;
		z-index: 1;
	}

	.card-grid-pattern {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
		background-size: 16px 16px;
		opacity: 0.4;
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
			rgba(255, 255, 255, 0.04) 45%,
			rgba(255, 255, 255, 0.14) 50%,
			rgba(255, 255, 255, 0.04) 55%,
			transparent 70%
		);
		transition: opacity 0.3s ease;
		pointer-events: none;
		z-index: 9;
	}

	/* ── 1. PORTRAIT STAGE (DOMINANT ~72%) ── */
	.portrait-stage {
		position: relative;
		z-index: 5;
		height: 275px;
		min-height: 275px;
		background: radial-gradient(ellipse at 50% 30%, var(--c-bg) 0%, #06090e 85%);
		border-bottom: 1px solid #1a2436;
		padding: 10px 12px;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		overflow: hidden;
	}

	.portrait-radial-glow {
		position: absolute;
		inset: 0;
		background: radial-gradient(circle at 50% 50%, var(--c-glow) 0%, transparent 70%);
		opacity: 0.3;
		pointer-events: none;
		z-index: 1;
	}

	.portrait-scanlines {
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			0deg,
			transparent,
			transparent 2px,
			rgba(0, 0, 0, 0.2) 2px,
			rgba(0, 0, 0, 0.2) 4px
		);
		opacity: 0.5;
		pointer-events: none;
		z-index: 2;
	}

	/* Top HUD Badges */
	.portrait-top-strip {
		position: relative;
		z-index: 10;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.cmd-num-tag {
		display: flex;
		align-items: center;
		gap: 4px;
		padding: 2px 7px;
		background: rgba(6, 9, 14, 0.85);
		border: 1px solid #223044;
		transform: skewX(-8deg);
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
	}

	.cnt-prefix {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 800;
		color: var(--c);
		letter-spacing: 0.5px;
	}

	.cnt-val {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
	}

	.cmd-role-pill {
		padding: 2px 8px;
		background: rgba(6, 9, 14, 0.85);
		border: 1px solid #223044;
		transform: skewX(-8deg);
	}

	.crp-text {
		font-family: var(--f-hud);
		font-size: 9px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		color: var(--c);
	}

	/* Portrait Media Wrap */
	.portrait-media-wrap {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 4;
		overflow: hidden;
		padding-top: 18px;
		box-sizing: border-box;
	}

	.portrait-photo {
		width: 100%;
		height: 100%;
		object-fit: contain;
		object-position: center bottom;
		transform: scale(0.92);
		transform-origin: center bottom;
		filter: drop-shadow(0 4px 16px rgba(0, 0, 0, 0.8));
		transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
	}

	/* Fallback Hologram Art */
	.portrait-fallback-art {
		position: relative;
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.pfa-silhouette {
		position: absolute;
		width: 140px;
		height: 70px;
		opacity: 0.3;
		filter: drop-shadow(0 0 16px var(--c));
		transition: opacity 0.2s ease;
	}

	:global(.pfa-silhouette svg) {
		width: 100%;
		height: 100%;
	}

	.commander-card-simple:hover .pfa-silhouette {
		opacity: 0.5;
	}

	.pfa-icon-badge {
		position: relative;
		z-index: 6;
		width: 52px;
		height: 52px;
		display: grid;
		place-items: center;
		background: rgba(6, 9, 14, 0.75);
		border: 1px solid var(--c-border);
		box-shadow: 0 0 16px var(--c-glow);
		backdrop-filter: blur(4px);
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
		transition: transform 0.2s ease;
	}

	:global(.pfa-icon-badge svg) {
		width: 28px;
		height: 28px;
		filter: drop-shadow(0 0 6px var(--c));
	}

	/* Vignette Mask at Bottom */
	.portrait-bottom-vignette {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		height: 50px;
		background: linear-gradient(180deg, transparent 0%, #090d14 100%);
		z-index: 7;
		pointer-events: none;
	}

	/* Reticles */
	.reticle {
		position: absolute;
		width: 6px;
		height: 6px;
		border-color: var(--c);
		opacity: 0.4;
		pointer-events: none;
		z-index: 10;
	}
	.ret-tl { top: 6px; left: 6px; border-top: 1px solid; border-left: 1px solid; }
	.ret-tr { top: 6px; right: 6px; border-top: 1px solid; border-right: 1px solid; }

	/* ── 2. ESSENTIAL INFO PLATE (BOTTOM ~28%) ── */
	.card-info-plate {
		position: relative;
		z-index: 5;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 4px;
		padding: 10px 14px 12px;
		flex: 1;
		background: #090d14;
	}

	.commander-title {
		font-family: var(--f-hud);
		font-size: 24px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		line-height: 1;
		margin: 0;
		text-transform: uppercase;
		transform: skewX(-6deg);
		filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.8));
	}

	.doctrine-meta-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 6px;
		margin-top: 2px;
	}

	.doctrine-label-wrap {
		display: flex;
		align-items: center;
		gap: 5px;
	}

	.dlw-glyph {
		color: var(--c);
		font-size: 10px;
		text-shadow: 0 0 6px var(--c);
	}

	.dlw-name {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 800;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #e2e8f0;
		text-transform: uppercase;
	}

	.hero-modifier-tag {
		display: flex;
		align-items: baseline;
		gap: 3px;
		background: rgba(14, 21, 32, 0.95);
		padding: 2px 6px;
		border: 1px solid var(--c);
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
		box-shadow: 0 0 6px var(--c-glow);
	}

	.hmt-val {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 900;
		font-style: italic;
		color: var(--c);
		line-height: 1;
	}

	.hmt-lbl {
		font-family: var(--f-hud);
		font-size: 8px;
		font-weight: 800;
		color: #ffffff;
		letter-spacing: 0.04em;
	}

	.commander-subtitle {
		font-family: var(--f-mono);
		font-size: 8.5px;
		font-weight: 700;
		color: #64748b;
		letter-spacing: 0.5px;
		text-transform: uppercase;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	/* ── COLOR THEMES ── */
	:global(.commander-card-simple.t-blue),
	:global(.commander-card-simple.t-cyan) {
		--c: var(--cyan);
		--c-dim: #22c7e0;
		--c-glow: rgba(62, 230, 255, 0.35);
		--c-border: rgba(62, 230, 255, 0.35);
		--c-bg: rgba(62, 230, 255, 0.12);
	}
	:global(.commander-card-simple.t-red) {
		--c: var(--red);
		--c-dim: #d93846;
		--c-glow: rgba(255, 70, 85, 0.35);
		--c-border: rgba(255, 70, 85, 0.35);
		--c-bg: rgba(255, 70, 85, 0.12);
	}
	:global(.commander-card-simple.t-gold),
	:global(.commander-card-simple.t-amber) {
		--c: var(--amber);
		--c-dim: #d4931a;
		--c-glow: rgba(255, 176, 32, 0.35);
		--c-border: rgba(255, 176, 32, 0.35);
		--c-bg: rgba(255, 176, 32, 0.12);
	}
	:global(.commander-card-simple.t-green) {
		--c: var(--green);
		--c-dim: #2ed687;
		--c-glow: rgba(62, 255, 163, 0.35);
		--c-border: rgba(62, 255, 163, 0.35);
		--c-bg: rgba(62, 255, 163, 0.12);
	}
	:global(.commander-card-simple.t-purple) {
		--c: var(--purple);
		--c-dim: #934ce0;
		--c-glow: rgba(176, 107, 255, 0.35);
		--c-border: rgba(176, 107, 255, 0.35);
		--c-bg: rgba(176, 107, 255, 0.12);
	}
	:global(.commander-card-simple.t-orange) {
		--c: #ff7820;
		--c-dim: #d96214;
		--c-glow: rgba(255, 120, 32, 0.35);
		--c-border: rgba(255, 120, 32, 0.35);
		--c-bg: rgba(255, 120, 32, 0.12);
	}
	:global(.commander-card-simple.t-rose) {
		--c: #ff4b82;
		--c-dim: #d43767;
		--c-glow: rgba(255, 75, 130, 0.35);
		--c-border: rgba(255, 75, 130, 0.35);
		--c-bg: rgba(255, 75, 130, 0.12);
	}
	:global(.commander-card-simple.t-teal) {
		--c: #20e8d0;
		--c-dim: #18bfa9;
		--c-glow: rgba(32, 232, 208, 0.35);
		--c-border: rgba(32, 232, 208, 0.35);
		--c-bg: rgba(32, 232, 208, 0.12);
	}
</style>
