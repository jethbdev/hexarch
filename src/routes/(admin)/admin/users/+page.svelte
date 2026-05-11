<script lang="ts">
	import AdminPageHeader from '$lib/components/admin/AdminPageHeader.svelte';
	import AdminPanel from '$lib/components/admin/AdminPanel.svelte';
	import AdminModal from '$lib/components/admin/AdminModal.svelte';
	import { Button, Badge } from '$lib/components/primitives';
	import { enhance } from '$app/forms';
	import { formatInt } from '$lib/format';
	import { getContext } from 'svelte';

	const showNotif = getContext<(msg: string, type?: 'success' | 'error') => void>('showNotif');

	let { data }: { data: any } = $props();

	const USERS = $derived(
		(data?.users ?? []).map((u: any, i: number) => ({
			id: u.id,
			name: u.name ?? u.email?.split('@')[0] ?? 'Unknown',
			handle: u.email?.split('@')[0] ?? '',
			rank: u.profile?.rankTier?.name ?? 'Ensign',
			rr: u.profile?.rr ?? 0,
			region: u.profile?.region ?? '',
			status: u.banned ? 'banned' : 'offline',
			credits: u.profile?.credits ?? 0,
			joined: u.createdAt ? new Date(u.createdAt).toISOString().slice(0, 10) : '',
			banned: u.banned ?? false
		}))
	);

	const AVATAR_COLORS = [
		'#3b82f6',
		'#ff3355',
		'#22ee88',
		'#a855f7',
		'#ffcc44',
		'#06b6d4',
		'#f97316',
		'#60a5fa'
	];

	type FilterTab = 'all' | 'online' | 'banned' | 'vip';

	let activeTab = $state<FilterTab>('all');
	let searchQuery = $state('');
	let showAddModal = $state(false);
	let showBanModal = $state(false);
	let banTarget = $state('');
	let banTargetId = $state('');

	// Add user form state
	let newUsername = $state('');
	let newEmail = $state('');
	let newRegion = $state('APAC');
	let newRole = $state('Player');
	let newCredits = $state('0');

	// Ban form state
	let banReason = $state('Cheating / Hacking');
	let banDuration = $state('24h');
	let banNote = $state('');

	const filteredUsers = $derived(() => {
		let result = USERS;
		if (activeTab === 'online') result = USERS.filter((u: any) => u.status === 'online');
		if (activeTab === 'banned') result = USERS.filter((u: any) => u.banned);
		if (activeTab === 'vip') result = USERS.filter((u: any) => u.credits > 5000);
		if (searchQuery) {
			const q = searchQuery.toLowerCase();
			result = result.filter(
				(u: any) =>
					u.name.toLowerCase().includes(q) ||
					u.id.toLowerCase().includes(q) ||
					u.handle.toLowerCase().includes(q) ||
					u.region.toLowerCase().includes(q)
			);
		}
		return result;
	});

	function setTab(tab: FilterTab) {
		activeTab = tab;
	}

	function openBanModal(name: string, id: string) {
		banTarget = name;
		banTargetId = id;
		banReason = 'Cheating / Hacking';
		banDuration = '24h';
		banNote = '';
		showBanModal = true;
	}
</script>

<svelte:head>
	<title>Users — HNT Admin</title>
</svelte:head>

<AdminPageHeader eyebrow="PLAYER MANAGEMENT" title="Users" sub="14,283 registered · 1,240 online">
	<Button variant="primary" size="sm" onclick={() => (showAddModal = true)}>+ ADD USER</Button>
</AdminPageHeader>

<!-- Filter Bar -->
<AdminPanel>
	<div class="filter-bar">
		<div class="search-bar">
			<span class="search-icon">🔍</span>
			<input
				class="search-input"
				placeholder="Search username, ID, region..."
				bind:value={searchQuery}
			/>
		</div>
		<div class="tabs">
			<button class="tab" class:tab-on={activeTab === 'all'} onclick={() => setTab('all')}
				>All</button
			>
			<button class="tab" class:tab-on={activeTab === 'online'} onclick={() => setTab('online')}
				>Online</button
			>
			<button class="tab" class:tab-on={activeTab === 'banned'} onclick={() => setTab('banned')}
				>Banned</button
			>
			<button class="tab" class:tab-on={activeTab === 'vip'} onclick={() => setTab('vip')}
				>VIP</button
			>
		</div>
	</div>
</AdminPanel>

