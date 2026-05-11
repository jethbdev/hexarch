<script lang="ts">
	import AdminPageHeader from '$lib/components/admin/AdminPageHeader.svelte';
	import AdminPanel from '$lib/components/admin/AdminPanel.svelte';
	import { enhance } from '$app/forms';
	import { Button, Badge, StatusDot } from '$lib/components/primitives';
	import { formatDate } from '$lib/format';
	import { getContext } from 'svelte';

	const showNotif = getContext<(msg: string, type?: 'success' | 'error') => void>('showNotif');

	let { data }: { data: any } = $props();

	function mapMatch(m: any, status: string) {
		const players = m.players ?? [];
		return {
			id: m.id?.slice(0, 8) ?? '',
			p1: players[0]?.player?.callsign ?? players[0]?.userId?.slice(0, 6) ?? '?',
			p2: players[1]?.player?.callsign ?? players[1]?.userId?.slice(0, 6) ?? '?',
			mode: m.mode ?? 'Ranked',
			dur: '—',
			status,
			started: m.startedAt ? formatDate(m.startedAt) : '—'
		};
	}

	const MATCHES_LIVE = $derived((data?.live ?? []).map((m: any) => mapMatch(m, 'live')));
	const MATCHES_RECENT = $derived((data?.recent ?? []).map((m: any) => mapMatch(m, 'completed')));
	const MATCHES_FLAGGED = $derived((data?.flagged ?? []).map((m: any) => mapMatch(m, 'flagged')));

	type MatchTab = 'live' | 'recent' | 'flagged';

	let activeTab = $state<MatchTab>('live');
	let searchQuery = $state('');

	const currentMatches = $derived(() => {
		const source =
			activeTab === 'live'
				? MATCHES_LIVE
				: activeTab === 'recent'
					? MATCHES_RECENT
					: MATCHES_FLAGGED;
		if (!searchQuery) return source;
		const q = searchQuery.toLowerCase();
		return source.filter(
			(m: any) =>
				m.id.toLowerCase().includes(q) ||
				m.p1.toLowerCase().includes(q) ||
				m.p2.toLowerCase().includes(q)
		);
	});

	function setTab(tab: MatchTab) {
		activeTab = tab;
	}
</script>

<svelte:head>
	<title>Matches — HNT Admin</title>
</svelte:head>

<AdminPageHeader eyebrow="MATCH SERVER" title="Matches" sub="{MATCHES_LIVE.length} live">
	<div class="header-actions">
		<div class="live-indicator">
			<StatusDot status="online" pulse />
			<span class="live-text">LIVE</span>
		</div>
		<div class="tabs">
			<button class="tab" class:tab-on={activeTab === 'live'} onclick={() => setTab('live')}
				>Live</button
			>
			<button class="tab" class:tab-on={activeTab === 'recent'} onclick={() => setTab('recent')}
				>Recent</button
			>
			<button class="tab" class:tab-on={activeTab === 'flagged'} onclick={() => setTab('flagged')}
				>Flagged</button
			>
		</div>
	</div>
</AdminPageHeader>

<!-- Filter Bar -->
<AdminPanel>
	<div class="filter-bar">
		<div class="search-bar">
			<span class="search-icon">🔍</span>
			<input
				class="search-input"
				placeholder="Search match ID, player name..."
				bind:value={searchQuery}
			/>
		</div>
		<button class="filter-btn">MODE ▾</button>
		<button class="filter-btn">REGION ▾</button>
	</div>
</AdminPanel>

