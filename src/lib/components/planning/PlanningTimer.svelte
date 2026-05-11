<script lang="ts">
	import { PLANNING_TIMER_NORMAL, PLANNING_TIMER_DEBUG } from './planningUtils';

	interface Props {
		isDebug: boolean;
		onExpire: () => void;
	}

	let { isDebug, onExpire }: Props = $props();

	const totalSeconds = $derived(isDebug ? PLANNING_TIMER_DEBUG : PLANNING_TIMER_NORMAL);
	let secondsLeft = $state(PLANNING_TIMER_NORMAL);

	$effect(() => {
		secondsLeft = totalSeconds;
	});

	$effect(() => {
		if (isDebug) return;

		const intervalId = setInterval(() => {
			secondsLeft--;
			if (secondsLeft <= 0) {
				clearInterval(intervalId);
				onExpire();
			}
		}, 1000);

		return () => clearInterval(intervalId);
	});

	const minutes = $derived(Math.floor(secondsLeft / 60));
	const seconds = $derived(secondsLeft % 60);
	const isUrgent = $derived(secondsLeft <= 10 && !isDebug);
</script>

<div class="planning-timer" class:urgent={isUrgent}>
	{#if isDebug}
		<span class="timer-icon">∞</span>
		<span class="timer-debug-label">(DEBUG)</span>
	{:else}
		<span class="timer-digits">{minutes}:{seconds.toString().padStart(2, '0')}</span>
	{/if}
</div>

<style>
	@keyframes timer-pulse {
		0%, 100% { opacity: 1; }
		50% { opacity: 0.5; }
	}

	.planning-timer {
		display: flex;
		align-items: center;
		gap: 6px;
		font-family: var(--font-mono);
		font-size: 18px;
		color: var(--text-muted);
		letter-spacing: 0.08em;
	}

	.planning-timer.urgent {
		color: var(--red);
		animation: timer-pulse 0.8s ease-in-out infinite;
		text-shadow: 0 0 8px var(--red-glow);
	}

	.timer-digits {
		font-variant-numeric: tabular-nums;
	}

	.timer-icon {
		font-size: 22px;
		color: var(--gold);
	}

	.timer-debug-label {
		font-size: 9px;
		color: var(--gold);
		letter-spacing: 0.12em;
		opacity: 0.7;
	}
</style>