<!-- Users Table -->
<AdminPanel>
	<table class="tbl">
		<thead>
			<tr>
				<th>Player</th>
				<th>Rank / RR</th>
				<th>Region</th>
				<th>Status</th>
				<th>Credits</th>
				<th>Joined</th>
				<th>Actions</th>
			</tr>
		</thead>
		<tbody>
			{#each filteredUsers() as user, i (user.id)}
				{@const color = AVATAR_COLORS[i % AVATAR_COLORS.length]}
				<tr>
					<td>
						<div class="player-cell">
							<div
								class="user-av"
								style:background={`${color}18`}
								style:border-color={`${color}44`}
								style:color={color}
							>
								{user.name[0]}
							</div>
							<div>
								<div class="u-name">{user.name}</div>
								<div class="u-handle">{user.id} · @{user.handle}</div>
							</div>
						</div>
					</td>
					<td>
						<div class="rank-name">{user.rank}</div>
						<div class="rank-rr">RR {user.rr}</div>
					</td>
					<td>
						<Badge variant="blue">{user.region}</Badge>
					</td>
					<td>
						{#if user.banned}
							<Badge variant="red">BANNED</Badge>
						{:else if user.status === 'online'}
							<Badge variant="green">ONLINE</Badge>
						{:else}
							<Badge variant="dim">OFFLINE</Badge>
						{/if}
					</td>
					<td class="credits-cell">₡ {formatInt(user.credits)}</td>
					<td class="joined-cell">{user.joined}</td>
					<td>
						<div class="actions-cell">
							<Button variant="ghost" size="sm">VIEW</Button>
							{#if user.banned}
								<form
									method="POST"
									action="?/unban"
									use:enhance={() => {
										return ({ result }) => {
											if (result.type === 'success') {
												showNotif?.(`${user.name} unbanned`);
											}
										};
									}}
									style="display: inline"
								>
									<input type="hidden" name="userId" value={user.id} />
									<Button variant="success" size="sm" type="submit">UNBAN</Button>
								</form>
							{:else}
								<Button variant="danger" size="sm" onclick={() => openBanModal(user.name, user.id)}
									>BAN</Button
								>
							{/if}
						</div>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</AdminPanel>

<!-- Pagination -->
<div class="pagination">
	<span>SHOWING 1–20 OF 14,283</span>
	<div class="pagination-btns">
		<Button variant="ghost" size="sm">← PREV</Button>
		<Button variant="ghost" size="sm">NEXT →</Button>
	</div>
</div>

<!-- Add User Modal -->
<AdminModal open={showAddModal} title="Add New User" onclose={() => (showAddModal = false)}>
	<form
		id="add-user-form"
		method="POST"
		action="?/create"
		use:enhance={() => {
			return ({ result }) => {
				if (result.type === 'success') {
					showAddModal = false;
					newUsername = '';
					newEmail = '';
					newRegion = 'APAC';
					newRole = 'Player';
					newCredits = '0';
					showNotif?.('User created');
				}
			};
		}}
	>
		<div class="field">
			<label class="field-label">Username</label>
			<input class="finput" name="name" placeholder="ADM_Alpha" bind:value={newUsername} />
		</div>
		<div class="field">
			<label class="field-label">Email</label>
			<input class="finput" name="email" placeholder="player@fleet.io" bind:value={newEmail} />
		</div>
		<div class="grid-2">
			<div class="field">
				<label class="field-label">Region</label>
				<select class="fselect" name="region" bind:value={newRegion}>
					<option value="APAC">APAC</option>
					<option value="NA">NA</option>
					<option value="EU">EU</option>
					<option value="SA">SA</option>
					<option value="ME">ME</option>
				</select>
			</div>
			<div class="field">
				<label class="field-label">Role</label>
				<select class="fselect" bind:value={newRole}>
					<option>Player</option>
					<option>Moderator</option>
					<option>Admin</option>
				</select>
			</div>
		</div>
		<div class="field">
			<label class="field-label">Starting Credits</label>
			<input class="finput" bind:value={newCredits} />
		</div>
	</form>
	{#snippet footer()}
		<Button variant="ghost" size="sm" onclick={() => (showAddModal = false)}>CANCEL</Button>
		<Button variant="primary" size="sm" type="submit" form="add-user-form">CREATE USER</Button>
	{/snippet}
</AdminModal>

<!-- Ban Player Modal -->
<AdminModal open={showBanModal} title="Ban Player" onclose={() => (showBanModal = false)}>
	<form
		id="ban-form"
		method="POST"
		action="?/ban"
		use:enhance={() => {
			return ({ result }) => {
				if (result.type === 'success') {
					showBanModal = false;
					showNotif?.('Player banned', 'error');
				}
			};
		}}
	>
		<input type="hidden" name="userId" value={banTargetId} />
		<div class="ban-warning">
			⚠ This action will immediately revoke <strong>{banTarget}</strong>'s access.
		</div>
		<div class="field">
			<label class="field-label">Reason</label>
			<select class="fselect" name="reason" bind:value={banReason}>
				<option value="Cheating / Hacking">Cheating / Hacking</option>
				<option value="Toxicity">Toxicity</option>
				<option value="Exploiting">Exploiting</option>
				<option value="Fraud">Fraud</option>
				<option value="Other">Other</option>
			</select>
		</div>
		<div class="field">
			<label class="field-label">Duration</label>
			<select class="fselect" name="duration" bind:value={banDuration}>
				<option value="24h">24 Hours</option>
				<option value="7d">7 Days</option>
				<option value="30d">30 Days</option>
				<option value="permanent">Permanent</option>
			</select>
		</div>
		<div class="field">
			<label class="field-label">Internal Note</label>
			<textarea
				class="finput"
				name="note"
				rows="3"
				placeholder="Evidence / context..."
				bind:value={banNote}
			></textarea>
		</div>
	</form>
	{#snippet footer()}
		<Button variant="ghost" size="sm" onclick={() => (showBanModal = false)}>CANCEL</Button>
		<Button variant="danger" size="sm" type="submit" form="ban-form">BAN PLAYER</Button>
	{/snippet}
</AdminModal>

<style>
	/* ── Filter Bar ────────────────────────── */
	.filter-bar {
		display: flex;
		align-items: center;
		gap: 10px;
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

	/* ── Table ─────────────────────────────── */
	.tbl {
		width: 100%;
		border-collapse: collapse;
	}
	.tbl thead th {
		padding: 8px 12px;
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--text-dim);
		text-align: left;
		border-bottom: 1px solid var(--border-dim);
	}
	.tbl thead th:last-child {
		text-align: right;
	}
	.tbl tbody tr {
		border-bottom: 1px solid rgba(59, 130, 246, 0.04);
		transition: background 0.1s;
	}
	.tbl tbody tr:hover {
		background: rgba(59, 130, 246, 0.03);
	}
	.tbl tbody td {
		padding: 9px 12px;
		font-size: 12px;
	}
	.tbl tbody td:last-child {
		text-align: right;
	}

	/* ── Player Cell ────────────────────────── */
	.player-cell {
		display: flex;
		align-items: center;
		gap: 9px;
	}
	.user-av {
		width: 28px;
		height: 28px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
		flex-shrink: 0;
		border: 1.5px solid;
	}
	.u-name {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.06em;
	}
	.u-handle {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		margin-top: 1px;
	}

	/* ── Rank ────────────────────────────────── */
	.rank-name {
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 700;
	}
	.rank-rr {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
	}

	/* ── Credits ────────────────────────────── */
	.credits-cell {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
		color: var(--gold);
	}

	/* ── Joined ─────────────────────────────── */
	.joined-cell {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
	}

	/* ── Actions ────────────────────────────── */
	.actions-cell {
		display: flex;
		gap: 4px;
		justify-content: flex-end;
	}

	/* ── Pagination ─────────────────────────── */
	.pagination {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 10px 0;
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.1em;
	}
	.pagination-btns {
		display: flex;
		gap: 5px;
	}

	/* ── Grid Helper ────────────────────────── */
	.grid-2 {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 12px;
	}

	/* ── Form Elements ─────────────────────── */
	.field {
		margin-bottom: 14px;
	}
	.field-label {
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.18em;
		color: var(--text-dim);
		text-transform: uppercase;
		margin-bottom: 5px;
		display: block;
	}
	.finput {
		width: 100%;
		background: rgba(59, 130, 246, 0.04);
		border: 1px solid rgba(59, 130, 246, 0.15);
		border-radius: 3px;
		padding: 7px 10px;
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 11px;
		transition: border 0.13s;
		outline: none;
		resize: vertical;
	}
	.finput:focus {
		border-color: rgba(59, 130, 246, 0.4);
		background: rgba(59, 130, 246, 0.07);
	}
	.fselect {
		width: 100%;
		background: rgba(59, 130, 246, 0.04);
		border: 1px solid rgba(59, 130, 246, 0.15);
		border-radius: 3px;
		padding: 7px 10px;
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 11px;
		outline: none;
		cursor: pointer;
		appearance: none;
	}
	.fselect:focus {
		border-color: rgba(59, 130, 246, 0.4);
	}

	/* ── Ban Warning ────────────────────────── */
	.ban-warning {
		padding: 10px 12px;
		background: rgba(255, 51, 85, 0.06);
		border: 1px solid rgba(255, 51, 85, 0.2);
		border-radius: 3px;
		margin-bottom: 14px;
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--red);
		line-height: 1.6;
	}
	.ban-warning strong {
		color: var(--text);
	}
</style>
