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

<button class="skin-card rarity-{rarityClass}" class:on={active} {onclick}>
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
		background: linear-gradient(160deg, rgba(59, 130, 246, 0.04), rgba(0, 0, 0, 0.3));
		border: 1px solid rgba(59, 130, 246, 0.12);
		border-radius: 3px;
		cursor: pointer;
		transition: all 0.13s;
		overflow: hidden;
		position: relative;
		display: flex;
		flex-direction: column;
		text-align: left;
		width: 100%;
	}

	.skin-card:hover {
		border-color: rgba(59, 130, 246, 0.28);
		transform: translateY(-1px);
	}

	.skin-card.rarity-common {
		border-color: rgba(59, 130, 246, 0.12);
	}

	.skin-card.rarity-rare {
		border-color: rgba(59, 130, 246, 0.2);
	}

	.skin-card.rarity-epic {
		border-color: rgba(168, 85, 247, 0.2);
	}

	.skin-card.rarity-legendary {
		border-color: rgba(255, 204, 68, 0.22);
	}

	.skin-card.rarity-common.on {
		border-color: var(--primary);
		box-shadow: 0 0 14px rgba(59, 130, 246, 0.12);
	}

	.skin-card.rarity-rare.on {
		border-color: var(--primary);
		box-shadow: 0 0 14px rgba(59, 130, 246, 0.15);
	}

	.skin-card.rarity-epic.on {
		border-color: var(--purple);
		box-shadow: 0 0 14px rgba(168, 85, 247, 0.15);
	}

	.skin-card.rarity-legendary.on {
		border-color: var(--gold);
		box-shadow: 0 0 14px rgba(255, 204, 68, 0.15);
	}

	.skin-eq-tag {
		position: absolute;
		top: 5px;
		right: 5px;
		background: rgba(59, 130, 246, 0.9);
		font-family: var(--font-mono);
		font-size: 7px;
		letter-spacing: 0.1em;
		padding: 2px 5px;
		border-radius: 2px;
		color: #fff;
		z-index: 2;
		text-transform: uppercase;
	}

	.skin-prev {
		height: 90px;
		display: grid;
		place-items: center;
		background: linear-gradient(135deg, rgba(59, 130, 246, 0.04), rgba(0, 0, 0, 0.2));
		position: relative;
		overflow: hidden;
	}

	.skin-prev::after {
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			0deg,
			transparent,
			transparent 3px,
			rgba(0, 0, 0, 0.06) 4px
		);
		pointer-events: none;
	}

	.skin-emoji {
		font-size: 38px;
		filter: drop-shadow(0 0 10px rgba(59, 130, 246, 0.35));
		position: relative;
		z-index: 1;
	}

	.skin-info {
		padding: 7px 9px 9px;
	}

	.skin-nm {
		font-family: var(--font-title);
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text);
	}

	.skin-rar {
		font-family: var(--font-mono);
		font-size: 8px;
		margin-top: 1px;
		letter-spacing: 0.08em;
	}

	.rar-common {
		color: var(--text-muted);
	}

	.rar-rare {
		color: var(--primary);
	}

	.rar-epic {
		color: var(--purple);
	}

	.rar-legendary {
		color: var(--gold);
	}
</style>