<!-- Match List -->
<AdminPanel>
	<!-- Table Header -->
	<div class="match-header">
		<div class="mh-id">MATCH ID</div>
		<div class="mh-players">PLAYERS</div>
		<div class="mh-mode">MODE</div>
		<div class="mh-dur">DUR</div>
		<div class="mh-status">STATUS</div>
		<div class="mh-started">STARTED</div>
		<div class="mh-actions">ACTIONS</div>
	</div>

	{#each currentMatches() as match (match.id)}
		<div class="match-row">
			<div class="mr-id">{match.id}</div>
			<div class="mr-players">
				<span class="mr-pname">{match.p1}</span>
				<span class="mr-vs">VS</span>
				<span class="mr-pname">{match.p2}</span>
			</div>
			<div class="mr-mode">
				{#if match.mode === 'Ranked'}
					<Badge variant="purple">Ranked</Badge>
				{:else}
					<Badge variant="dim">Casual</Badge>
				{/if}
			</div>
			<div class="mr-dur">{match.dur}</div>
			<div class="mr-status">
				{#if match.status === 'live'}
					<Badge variant="green">● LIVE</Badge>
				{:else if match.status === 'completed'}
					<Badge variant="dim">COMPLETED</Badge>
				{:else}
					<Badge variant="red">FLAGGED</Badge>
				{/if}
			</div>
			<div class="mr-time">{match.started}</div>
			<div class="mr-actions">
				<Button variant="ghost" size="sm">VIEW</Button>
				{#if match.status === 'live'}
					<form
						method="POST"
						action="?/endMatch"
						use:enhance={() => {
							return ({ result }) => {
								if (result.type === 'success') showNotif?.('Match ended');
							};
						}}
					>
						<input type="hidden" name="matchId" value={match.id} />
						<button class="btn-end" type="submit">END</button>
					</form>
				{/if}
			</div>
		</div>
	{/each}

	{#if currentMatches().length === 0}
		<div class="empty-state">NO MATCHES FOUND</div>
	{/if}
</AdminPanel>

<style>
	/* ── Header Actions ─────────────────────── */
	.header-actions {
		display: flex;
		gap: 7px;
		align-items: center;
	}
	.live-indicator {
		display: inline-flex;
		align-items: center;
		gap: 5px;
	}
	.live-text {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--green);
		letter-spacing: 0.1em;
	}

	/* ── Tabs ──────────────────────────────── */
	.tabs {
		display: flex;
		gap: 4px;
	}
	.tab {
		padding: 5px 14px;
		border: 1px solid var(--border-dim);
		border-radius: 2px;
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-dim);
		transition: all 0.12s;
		background: transparent;
		cursor: pointer;
	}
	.tab:hover {
		border-color: rgba(59, 130, 246, 0.3);
		color: var(--text-muted);
	}
	.tab-on {
		border-color: var(--primary);
		background: rgba(59, 130, 246, 0.1);
		color: var(--primary);
	}

	/* ── Filter Bar ────────────────────────── */
	.filter-bar {
		display: flex;
		align-items: center;
		gap: 6px;
	}
	.search-bar {
		display: flex;
		align-items: center;
		gap: 0;
		background: rgba(59, 130, 246, 0.04);
		border: 1px solid rgba(59, 130, 246, 0.15);
		border-radius: 3px;
		overflow: hidden;
		flex: 1;
	}
	.search-icon {
		padding: 0 10px;
		font-size: 12px;
		opacity: 0.4;
		flex-shrink: 0;
	}
	.search-input {
		flex: 1;
		background: none;
		border: none;
		padding: 7px 0;
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 10px;
		outline: none;
		letter-spacing: 0.05em;
	}
	.search-input::placeholder {
		color: var(--text-dim);
	}
	.filter-btn {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 6px 14px;
		border-radius: 3px;
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.15em;
		text-transform: uppercase;
		transition: all 0.14s;
		cursor: pointer;
		border: 1px solid var(--border-dim);
		background: transparent;
		color: var(--text-muted);
	}
	.filter-btn:hover {
		border-color: rgba(59, 130, 246, 0.3);
		color: var(--text);
	}

	/* ── Match Header Row ───────────────────── */
	.match-header {
		display: flex;
		padding: 8px 14px;
		border-bottom: 1px solid var(--border-dim);
	}
	.mh-id,
	.mh-players,
	.mh-mode,
	.mh-dur,
	.mh-status,
	.mh-started,
	.mh-actions {
		font-family: var(--font-mono);
		font-size: 7px;
		letter-spacing: 0.18em;
		color: var(--text-dim);
		text-transform: uppercase;
	}
	.mh-id {
		width: 90px;
		flex-shrink: 0;
	}
	.mh-players {
		flex: 1;
	}
	.mh-mode {
		width: 80px;
		flex-shrink: 0;
	}
	.mh-dur {
		width: 60px;
		flex-shrink: 0;
	}
	.mh-status {
		width: 100px;
		flex-shrink: 0;
	}
	.mh-started {
		width: 90px;
		flex-shrink: 0;
	}
	.mh-actions {
		width: 120px;
		text-align: right;
		flex-shrink: 0;
	}

	/* ── Match Row ──────────────────────────── */
	.match-row {
		display: flex;
		align-items: center;
		padding: 8px 14px;
		border-bottom: 1px solid rgba(59, 130, 246, 0.04);
		transition: background 0.1s;
	}
	.match-row:hover {
		background: rgba(59, 130, 246, 0.03);
	}
	.mr-id {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		width: 90px;
		flex-shrink: 0;
	}
	.mr-players {
		flex: 1;
		display: flex;
		align-items: center;
		gap: 8px;
	}
	.mr-pname {
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.06em;
	}
	.mr-vs {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		letter-spacing: 0.1em;
	}
	.mr-mode {
		width: 80px;
		flex-shrink: 0;
	}
	.mr-dur {
		width: 60px;
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-muted);
		flex-shrink: 0;
	}
	.mr-status {
		width: 100px;
		flex-shrink: 0;
	}
	.mr-time {
		width: 90px;
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		flex-shrink: 0;
	}
	.mr-actions {
		width: 120px;
		display: flex;
		gap: 4px;
		justify-content: flex-end;
		flex-shrink: 0;
	}

	/* ── End Match Button ────────────────────── */
	.btn-end {
		padding: 5px 14px;
		border: 1px solid var(--border-dim);
		border-radius: 2px;
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--red);
		background: transparent;
		cursor: pointer;
		transition: all 0.12s;
	}
	.btn-end:hover {
		border-color: rgba(239, 68, 68, 0.4);
		background: rgba(239, 68, 68, 0.08);
	}

	/* ── Empty State ────────────────────────── */
	.empty-state {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.12em;
		text-align: center;
		padding: 32px 0;
	}
</style>
