<script lang="ts">
	import type { Message } from '$lib/data/player';

	interface Props {
		msg: Message | null;
	}

	let { msg }: Props = $props();
</script>

{#if msg}
	<div class="inbox-reader">
		<!-- Classified Header Banner -->
		<div class="classified-header">
			<div class="ch-left">
				<span class="ch-stamp">RESTRICTED // LEVEL 4 CLEARANCE</span>
				<span class="ch-origin">ORIGIN: FLEET SEC-NET // NODE 09</span>
			</div>
			<div class="ch-hash">HEX-SIG: #8F4C2A90</div>
		</div>

		<div class="msg-hdr">
			<h2 class="msg-subject">{msg.subject}</h2>
			<div class="msg-meta">
				<div class="meta-field">
					<span class="mf-label">TRANSMITTER:</span>
					<span class="mf-val hi-cyan">{msg.sender}</span>
				</div>
				<div class="meta-field">
					<span class="mf-label">TIMESTAMP:</span>
					<span class="mf-val">{msg.time}</span>
				</div>
				<div class="meta-field">
					<span class="mf-label">STATUS:</span>
					<span class="mf-val hi-green">DECRYPTED & VERIFIED</span>
				</div>
			</div>
		</div>

		<div class="msg-body">
			{@html msg.body}
		</div>

		{#if msg.actions?.length}
			<div class="msg-actions">
				{#each msg.actions as action, i (i)}
					<button class="mbtn" class:mbtn-p={i === 0} class:mbtn-g={i !== 0}>
						<span>{action}</span>
						{#if i === 0}
							<span>›</span>
						{/if}
					</button>
				{/each}
			</div>
		{/if}
	</div>
{:else}
	<div class="inbox-reader inbox-empty">
		<div class="empty-icon">✉</div>
		<div class="empty-text">SELECT SECURE TRANSMISSION TO DECRYPT</div>
	</div>
{/if}

<style>
	.inbox-reader {
		flex: 1;
		padding: 24px 32px;
		overflow-y: auto;
		background: var(--bg);
		display: flex;
		flex-direction: column;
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

	.classified-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 6px 12px;
		background: rgba(255, 70, 85, 0.08);
		border: 1px solid rgba(255, 70, 85, 0.3);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
		margin-bottom: 18px;
	}

	.ch-left {
		display: flex;
		gap: 14px;
	}

	.ch-stamp {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		color: var(--red);
		letter-spacing: 1px;
	}

	.ch-origin {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
	}

	.ch-hash {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-faint);
	}

	.msg-hdr {
		margin-bottom: 20px;
		padding-bottom: 16px;
		border-bottom: 1px solid var(--line);
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.msg-subject {
		font-family: var(--f-display);
		font-size: 26px;
		letter-spacing: 1.5px;
		color: var(--ink);
		margin: 0;
		line-height: 1.1;
	}

	.msg-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 20px;
		padding-top: 4px;
	}

	.meta-field {
		display: flex;
		align-items: center;
		gap: 6px;
		font-family: var(--f-mono);
		font-size: 8.5px;
		letter-spacing: 0.5px;
	}

	.mf-label {
		color: var(--ink-dim);
	}

	.mf-val {
		color: var(--ink);
		font-weight: 600;
	}

	.hi-cyan { color: var(--cyan); }
	.hi-green { color: var(--green); }

	.msg-body {
		font-family: var(--f-mono);
		font-size: 11.5px;
		line-height: 1.8;
		color: var(--ink);
		max-width: 760px;
	}

	.msg-body :global(p) {
		margin-bottom: 14px;
	}

	.msg-body :global(strong) {
		color: var(--cyan);
	}

	.msg-body :global(.msg-hl) {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 12px 16px;
		background: rgba(62, 230, 255, 0.08);
		border: 1px solid rgba(62, 230, 255, 0.3);
		margin: 16px 0;
		font-family: var(--f-mono);
		font-size: 10.5px;
		color: var(--cyan);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.msg-actions {
		display: flex;
		gap: 12px;
		margin-top: 24px;
		padding-top: 16px;
		border-top: 1px solid var(--line);
	}

	.mbtn {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 10px 22px;
		font-family: var(--f-head);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 1px;
		transition: all 0.15s;
		text-transform: uppercase;
		cursor: pointer;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.mbtn-p {
		background: linear-gradient(135deg, rgba(62, 230, 255, 0.2), rgba(62, 230, 255, 0.05));
		border: 1px solid var(--cyan);
		color: var(--cyan);
		box-shadow: 0 0 14px rgba(62, 230, 255, 0.2);
	}

	.mbtn-p:hover {
		background: var(--cyan);
		color: #04080c;
		box-shadow: 0 0 20px rgba(62, 230, 255, 0.4);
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


