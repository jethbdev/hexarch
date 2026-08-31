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

<div class="foot">
	<button class="rivals-end-turn" class:confirm={confirmState} onclick={handleEndTurn}>
		<span class="btn-main-txt">{confirmState ? 'CONFIRM TURN' : 'END TURN'}</span>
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
	.rivals-end-turn {
		flex: 1;
		background: linear-gradient(90deg, #facc15, #ca8a04);
		color: #000000;
		border: none;
		font-family: var(--f-hud);
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.1em;
		font-size: 22px;
		cursor: pointer;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 2px;
		transition: all 0.15s ease;
		position: relative;
		overflow: hidden;
		box-shadow: 0 4px 20px rgba(245, 197, 24, 0.4);
		clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
	}
	.rivals-end-turn:hover {
		filter: brightness(1.1);
		transform: scale(1.01);
		box-shadow: 0 6px 24px rgba(245, 197, 24, 0.6);
	}
	.rivals-end-turn:active {
		transform: scale(0.98);
	}
	.btn-main-txt {
		transform: skewX(-6deg);
	}
	.rivals-end-turn small {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		letter-spacing: 0.08em;
		opacity: 0.85;
		text-transform: uppercase;
		transform: skewX(-4deg);
	}
	.rivals-end-turn.confirm {
		background: linear-gradient(90deg, #ef4444, #b91c1c);
		color: #ffffff;
		box-shadow: 0 4px 20px rgba(239, 68, 68, 0.5);
	}
</style>


