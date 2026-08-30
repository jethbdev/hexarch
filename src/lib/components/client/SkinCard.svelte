<script lang="ts">
	import type { SkinEntry } from '$lib/data/player';

	interface Props {
		skin: SkinEntry;
		equipped?: boolean;
		active?: boolean;
		onclick?: () => void;
	}

	let { skin, equipped = false, active = false, onclick }: Props = $props();

	const rarityClass = $derived(skin.rarity);
</script>

<button class="skin-card panel clip-sm rarity-{rarityClass}" class:on={active} {onclick}>
	{#if equipped}
		<span class="skin-eq-tag">EQUIPPED</span>
	{/if}
	<div class="skin-prev">
		<span class="skin-emoji">{skin.icon}</span>
	</div>
	<div class="skin-info">
		<div class="skin-nm">{skin.name}</div>
		<div class="skin-rar rar-{rarityClass}">{skin.rarity.toUpperCase()}</div>
	</div>
</button>

<style>
	.skin-card {
		background: var(--panel);
		border: 1px solid var(--line);
		cursor: pointer;
		transition: all 0.15s;
		overflow: hidden;
		position: relative;
		display: flex;
		flex-direction: column;
		text-align: left;
		width: 100%;
	}

	.skin-card:hover {
		border-color: var(--cyan);
		transform: translateY(-2px);
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
	}

	.skin-card.rarity-common {
		border-color: var(--line);
	}

	.skin-card.rarity-rare {
		border-color: rgba(62, 230, 255, 0.25);
	}

	.skin-card.rarity-epic {
		border-color: rgba(176, 107, 255, 0.3);
	}

	.skin-card.rarity-legendary {
		border-color: rgba(255, 176, 32, 0.35);
	}

	.skin-card.rarity-common.on {
		border-color: var(--cyan);
		box-shadow: 0 0 14px rgba(62, 230, 255, 0.25);
	}

	.skin-card.rarity-rare.on {
		border-color: var(--cyan);
		box-shadow: 0 0 14px rgba(62, 230, 255, 0.3);
	}

	.skin-card.rarity-epic.on {
		border-color: var(--purple);
		box-shadow: 0 0 14px rgba(176, 107, 255, 0.3);
	}

	.skin-card.rarity-legendary.on {
		border-color: var(--amber);
		box-shadow: 0 0 14px rgba(255, 176, 32, 0.35);
	}

	.skin-eq-tag {
		position: absolute;
		top: 6px;
		right: 6px;
		background: rgba(62, 230, 255, 0.2);
		border: 1px solid var(--cyan);
		font-family: var(--f-mono);
		font-size: 7.5px;
		letter-spacing: 0.5px;
		padding: 2px 6px;
		color: var(--cyan);
		z-index: 2;
		text-transform: uppercase;
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	.skin-prev {
		height: 90px;
		display: grid;
		place-items: center;
		background: var(--panel-2);
		position: relative;
		overflow: hidden;
	}

	.skin-emoji {
		font-size: 38px;
		filter: drop-shadow(0 0 12px rgba(62, 230, 255, 0.35));
		position: relative;
		z-index: 1;
	}

	.skin-info {
		padding: 8px 10px;
	}

	.skin-nm {
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.5px;
		text-transform: uppercase;
		color: var(--ink);
	}

	.skin-rar {
		font-family: var(--f-mono);
		font-size: 8px;
		margin-top: 2px;
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}

	.rar-common {
		color: var(--ink-dim);
	}

	.rar-rare {
		color: var(--cyan);
	}

	.rar-epic {
		color: var(--purple);
	}

	.rar-legendary {
		color: var(--amber);
	}
</style>

