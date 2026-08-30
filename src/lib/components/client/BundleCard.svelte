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
				<span class="bunit-tag">{unitName}</span>
			{/each}
		</div>
		<div class="bprice-row">
			<div class="bprice">
				<span class="bold-price">{formatInt(bundle.price)}</span>
				<span class="bnew-price">{formatInt(bundle.sale)} CR</span>
				<span class="bdisc-tag">{bundle.disc}</span>
			</div>
			<button class="ghost-btn bview-btn" onclick={handleNavigate}>VIEW</button>
		</div>
	</div>
</div>

<style>
	.bundle-card {
		background: var(--panel);
		border: 1px solid var(--line);
		overflow: hidden;
		cursor: pointer;
		transition: all 0.15s;
		position: relative;
	}

	.bundle-card:hover {
		border-color: var(--cyan);
		transform: translateY(-2px);
		box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);
	}

	.bundle-card.ft {
		border-color: rgba(255, 176, 32, 0.35);
	}

	.bundle-card.ft:hover {
		border-color: var(--amber);
	}

	.ft-badge {
		position: absolute;
		top: 7px;
		left: 7px;
		z-index: 4;
		background: rgba(255, 176, 32, 0.2);
		border: 1px solid rgba(255, 176, 32, 0.5);
		padding: 2px 6px;
		font-family: var(--f-mono);
		font-size: 7.5px;
		letter-spacing: 1px;
		color: var(--amber);
		text-transform: uppercase;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.bundle-banner {
		height: 84px;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		overflow: hidden;
	}

	.bb-text {
		font-family: var(--f-display);
		font-size: 24px;
		letter-spacing: 2px;
		text-transform: uppercase;
		opacity: 0.92;
		position: relative;
		z-index: 1;
	}

	.bundle-body {
		padding: 12px;
	}

	.bname {
		font-family: var(--f-head);
		font-size: 13px;
		font-weight: 700;
		letter-spacing: 1px;
		text-transform: uppercase;
		margin-bottom: 2px;
	}

	.bdesc {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		margin-bottom: 8px;
		line-height: 1.4;
	}

	.bunits {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
		margin-bottom: 10px;
	}

	.bunit-tag {
		font-family: var(--f-mono);
		font-size: 7.5px;
		letter-spacing: 0.5px;
		color: var(--ink-dim);
		background: var(--panel-2);
		border: 1px solid var(--line);
		padding: 2px 5px;
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	.bprice-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.bprice {
		font-family: var(--f-mono);
		font-size: 11px;
		display: flex;
		align-items: center;
		gap: 6px;
	}

	.bold-price {
		color: var(--ink-faint);
		text-decoration: line-through;
		font-size: 9px;
	}

	.bnew-price {
		color: var(--amber);
		font-weight: 700;
	}

	.bdisc-tag {
		font-family: var(--f-mono);
		font-size: 8px;
		padding: 1px 4px;
		color: var(--green);
		background: rgba(62, 255, 163, 0.1);
		border: 1px solid rgba(62, 255, 163, 0.3);
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	.bview-btn {
		padding: 4px 10px;
		font-size: 9px;
		letter-spacing: 1px;
	}
</style>

