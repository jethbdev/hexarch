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
		<button class="back-btn" onclick={handleBack}>← BACK</button>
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
		height: 50px;
		flex-shrink: 0;
		background: linear-gradient(180deg, rgba(59, 130, 246, 0.04), transparent);
		border-bottom: 1px solid var(--border-dim);
		position: relative;
		gap: 12px;
	}

	.phdr::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.35), transparent);
		pointer-events: none;
	}

	.back-btn {
		padding: 5px 13px;
		border: 1px solid var(--border-primary);
		background: rgba(59, 130, 246, 0.04);
		border-radius: 3px;
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.12em;
		color: var(--text-muted);
		transition: all 0.14s;
		text-transform: uppercase;
		cursor: pointer;
		flex-shrink: 0;
	}

	.back-btn:hover {
		border-color: rgba(59, 130, 246, 0.45);
		color: var(--primary);
		background: rgba(59, 130, 246, 0.08);
	}

	.phdr-text {
		display: flex;
		flex-direction: column;
		flex: 1;
	}

	.phdr-title {
		font-family: var(--font-title);
		font-size: 20px;
		font-weight: 700;
		letter-spacing: 0.2em;
		text-transform: uppercase;
	}

	.phdr-sub {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.15em;
		text-transform: uppercase;
		margin-top: 2px;
	}
</style>
