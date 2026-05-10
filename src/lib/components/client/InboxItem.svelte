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
		padding: 11px 14px;
		border: none;
		border-bottom: 1px solid rgba(59, 130, 246, 0.05);
		border-left: 2px solid transparent;
		cursor: pointer;
		transition: all 0.12s;
		background: none;
		width: 100%;
		text-align: left;
		color: inherit;
		font-family: inherit;
	}

	.ix-item:hover {
		background: rgba(59, 130, 246, 0.04);
	}

	.ix-item.on {
		background: rgba(59, 130, 246, 0.07);
		border-left-color: var(--primary);
	}

	.unread-dot {
		position: absolute;
		top: 12px;
		right: 12px;
		line-height: 1;
	}

	.ix-sender {
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.07em;
	}

	.ix-sender-badge {
		display: inline-flex;
		padding: 1px 5px;
		border-radius: 2px;
		font-family: var(--font-mono);
		font-size: 7px;
		letter-spacing: 0.08em;
		margin-right: 5px;
		vertical-align: middle;
	}

	.ix-sender-badge.sys {
		background: rgba(59, 130, 246, 0.12);
		border: 1px solid rgba(59, 130, 246, 0.2);
		color: var(--primary);
	}

	.ix-sender-badge.shop {
		background: rgba(255, 204, 68, 0.1);
		border: 1px solid rgba(255, 204, 68, 0.2);
		color: var(--gold);
	}

	.ix-sender-badge.social {
		background: rgba(34, 238, 136, 0.08);
		border: 1px solid rgba(34, 238, 136, 0.16);
		color: var(--green);
	}

	.ix-subject {
		font-size: 10px;
		color: var(--text-muted);
		margin-top: 2px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		max-width: 220px;
	}

	.ix-time {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		margin-top: 3px;
	}
</style>
