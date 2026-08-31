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
	
	<div class="fh-header-tags">
		<div class="fh-badge">★ LIMITED SUPPLY DROP</div>
		<div class="fh-disc-badge">{bundle.disc}</div>
	</div>

	<div class="fh-info">
		<div class="fh-meta-row">
			<span class="fh-tag">// REQUISITION BUNDLE</span>
			<span class="fh-timer">48H WINDOW</span>
		</div>
		<div class="fh-name" style="color:{bundle.textColor || 'var(--ink)'};">{bundle.name}</div>
		<div class="fh-desc">{bundle.desc}</div>
		
		<div class="fh-price-row">
			<div class="fh-price">
				<span class="fh-old">{formatInt(bundle.price)} CR</span>
				<span class="fh-new">{formatInt(bundle.sale)} CR</span>
			</div>
			<button class="cta-btn fh-view-btn" onclick={handleNavigate}>
				<span>REQUISITION BUNDLE</span>
				<span>›</span>
			</button>
		</div>
	</div>
</div>

<style>
	.featured-hero {
		flex: 1;
		position: relative;
		cursor: pointer;
		background: #121824;
		border: 1px solid #28364a;
		min-height: 200px;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		transition: all 0.2s ease;
		overflow: hidden;
		padding: 18px 24px;
		clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
	}

	.featured-hero:hover {
		border-color: var(--rivals-gold);
		box-shadow: 0 0 32px rgba(245, 197, 24, 0.35);
		transform: translateY(-2px);
	}

	.fh-glow {
		position: absolute;
		inset: 0;
		opacity: 0.25;
		pointer-events: none;
		z-index: 0;
	}

	.fh-big-text {
		position: absolute;
		top: 45%;
		left: 50%;
		transform: translate(-50%, -50%);
		font-family: var(--f-hud);
		font-size: 72px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		opacity: 0.12;
		white-space: nowrap;
		pointer-events: none;
		z-index: 1;
	}

	.fh-header-tags {
		position: absolute;
		top: 14px;
		left: 14px;
		right: 14px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		z-index: 5;
	}

	.fh-badge {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		padding: 3px 10px;
		background: rgba(245, 197, 24, 0.2);
		border: 1px solid var(--rivals-gold);
		color: var(--rivals-gold);
		transform: skewX(-8deg);
		box-shadow: 0 0 10px rgba(245, 197, 24, 0.3);
	}

	.fh-disc-badge {
		font-family: var(--f-hud);
		font-size: 15px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		padding: 2px 10px;
		background: #ef4444;
		color: #ffffff;
		transform: skewX(-8deg);
		box-shadow: 0 0 12px rgba(239, 68, 68, 0.5);
	}

	.fh-info {
		position: relative;
		z-index: 5;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.fh-meta-row {
		display: flex;
		justify-content: space-between;
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		color: #94a3b8;
		letter-spacing: 0.08em;
	}

	.fh-tag { color: var(--rivals-gold); font-weight: 900; font-style: italic; }

	.fh-name {
		font-family: var(--f-hud);
		font-size: 32px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		line-height: 1;
		transform: skewX(-6deg);
		text-shadow: 0 0 20px rgba(245, 197, 24, 0.4);
	}

	.fh-desc {
		font-family: var(--f-mono);
		font-size: 9.5px;
		color: #cbd5e1;
		line-height: 1.4;
		max-width: 500px;
	}

	.fh-price-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 10px;
		padding-top: 10px;
		border-top: 1px solid #28364a;
	}

	.fh-price {
		display: flex;
		align-items: baseline;
		gap: 8px;
	}

	.fh-old {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 800;
		color: #64748b;
		text-decoration: line-through;
	}

	.fh-new {
		font-family: var(--f-hud);
		font-size: 24px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: var(--rivals-gold);
		text-shadow: 0 0 12px rgba(245, 197, 24, 0.5);
	}

	.fh-view-btn {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 10px 22px;
		font-family: var(--f-hud);
		font-size: 14px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		background: linear-gradient(90deg, #facc15, #ca8a04);
		color: #000000;
		border: none;
		transform: skewX(-10deg);
		box-shadow: 0 4px 16px rgba(245, 197, 24, 0.4);
	}

	.fh-view-btn span {
		transform: skewX(10deg);
	}

	.fh-view-btn:hover {
		filter: brightness(1.1);
		transform: skewX(-10deg) translateY(-2px);
		box-shadow: 0 6px 20px rgba(245, 197, 24, 0.6);
	}
</style>
