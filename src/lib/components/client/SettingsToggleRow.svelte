<script lang="ts">
	interface Props {
		label: string;
		desc?: string;
		on: boolean;
		onchange: (value: boolean) => void;
	}

	let { label, desc, on, onchange }: Props = $props();
</script>

<div class="s-row">
	<div class="s-left">
		<div class="s-label">{label}</div>
		{#if desc}
			<div class="s-desc">{desc}</div>
		{/if}
	</div>
	<button
		class="tog-sw"
		class:on
		role="switch"
		aria-checked={on}
		aria-label={label}
		onclick={() => onchange(!on)}
	>
		<div class="tog-knob"></div>
	</button>
</div>

<style>
	.s-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 10px 0;
		border-bottom: 1px solid rgba(59, 130, 246, 0.05);
	}

	.s-row:last-child {
		border-bottom: none;
	}

	.s-left {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.s-label {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 600;
		letter-spacing: 0.06em;
	}

	.s-desc {
		font-size: 9px;
		color: var(--text-muted);
		margin-top: 2px;
		max-width: 280px;
		line-height: 1.4;
	}

	.tog-sw {
		width: 36px;
		height: 19px;
		border-radius: 10px;
		background: rgba(59, 130, 246, 0.08);
		border: 1px solid rgba(59, 130, 246, 0.15);
		position: relative;
		cursor: pointer;
		transition: all 0.18s;
		flex-shrink: 0;
	}

	.tog-sw.on {
		background: rgba(59, 130, 246, 0.22);
		border-color: rgba(59, 130, 246, 0.45);
		box-shadow: 0 0 8px rgba(59, 130, 246, 0.18);
	}

	.tog-knob {
		position: absolute;
		top: 2px;
		left: 2px;
		width: 13px;
		height: 13px;
		border-radius: 50%;
		background: var(--text-dim);
		transition: all 0.18s;
	}

	.tog-sw.on .tog-knob {
		transform: translateX(17px);
		background: var(--primary);
		box-shadow: 0 0 5px var(--primary);
	}
</style>
