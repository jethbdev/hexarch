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
		<div class="tb-logo-icon">⚓</div>
		<div>
			<div class="tb-logo-text">HNT ADMIN</div>
			<div class="tb-logo-sub">COMMAND CENTER</div>
		</div>
	</div>
	<div class="tb-spacer"></div>
	<div class="tb-meta">
		<div class="live-indicator">
			<StatusDot status="online" pulse />
			<span class="live-label">LIVE</span>
		</div>
		<Badge variant="red">SEASON 4 ACTIVE</Badge>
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
		background: linear-gradient(180deg, rgba(2, 8, 18, 0.98), rgba(5, 14, 28, 0.95));
		border-bottom: 1px solid var(--border-dim);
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
			rgba(255, 51, 85, 0.6) 20%,
			rgba(59, 130, 246, 0.4) 60%,
			transparent
		);
		pointer-events: none;
	}

	.tb-logo {
		display: flex;
		align-items: center;
		gap: 9px;
		padding-right: 14px;
		border-right: 1px solid var(--border-dim);
	}

	.tb-logo-icon {
		width: 30px;
		height: 30px;
		background: rgba(255, 51, 85, 0.12);
		border: 1.5px solid rgba(255, 51, 85, 0.4);
		border-radius: 3px;
		display: grid;
		place-items: center;
		font-size: 14px;
	}

	.tb-logo-text {
		font-family: var(--font-title);
		font-size: 13px;
		font-weight: 700;
		letter-spacing: 0.18em;
		color: var(--text);
	}

	.tb-logo-sub {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--red);
		letter-spacing: 0.2em;
		margin-top: 1px;
	}

	.tb-spacer {
		flex: 1;
	}

	.tb-meta {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.live-indicator {
		display: inline-flex;
		align-items: center;
		gap: 5px;
	}

	.live-label {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--green);
		letter-spacing: 0.1em;
	}

	.tb-admin {
		display: flex;
		align-items: center;
		gap: 7px;
	}

	.tb-av {
		width: 28px;
		height: 28px;
		border-radius: 50%;
		background: linear-gradient(135deg, rgba(255, 51, 85, 0.2), rgba(255, 51, 85, 0.04));
		border: 1.5px solid rgba(255, 51, 85, 0.4);
		display: grid;
		place-items: center;
		font-size: 11px;
		font-weight: 700;
		font-family: var(--font-title);
		color: var(--red);
	}

	.tb-aname {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.1em;
	}

	.tb-arole {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		margin-top: 1px;
	}

	.tb-time {
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--text-dim);
		letter-spacing: 0.1em;
		padding: 0 10px;
		border-left: 1px solid var(--border-dim);
	}
</style>
