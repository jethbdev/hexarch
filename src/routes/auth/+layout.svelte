<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children?: Snippet;
	}

	let { children }: Props = $props();
</script>

<div class="auth-page">
	<div class="auth-bg-grid"></div>
	<div class="auth-bg-glow-l"></div>
	<div class="auth-bg-glow-r"></div>

	<div class="auth-topbar">
		<div class="auth-brand">
			<div class="auth-brand-icon">⚓</div>
			<div>
				<div class="auth-brand-name">HEX NAVAL TACTICS</div>
				<div class="auth-brand-tag">COMMAND INTERFACE · v2.4.1</div>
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
		background: var(--bg-deep);
	}

	/* ── animated background grid lines ── */
	.auth-bg-grid {
		position: absolute;
		inset: 0;
		pointer-events: none;
		z-index: 0;
		background-image:
			repeating-linear-gradient(0deg, transparent, transparent 59px, rgba(59, 130, 246, 0.04) 60px),
			repeating-linear-gradient(90deg, transparent, transparent 59px, rgba(59, 130, 246, 0.04) 60px);
		animation: gridDrift 20s linear infinite;
	}

	@keyframes gridDrift {
		from {
			background-position: 0 0;
		}
		to {
			background-position: 60px 60px;
		}
	}

	/* ── background glow blobs ── */
	.auth-bg-glow-l {
		position: absolute;
		left: -200px;
		top: 10%;
		width: 600px;
		height: 600px;
		border-radius: 50%;
		background: radial-gradient(ellipse, rgba(59, 130, 246, 0.09), transparent 70%);
		pointer-events: none;
		z-index: 0;
	}

	.auth-bg-glow-r {
		position: absolute;
		right: -150px;
		bottom: 5%;
		width: 500px;
		height: 500px;
		border-radius: 50%;
		background: radial-gradient(ellipse, rgba(168, 85, 247, 0.06), transparent 70%);
		pointer-events: none;
		z-index: 0;
	}

	/* ── top brand bar ── */
	.auth-topbar {
		display: flex;
		align-items: center;
		padding: 0 28px;
		height: 52px;
		flex-shrink: 0;
		border-bottom: 1px solid var(--border-dim);
		position: relative;
		z-index: 10;
		background: linear-gradient(180deg, rgba(2, 8, 18, 0.96), rgba(5, 14, 28, 0.9));
	}

	.auth-topbar::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(
			90deg,
			transparent 0%,
			rgba(59, 130, 246, 0.4) 40%,
			rgba(59, 130, 246, 0.25) 60%,
			transparent
		);
		pointer-events: none;
	}

	.auth-brand {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.auth-brand-icon {
		width: 30px;
		height: 30px;
		border-radius: 3px;
		border: 1px solid rgba(59, 130, 246, 0.35);
		background: rgba(59, 130, 246, 0.08);
		display: grid;
		place-items: center;
		font-size: 14px;
		box-shadow: 0 0 12px rgba(59, 130, 246, 0.12);
	}

	.auth-brand-name {
		font-family: var(--font-title);
		font-size: 16px;
		font-weight: 700;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		color: var(--text);
	}

	.auth-brand-tag {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		letter-spacing: 0.18em;
		text-transform: uppercase;
		margin-left: 2px;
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
