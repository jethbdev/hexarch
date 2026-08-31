<script lang="ts">
	import { goto } from '$app/navigation';
	import { UNIT_SKIN_MAP } from '$lib/data/unit-skins';
	import type { Unit } from '$lib/data/player';

	interface Props {
		unit: Unit;
	}

	let { unit }: Props = $props();

	function handleClick() {
		goto(`/client/fleet/${unit.id}`);
	}

	const SkinComponent = $derived(UNIT_SKIN_MAP[unit.slug]);
</script>

<article
	class="rivals-fleet-card"
	class:sea={unit.category === 'sea' || unit.category === 'SEA'}
	class:land={unit.category === 'land' || unit.category === 'LAND'}
	class:amphibious={unit.category === 'amphibious' || unit.category === 'AMPHIBIOUS'}
	onclick={handleClick}
	role="button"
	tabindex="0"
	onkeydown={(e) => {
		if (e.key === 'Enter' || e.key === ' ') handleClick();
	}}
>
	<!-- Holographic Vessel Viewport -->
	<div class="fleet-viewport">
		<div class="viewport-grid"></div>
		<div class="viewport-scan"></div>
		<div class="viewport-reticle tl">+</div>
		<div class="viewport-reticle tr">+</div>
		<div class="viewport-reticle bl">+</div>
		<div class="viewport-reticle br">+</div>

		<div class="unit-graphic">
			{#if SkinComponent}
				<SkinComponent size={95} />
			{/if}
		</div>

		<div class="fc-cat-badge">
			{unit.category.toUpperCase()}
		</div>
	</div>

	<!-- Information Body -->
	<div class="fleet-info">
		<div class="fc-title-row">
			<h4 class="fc-name">{unit.name}</h4>
			<span class="fc-role">{unit.role}</span>
		</div>

		<!-- Tactical Stats Grid -->
		<div class="fc-stats-bar">
			<div class="fc-stat">
				<span class="st-lbl">HP</span>
				<span class="st-val hi-green">{unit.stats?.hp ?? 100}</span>
			</div>
			<div class="fc-stat">
				<span class="st-lbl">MOVE</span>
				<span class="st-val hi-cyan">{unit.stats?.move ?? unit.movementRange ?? 2}</span>
			</div>
			<div class="fc-stat">
				<span class="st-lbl">RANGE</span>
				<span class="st-val hi-amber">{unit.stats?.range ?? unit.attackRange ?? 1}</span>
			</div>
			<div class="fc-stat">
				<span class="st-lbl">ATK</span>
				<span class="st-val hi-red">{unit.stats?.atk ?? 35}</span>
			</div>
		</div>

		<!-- Tactical Ability Box -->
		<div class="fc-ability-block">
			<div class="fc-ability-head">
				<span class="ab-icon">⚡</span>
				<span class="ab-name">{unit.ability?.name ?? 'TACTICAL SYSTEM'}</span>
				<span class="ab-type">{unit.ability?.type ?? 'ACTIVE'}</span>
			</div>
			<div class="ab-desc">{unit.ability?.description ?? 'Standard combat engagement module.'}</div>
		</div>
	</div>
</article>

<style>
	.rivals-fleet-card {
		background: #121824;
		border: 1px solid #28364a;
		cursor: pointer;
		transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
		overflow: hidden;
		position: relative;
		display: flex;
		flex-direction: column;
		user-select: none;
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
		clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);
	}

	.rivals-fleet-card:hover {
		border-color: var(--rivals-gold);
		transform: translateY(-3px);
		box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6), 0 0 16px rgba(245, 197, 24, 0.25);
	}

	.rivals-fleet-card:focus-visible {
		outline: 2px solid var(--rivals-gold);
		outline-offset: 2px;
	}

	/* Viewport */
	.fleet-viewport {
		width: 100%;
		height: 110px;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		overflow: hidden;
		background:
			radial-gradient(circle at center, rgba(56, 189, 248, 0.1), transparent 70%),
			#090d14;
		border-bottom: 1px solid #28364a;
	}

	.viewport-grid {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
		background-size: 16px 16px;
		pointer-events: none;
	}

	.viewport-scan {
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

	.viewport-reticle {
		position: absolute;
		font-family: var(--f-mono);
		font-size: 10px;
		color: rgba(56, 189, 248, 0.4);
		line-height: 1;
		pointer-events: none;
	}
	.viewport-reticle.tl { top: 4px; left: 6px; }
	.viewport-reticle.tr { top: 4px; right: 6px; }
	.viewport-reticle.bl { bottom: 4px; left: 6px; }
	.viewport-reticle.br { bottom: 4px; right: 6px; }

	.unit-graphic {
		position: relative;
		z-index: 5;
		filter: drop-shadow(0 0 14px rgba(56, 189, 248, 0.3));
		transition: transform 0.2s ease;
	}
	.rivals-fleet-card:hover .unit-graphic {
		transform: scale(1.06);
	}

	.fc-cat-badge {
		position: absolute;
		top: 6px;
		right: 6px;
		z-index: 6;
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		padding: 2px 8px;
		background: rgba(14, 18, 24, 0.9);
		border: 1px solid #28364a;
		color: #94a3b8;
		transform: skewX(-8deg);
		transition: all 0.15s ease;
	}

	.rivals-fleet-card.sea .fc-cat-badge {
		background: rgba(56, 189, 248, 0.15);
		border-color: rgba(56, 189, 248, 0.4);
		color: #38bdf8;
	}

	.rivals-fleet-card.land .fc-cat-badge {
		background: rgba(52, 211, 153, 0.15);
		border-color: rgba(52, 211, 153, 0.4);
		color: #34d399;
	}

	.rivals-fleet-card.amphibious .fc-cat-badge {
		background: rgba(245, 197, 24, 0.15);
		border-color: rgba(245, 197, 24, 0.4);
		color: var(--rivals-gold);
	}

	/* Card Info */
	.fleet-info {
		padding: 12px;
		display: flex;
		flex-direction: column;
		gap: 8px;
		flex: 1;
	}

	.fc-title-row {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}

	.fc-name {
		font-family: var(--f-hud);
		font-size: 20px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		line-height: 1;
		transform: skewX(-6deg);
		margin: 0;
	}

	.fc-role {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		color: #38bdf8;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	/* Stats Bar */
	.fc-stats-bar {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 4px;
		padding: 4px 6px;
		background: #0b0f17;
		border: 1px solid #232f42;
	}

	.fc-stat {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1px;
	}

	.st-lbl {
		font-family: var(--f-hud);
		font-size: 8px;
		font-weight: 700;
		color: #64748b;
		letter-spacing: 0.05em;
	}

	.st-val {
		font-family: var(--f-hud);
		font-size: 14px;
		font-weight: 900;
		font-style: italic;
		line-height: 1;
	}

	/* Ability Block */
	.fc-ability-block {
		display: flex;
		flex-direction: column;
		gap: 3px;
		padding: 6px 8px;
		background: rgba(0, 0, 0, 0.35);
		border: 1px solid #232f42;
	}

	.fc-ability-head {
		display: flex;
		align-items: center;
		gap: 4px;
	}

	.ab-icon {
		font-size: 10px;
		color: var(--rivals-gold);
	}

	.ab-name {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		flex: 1;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.ab-type {
		font-family: var(--f-hud);
		font-size: 9px;
		font-weight: 800;
		color: #38bdf8;
		border: 1px solid rgba(56, 189, 248, 0.4);
		padding: 0 4px;
		background: rgba(56, 189, 248, 0.1);
	}

	.ab-desc {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: #94a3b8;
		line-height: 1.3;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.hi-cyan { color: #38bdf8; }
	.hi-green { color: #34d399; }
	.hi-amber { color: var(--rivals-gold); }
	.hi-red { color: #f87171; }
</style>



