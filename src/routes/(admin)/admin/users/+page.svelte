<script lang="ts">
	import AdminPageHeader from '$lib/components/admin/AdminPageHeader.svelte';
	import AdminPanel from '$lib/components/admin/AdminPanel.svelte';
	import AdminModal from '$lib/components/admin/AdminModal.svelte';
	import { Button, Badge } from '$lib/components/primitives';
	import { getContext } from 'svelte';

	const showNotif = getContext<(msg: string, type?: 'success' | 'error') => void>('showNotif');

	const USERS = [
		{
			id: '#U-0001',
			name: 'ADM_Alpha',
			handle: 'adm.alpha',
			rank: 'Admiral',
			rr: 1842,
			region: 'APAC',
			status: 'online',
			credits: 4200,
			joined: '2024-11-02',
			banned: false
		},
		{
			id: '#U-0002',
			name: 'CrimsonTide',
			handle: 'crimson.t',
			rank: 'Fleet Admiral',
			rr: 2310,
			region: 'NA',
			status: 'online',
			credits: 8800,
			joined: '2024-09-15',
			banned: false
		},
		{
			id: '#U-0003',
			name: 'IronFleet',
			handle: 'iron.fleet',
			rank: 'Captain',
			rr: 1120,
			region: 'EU',
			status: 'offline',
			credits: 1200,
			joined: '2024-12-01',
			banned: false
		},
		{
			id: '#U-0004',
			name: 'TyphoonK',
			handle: 'typhoon.k',
			rank: 'Commodore',
			rr: 1540,
			region: 'APAC',
			status: 'offline',
			credits: 3300,
			joined: '2025-01-10',
			banned: false
		},
		{
			id: '#U-0005',
			name: 'SteelWave',
			handle: 'steelwave',
			rank: 'Grand Admiral',
			rr: 2890,
			region: 'NA',
			status: 'online',
			credits: 12400,
			joined: '2024-08-20',
			banned: false
		},
		{
			id: '#U-0006',
			name: 'NullSector',
			handle: 'null.sec',
			rank: 'Commander',
			rr: 820,
			region: 'EU',
			status: 'banned',
			credits: 0,
			joined: '2024-10-05',
			banned: true
		},
		{
			id: '#U-0007',
			name: 'DeepStrike',
			handle: 'deep.str',
			rank: 'Lieutenant',
			rr: 340,
			region: 'SA',
			status: 'offline',
			credits: 600,
			joined: '2025-02-14',
			banned: false
		},
		{
			id: '#U-0008',
			name: 'VoidMark',
			handle: 'void.mark',
			rank: 'Captain',
			rr: 1230,
			region: 'ME',
			status: 'online',
			credits: 2800,
			joined: '2024-11-28',
			banned: false
		}
	];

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

	// Add user form state
	let newUsername = $state('');
	let newEmail = $state('');
	let newRegion = $state('APAC');
	let newRole = $state('Player');
	let newCredits = $state('0');

	// Ban form state
	let banReason = $state('Cheating / Hacking');
	let banDuration = $state('24 Hours');
	let banNote = $state('');

	const filteredUsers = $derived(() => {
		let result = USERS;
		if (activeTab === 'online') result = USERS.filter((u) => u.status === 'online');
		if (activeTab === 'banned') result = USERS.filter((u) => u.banned);
		if (activeTab === 'vip') result = USERS.filter((u) => u.credits > 5000);
		if (searchQuery) {
			const q = searchQuery.toLowerCase();
			result = result.filter(
				(u) =>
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

	function openBanModal(name: string) {
		banTarget = name;
		banReason = 'Cheating / Hacking';
		banDuration = '24 Hours';
		banNote = '';
		showBanModal = true;
	}

	function handleAddUser() {
		showAddModal = false;
		newUsername = '';
		newEmail = '';
		newRegion = 'APAC';
		newRole = 'Player';
		newCredits = '0';
		showNotif?.('User created');
	}

	function handleBanPlayer() {
		showBanModal = false;
		showNotif?.('Player banned', 'error');
	}

	function handleUnban(name: string) {
		showNotif?.(`${name} unbanned`);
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
					<td class="credits-cell">₡ {user.credits.toLocaleString()}</td>
					<td class="joined-cell">{user.joined}</td>
					<td>
						<div class="actions-cell">
							<Button variant="ghost" size="sm">VIEW</Button>
							{#if user.banned}
								<Button variant="success" size="sm" onclick={() => handleUnban(user.name)}
									>UNBAN</Button
								>
							{:else}
								<Button variant="danger" size="sm" onclick={() => openBanModal(user.name)}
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
	<div class="field">
		<label class="field-label">Username</label>
		<input class="finput" placeholder="ADM_Alpha" bind:value={newUsername} />
	</div>
	<div class="field">
		<label class="field-label">Email</label>
		<input class="finput" placeholder="player@fleet.io" bind:value={newEmail} />
	</div>
	<div class="grid-2">
		<div class="field">
			<label class="field-label">Region</label>
			<select class="fselect" bind:value={newRegion}>
				<option>APAC</option>
				<option>NA</option>
				<option>EU</option>
				<option>SA</option>
				<option>ME</option>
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
	{#snippet footer()}
		<Button variant="ghost" size="sm" onclick={() => (showAddModal = false)}>CANCEL</Button>
		<Button variant="primary" size="sm" onclick={handleAddUser}>CREATE USER</Button>
	{/snippet}
</AdminModal>

<!-- Ban Player Modal -->
<AdminModal open={showBanModal} title="Ban Player" onclose={() => (showBanModal = false)}>
	<div class="ban-warning">
		⚠ This action will immediately revoke <strong>{banTarget}</strong>'s access.
	</div>
	<div class="field">
		<label class="field-label">Reason</label>
		<select class="fselect" bind:value={banReason}>
			<option>Cheating / Hacking</option>
			<option>Toxicity</option>
			<option>Exploiting</option>
			<option>Fraud</option>
			<option>Other</option>
		</select>
	</div>
	<div class="field">
		<label class="field-label">Duration</label>
		<select class="fselect" bind:value={banDuration}>
			<option>24 Hours</option>
			<option>7 Days</option>
			<option>30 Days</option>
			<option>Permanent</option>
		</select>
	</div>
	<div class="field">
		<label class="field-label">Internal Note</label>
		<textarea class="finput" rows="3" placeholder="Evidence / context..." bind:value={banNote}
		></textarea>
	</div>
	{#snippet footer()}
		<Button variant="ghost" size="sm" onclick={() => (showBanModal = false)}>CANCEL</Button>
		<Button variant="danger" size="sm" onclick={handleBanPlayer}>BAN PLAYER</Button>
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
