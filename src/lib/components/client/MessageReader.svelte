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
				<span>{msg.time}</span>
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
		<div class="empty-text">Select a message to read</div>
	</div>
{/if}

<style>
	.inbox-reader {
		flex: 1;
		padding: 22px 24px;
		overflow-y: auto;
		scrollbar-width: thin;
		scrollbar-color: rgba(59, 130, 246, 0.15) transparent;
	}

	.inbox-empty {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 10px;
	}

	.empty-icon {
		font-size: 36px;
		opacity: 0.15;
	}

	.empty-text {
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.12em;
		color: var(--text-dim);
		text-transform: uppercase;
	}

	.msg-hdr {
		margin-bottom: 18px;
		padding-bottom: 14px;
		border-bottom: 1px solid var(--border-dim);
	}

	.msg-subject {
		font-family: var(--font-title);
		font-size: 17px;
		font-weight: 700;
		letter-spacing: 0.1em;
		margin-bottom: 5px;
	}

	.msg-meta {
		display: flex;
		gap: 14px;
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-muted);
		letter-spacing: 0.06em;
	}

	.msg-body {
		font-size: 12px;
		line-height: 1.75;
		color: var(--text-muted);
	}

	.msg-body :global(p) {
		margin-bottom: 10px;
	}

	.msg-body :global(strong) {
		color: var(--text);
	}

	.msg-body :global(.msg-hl) {
		display: flex;
		align-items: center;
		gap: 9px;
		padding: 9px 13px;
		background: rgba(59, 130, 246, 0.05);
		border: 1px solid rgba(59, 130, 246, 0.12);
		border-radius: 2px;
		margin: 12px 0;
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--primary);
	}

	.msg-actions {
		display: flex;
		gap: 7px;
		margin-top: 18px;
	}

	.mbtn {
		padding: 7px 16px;
		border-radius: 2px;
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.12em;
		transition: all 0.13s;
		text-transform: uppercase;
		cursor: pointer;
	}

	.mbtn-p {
		background: rgba(59, 130, 246, 0.1);
		border: 1px solid rgba(59, 130, 246, 0.28);
		color: var(--primary);
	}

	.mbtn-p:hover {
		background: rgba(59, 130, 246, 0.17);
	}

	.mbtn-g {
		background: transparent;
		border: 1px solid var(--border-dim);
		color: var(--text-muted);
	}

	.mbtn-g:hover {
		border-color: rgba(59, 130, 246, 0.2);
		color: var(--text);
	}
</style>
