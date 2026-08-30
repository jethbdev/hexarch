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
		border: 1px solid rgba(255, 176, 32, 0.35);
		min-height: 180px;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
		overflow: hidden;
		padding: 18px 20px;
	}

	.featured-hero:hover {
		border-color: var(--amber);
		box-shadow: 0 0 32px rgba(255, 176, 32, 0.3);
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
		font-family: var(--f-display);
		font-size: 64px;
		font-weight: 900;
		letter-spacing: 4px;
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
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		letter-spacing: 1px;
		padding: 3px 8px;
		background: rgba(255, 176, 32, 0.2);
		border: 1px solid var(--amber);
		color: var(--amber);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
		box-shadow: 0 0 10px rgba(255, 176, 32, 0.3);
	}

	.fh-disc-badge {
		font-family: var(--f-display);
		font-size: 16px;
		letter-spacing: 1px;
		padding: 2px 8px;
		background: var(--red);
		color: #fff;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
		box-shadow: 0 0 12px rgba(255, 70, 85, 0.4);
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
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.fh-tag { color: var(--amber); font-weight: 700; }

	.fh-name {
		font-family: var(--f-display);
		font-size: 28px;
		letter-spacing: 2px;
		line-height: 1;
		text-shadow: 0 0 20px rgba(255, 176, 32, 0.4);
	}

	.fh-desc {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		line-height: 1.35;
		max-width: 500px;
	}

	.fh-price-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 8px;
		padding-top: 8px;
		border-top: 1px solid rgba(255, 255, 255, 0.08);
	}

	.fh-price {
		display: flex;
		align-items: baseline;
		gap: 8px;
	}

	.fh-old {
		font-family: var(--f-mono);
		font-size: 10px;
		color: var(--ink-faint);
		text-decoration: line-through;
	}

	.fh-new {
		font-family: var(--f-display);
		font-size: 22px;
		letter-spacing: 1px;
		color: var(--amber);
		text-shadow: 0 0 12px rgba(255, 176, 32, 0.5);
	}

	.fh-view-btn {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 8px 18px;
		font-size: 14px;
		letter-spacing: 1.5px;
		background: linear-gradient(135deg, var(--amber), #e09010);
		color: #04080c;
		font-weight: 700;
	}
</style>
