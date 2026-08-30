<script lang="ts">
	interface Props {
		name: string;
		pos: string;
		sub?: string;
		mark?: string;
	}
	let { name, pos, sub = '', mark = 'A' }: Props = $props();
	const posKnown = $derived(pos !== '??');
</script>

<div class="enemy-card">
	<div class="enemy-mark">{mark}</div>
	<div class="enemy-info">
		<div class="enemy-name">{name}</div>
		{#if sub}
			<div class="enemy-sub">{sub}</div>
		{/if}
	</div>
	<div class="enemy-coord" class:known={posKnown}>{pos}</div>
</div>

<style>
	.enemy-card {
		display: flex;
		gap: 9px;
		align-items: flex-start;
		background: var(--panel-2);
		border: 1px solid var(--line);
		border-left: 3px solid var(--red);
		padding: 8px 10px;
		margin-bottom: 5px;
		transition: all 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94);
	}
	.enemy-card:hover {
		background: #1a1315;
		box-shadow: 0 0 14px -6px rgba(255, 70, 85, 0.4);
		transform: translateX(2px);
	}
	.enemy-mark {
		width: 18px;
		height: 18px;
		flex: none;
		background: rgba(255, 70, 85, 0.12);
		color: var(--red);
		font-family: var(--f-mono);
		font-size: 9.5px;
		font-weight: 700;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 0 8px rgba(255, 70, 85, 0.35);
		margin-top: 1px;
	}
	.enemy-info {
		flex: 1;
		min-width: 0;
	}
	.enemy-name {
		font-family: var(--f-head);
		font-weight: 600;
		font-size: 11px;
		letter-spacing: 0.4px;
		text-transform: uppercase;
		color: var(--ink);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.enemy-sub {
		font-family: var(--f-mono);
		font-size: 9px;
		color: var(--ink-dim);
		margin-top: 2px;
		line-height: 1.3;
	}
	.enemy-coord {
		margin-left: auto;
		font-family: var(--f-mono);
		font-size: 9.5px;
		color: var(--ink-faint);
		padding-top: 1px;
	}
	.enemy-coord.known {
		color: var(--red);
		text-shadow: 0 0 8px rgba(255, 70, 85, 0.4);
	}
</style>

