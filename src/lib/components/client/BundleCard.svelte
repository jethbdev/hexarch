<script lang="ts">
	import { goto } from '$app/navigation';
	import { formatInt } from '$lib/format';
	import type { Bundle } from '$lib/data/player';

	interface Props {
		bundle: Bundle;
	}

	let { bundle }: Props = $props();

	function handleNavigate() {
		goto(`/client/shop/${bundle.id}`);
	}
</script>

<div
	class="rivals-bundle-card"
	class:ft={bundle.featured}
	role="button"
	tabindex="0"
	onclick={handleNavigate}
	onkeydown={(e) => {
		if (e.key === 'Enter') handleNavigate();
	}}
>
	{#if bundle.featured}
		<span class="ft-badge">★ FEATURED</span>
	{/if}

	<div class="bundle-banner" style="background:{bundle.bg};">
		<div class="banner-grid"></div>
		<span
			class="bb-text"
			style="color:{bundle.textColor || '#ffffff'};text-shadow:0 0 24px {bundle.textColor || '#ffffff'};"
		>
			{bundle.name.toUpperCase()}
		</span>
	</div>

	<div class="bundle-body">
		<h4 class="bname" style="color:{bundle.textColor || '#ffffff'};">{bundle.name}</h4>
		<p class="bdesc">{bundle.desc}</p>

		<div class="bunits">
			{#each bundle.units as unitName (unitName)}
				<span class="bunit-tag">◈ {unitName}</span>
			{/each}
		</div>

		<div class="bprice-row">
			<div class="bprice">
				<span class="bold-price">{formatInt(bundle.price)}</span>
				<span class="bnew-price">{formatInt(bundle.sale)} CR</span>
				<span class="bdisc-tag">{bundle.disc}</span>
			</div>
			<button class="bview-btn" onclick={handleNavigate}>VIEW ›</button>
		</div>
	</div>
</div>

<style>
	.rivals-bundle-card {
		background: #121824;
		border: 1px solid #28364a;
		overflow: hidden;
		cursor: pointer;
		transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
		position: relative;
		display: flex;
		flex-direction: column;
		user-select: none;
		clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
	}

	.rivals-bundle-card:hover {
		border-color: #38bdf8;
		transform: translateY(-3px);
		box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6), 0 0 16px rgba(56, 189, 248, 0.3);
	}

	.rivals-bundle-card.ft {
		border-color: rgba(245, 197, 24, 0.5);
	}

	.rivals-bundle-card.ft:hover {
		border-color: var(--rivals-gold);
		box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6), 0 0 20px rgba(245, 197, 24, 0.4);
	}

	.ft-badge {
		position: absolute;
		top: 8px;
		left: 8px;
		z-index: 5;
		background: var(--rivals-gold);
		padding: 2px 8px;
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		color: #000000;
		text-transform: uppercase;
		transform: skewX(-8deg);
		box-shadow: 0 0 10px rgba(245, 197, 24, 0.6);
	}

	.bundle-banner {
		height: 95px;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		overflow: hidden;
		border-bottom: 1px solid #28364a;
	}

	.banner-grid {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
		background-size: 14px 14px;
	}

	.bb-text {
		font-family: var(--f-hud);
		font-size: 26px;
		letter-spacing: 0.04em;
		font-weight: 900;
		font-style: italic;
		text-align: center;
		position: relative;
		z-index: 2;
		transform: skewX(-8deg);
	}

	.bundle-body {
		padding: 12px;
		display: flex;
		flex-direction: column;
		gap: 6px;
		flex: 1;
	}

	.bname {
		font-family: var(--f-hud);
		font-size: 20px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		line-height: 1;
		transform: skewX(-6deg);
		margin: 0;
	}

	.bdesc {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: #94a3b8;
		line-height: 1.35;
		margin: 0;
	}

	.bunits {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
		margin-top: 2px;
	}

	.bunit-tag {
		font-family: var(--f-hud);
		font-size: 9px;
		font-weight: 800;
		padding: 2px 6px;
		background: #0b0f17;
		border: 1px solid #232f42;
		color: #94a3b8;
		transform: skewX(-6deg);
	}

	.bprice-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 6px;
		padding-top: 8px;
		border-top: 1px solid #232f42;
	}

	.bprice {
		display: flex;
		align-items: baseline;
		gap: 6px;
	}

	.bold-price {
		font-family: var(--f-mono);
		font-size: 10px;
		color: #64748b;
		text-decoration: line-through;
	}

	.bnew-price {
		font-family: var(--f-hud);
		font-size: 20px;
		font-weight: 900;
		font-style: italic;
		color: var(--rivals-gold);
	}

	.bdisc-tag {
		font-family: var(--f-hud);
		font-size: 9px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
		background: #ef4444;
		padding: 1px 5px;
		transform: skewX(-6deg);
	}

	.bview-btn {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		font-style: italic;
		padding: 4px 12px;
		letter-spacing: 0.08em;
		background: #1e293b;
		border: 1px solid #334155;
		color: #ffffff;
		cursor: pointer;
		transform: skewX(-8deg);
		transition: all 0.15s ease;
	}

	.bview-btn:hover {
		background: var(--rivals-gold);
		color: #000000;
		border-color: var(--rivals-gold);
	}
</style>


