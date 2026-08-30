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
	class="bundle-card panel clip-sm accent-cyan"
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
			style="color:{bundle.textColor || 'var(--ink)'};text-shadow:0 0 24px {bundle.textColor || 'var(--ink)'};"
		>
			{bundle.name.toUpperCase()}
		</span>
	</div>

	<div class="bundle-body">
		<div class="bname" style="color:{bundle.textColor || 'var(--ink)'};">{bundle.name}</div>
		<div class="bdesc">{bundle.desc}</div>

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
			<button class="ghost-btn bview-btn" onclick={handleNavigate}>VIEW ›</button>
		</div>
	</div>
</div>

<style>
	.bundle-card {
		background: var(--panel);
		border: 1px solid var(--line);
		overflow: hidden;
		cursor: pointer;
		transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
		position: relative;
		display: flex;
		flex-direction: column;
	}

	.bundle-card:hover {
		border-color: var(--cyan);
		transform: translateY(-3px);
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5), 0 0 16px rgba(62, 230, 255, 0.2);
	}

	.bundle-card.ft {
		border-color: rgba(255, 176, 32, 0.35);
	}

	.bundle-card.ft:hover {
		border-color: var(--amber);
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5), 0 0 16px rgba(255, 176, 32, 0.25);
	}

	.ft-badge {
		position: absolute;
		top: 8px;
		left: 8px;
		z-index: 5;
		background: rgba(255, 176, 32, 0.2);
		border: 1px solid var(--amber);
		padding: 2px 7px;
		font-family: var(--f-mono);
		font-size: 7.5px;
		font-weight: 700;
		letter-spacing: 1px;
		color: var(--amber);
		text-transform: uppercase;
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
		box-shadow: 0 0 8px rgba(255, 176, 32, 0.4);
	}

	.bundle-banner {
		height: 90px;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		overflow: hidden;
		border-bottom: 1px solid var(--line);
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
		font-family: var(--f-display);
		font-size: 24px;
		letter-spacing: 2px;
		font-weight: 900;
		text-align: center;
		position: relative;
		z-index: 2;
	}

	.bundle-body {
		padding: 12px;
		display: flex;
		flex-direction: column;
		gap: 6px;
		flex: 1;
	}

	.bname {
		font-family: var(--f-display);
		font-size: 18px;
		letter-spacing: 1px;
		line-height: 1;
	}

	.bdesc {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		line-height: 1.35;
	}

	.bunits {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
		margin-top: 2px;
	}

	.bunit-tag {
		font-family: var(--f-mono);
		font-size: 7.5px;
		padding: 2px 6px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		color: var(--ink-dim);
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	.bprice-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 6px;
		padding-top: 8px;
		border-top: 1px solid var(--line);
	}

	.bprice {
		display: flex;
		align-items: baseline;
		gap: 6px;
	}

	.bold-price {
		font-family: var(--f-mono);
		font-size: 9px;
		color: var(--ink-faint);
		text-decoration: line-through;
	}

	.bnew-price {
		font-family: var(--f-display);
		font-size: 18px;
		letter-spacing: 1px;
		color: var(--amber);
	}

	.bdisc-tag {
		font-family: var(--f-mono);
		font-size: 7.5px;
		font-weight: 700;
		color: var(--red);
		background: rgba(255, 70, 85, 0.1);
		border: 1px solid rgba(255, 70, 85, 0.3);
		padding: 1px 4px;
	}

	.bview-btn {
		font-family: var(--f-mono);
		font-size: 8.5px;
		padding: 4px 10px;
		letter-spacing: 1px;
	}
</style>

