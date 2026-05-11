<script lang="ts">
	import { enhance } from '$app/forms';
	import AdminPageHeader from '$lib/components/admin/AdminPageHeader.svelte';
	import AdminPanel from '$lib/components/admin/AdminPanel.svelte';
	import { Button, Badge, ProgressBar, Divider } from '$lib/components/primitives';
	import { formatInt } from '$lib/format';
	import { getContext } from 'svelte';

	const showNotif = getContext<(msg: string, type?: 'success' | 'error') => void>('showNotif');

	let { data }: { data: any } = $props();
	const activeSeason = $derived(data?.activeSeason);
	const seasons = $derived(data?.seasons ?? []);
	const rankTiers = $derived(activeSeason?.rankTiers ?? []);

	const PEAK_PLAYERS = $derived(Math.max(1, ...rankTiers.map((t: any) => t.playerCount ?? 0)));

	let seasonName = $state('');
	let startDate = $state('');
	let endDate = $state('');
	$effect(() => {
		if (activeSeason) {
			seasonName = activeSeason.name ?? '';
			startDate = activeSeason.startDate ? new Date(activeSeason.startDate).toISOString().slice(0, 10) : '';
			endDate = activeSeason.endDate ? new Date(activeSeason.endDate).toISOString().slice(0, 10) : '';
		}
	});

	function handleBroadcastEnd() {
		showNotif?.('Season end broadcast queued', 'error');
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
<AdminPanel title="Season {activeSeason?.number ?? '?'} — {activeSeason?.name ?? 'N/A'}">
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
		{#each rankTiers as tier (tier.id)}
			<div class="tier-row">
				<div class="tier-dot" style="background: {tier.colorHex ?? '#666'}; box-shadow: 0 0 6px {tier.colorHex ?? '#666'};"></div>
				<div class="tier-name" style="color: {tier.colorHex ?? '#666'};">{tier.name}</div>
				<div class="tier-range">{tier.minRR}–{tier.maxRR} RR</div>
				<div class="tier-players">{formatInt(tier.playerCount ?? 0)}</div>
				<div class="tier-bar">
					<ProgressBar value={tier.playerCount ?? 0} max={PEAK_PLAYERS} height={6} color="auto" />
				</div>
			</div>
		{/each}
	</div>

	<div class="actions-row">
		<Button variant="danger" size="sm" onclick={handleBroadcastEnd}>📢 BROADCAST END</Button>
		<form method="POST" action="?/updateSeason" use:enhance style="display:inline">
			<input type="hidden" name="seasonId" value={activeSeason?.id ?? ''} />
			<input type="hidden" name="name" value={seasonName} />
			<input type="hidden" name="startDate" value={startDate} />
			<input type="hidden" name="endDate" value={endDate} />
			<Button variant="primary" size="sm" type="submit">SAVE CONFIG</Button>
		</form>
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
			{#each seasons as s (s.id)}
				<tr>
					<td class="mono-dim">S{s.number}</td>
					<td class="u-name">{s.name}</td>
					<td class="mono-sm">{s.startDate && s.endDate ? Math.round((new Date(s.endDate).getTime() - new Date(s.startDate).getTime()) / 86400000) + 'd' : '—'}{s.active ? ' (running)' : ''}</td>
					<td class="mono-sm">—</td>
					<td class="peak-val">—</td>
					<td><Badge variant={s.active ? 'green' : 'dim'}>{s.active ? 'ACTIVE' : 'ENDED'}</Badge></td>
				</tr>
			{/each}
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
