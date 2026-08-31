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
		background: #0d121c;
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
		font-size: 44px;
		opacity: 0.3;
		color: #38bdf8;
	}

	.empty-text {
		font-family: var(--f-hud);
		font-size: 14px;
		font-weight: 800;
		letter-spacing: 0.08em;
		color: #64748b;
		text-transform: uppercase;
	}

	.classified-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 8px 14px;
		background: rgba(239, 68, 68, 0.1);
		border: 1px solid rgba(239, 68, 68, 0.35);
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
		margin-bottom: 18px;
	}

	.ch-left {
		display: flex;
		gap: 14px;
	}

	.ch-stamp {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		font-style: italic;
		color: #ef4444;
		letter-spacing: 0.08em;
	}

	.ch-origin {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: #94a3b8;
		letter-spacing: 0.05em;
	}

	.ch-hash {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: #64748b;
	}

	.msg-hdr {
		margin-bottom: 20px;
		padding-bottom: 16px;
		border-bottom: 1px solid #28364a;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.msg-subject {
		font-family: var(--f-hud);
		font-size: 32px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		margin: 0;
		line-height: 1.1;
		transform: skewX(-6deg);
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
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		letter-spacing: 0.06em;
	}

	.mf-label {
		color: #64748b;
	}

	.mf-val {
		color: #cbd5e1;
		font-weight: 900;
		font-style: italic;
	}

	.hi-cyan { color: #38bdf8; }
	.hi-green { color: #10b981; }

	.msg-body {
		font-family: var(--f-mono);
		font-size: 12px;
		line-height: 1.8;
		color: #e2e8f0;
		max-width: 760px;
	}

	.msg-body :global(p) {
		margin-bottom: 14px;
	}

	.msg-body :global(strong) {
		color: #38bdf8;
	}

	.msg-body :global(.msg-hl) {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 12px 16px;
		background: rgba(56, 189, 248, 0.1);
		border: 1px solid rgba(56, 189, 248, 0.35);
		margin: 16px 0;
		font-family: var(--f-mono);
		font-size: 11px;
		color: #38bdf8;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
	}

	.msg-actions {
		display: flex;
		gap: 12px;
		margin-top: 24px;
		padding-top: 16px;
		border-top: 1px solid #28364a;
	}

	.mbtn {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 10px 22px;
		font-family: var(--f-hud);
		font-size: 14px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		transition: all 0.15s ease;
		text-transform: uppercase;
		cursor: pointer;
		transform: skewX(-10deg);
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
	}

	.mbtn span {
		transform: skewX(10deg);
	}

	.mbtn-p {
		background: linear-gradient(90deg, #facc15, #ca8a04);
		border: none;
		color: #000000;
		box-shadow: 0 4px 16px rgba(245, 197, 24, 0.4);
	}

	.mbtn-p:hover {
		filter: brightness(1.1);
		transform: skewX(-10deg) translateY(-2px);
		box-shadow: 0 6px 20px rgba(245, 197, 24, 0.6);
	}

	.mbtn-g {
		background: #141c28;
		border: 1px solid #28364a;
		color: #cbd5e1;
	}

	.mbtn-g:hover {
		border-color: #38bdf8;
		color: #ffffff;
		background: #1d273a;
	}
</style>


