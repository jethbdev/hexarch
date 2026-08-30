<script lang="ts">
	import type { Message } from '$lib/data/player';

	interface Props {
		msg: Message | null;
	}

	let { msg }: Props = $props();
</script>

{#if msg}
	<div class="inbox-reader">
		<div class="msg-hdr">
			<div class="msg-subject">{msg.subject}</div>
			<div class="msg-meta">
				<span>FROM: {msg.sender}</span>
				<span>TIMESTAMP: {msg.time}</span>
			</div>
		</div>
		<div class="msg-body">
			{@html msg.body}
		</div>
		{#if msg.actions?.length}
			<div class="msg-actions">
				{#each msg.actions as action, i (i)}
					<button class="mbtn" class:mbtn-p={i === 0} class:mbtn-g={i !== 0}>
						{action}
					</button>
				{/each}
			</div>
		{/if}
	</div>
{:else}
	<div class="inbox-reader inbox-empty">
		<div class="empty-icon">✉</div>
		<div class="empty-text">SELECT TRANSMISSION TO INSPECT</div>
	</div>
{/if}

<style>
	.inbox-reader {
		flex: 1;
		padding: 24px 28px;
		overflow-y: auto;
		background: var(--bg);
	}

	.inbox-empty {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 12px;
	}

	.empty-icon {
		font-size: 40px;
		opacity: 0.2;
		color: var(--cyan);
	}

	.empty-text {
		font-family: var(--f-mono);
		font-size: 10px;
		letter-spacing: 1.5px;
		color: var(--ink-faint);
		text-transform: uppercase;
	}

	.msg-hdr {
		margin-bottom: 20px;
		padding-bottom: 14px;
		border-bottom: 1px solid var(--line);
	}

	.msg-subject {
		font-family: var(--f-display);
		font-size: 22px;
		letter-spacing: 1.5px;
		color: var(--ink);
		margin-bottom: 6px;
	}

	.msg-meta {
		display: flex;
		gap: 16px;
		font-family: var(--f-mono);
		font-size: 9px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
	}

	.msg-body {
		font-family: var(--f-mono);
		font-size: 11px;
		line-height: 1.7;
		color: var(--ink-dim);
	}

	.msg-body :global(p) {
		margin-bottom: 12px;
	}

	.msg-body :global(strong) {
		color: var(--ink);
	}

	.msg-body :global(.msg-hl) {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 10px 14px;
		background: rgba(62, 230, 255, 0.06);
		border: 1px solid rgba(62, 230, 255, 0.2);
		margin: 14px 0;
		font-family: var(--f-mono);
		font-size: 10px;
		color: var(--cyan);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.msg-actions {
		display: flex;
		gap: 8px;
		margin-top: 20px;
	}

	.mbtn {
		padding: 8px 18px;
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 1px;
		transition: all 0.15s;
		text-transform: uppercase;
		cursor: pointer;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.mbtn-p {
		background: rgba(62, 230, 255, 0.12);
		border: 1px solid rgba(62, 230, 255, 0.4);
		color: var(--cyan);
	}

	.mbtn-p:hover {
		background: rgba(62, 230, 255, 0.22);
		box-shadow: 0 0 14px rgba(62, 230, 255, 0.25);
	}

	.mbtn-g {
		background: var(--panel-2);
		border: 1px solid var(--line-strong);
		color: var(--ink-dim);
	}

	.mbtn-g:hover {
		border-color: var(--cyan);
		color: var(--ink);
	}
</style>

