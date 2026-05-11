<script lang="ts">
	import type { UnitState } from '$lib/engine/state/types';

	interface Props {
		unit: UnitState;
		centerX: number;
		centerY: number;
		ap: number;
	}

	let { unit, centerX, centerY, ap }: Props = $props();
</script>

<div
	class="unit-popover"
	style:position="absolute"
	style:left="{centerX}px"
	style:top="{centerY - 46}px"
	style:transform="translateX(-50%)"
	style:z-index="20"
>
	<span class="pop-label">{unit.type.replace(/_/g, ' ').toUpperCase()}</span>
	<span class="pop-sep">·</span>
	<span class="pop-ap">⬡{ap}</span>
	<div class="pop-arrow"></div>
</div>

<style>
	.unit-popover {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		padding: 3px 8px;
		background: rgba(5, 14, 28, 0.92);
		border: 1px solid var(--primary);
		border-radius: 3px;
		pointer-events: none;
		white-space: nowrap;
		opacity: 0;
		animation: popover-in 0.12s ease-out forwards;
	}

	@keyframes popover-in {
		from {
			opacity: 0;
			transform: translateX(-50%) translateY(4px);
		}
		to {
			opacity: 1;
			transform: translateX(-50%) translateY(0);
		}
	}

	.pop-label {
		font-family: var(--font-title);
		font-size: 9px;
		font-weight: 700;
		letter-spacing: 0.1em;
		color: var(--text);
	}
	.pop-sep {
		color: var(--text-dim);
		font-size: 9px;
	}
	.pop-ap {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--primary-light);
		letter-spacing: 0.06em;
	}

	.pop-arrow {
		position: absolute;
		bottom: -5px;
		left: 50%;
		transform: translateX(-50%);
		width: 0;
		height: 0;
		border-left: 5px solid transparent;
		border-right: 5px solid transparent;
		border-top: 5px solid var(--primary);
	}
</style>
