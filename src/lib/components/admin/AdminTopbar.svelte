<script lang="ts">
	import { Badge } from '$lib/components/primitives';
	import StatusDot from '$lib/components/primitives/StatusDot.svelte';

	let utcTime = $state('');

	$effect(() => {
		function updateClock() {
			const now = new Date();
			const h = String(now.getUTCHours()).padStart(2, '0');
			const m = String(now.getUTCMinutes()).padStart(2, '0');
			const s = String(now.getUTCSeconds()).padStart(2, '0');
			utcTime = `${h}:${m}:${s} UTC`;
		}
		updateClock();
		const interval = setInterval(updateClock, 1000);
		return () => clearInterval(interval);
	});
</script>

<div class="topbar">
	<div class="tb-logo">
		<div class="tb-logo-icon">
			<svg viewBox="0 0 100 100" class="w-5 h-5 text-white" fill="none">
				<path
					d="M18 78L18 22L36 22L62 60L62 22L80 22L80 78L62 78L36 40L36 78L18 78Z"
					fill="#facc15"
				/>
			</svg>
		</div>
		<div>
			<div class="tb-logo-text">HNT ADMIN</div>
			<div class="tb-logo-sub">COMMAND CENTER</div>
		</div>
	</div>
	<div class="tb-spacer"></div>
	<div class="tb-meta">
		<div class="live-indicator">
			<StatusDot status="online" pulse />
			<span class="live-label">LIVE MATCHES</span>
		</div>
		<Badge variant="red">SEASON 04 ACTIVE</Badge>
		<div class="tb-admin">
			<div class="tb-av">S</div>
			<div>
				<div class="tb-aname">SYS_ROOT</div>
				<div class="tb-arole">SUPER ADMIN</div>
			</div>
		</div>
		<div class="tb-time">{utcTime}</div>
	</div>
</div>

<style>
	.topbar {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		height: 48px;
		z-index: 200;
		display: flex;
		align-items: center;
		padding: 0 16px;
		gap: 12px;
		background: rgba(14, 18, 26, 0.98);
		border-bottom: 1px solid #28364a;
	}

	.topbar::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(
			90deg,
			transparent,
			rgba(245, 197, 24, 0.6) 20%,
			rgba(56, 189, 248, 0.4) 60%,
			transparent
		);
		pointer-events: none;
	}

	.tb-logo {
		display: flex;
		align-items: center;
		gap: 10px;
		padding-right: 16px;
		border-right: 1px solid #28364a;
	}

	.tb-logo-icon {
		width: 32px;
		height: 32px;
		background: rgba(245, 197, 24, 0.15);
		border: 1px solid var(--rivals-gold);
		display: grid;
		place-items: center;
		transform: skewX(-8deg);
	}

	.tb-logo-text {
		font-family: var(--f-hud);
		font-size: 15px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		color: #ffffff;
		transform: skewX(-4deg);
	}

	.tb-logo-sub {
		font-family: var(--f-hud);
		font-size: 9px;
		font-weight: 800;
		color: var(--rivals-gold);
		letter-spacing: 0.12em;
		margin-top: 1px;
	}

	.tb-spacer {
		flex: 1;
	}

	.tb-meta {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.live-indicator {
		display: inline-flex;
		align-items: center;
		gap: 6px;
	}

	.live-label {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #10b981;
		letter-spacing: 0.08em;
	}

	.tb-admin {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.tb-av {
		width: 28px;
		height: 28px;
		background: linear-gradient(135deg, #facc15, #ca8a04);
		border: 1px solid #ffffff;
		display: grid;
		place-items: center;
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		font-family: var(--f-hud);
		color: #000000;
		transform: skewX(-8deg);
	}

	.tb-aname {
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
		color: #ffffff;
	}

	.tb-arole {
		font-family: var(--f-hud);
		font-size: 9px;
		font-weight: 800;
		color: #94a3b8;
		margin-top: 1px;
	}

	.tb-time {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #94a3b8;
		letter-spacing: 0.08em;
		padding: 0 10px;
		border-left: 1px solid #28364a;
	}
</style>

