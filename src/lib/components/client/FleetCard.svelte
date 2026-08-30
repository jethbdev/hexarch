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
	class="fleet-card panel clip-sm"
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
			<div class="fc-name">{unit.name}</div>
			<div class="fc-role">{unit.role}</div>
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
	.fleet-card {
		background: var(--panel);
		border: 1px solid var(--line);
		cursor: pointer;
		transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
		overflow: hidden;
		position: relative;
		display: flex;
		flex-direction: column;
	}

	.fleet-card:hover {
		border-color: var(--line-strong);
		transform: translateY(-3px);
		box-shadow: 0 8px 28px rgba(0, 0, 0, 0.5), 0 0 16px rgba(255, 255, 255, 0.05);
	}

	.fleet-card:focus-visible {
		outline: 1px solid var(--cyan);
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
			radial-gradient(circle at center, rgba(62, 230, 255, 0.06), transparent 70%),
			#05080b;
		border-bottom: 1px solid var(--line);
	}

	.viewport-grid {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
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
			rgba(0, 0, 0, 0.2) 2px,
			rgba(0, 0, 0, 0.2) 4px
		);
		pointer-events: none;
	}

	.viewport-reticle {
		position: absolute;
		font-family: var(--f-mono);
		font-size: 10px;
		color: rgba(62, 230, 255, 0.35);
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
		filter: drop-shadow(0 0 14px rgba(62, 230, 255, 0.25));
		transition: transform 0.2s ease;
	}
	.fleet-card:hover .unit-graphic {
		transform: scale(1.05);
	}

	.fc-cat-badge {
		position: absolute;
		top: 6px;
		right: 6px;
		z-index: 6;
		font-family: var(--f-mono);
		font-size: 7.5px;
		font-weight: 700;
		letter-spacing: 1px;
		padding: 2.5px 7px;
		background: rgba(14, 18, 21, 0.85);
		border: 1px solid var(--line-strong);
		color: var(--ink-dim);
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
		transition: all 0.15s ease;
	}

	.fleet-card.sea .fc-cat-badge {
		background: rgba(62, 230, 255, 0.12);
		border-color: rgba(62, 230, 255, 0.35);
		color: var(--cyan);
	}

	.fleet-card.land .fc-cat-badge {
		background: rgba(62, 255, 163, 0.12);
		border-color: rgba(62, 255, 163, 0.35);
		color: var(--green);
	}

	.fleet-card.amphibious .fc-cat-badge {
		background: rgba(255, 176, 32, 0.12);
		border-color: rgba(255, 176, 32, 0.35);
		color: var(--amber);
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
		font-family: var(--f-display);
		font-size: 18px;
		letter-spacing: 1px;
		color: var(--ink);
		line-height: 1;
	}

	.fc-role {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--cyan);
		letter-spacing: 1px;
		text-transform: uppercase;
	}

	/* Stats Bar */
	.fc-stats-bar {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 4px;
		padding: 4px 6px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	.fc-stat {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1px;
	}

	.st-lbl {
		font-family: var(--f-mono);
		font-size: 6.5px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
	}

	.st-val {
		font-family: var(--f-head);
		font-size: 10.5px;
		font-weight: 700;
		line-height: 1;
	}

	/* Ability Block */
	.fc-ability-block {
		display: flex;
		flex-direction: column;
		gap: 3px;
		padding: 6px 8px;
		background: rgba(0, 0, 0, 0.25);
		border: 1px solid var(--line);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.fc-ability-head {
		display: flex;
		align-items: center;
		gap: 4px;
	}

	.ab-icon {
		font-size: 9px;
		color: var(--cyan);
	}

	.ab-name {
		font-family: var(--f-head);
		font-size: 9.5px;
		font-weight: 700;
		color: var(--ink);
		letter-spacing: 0.5px;
		text-transform: uppercase;
		flex: 1;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.ab-type {
		font-family: var(--f-mono);
		font-size: 7px;
		color: var(--cyan);
		border: 1px solid rgba(62, 230, 255, 0.3);
		padding: 0 4px;
		background: rgba(62, 230, 255, 0.08);
	}

	.ab-desc {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-dim);
		line-height: 1.3;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.hi-cyan { color: var(--cyan); }
	.hi-green { color: var(--green); }
	.hi-amber { color: var(--amber); }
	.hi-red { color: var(--red); }
</style>


