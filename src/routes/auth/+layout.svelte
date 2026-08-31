<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children?: Snippet;
	}

	let { children }: Props = $props();
</script>

<div class="rivals-auth-page">
	<!-- Split Canvas Background -->
	<div class="split-canvas-bg">
		<div class="canvas-left-mint"></div>
		<div class="canvas-right-emerald">
			<div class="emerald-halftone"></div>
		</div>
		<div class="decal-speedline-1"></div>
		<div class="decal-speedline-2"></div>
	</div>

	<div class="auth-topbar">
		<div class="auth-brand">
			<div class="auth-brand-icon">
				<svg viewBox="0 0 100 100" class="w-7 h-7 text-white" fill="none">
					<path
						d="M18 78L18 22L36 22L62 60L62 22L80 22L80 78L62 78L36 40L36 78L18 78Z"
						fill="#facc15"
					/>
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
	.rivals-auth-page {
		display: flex;
		flex-direction: column;
		height: 100vh;
		width: 100%;
		position: relative;
		overflow: hidden;
		background: #0c1017;
	}

	.split-canvas-bg {
		position: absolute;
		inset: 0;
		pointer-events: none;
		overflow: hidden;
		z-index: 0;
	}

	.canvas-left-mint {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #d4e4f0 0%, #e2edf5 50%, #c8dceb 100%);
		background-image: radial-gradient(rgba(0, 0, 0, 0.15) 1.2px, transparent 1.2px);
		background-size: 8px 8px;
		clip-path: polygon(0 0, 68% 0, 56% 100%, 0 100%);
	}

	.canvas-right-emerald {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #38a169 0%, #2f855a 50%, #1e5a3c 100%);
		clip-path: polygon(68% 0, 100% 0, 100% 100%, 56% 100%);
	}

	.emerald-halftone {
		position: absolute;
		inset: 0;
		background-image: radial-gradient(rgba(0, 0, 0, 0.18) 1.5px, transparent 1.5px);
		background-size: 8px 8px;
		opacity: 0.25;
	}

	.decal-speedline-1 {
		position: absolute;
		top: 96px;
		left: 40px;
		width: 16px;
		height: 32px;
		background: rgba(15, 23, 42, 0.12);
		clip-path: polygon(0 0, 100% 50%, 0 100%);
	}

	.decal-speedline-2 {
		position: absolute;
		bottom: 112px;
		left: 24px;
		width: 20px;
		height: 40px;
		background: rgba(56, 189, 248, 0.8);
		clip-path: polygon(0 100%, 100% 0, 0 0);
	}

	/* ── top brand bar ── */
	.auth-topbar {
		display: flex;
		align-items: center;
		padding: 0 28px;
		height: 56px;
		flex-shrink: 0;
		border-bottom: 1px solid #28364a;
		position: relative;
		z-index: 10;
		background: rgba(18, 24, 36, 0.94);
	}

	.auth-topbar::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(245, 197, 24, 0.5), transparent);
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
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.auth-brand-name {
		font-family: var(--f-hud);
		font-size: 20px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		color: #ffffff;
		line-height: 1;
	}

	.auth-brand-tag {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: var(--rivals-gold);
		letter-spacing: 0.08em;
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

