<script lang="ts">
	import type { Snippet } from 'svelte';
	import AmbientBackground from '$lib/components/layout/AmbientBackground.svelte';

	interface Props {
		children?: Snippet;
	}

	let { children }: Props = $props();
</script>

<div class="auth-page">
	<AmbientBackground />

	<div class="auth-topbar">
		<div class="auth-brand">
			<div class="auth-brand-icon">
				<svg viewBox="0 0 34 34" fill="none" stroke="var(--cyan)" stroke-width="1.5">
					<path d="M17 2 30 7v9c0 8-5.5 13.5-13 16C9.5 29.5 4 24 4 16V7l13-5z" />
					<path d="M11 17l4 4 8-8" stroke-linecap="round" stroke-linejoin="round" />
				</svg>
			</div>
			<div>
				<div class="auth-brand-name">COMMAND PROTOCOL</div>
				<div class="auth-brand-tag">TACTICAL COMMAND INTERFACE // v2.4.1</div>
			</div>
		</div>
	</div>

	<div class="auth-body">
		{@render children?.()}
	</div>
</div>

<style>
	.auth-page {
		display: flex;
		flex-direction: column;
		height: 100vh;
		width: 100%;
		position: relative;
		overflow: hidden;
		background: var(--bg);
	}

	/* ── top brand bar ── */
	.auth-topbar {
		display: flex;
		align-items: center;
		padding: 0 28px;
		height: 56px;
		flex-shrink: 0;
		border-bottom: 1px solid var(--line);
		position: relative;
		z-index: 10;
		background: linear-gradient(180deg, var(--panel), #0a0d0f);
	}

	.auth-topbar::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(62, 230, 255, 0.4), transparent);
		pointer-events: none;
	}

	.auth-brand {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.auth-brand-icon {
		width: 28px;
		height: 28px;
		filter: drop-shadow(0 0 6px rgba(62, 230, 255, 0.5));
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.auth-brand-icon svg {
		width: 100%;
		height: 100%;
	}

	.auth-brand-name {
		font-family: var(--f-display);
		font-size: 20px;
		letter-spacing: 2px;
		text-transform: uppercase;
		color: var(--ink);
		line-height: 1;
	}

	.auth-brand-tag {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		letter-spacing: 1.5px;
		text-transform: uppercase;
		margin-top: 2px;
	}

	/* ── center layout ── */
	.auth-body {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 20px;
		position: relative;
		z-index: 5;
	}
</style>

