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

<header class="phdr">
	<div class="phdr-left">
		<div class="phdr-title">{title}</div>
		{#if sub}
			<div class="phdr-sub">{sub}</div>
		{/if}
	</div>

	{#if backHref}
		<div class="phdr-right">
			<button class="tactical-back-btn" onclick={handleBack} title="Return (Esc)">
				<span class="tbb-arrow">‹</span>
				<span class="tbb-label">{backLabel ?? 'RETURN'}</span>
				<span class="tbb-key">ESC</span>
			</button>
		</div>
	{/if}
</header>

<style>
	.phdr {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 20px;
		height: 54px;
		flex-shrink: 0;
		background: linear-gradient(180deg, var(--panel), #10161e);
		border-bottom: 1px solid var(--line);
		position: relative;
		gap: 16px;
	}

	.phdr::after {
		content: '';
		position: absolute;
		bottom: -1px;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(62, 230, 255, 0.4), transparent);
		pointer-events: none;
	}

	.phdr-left {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.phdr-title {
		font-family: var(--f-display);
		font-size: 22px;
		letter-spacing: 2px;
		text-transform: uppercase;
		color: var(--ink);
		line-height: 1;
	}

	.phdr-sub {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		letter-spacing: 1px;
		text-transform: uppercase;
	}

	.phdr-right {
		display: flex;
		align-items: center;
	}

	.tactical-back-btn {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		background: var(--panel-2);
		border: 1px solid var(--line-strong);
		padding: 6px 14px;
		cursor: pointer;
		color: var(--silver);
		clip-path: polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px);
		transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
		position: relative;
		overflow: hidden;
	}

	.tactical-back-btn:hover {
		background: var(--panel-silver);
		border-color: var(--cyan);
		color: var(--ink);
		box-shadow: 0 0 16px rgba(62, 230, 255, 0.25);
		transform: translateX(-2px);
	}

	.tactical-back-btn:active {
		transform: translateX(0);
	}

	.tbb-arrow {
		font-family: var(--f-display);
		font-size: 16px;
		line-height: 1;
		color: var(--cyan);
		transition: transform 0.18s ease;
	}

	.tactical-back-btn:hover .tbb-arrow {
		transform: translateX(-2px);
	}

	.tbb-label {
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 1.5px;
		text-transform: uppercase;
	}

	.tbb-key {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 600;
		color: var(--ink-dim);
		background: rgba(255, 255, 255, 0.06);
		border: 1px solid var(--line);
		padding: 2px 5px;
		border-radius: 2px;
		letter-spacing: 0.5px;
	}

	.tactical-back-btn:hover .tbb-key {
		border-color: rgba(62, 230, 255, 0.4);
		color: var(--cyan);
	}
</style>


