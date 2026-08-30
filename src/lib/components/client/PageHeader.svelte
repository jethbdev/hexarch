<script lang="ts">
	import { goto } from '$app/navigation';

	interface Props {
		title: string;
		sub?: string;
		backHref?: string;
	}

	let { title, sub, backHref }: Props = $props();

	function handleBack() {
		if (backHref) goto(backHref);
	}
</script>

<header class="phdr">
	{#if backHref}
		<button class="ghost-btn back-btn" onclick={handleBack}>← BACK</button>
	{/if}
	<div class="phdr-text">
		<div class="phdr-title">{title}</div>
		{#if sub}
			<div class="phdr-sub">{sub}</div>
		{/if}
	</div>
</header>

<style>
	.phdr {
		display: flex;
		align-items: center;
		padding: 0 20px;
		height: 52px;
		flex-shrink: 0;
		background: linear-gradient(180deg, var(--panel), #0a0d0f);
		border-bottom: 1px solid var(--line);
		position: relative;
		gap: 14px;
	}

	.phdr::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(62, 230, 255, 0.35), transparent);
		pointer-events: none;
	}

	.back-btn {
		padding: 5px 12px;
		font-size: 9px;
		letter-spacing: 1px;
		flex-shrink: 0;
	}

	.phdr-text {
		display: flex;
		flex-direction: column;
		flex: 1;
	}

	.phdr-title {
		font-family: var(--f-display);
		font-size: 20px;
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
		margin-top: 3px;
	}
</style>

