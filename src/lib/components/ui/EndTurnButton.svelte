<script lang="ts">
	import { dispatch } from '$lib/engine/core/CommandDispatcher';

	let confirmState = $state(false);
	let confirmTimer: ReturnType<typeof setTimeout> | null = null;

	function handleEndTurn() {
		if (!confirmState) {
			confirmState = true;
			confirmTimer = setTimeout(() => {
				confirmState = false;
			}, 2500);
		} else {
			if (confirmTimer) clearTimeout(confirmTimer);
			confirmState = false;
			dispatch({ type: 'END_TURN' });
		}
	}
</script>

<div class="foot panel clip">
	<button class="end-turn" class:confirm={confirmState} onclick={handleEndTurn}>
		{confirmState ? 'CONFIRM TURN' : 'END TURN'}
		<small>{confirmState ? 'CLICK AGAIN TO CONFIRM' : 'CONFIRM ACTION'}</small>
	</button>
</div>

<style>
	.foot {
		grid-area: foot;
		display: flex;
		height: 100%;
		overflow: hidden;
	}
	.end-turn {
		flex: 1;
		background: linear-gradient(100deg, var(--cyan), #22c7e0);
		color: #041318;
		border: none;
		font-family: var(--f-display);
		letter-spacing: 2.5px;
		font-size: 21px;
		cursor: pointer;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 2px;
		transition:
			filter 0.15s,
			transform 0.1s;
		position: relative;
		overflow: hidden;
		box-shadow: 0 0 26px -6px rgba(62, 230, 255, 0.6);
	}
	.end-turn:hover {
		filter: brightness(1.12);
	}
	.end-turn:active {
		transform: scale(0.99);
	}
	.end-turn::after {
		content: '';
		position: absolute;
		top: 0;
		bottom: 0;
		left: -50%;
		width: 30%;
		background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.5), transparent);
		transform: skewX(-20deg);
		animation: ctaSheen 3s ease-in-out infinite;
	}
	.end-turn small {
		font-family: var(--f-mono);
		font-size: 8.5px;
		font-weight: 600;
		letter-spacing: 1.5px;
		opacity: 0.75;
		text-transform: uppercase;
	}
	.end-turn.confirm {
		background: linear-gradient(100deg, var(--amber), #e09915);
		box-shadow: 0 0 26px -6px rgba(255, 176, 32, 0.6);
	}
</style>

