<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';

	interface Props {
		title: string;
		sub?: string;
		backHref?: string;
		backLabel?: string;
	}

	let { title, sub, backHref, backLabel }: Props = $props();

	function handleBack() {
		if (backHref) goto(backHref);
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && backHref) {
			handleBack();
		}
	}

	onMount(() => {
		window.addEventListener('keydown', handleKeydown);
		return () => {
			window.removeEventListener('keydown', handleKeydown);
		};
	});
</script>

<header class="rivals-page-header">
	<div class="phdr-left">
		<!-- Gold chamfered icon box -->
		<div class="phdr-icon-box">
			<span class="phdr-icon-glyph">◈</span>
		</div>
		<!-- Title + sub stacked -->
		<div class="phdr-text-col">
			<h2 class="phdr-title">{title}</h2>
			{#if sub}
				<div class="phdr-sub">{sub}</div>
			{/if}
		</div>
	</div>

	{#if backHref}
		<div class="phdr-right">
			<button class="rivals-esc-btn" onclick={handleBack} title="Return (Esc)">
				<div class="esc-pill">ESC</div>
				<span class="esc-label">{backLabel ?? 'BACK'}</span>
			</button>
		</div>
	{/if}
</header>

<style>
	.rivals-page-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 24px;
		height: 58px;
		flex-shrink: 0;
		background: #0f1520;
		border-bottom: 1px solid #1e293b;
		position: relative;
		gap: 16px;
		user-select: none;
	}

	.phdr-left {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.phdr-icon-box {
		width: 36px;
		height: 36px;
		flex-shrink: 0;
		background: linear-gradient(135deg, #fbbf24, #ca8a04);
		clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 0 15px rgba(245, 197, 24, 0.4);
	}

	.phdr-icon-glyph {
		color: #000000;
		font-size: 18px;
		font-weight: 900;
		line-height: 1;
	}

	.phdr-text-col {
		display: flex;
		flex-direction: column;
		gap: 1px;
	}

	.phdr-title {
		font-family: var(--f-hud);
		font-size: 24px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: #ffffff;
		line-height: 1;
		transform: skewX(-6deg);
		margin: 0;
		filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.6));
	}

	.phdr-sub {
		font-family: var(--f-mono);
		font-size: 10px;
		color: #22d3ee;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		font-weight: 700;
	}

	.phdr-right {
		display: flex;
		align-items: center;
	}

	.rivals-esc-btn {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		background: transparent;
		border: none;
		padding: 4px 10px;
		cursor: pointer;
		transition: all 0.15s ease;
		border-radius: 2px;
	}

	.rivals-esc-btn:hover {
		background: rgba(255, 255, 255, 0.08);
	}

	.esc-pill {
		padding: 2px 6px;
		background: #ffffff;
		color: #000000;
		font-family: var(--f-hud);
		font-weight: 900;
		font-size: 11px;
		border-radius: 2px;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
	}

	.esc-label {
		font-family: var(--f-hud);
		font-size: 14px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: #ffffff;
		filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.6));
	}

	.rivals-esc-btn:hover .esc-label {
		color: var(--rivals-gold);
	}
</style>



