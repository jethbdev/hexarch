<script lang="ts">
	import { StatusDot } from '$lib/components/primitives';
	import { getSenderCategory } from '$lib/data/player';
	import type { Message } from '$lib/data/player';

	interface Props {
		msg: Message;
		active: boolean;
		onclick: () => void;
	}

	let { msg, active, onclick }: Props = $props();

	const category = $derived(getSenderCategory(msg.sender));
	const badgeClass = $derived(
		category === 'system' ? 'sys' : category === 'shop' ? 'shop' : 'social'
	);
	const badgeLabel = $derived(
		category === 'system' ? 'FLEET CMD' : category === 'shop' ? 'SUPPLY' : 'INTEL'
	);
</script>

<button class="ix-item" class:on={active} class:unread={msg.unread} {onclick}>
	<div class="ix-top-row">
		<span class="ix-sender-badge {badgeClass}">[{badgeLabel}]</span>
		<span class="ix-time">{msg.time}</span>
	</div>

	<div class="ix-sender-name">
		<span class="sender-label">{msg.sender}</span>
		{#if msg.unread}
			<span class="unread-pip">
				<StatusDot status="online" pulse />
			</span>
		{/if}
	</div>

	<div class="ix-subject">{msg.subject}</div>
</button>

<style>
	.ix-item {
		position: relative;
		display: flex;
		flex-direction: column;
		padding: 12px 14px;
		border: 1px solid #28364a;
		border-left: 3px solid transparent;
		cursor: pointer;
		transition: all 0.15s ease;
		background: #121824;
		width: 100%;
		text-align: left;
		color: inherit;
		gap: 3px;
		margin-bottom: 6px;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
	}

	.ix-item:hover {
		background: #182232;
		border-color: #38bdf8;
		transform: translateX(2px);
	}

	.ix-item.on {
		background: rgba(245, 197, 24, 0.12);
		border-color: var(--rivals-gold);
		border-left-color: var(--rivals-gold);
		box-shadow: 0 0 16px rgba(245, 197, 24, 0.25);
	}

	.ix-top-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
	}

	.ix-sender-badge {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
	}

	.ix-sender-badge.sys { color: #38bdf8; }
	.ix-sender-badge.shop { color: var(--rivals-gold); }
	.ix-sender-badge.social { color: #c084fc; }

	.ix-time {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: #64748b;
	}

	.ix-sender-name {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
	}

	.sender-label {
		font-family: var(--f-hud);
		font-size: 14px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		transform: skewX(-4deg);
	}

	.unread-pip {
		line-height: 1;
	}

	.ix-subject {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 700;
		color: #94a3b8;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		max-width: 260px;
	}

	.ix-item.unread .ix-subject {
		color: #ffffff;
		font-weight: 800;
	}
</style>


