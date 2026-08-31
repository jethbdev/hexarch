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
		gap: 10px;
		align-items: flex-start;
		background: #121824;
		border: 1px solid #28364a;
		border-left: 3px solid #ef4444;
		padding: 8px 12px;
		margin-bottom: 6px;
		transition: all 0.15s ease;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
	}
	.enemy-card:hover {
		background: #1a1622;
		border-color: #ef4444;
		box-shadow: 0 0 16px rgba(239, 68, 68, 0.35);
		transform: translateX(2px);
	}
	.enemy-mark {
		width: 20px;
		height: 20px;
		flex: none;
		background: rgba(239, 68, 68, 0.15);
		color: #ef4444;
		border: 1px solid rgba(239, 68, 68, 0.4);
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		font-style: italic;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 0 8px rgba(239, 68, 68, 0.4);
		margin-top: 1px;
		transform: skewX(-6deg);
	}
	.enemy-info {
		flex: 1;
		min-width: 0;
	}
	.enemy-name {
		font-family: var(--f-hud);
		font-weight: 900;
		font-style: italic;
		font-size: 13px;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: #ffffff;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		transform: skewX(-4deg);
	}
	.enemy-sub {
		font-family: var(--f-mono);
		font-size: 9px;
		color: #94a3b8;
		margin-top: 2px;
		line-height: 1.3;
	}
	.enemy-coord {
		margin-left: auto;
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 900;
		font-style: italic;
		color: #64748b;
		padding-top: 1px;
	}
	.enemy-coord.known {
		color: #ef4444;
		text-shadow: 0 0 8px rgba(239, 68, 68, 0.5);
	}
</style>

