<script lang="ts">
	import { goto } from '$app/navigation';
	import { Button, Badge } from '$lib/components/primitives';
	import { formatInt } from '$lib/format';
	import type { Bundle } from '$lib/data/player';

	interface Props {
		bundle: Bundle;
	}

	let { bundle }: Props = $props();

	function handleNavigate() {
		goto(`/shop/${bundle.id}`);
	}
</script>

<div
	class="bundle-card"
	class:ft={bundle.featured}
	role="button"
	tabindex="0"
	onclick={handleNavigate}
	onkeydown={(e) => { if (e.key === 'Enter') handleNavigate(); }}
>
	{#if bundle.featured}
		<span class="ft-badge">⭐ FEATURED</span>
	{/if}
	<div class="bundle-banner" style="background:{bundle.bg};">
		<span class="bb-text" style="color:{bundle.textColor || 'var(--text)'};text-shadow:0 0 24px {bundle.textColor || 'var(--text)'};">{bundle.name.toUpperCase()}</span>
	</div>
	<div class="bundle-body">
		<div class="bname" style="color:{bundle.textColor || 'var(--text)'};">{bundle.name}</div>
		<div class="bdesc">{bundle.desc}</div>
		<div class="bunits">
			{#each bundle.units as unitName (unitName)}
				<span class="bunit-tag">{unitName}</span>
			{/each}
		</div>
		<div class="bprice-row">
			<div class="bprice">
				<span class="bold-price">{formatInt(bundle.price)}</span>
				<span class="bnew-price">{formatInt(bundle.sale)} cr</span>
				<Badge variant="green">{bundle.disc}</Badge>
			</div>
			<Button variant="ghost" size="sm" onclick={handleNavigate}>VIEW</Button>
		</div>
	</div>
</div>

<style>
	.bundle-card {
		background: linear-gradient(160deg, rgba(59, 130, 246, 0.04), rgba(0, 0, 0, 0.3));
		border: 1px solid rgba(59, 130, 246, 0.12);
		border-radius: 3px;
		overflow: hidden;
		cursor: pointer;
		transition: all 0.14s;
		position: relative;
	}

	.bundle-card:hover {
		border-color: rgba(59, 130, 246, 0.28);
		transform: translateY(-2px);
		box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);
	}

	.bundle-card.ft {
		border-color: rgba(255, 204, 68, 0.28);
	}

	.bundle-card.ft:hover {
		border-color: rgba(255, 204, 68, 0.5);
	}

	.ft-badge {
		position: absolute;
		top: 7px;
		left: 7px;
		z-index: 4;
		background: rgba(255, 204, 68, 0.15);
		border: 1px solid rgba(255, 204, 68, 0.35);
		padding: 2px 6px;
		border-radius: 2px;
		font-family: var(--font-mono);
		font-size: 7px;
		letter-spacing: 0.1em;
		color: var(--gold);
		text-transform: uppercase;
	}

	.bundle-banner {
		height: 84px;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		overflow: hidden;
	}

	.bundle-banner::before {
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			45deg,
			rgba(0, 0, 0, 0.1) 0px,
			rgba(0, 0, 0, 0.1) 1px,
			transparent 1px,
			transparent 8px
		);
		pointer-events: none;
	}

	.bb-text {
		font-family: var(--font-title);
		font-size: 20px;
		font-weight: 900;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		opacity: 0.92;
		position: relative;
		z-index: 1;
	}

	.bundle-body {
		padding: 11px;
	}

	.bname {
		font-family: var(--font-title);
		font-size: 13px;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		margin-bottom: 2px;
	}

	.bdesc {
		font-size: 9px;
		color: var(--text-muted);
		margin-bottom: 7px;
		font-style: italic;
		line-height: 1.4;
	}

	.bunits {
		display: flex;
		flex-wrap: wrap;
		gap: 3px;
		margin-bottom: 9px;
	}

	.bunit-tag {
		font-family: var(--font-mono);
		font-size: 7px;
		letter-spacing: 0.05em;
		color: var(--text-dim);
		background: rgba(59, 130, 246, 0.04);
		border: 1px solid rgba(59, 130, 246, 0.08);
		padding: 2px 4px;
		border-radius: 2px;
	}

	.bprice-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.bprice {
		font-family: var(--font-mono);
		font-size: 11px;
		display: flex;
		align-items: center;
		gap: 5px;
	}

	.bold-price {
		color: var(--text-dim);
		text-decoration: line-through;
		font-size: 9px;
	}

	.bnew-price {
		color: var(--gold);
	}
</style>
