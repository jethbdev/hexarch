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
		border: none;
		border-bottom: 1px solid var(--line);
		border-left: 2px solid transparent;
		cursor: pointer;
		transition: all 0.15s cubic-bezier(0.16, 1, 0.3, 1);
		background: none;
		width: 100%;
		text-align: left;
		color: inherit;
		gap: 3px;
	}

	.ix-item:hover {
		background: var(--panel-2);
	}

	.ix-item.on {
		background: rgba(62, 230, 255, 0.08);
		border-left-color: var(--cyan);
	}

	.ix-top-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
	}

	.ix-sender-badge {
		font-family: var(--f-mono);
		font-size: 7.5px;
		font-weight: 700;
		letter-spacing: 1px;
	}

	.ix-sender-badge.sys { color: var(--cyan); }
	.ix-sender-badge.shop { color: var(--amber); }
	.ix-sender-badge.social { color: var(--purple); }

	.ix-time {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-faint);
	}

	.ix-sender-name {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
	}

	.sender-label {
		font-family: var(--f-head);
		font-size: 11.5px;
		font-weight: 700;
		letter-spacing: 0.5px;
		color: var(--ink);
	}

	.unread-pip {
		line-height: 1;
	}

	.ix-subject {
		font-family: var(--f-mono);
		font-size: 9px;
		color: var(--ink-dim);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		max-width: 240px;
	}

	.ix-item.unread .ix-subject {
		color: var(--ink);
		font-weight: 600;
	}
</style>


