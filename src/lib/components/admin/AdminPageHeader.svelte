<script lang="ts">
	interface Props {
		eyebrow: string;
		title: string;
		sub?: string;
		children?: import('svelte').Snippet;
	}
	let { eyebrow, title, sub, children }: Props = $props();
</script>

<div class="phdr">
	<div class="phdr-left">
		<div class="phdr-eyebrow">{eyebrow}</div>
		<div class="phdr-title">{title}</div>
		{#if sub}
			<div class="phdr-sub">{sub}</div>
		{/if}
	</div>
	{#if children}
		<div class="phdr-actions">
			{@render children()}
		</div>
	{/if}
</div>

<style>
	.phdr {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		margin-bottom: 20px;
		padding-bottom: 16px;
		border-bottom: 1px solid var(--border-dim);
		position: relative;
	}

	.phdr::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, rgba(59, 130, 246, 0.4), transparent);
		pointer-events: none;
	}

	.phdr-eyebrow {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--red);
		letter-spacing: 0.25em;
		text-transform: uppercase;
		margin-bottom: 4px;
		display: flex;
		align-items: center;
		gap: 6px;
	}

	.phdr-eyebrow::before {
		content: '';
		width: 12px;
		height: 1px;
		background: var(--red);
	}

	.phdr-title {
		font-family: var(--font-title);
		font-size: 24px;
		font-weight: 700;
		letter-spacing: 0.2em;
		text-transform: uppercase;
	}

	.phdr-sub {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		margin-top: 3px;
		letter-spacing: 0.1em;
	}

	.phdr-actions {
		display: flex;
		gap: 7px;
		align-items: center;
	}
</style>
