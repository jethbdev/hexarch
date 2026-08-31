<script lang="ts">
	interface Props {
		side: 'p1' | 'p2';
		faction?: 'blue' | 'red';
		name: string;
		commander: string;
		xp?: string;
		active?: boolean;
	}

	let { side, faction = side === 'p1' ? 'blue' : 'red', name, commander, xp = '2,450 XP', active = false }: Props = $props();

	const isP1 = $derived(side === 'p1');
	const isBlue = $derived(faction === 'blue');
	const strokeColor = $derived(isBlue ? 'var(--cyan)' : 'var(--red)');
</script>

<div
	class="cmd-badge panel clip"
	class:p1={isP1}
	class:p2={!isP1}
	class:accent-cyan={isBlue}
	class:accent-red={!isBlue}
	class:is-active={active}
>
	<div class="shield">
		<svg viewBox="0 0 34 34" fill="none" stroke={strokeColor} stroke-width="1.5">
			<path d="M17 2 30 7v9c0 8-5.5 13.5-13 16C9.5 29.5 4 24 4 16V7l13-5z" />
			{#if isBlue}
				<path d="M11 17l4 4 8-8" stroke-linecap="round" stroke-linejoin="round" />
			{:else}
				<path d="M12 12l10 10M22 12L12 22" stroke-linecap="round" stroke-linejoin="round" />
			{/if}
		</svg>
	</div>
	<div class="cmd-info">
		<div class="cmd-name" class:cyan={isBlue} class:red={!isBlue}>{name}</div>
		<div class="cmd-sub">{commander}</div>
		{#if xp}
			<div class="cmd-xp"><i>★</i> {xp}</div>
		{/if}
	</div>
</div>

<style>
	.cmd-badge {
		height: 100%;
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 0 16px;
		overflow: hidden;
		background: #121824;
		border: 1px solid #28364a;
		transition: all 0.2s ease;
	}
	.cmd-badge.p1 {
		grid-area: p1;
	}
	.cmd-badge.p2 {
		grid-area: p2;
		justify-content: flex-end;
		text-align: right;
	}
	.cmd-badge.p2 .cmd-info {
		order: -1;
	}
	.cmd-badge.is-active {
		border-color: var(--rivals-gold);
		box-shadow: 0 0 20px rgba(245, 197, 24, 0.35);
	}
	.shield {
		width: 36px;
		height: 36px;
		flex: none;
		display: flex;
		align-items: center;
		justify-content: center;
		opacity: 0.95;
		filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.5));
	}
	.cmd-badge.p2 .shield {
		filter: drop-shadow(0 0 8px rgba(239, 68, 68, 0.5));
	}
	.shield svg {
		width: 100%;
		height: 100%;
	}
	.cmd-info {
		min-width: 0;
	}
	.cmd-name {
		font-family: var(--f-hud);
		font-size: 22px;
		font-weight: 900;
		font-style: italic;
		line-height: 1;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		color: #ffffff;
		transform: skewX(-4deg);
	}
	.cmd-name.cyan {
		text-shadow: 0 0 12px rgba(56, 189, 248, 0.4);
	}
	.cmd-name.red {
		text-shadow: 0 0 12px rgba(239, 68, 68, 0.4);
	}
	.cmd-sub {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: #94a3b8;
		margin-top: 3px;
		white-space: nowrap;
	}
	.cmd-xp {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
		color: var(--rivals-gold);
		margin-top: 2px;
	}
	.cmd-xp i {
		font-style: normal;
		margin-right: 2px;
	}
</style>
