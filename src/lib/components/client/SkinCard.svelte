<script lang="ts">
	import type { SkinEntry } from '$lib/data/player';

	interface Props {
		skin: SkinEntry;
		equipped?: boolean;
		active?: boolean;
		onclick?: () => void;
	}

	let { skin, equipped = false, active = false, onclick }: Props = $props();

	const rarityClass = $derived(skin.rarity?.toLowerCase() ?? 'common');
</script>

<button class="skin-card panel clip-sm rarity-{rarityClass}" class:on={active} {onclick}>
	{#if equipped}
		<span class="skin-eq-tag">◈ EQUIPPED</span>
	{/if}
	
	<div class="skin-prev">
		<div class="prev-grid"></div>
		<div class="prev-scan"></div>
		<span class="skin-icon">{skin.icon ?? '🎨'}</span>
		<div class="prev-reticle tl">+</div>
		<div class="prev-reticle br">+</div>
	</div>

	<div class="skin-info">
		<div class="skin-nm">{skin.name}</div>
		<div class="skin-rar rar-{rarityClass}">// {skin.rarity.toUpperCase()}</div>
	</div>
</button>

<style>
	.skin-card {
		background: var(--panel);
		border: 1px solid var(--line);
		cursor: pointer;
		transition: all 0.2s ease;
		overflow: hidden;
		position: relative;
		display: flex;
		flex-direction: column;
		text-align: left;
		width: 100%;
		padding: 0;
	}

	.skin-card:hover {
		transform: translateY(-2px);
		box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
	}

	.skin-card.rarity-common { border-color: var(--line); }
	.skin-card.rarity-rare { border-color: rgba(62, 230, 255, 0.3); }
	.skin-card.rarity-epic { border-color: rgba(176, 107, 255, 0.35); }
	.skin-card.rarity-legendary { border-color: rgba(255, 176, 32, 0.4); }

	.skin-card.rarity-common.on {
		border-color: var(--cyan);
		box-shadow: 0 0 16px rgba(62, 230, 255, 0.3);
	}

	.skin-card.rarity-rare.on {
		border-color: var(--cyan);
		box-shadow: 0 0 16px rgba(62, 230, 255, 0.35);
	}

	.skin-card.rarity-epic.on {
		border-color: var(--purple);
		box-shadow: 0 0 16px rgba(176, 107, 255, 0.35);
	}

	.skin-card.rarity-legendary.on {
		border-color: var(--amber);
		box-shadow: 0 0 16px rgba(255, 176, 32, 0.4);
	}

	.skin-eq-tag {
		position: absolute;
		top: 6px;
		right: 6px;
		background: var(--cyan);
		font-family: var(--f-mono);
		font-size: 7.5px;
		font-weight: 700;
		letter-spacing: 0.5px;
		padding: 2px 6px;
		color: #04080c;
		z-index: 10;
		text-transform: uppercase;
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
		box-shadow: 0 0 8px var(--cyan);
	}

	.skin-prev {
		height: 90px;
		display: grid;
		place-items: center;
		background:
			radial-gradient(circle at center, rgba(62, 230, 255, 0.05), transparent 70%),
			#06080b;
		position: relative;
		overflow: hidden;
		border-bottom: 1px solid var(--line);
	}

	.prev-grid {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
		background-size: 14px 14px;
		pointer-events: none;
	}

	.prev-scan {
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

	.prev-reticle {
		position: absolute;
		font-family: var(--f-mono);
		font-size: 9px;
		color: rgba(62, 230, 255, 0.3);
		line-height: 1;
		pointer-events: none;
	}
	.prev-reticle.tl { top: 4px; left: 4px; }
	.prev-reticle.br { bottom: 4px; right: 4px; }

	.skin-icon {
		font-size: 32px;
		filter: drop-shadow(0 0 12px rgba(62, 230, 255, 0.4));
		position: relative;
		z-index: 5;
	}

	.skin-info {
		padding: 8px 10px;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.skin-nm {
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.5px;
		text-transform: uppercase;
		color: var(--ink);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.skin-rar {
		font-family: var(--f-mono);
		font-size: 7.5px;
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}

	.rar-common { color: var(--ink-dim); }
	.rar-rare { color: var(--cyan); }
	.rar-epic { color: var(--purple); }
	.rar-legendary { color: var(--amber); }
</style>


