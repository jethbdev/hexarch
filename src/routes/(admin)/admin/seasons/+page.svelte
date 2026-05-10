<script lang="ts">
	import AdminPageHeader from '$lib/components/admin/AdminPageHeader.svelte';
	import AdminPanel from '$lib/components/admin/AdminPanel.svelte';
	import { Button, Badge, ProgressBar, Divider } from '$lib/components/primitives';
	import { getContext } from 'svelte';

	const showNotif = getContext<(msg: string, type?: 'success' | 'error') => void>('showNotif');

	const RANK_TIERS = [
		{ name: 'Ensign', color: 'var(--text-muted)', min: 0, max: 299, players: 2100 },
		{ name: 'Lieutenant', color: 'var(--primary)', min: 300, max: 699, players: 3800 },
		{ name: 'Commander', color: 'var(--cyan)', min: 700, max: 1099, players: 2900 },
		{ name: 'Captain', color: 'var(--green)', min: 1100, max: 1499, players: 1800 },
		{ name: 'Commodore', color: 'var(--purple)', min: 1500, max: 1899, players: 950 },
		{ name: 'Admiral', color: 'var(--gold)', min: 1900, max: 2299, players: 420 },
		{ name: 'Fleet Admiral', color: 'var(--red)', min: 2300, max: 2699, players: 92 },
		{ name: 'Grand Admiral', color: '#ff9944', min: 2700, max: 9999, players: 18 }
	];

	const PEAK_PLAYERS = Math.max(...RANK_TIERS.map((t) => t.players));

	let seasonName = $state('Iron Depths');
	let startDate = $state('2025-03-01');
	let endDate = $state('2025-05-28');

	function handleBroadcastEnd() {
		showNotif?.('Season end broadcast queued', 'error');
	}

	function handleSaveConfig() {
		showNotif?.('Season config saved');
	}
</script>

<svelte:head>
	<title>Seasons — HNT Admin</title>
</svelte:head>

<AdminPageHeader
	eyebrow="COMPETITIVE"
	title="Seasons"
	sub="Manage competitive seasons, tiers & rank decay"
>
	<Button variant="primary" size="sm">+ PLAN SEASON 5</Button>
</AdminPageHeader>

<!-- Active Season Panel -->
<AdminPanel title="Season 4 — Iron Depths">
	{#snippet headerExtra()}
		<Badge variant="green">ACTIVE</Badge>
	{/snippet}
	<div class="grid-3">
		<div class="field">
			<label class="field-label">Season Name</label>
			<input class="finput" bind:value={seasonName} />
		</div>
		<div class="field">
			<label class="field-label">Start Date</label>
			<input class="finput" type="date" bind:value={startDate} />
		</div>
		<div class="field">
			<label class="field-label">End Date</label>
			<input class="finput" type="date" bind:value={endDate} />
		</div>
	</div>

	<Divider label="Rank Tiers" />

	<div class="tiers-list">
		{#each RANK_TIERS as tier (tier.name)}
			<div class="tier-row">
				<div class="tier-dot" style="background: {tier.color}; box-shadow: 0 0 6px {tier.color};"></div>
				<div class="tier-name" style="color: {tier.color};">{tier.name}</div>
				<div class="tier-range">{tier.min}–{tier.max} RR</div>
				<div class="tier-players">{tier.players.toLocaleString()}</div>
				<div class="tier-bar">
					<ProgressBar value={tier.players} max={PEAK_PLAYERS} height={6} color="auto" />
				</div>
			</div>
		{/each}
	</div>

	<div class="actions-row">
		<Button variant="danger" size="sm" onclick={handleBroadcastEnd}>📢 BROADCAST END</Button>
		<Button variant="primary" size="sm" onclick={handleSaveConfig}>SAVE CONFIG</Button>
	</div>
</AdminPanel>

<!-- Season History -->
<AdminPanel title="Season History">
	<table class="tbl">
		<thead>
			<tr>
				<th>Season</th>
				<th>Name</th>
				<th>Duration</th>
				<th>Matches</th>
				<th>Peak Players</th>
				<th>Status</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td class="mono-dim">S4</td>
				<td class="u-name">Iron Depths</td>
				<td class="mono-sm">89d (running)</td>
				<td class="mono-sm">84,201</td>
				<td class="peak-val">11,240</td>
				<td><Badge variant="green">ACTIVE</Badge></td>
			</tr>
			<tr>
				<td class="mono-dim">S3</td>
				<td class="u-name">Crimson Tide</td>
				<td class="mono-sm">90d</td>
				<td class="mono-sm">210,441</td>
				<td class="peak-val">13,882</td>
				<td><Badge variant="dim">ENDED</Badge></td>
			</tr>
			<tr>
				<td class="mono-dim">S2</td>
				<td class="u-name">Storm Protocol</td>
				<td class="mono-sm">90d</td>
				<td class="mono-sm">188,220</td>
				<td class="peak-val">12,100</td>
				<td><Badge variant="dim">ENDED</Badge></td>
			</tr>
		</tbody>
	</table>
</AdminPanel>

<style>
	/* ── Grid Helpers ──────────────────────── */
	.grid-3 {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr;
		gap: 12px;
		margin-bottom: 14px;
	}

	/* ── Form Elements ─────────────────────── */
	.field {
		margin-bottom: 14px;
	}
	.field:last-child {
		margin-bottom: 0;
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
	}
	.finput:focus {
		border-color: rgba(59, 130, 246, 0.4);
		background: rgba(59, 130, 246, 0.07);
	}

	/* ── Tier List ─────────────────────────── */
	.tiers-list {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.tier-row {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 6px 0;
	}
	.tier-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		flex-shrink: 0;
	}
	.tier-name {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.08em;
		min-width: 110px;
	}
	.tier-range {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		min-width: 90px;
	}
	.tier-players {
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--text-muted);
		min-width: 50px;
		text-align: right;
	}
	.tier-bar {
		flex: 1;
	}

	/* ── Actions Row ────────────────────────── */
	.actions-row {
		display: flex;
		gap: 8px;
		justify-content: flex-end;
		margin-top: 14px;
	}

	/* ── Table ──────────────────────────────── */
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
	.mono-dim {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
	}
	.u-name {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
	}
	.mono-sm {
		font-family: var(--font-mono);
		font-size: 9px;
	}
	.peak-val {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
		color: var(--green);
	}
</style>
