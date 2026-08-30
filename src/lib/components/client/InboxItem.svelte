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
	const badgeLabel = $derived(category.toUpperCase());
</script>

<button class="ix-item" class:on={active} class:unread={msg.unread} {onclick}>
	{#if msg.unread}
		<span class="unread-dot">
			<StatusDot status="online" pulse />
		</span>
	{/if}
	<div class="ix-sender">
		<span class="ix-sender-badge {badgeClass}">{badgeLabel}</span>
		{msg.sender}
	</div>
	<div class="ix-subject">{msg.subject}</div>
	<div class="ix-time">{msg.time}</div>
</button>

<style>
	.ix-item {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		padding: 10px 14px;
		border: none;
		border-bottom: 1px solid var(--line);
		border-left: 2px solid transparent;
		cursor: pointer;
		transition: all 0.14s;
		background: none;
		width: 100%;
		text-align: left;
		color: inherit;
	}

	.ix-item:hover {
		background: var(--panel-2);
	}

	.ix-item.on {
		background: rgba(62, 230, 255, 0.08);
		border-left-color: var(--cyan);
	}

	.unread-dot {
		position: absolute;
		top: 12px;
		right: 12px;
		line-height: 1;
	}

	.ix-sender {
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.5px;
		color: var(--ink);
	}

	.ix-sender-badge {
		display: inline-flex;
		padding: 1px 5px;
		font-family: var(--f-mono);
		font-size: 7.5px;
		letter-spacing: 0.5px;
		margin-right: 5px;
		vertical-align: middle;
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	.ix-sender-badge.sys {
		background: rgba(62, 230, 255, 0.12);
		border: 1px solid rgba(62, 230, 255, 0.3);
		color: var(--cyan);
	}

	.ix-sender-badge.shop {
		background: rgba(255, 176, 32, 0.12);
		border: 1px solid rgba(255, 176, 32, 0.35);
		color: var(--amber);
	}

	.ix-sender-badge.social {
		background: rgba(62, 255, 163, 0.1);
		border: 1px solid rgba(62, 255, 163, 0.3);
		color: var(--green);
	}

	.ix-subject {
		font-family: var(--f-head);
		font-size: 10.5px;
		color: var(--ink-dim);
		margin-top: 2px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		max-width: 220px;
	}

	.ix-time {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-faint);
		margin-top: 3px;
	}
</style>

