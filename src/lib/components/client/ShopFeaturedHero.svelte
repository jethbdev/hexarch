<script lang="ts">
	import { goto } from '$app/navigation';
	import { Button } from '$lib/components/primitives';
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
	class="featured-hero"
	style="background:{bundle.bg};"
	role="button"
	tabindex="0"
	onclick={handleNavigate}
	onkeydown={(e) => { if (e.key === 'Enter') handleNavigate(); }}
>
	<div class="fh-glow" style="background:radial-gradient(ellipse at center,{bundle.color},transparent 70%);"></div>
	<div class="fh-big-text" style="color:{bundle.textColor || 'var(--text)'};">{bundle.name.toUpperCase()}</div>
	<div class="fh-badge">⭐ FEATURED</div>
	<div class="fh-disc-badge">{bundle.disc}</div>
	<div class="fh-info">
		<div class="fh-name" style="color:{bundle.textColor || 'var(--text)'};">{bundle.name}</div>
		<div class="fh-desc">{bundle.desc}</div>
		<div class="fh-price-row">
			<div class="fh-price">
				<span class="fh-old">{formatInt(bundle.price)} cr</span>
				<span class="fh-new">{formatInt(bundle.sale)} cr</span>
			</div>
			<Button variant="ghost" size="sm" onclick={handleNavigate}>VIEW BUNDLE</Button>
		</div>
	</div>
</div>

<style>
	.featured-hero {
		flex: 1;
		position: relative;
		border-radius: 4px;
		overflow: hidden;
		cursor: pointer;
		border: 1px solid rgba(255, 204, 68, 0.3);
		min-height: 140px;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		transition: all 0.18s;
	}

	.featured-hero:hover {
		border-color: rgba(255, 204, 68, 0.6);
		box-shadow: 0 0 28px rgba(255, 204, 68, 0.1);
		transform: translateY(-2px);
	}

	.featured-hero::before {
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			45deg,
			rgba(0, 0, 0, 0.08) 0px,
			rgba(0, 0, 0, 0.08) 1px,
			transparent 1px,
			transparent 8px
		);
		pointer-events: none;
		z-index: 1;
	}

	.fh-glow {
		position: absolute;
		inset: 0;
		opacity: 0.18;
		pointer-events: none;
		z-index: 0;
	}

	.fh-big-text {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -54%);
		font-family: var(--font-title);
		font-size: 44px;
		font-weight: 900;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		opacity: 0.22;
		white-space: nowrap;
		pointer-events: none;
		z-index: 1;
	}

	.fh-badge {
		position: absolute;
		top: 10px;
		left: 10px;
		z-index: 3;
		display: flex;
		align-items: center;
		gap: 5px;
		padding: 3px 8px;
		border-radius: 2px;
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.12em;
		background: rgba(255, 204, 68, 0.18);
		border: 1px solid rgba(255, 204, 68, 0.4);
		color: var(--gold);
		text-transform: uppercase;
	}

	.fh-disc-badge {
		position: absolute;
		top: 10px;
		right: 10px;
		z-index: 3;
		padding: 4px 8px;
		border-radius: 2px;
		font-family: var(--font-title);
		font-size: 13px;
		font-weight: 700;
		background: rgba(34, 238, 136, 0.15);
		border: 1px solid rgba(34, 238, 136, 0.35);
		color: var(--green);
	}

	.fh-info {
		position: relative;
		z-index: 2;
		padding: 12px 14px;
		background: linear-gradient(0deg, rgba(0, 0, 0, 0.75) 0%, transparent 100%);
	}

	.fh-name {
		font-family: var(--font-title);
		font-size: 16px;
		font-weight: 700;
		letter-spacing: 0.16em;
		text-transform: uppercase;
	}

	.fh-desc {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-muted);
		margin-top: 2px;
		letter-spacing: 0.05em;
	}

	.fh-price-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 7px;
	}

	.fh-price {
		font-family: var(--font-mono);
		font-size: 11px;
		display: flex;
		align-items: center;
		gap: 6px;
	}

	.fh-old {
		color: var(--text-dim);
		text-decoration: line-through;
		font-size: 9px;
	}

	.fh-new {
		color: var(--gold);
		font-size: 13px;
	}
</style>
