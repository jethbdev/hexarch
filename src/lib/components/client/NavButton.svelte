<script lang="ts">
	interface Props {
		icon: string;
		label: string;
		active?: boolean;
		badge?: number;
		onclick?: () => void;
	}

	let { icon, label, active = false, badge = 0, onclick }: Props = $props();
</script>

<button class="nbtn" class:cur={active} {onclick}>
	<span class="ni">{icon}</span>
	{label}
	{#if badge > 0}
		<span class="nbb">{badge}</span>
	{/if}
</button>

<style>
	.nbtn {
		display: flex;
		align-items: center;
		gap: 5px;
		padding: 0 10px;
		height: 30px;
		border: 1px solid transparent;
		border-radius: 3px;
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.12em;
		color: var(--text-dim);
		transition: all 0.14s;
		text-transform: uppercase;
		position: relative;
		cursor: pointer;
		background: none;
	}

	.nbtn:hover {
		border-color: rgba(59, 130, 246, 0.28);
		color: var(--text-muted);
		background: rgba(59, 130, 246, 0.05);
	}

	.nbtn.cur {
		border-color: rgba(59, 130, 246, 0.38);
		color: var(--primary);
		background: rgba(59, 130, 246, 0.08);
	}

	.ni {
		font-size: 11px;
		opacity: 0.6;
	}

	.nbb {
		position: absolute;
		top: -5px;
		right: -4px;
		min-width: 15px;
		height: 15px;
		padding: 0 3px;
		background: var(--red);
		border-radius: 8px;
		font-size: 8px;
		font-family: var(--font-mono);
		display: grid;
		place-items: center;
		color: #fff;
		box-shadow: 0 0 8px rgba(255, 51, 85, 0.6);
		border: 1px solid rgba(255, 80, 100, 0.4);
	}
</style>
