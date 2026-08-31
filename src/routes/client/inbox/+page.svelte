<script lang="ts">
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import InboxItem from '$lib/components/client/InboxItem.svelte';
	import MessageReader from '$lib/components/client/MessageReader.svelte';
	import { formatDate } from '$lib/format';

	let { data }: { data: any } = $props();

	let activeFilter: 'all' | 'system' | 'social' = $state('all');
	/** Local “opened” read state — cannot mutate `$derived` rows in place. */
	let readIds = $state<Record<string, true>>({});
	/** Explicit selection; `null` means “use first row” so SSR and client match. */
	let selectedOverride = $state<string | null>(null);

	const messages = $derived(
		(data?.messages ?? []).map((m: any) => {
			const id = String(m.id);
			return {
				...m,
				id,
				cat: m.category?.toLowerCase() ?? 'system',
				unread: !m.read && !readIds[id],
				sender: m.fromLabel ?? 'System',
				time: formatDate(m.createdAt),
				actions: [] as string[]
			};
		})
	);

	const activeMsgId = $derived<string | null>(selectedOverride ?? messages[0]?.id ?? null);

	const filteredMessages = $derived(
		activeFilter === 'all' ? messages : messages.filter((m: any) => m.cat === activeFilter)
	);

	const unreadCount = $derived(messages.filter((m: any) => m.unread).length);
	const totalCount = $derived(messages.length);

	const activeMsg = $derived(
		messages.find((m: any) => String(m.id) === String(activeMsgId ?? '')) ?? null
	);

	function selectMessage(id: string) {
		selectedOverride = id;
		readIds = { ...readIds, [id]: true };
	}

	const tabs = [
		{ key: 'all', label: 'ALL' },
		{ key: 'system', label: 'SYSTEM' },
		{ key: 'social', label: 'SOCIAL' }
	] as const;
</script>

<div class="rivals-inbox-page">
	<!-- Split Canvas Background -->
	<div class="split-canvas-bg">
		<div class="canvas-left-mint"></div>
		<div class="canvas-right-emerald">
			<div class="emerald-halftone"></div>
		</div>
		<div class="decal-speedline-1"></div>
		<div class="decal-speedline-2"></div>
	</div>

	<div class="page-content-stage">
		<PageHeader title="SUBSPACE COMMUNICATIONS" sub="{totalCount} TRANSMISSIONS RECORDED · {unreadCount} UNREAD" />

		<div class="inbox-layout">
			<div class="inbox-sidebar">
				<div class="inbox-tabs">
					{#each tabs as tab (tab.key)}
						<button
							class="ixtab"
							class:on={activeFilter === tab.key}
							onclick={() => (activeFilter = tab.key)}
						>
							{tab.label}
						</button>
					{/each}
				</div>
				<div class="inbox-list">
					{#each filteredMessages as msg (msg.id)}
						<InboxItem {msg} active={msg.id === activeMsgId} onclick={() => selectMessage(msg.id)} />
					{/each}
				</div>
			</div>
			<MessageReader msg={activeMsg} />
		</div>
	</div>
</div>

<style>
	.rivals-inbox-page {
		position: relative;
		display: flex;
		flex-direction: column;
		height: 100%;
		overflow: hidden;
		background: #0c1017;
	}

	.split-canvas-bg {
		position: absolute;
		inset: 0;
		pointer-events: none;
		overflow: hidden;
		z-index: 0;
	}

	.canvas-left-mint {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #0f1c2e 0%, #0a1320 50%, #060c14 100%);
		background-image: 
			radial-gradient(rgba(20, 184, 166, 0.15) 1.2px, transparent 1.2px);
		background-size: 16px 16px;
		clip-path: polygon(0 0, 68% 0, 56% 100%, 0 100%);
	}

	.canvas-right-emerald {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #14b8a6 0%, #0f766e 40%, #042f2e 100%);
		clip-path: polygon(68% 0, 100% 0, 100% 100%, 56% 100%);
	}

	.emerald-halftone {
		position: absolute;
		inset: 0;
		background-image: repeating-linear-gradient(
			0deg,
			rgba(20, 184, 166, 0.1),
			rgba(20, 184, 166, 0.1) 2px,
			transparent 2px,
			transparent 8px
		);
		opacity: 0.5;
	}

	.decal-speedline-1 {
		position: absolute;
		top: 96px;
		left: 40px;
		width: 18px;
		height: 44px;
		background: rgba(20, 184, 166, 0.7);
		clip-path: polygon(0 0, 100% 50%, 0 100%);
		box-shadow: 0 0 16px rgba(20, 184, 166, 0.5);
	}

	.decal-speedline-2 {
		position: absolute;
		bottom: 112px;
		left: 24px;
		width: 24px;
		height: 48px;
		background: rgba(45, 212, 191, 0.9);
		clip-path: polygon(0 100%, 100% 0, 0 0);
		box-shadow: 0 0 20px rgba(45, 212, 191, 0.6);
	}

	.page-content-stage {
		position: relative;
		z-index: 10;
		display: flex;
		flex-direction: column;
		height: 100%;
		min-height: 0;
	}

	.inbox-layout {
		flex: 1;
		display: flex;
		overflow: hidden;
		min-height: 0;
	}

	.inbox-sidebar {
		width: 320px;
		border-right: 1px solid #28364a;
		flex-shrink: 0;
		display: flex;
		flex-direction: column;
		background: rgba(18, 24, 36, 0.94);
	}

	.inbox-tabs {
		display: flex;
		padding: 8px 12px;
		gap: 6px;
		border-bottom: 1px solid #28364a;
		background: rgba(14, 18, 26, 0.9);
	}

	.ixtab {
		flex: 1;
		padding: 6px 4px;
		border: 1px solid #28364a;
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: #94a3b8;
		transition: all 0.15s;
		background: #141c28;
		cursor: pointer;
		transform: skewX(-8deg);
	}

	.ixtab:hover {
		border-color: #38bdf8;
		color: #ffffff;
	}

	.ixtab.on {
		border-color: var(--rivals-gold);
		background: rgba(245, 197, 24, 0.15);
		color: var(--rivals-gold);
		box-shadow: 0 0 10px rgba(245, 197, 24, 0.3);
	}

	.inbox-list {
		flex: 1;
		overflow-y: auto;
	}
</style>

