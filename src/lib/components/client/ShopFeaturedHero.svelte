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
	class="featured-hero panel clip accent-amber"
	style="background:{bundle.bg};"
	role="button"
	tabindex="0"
	onclick={handleNavigate}
	onkeydown={(e) => {
		if (e.key === 'Enter') handleNavigate();
	}}
>
	<div
		class="fh-glow"
		style="background:radial-gradient(ellipse at center,{bundle.color},transparent 70%);"
	></div>
	<div class="fh-big-text" style="color:{bundle.textColor || 'var(--ink)'};">
		{bundle.name.toUpperCase()}
	</div>
	<div class="fh-badge">★ FEATURED DEAL</div>
	<div class="fh-disc-badge">{bundle.disc}</div>
	<div class="fh-info">
		<div class="fh-name" style="color:{bundle.textColor || 'var(--ink)'};">{bundle.name}</div>
		<div class="fh-desc">{bundle.desc}</div>
		<div class="fh-price-row">
			<div class="fh-price">
				<span class="fh-old">{formatInt(bundle.price)} CR</span>
				<span class="fh-new">{formatInt(bundle.sale)} CR</span>
			</div>
			<button class="cta-btn fh-view-btn" onclick={handleNavigate}>VIEW BUNDLE</button>
		</div>
	</div>
</div>

<style>
	.featured-hero {
		flex: 1;
		position: relative;
		cursor: pointer;
		border: 1px solid rgba(255, 176, 32, 0.3);
		min-height: 150px;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		transition: all 0.18s;
	}

	.featured-hero:hover {
		border-color: var(--amber);
		box-shadow: 0 0 28px rgba(255, 176, 32, 0.2);
		transform: translateY(-2px);
	}

	.fh-glow {
		position: absolute;
		inset: 0;
		opacity: 0.22;
		pointer-events: none;
		z-index: 0;
	}

	.fh-big-text {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -54%);
		font-family: var(--f-display);
		font-size: 54px;
		font-weight: 900;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		opacity: 0.15;
		white-space: nowrap;
		pointer-events: none;
		z-index: 1;
	}

	.fh-badge {
		position: absolute;
		top: 12px;
		left: 12px;
		z-index: 3;
		display: flex;
		align-items: center;
		gap: 5px;
		padding: 3px 8px;
		font-family: var(--f-mono);
		font-size: 8.5px;
		letter-spacing: 1px;
		background: rgba(255, 176, 32, 0.18);
		border: 1px solid rgba(255, 176, 32, 0.5);
		color: var(--amber);
		text-transform: uppercase;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.fh-disc-badge {
		position: absolute;
		top: 12px;
		right: 12px;
		z-index: 3;
		padding: 4px 10px;
		font-family: var(--f-head);
		font-size: 13px;
		font-weight: 700;
		background: rgba(62, 255, 163, 0.15);
		border: 1px solid rgba(62, 255, 163, 0.4);
		color: var(--green);
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}

	.fh-info {
		position: relative;
		z-index: 2;
		padding: 14px 18px;
		background: linear-gradient(0deg, rgba(8, 9, 11, 0.85) 0%, transparent 100%);
	}

	.fh-name {
		font-family: var(--f-display);
		font-size: 22px;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		line-height: 1;
	}

	.fh-desc {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		margin-top: 3px;
		letter-spacing: 0.5px;
	}

	.fh-price-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 8px;
	}

	.fh-price {
		font-family: var(--f-mono);
		font-size: 11px;
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.fh-old {
		color: var(--ink-faint);
		text-decoration: line-through;
		font-size: 9.5px;
	}

	.fh-new {
		color: var(--amber);
		font-size: 14px;
		font-weight: 700;
	}

	.fh-view-btn {
		padding: 6px 14px;
		font-size: 12px;
		letter-spacing: 1px;
	}
</style>

