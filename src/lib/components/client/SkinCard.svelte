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

<button class="rivals-skin-card rarity-{rarityClass}" class:on={active} {onclick}>
	{#if equipped}
		<span class="skin-eq-tag">EQUIPPED</span>
	{/if}

	{#if active}
		<div class="skin-active-ribbon">
			<span>SELECTED</span>
		</div>
	{/if}
	
	<div class="skin-prev">
		<div class="prev-glow"></div>
		<div class="prev-scan"></div>
		<div class="skin-pedestal">
			<div class="skin-ped-ring"></div>
		</div>
		<span class="skin-icon">{skin.icon ?? '🎨'}</span>
		<div class="prev-reticle tl">+</div>
		<div class="prev-reticle br">+</div>
	</div>

	<div class="skin-info">
		<div class="skin-nm">{skin.name}</div>
		<div class="skin-rar rar-{rarityClass}">// {skin.rarity.toUpperCase()} TIER</div>
	</div>

	<div class="skin-bracket bl"></div>
	<div class="skin-bracket br"></div>
</button>

<style>
	.rivals-skin-card {
		background: #111722;
		border: 1px solid #243247;
		cursor: pointer;
		transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
		overflow: hidden;
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		min-height: 160px;
		text-align: left;
		width: 100%;
		padding: 0;
		user-select: none;
		clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);
	}

	.rivals-skin-card:hover {
		transform: translateY(-3px);
		box-shadow: 0 12px 28px rgba(0, 0, 0, 0.7);
		background: #151e2c;
	}

	.rivals-skin-card.rarity-common { border-color: #28364a; }
	.rivals-skin-card.rarity-rare { border-color: rgba(56, 189, 248, 0.4); }
	.rivals-skin-card.rarity-epic { border-color: rgba(168, 85, 247, 0.45); }
	.rivals-skin-card.rarity-legendary { border-color: rgba(245, 197, 24, 0.5); }

	.rivals-skin-card.on {
		border: 2px solid var(--rivals-gold);
		background: linear-gradient(180deg, #182335 0%, #101622 100%);
		box-shadow: 0 12px 32px rgba(0, 0, 0, 0.8), 0 0 20px rgba(245, 197, 24, 0.4);
	}

	.skin-eq-tag {
		position: absolute;
		top: 6px;
		left: 6px;
		background: #38bdf8;
		font-family: var(--f-hud);
		font-size: 9px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.05em;
		padding: 2px 6px;
		color: #04080c;
		z-index: 10;
		text-transform: uppercase;
		transform: skewX(-8deg);
		box-shadow: 0 0 8px rgba(56, 189, 248, 0.6);
	}

	.skin-active-ribbon {
		position: absolute;
		top: 0;
		right: 0;
		background: linear-gradient(90deg, #facc15, #ca8a04);
		color: #000000;
		font-family: var(--f-hud);
		font-size: 9px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
		padding: 2px 8px;
		z-index: 15;
		clip-path: polygon(6px 0, 100% 0, 100% 100%, 0 100%);
	}

	.skin-prev {
		height: 105px;
		display: grid;
		place-items: center;
		background:
			radial-gradient(circle at center, rgba(56, 189, 248, 0.12), transparent 70%),
			#080c12;
		position: relative;
		overflow: hidden;
		border-bottom: 1px solid #28364a;
	}

	.prev-glow {
		position: absolute;
		inset: 0;
		background: radial-gradient(circle at center, rgba(56, 189, 248, 0.15), transparent 70%);
	}

	.prev-scan {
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

	.skin-pedestal {
		position: absolute;
		bottom: 8px;
		width: 80px;
		height: 20px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.skin-ped-ring {
		width: 70px;
		height: 18px;
		border-radius: 50%;
		border: 1px solid rgba(56, 189, 248, 0.35);
		box-shadow: 0 0 10px rgba(56, 189, 248, 0.3);
		transform: rotateX(70deg);
	}

	.prev-reticle {
		position: absolute;
		font-family: var(--f-mono);
		font-size: 9px;
		color: rgba(56, 189, 248, 0.35);
		line-height: 1;
		pointer-events: none;
	}
	.prev-reticle.tl { top: 4px; left: 4px; }
	.prev-reticle.br { bottom: 4px; right: 4px; }

	.skin-icon {
		font-size: 40px;
		filter: drop-shadow(0 0 14px rgba(56, 189, 248, 0.45));
		position: relative;
		z-index: 5;
		transition: transform 0.2s ease;
	}

	.rivals-skin-card:hover .skin-icon {
		transform: scale(1.12);
	}

	.skin-info {
		padding: 8px 10px;
		display: flex;
		flex-direction: column;
		gap: 2px;
		background: #111722;
	}

	.skin-nm {
		font-family: var(--f-hud);
		font-size: 15px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: #ffffff;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		transform: skewX(-4deg);
	}

	.rivals-skin-card.on .skin-nm {
		color: var(--rivals-gold);
	}

	.skin-rar {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.rar-common { color: #94a3b8; }
	.rar-rare { color: #38bdf8; }
	.rar-epic { color: #c084fc; }
	.rar-legendary { color: var(--rivals-gold); }

	.skin-bracket {
		position: absolute;
		width: 5px;
		height: 5px;
		border-color: #3b4d66;
		pointer-events: none;
	}
	.skin-bracket.bl { bottom: 3px; left: 3px; border-bottom: 2px solid; border-left: 2px solid; }
	.skin-bracket.br { bottom: 3px; right: 3px; border-bottom: 2px solid; border-right: 2px solid; }
</style>



