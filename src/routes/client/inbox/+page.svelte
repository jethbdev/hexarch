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

<style>
	.inbox-page {
		display: flex;
		flex-direction: column;
		height: 100%;
		overflow: hidden;
		background: var(--bg);
	}

	.inbox-layout {
		flex: 1;
		display: flex;
		overflow: hidden;
	}

	.inbox-sidebar {
		width: 320px;
		border-right: 1px solid var(--line);
		flex-shrink: 0;
		display: flex;
		flex-direction: column;
		background: var(--panel);
	}

	.inbox-tabs {
		display: flex;
		padding: 8px 12px;
		gap: 6px;
		border-bottom: 1px solid var(--line);
		background: var(--panel-2);
	}

	.ixtab {
		flex: 1;
		padding: 6px 4px;
		border: 1px solid var(--line-strong);
		font-family: var(--f-head);
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 1px;
		text-transform: uppercase;
		color: var(--ink-dim);
		transition: all 0.15s;
		background: var(--panel);
		cursor: pointer;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.ixtab:hover {
		border-color: var(--cyan);
		color: var(--ink);
	}

	.ixtab.on {
		border-color: var(--cyan);
		background: rgba(62, 230, 255, 0.12);
		color: var(--cyan);
		box-shadow: 0 0 10px rgba(62, 230, 255, 0.2);
	}

	.inbox-list {
		flex: 1;
		overflow-y: auto;
	}
</style>

