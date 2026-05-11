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
		activeFilter === 'all' ? messages : messages.filter((m) => m.cat === activeFilter)
	);

	const unreadCount = $derived(messages.filter((m) => m.unread).length);
	const totalCount = $derived(messages.length);

	const activeMsg = $derived(
		messages.find((m) => String(m.id) === String(activeMsgId ?? '')) ?? null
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

<div class="inbox-page">
	<PageHeader title="INBOX" sub="{totalCount} MESSAGES · {unreadCount} UNREAD" />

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

<style>
	.inbox-page {
		display: flex;
		flex-direction: column;
		height: 100%;
		overflow: hidden;
	}

	.inbox-layout {
		flex: 1;
		display: flex;
		overflow: hidden;
	}

	.inbox-sidebar {
		width: 300px;
		border-right: 1px solid var(--border-dim);
		flex-shrink: 0;
		display: flex;
		flex-direction: column;
	}

	.inbox-tabs {
		display: flex;
		border-bottom: 1px solid var(--border-dim);
		flex-shrink: 0;
	}

	.ixtab {
		flex: 1;
		padding: 8px 4px;
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-dim);
		transition: all 0.12s;
		border-bottom: 2px solid transparent;
		text-align: center;
		background: none;
		border-left: none;
		border-right: none;
		border-top: none;
		cursor: pointer;
	}

	.ixtab:hover {
		color: var(--text-muted);
	}

	.ixtab.on {
		color: var(--primary);
		border-bottom-color: var(--primary);
	}

	.inbox-list {
		flex: 1;
		overflow-y: auto;
		scrollbar-width: thin;
		scrollbar-color: rgba(59, 130, 246, 0.12) transparent;
	}
</style>
