<script lang="ts">
	import { SETTINGS_NAV, SETTINGS_CONTENT } from '$lib/data/player';
	import PageHeader from '$lib/components/client/PageHeader.svelte';

	let { data }: { data: any } = $props();
	const profile = $derived(data?.profile);
	const user = $derived(data?.user);

	// Flatten nav items into a single list for easy lookup
	const allNavItems = SETTINGS_NAV.flatMap((s) => s.items);
	let activeSection = $state(allNavItems[0].lbl);

	// Initialize state from SETTINGS_CONTENT
	const initToggle: Record<string, boolean> = {};
	const initSelect: Record<string, string> = {};
	const initRange: Record<string, number> = {};
	for (const section of Object.values(SETTINGS_CONTENT)) {
		for (const row of section.rows) {
			const k = row.key;
			if (!k) continue;
			if (row.type === 'toggle') {
				initToggle[k] = row.on ?? false;
			} else if (row.type === 'select') {
				initSelect[k] = String(row.val ?? '');
			} else if (row.type === 'range') {
				initRange[k] = Number(row.val ?? 0);
			}
		}
	}

	let toggleState = $state<Record<string, boolean>>(initToggle);
	let selectState = $state<Record<string, string>>(initSelect);
	let rangeState = $state<Record<string, number>>(initRange);

	const sectionData = $derived(SETTINGS_CONTENT[activeSection] ?? null);
</script>

<div class="page">
	<PageHeader title="SETTINGS" />
	<div class="settings-layout">
		<nav class="snav">
			{#each SETTINGS_NAV as group (group.sec)}
				<div class="snav-sec">{group.sec}</div>
				{#each group.items as item (item.lbl)}
					<button
						class="snav-it"
						class:on={activeSection === item.lbl}
						onclick={() => (activeSection = item.lbl)}
					>
						<span class="snav-ico">{item.ico}</span>
						{item.lbl}
					</button>
				{/each}
			{/each}
		</nav>
		<div class="scontent">
			{#if sectionData}
				<div class="s-sec-title">{sectionData.title}</div>

				{#if activeSection === 'Profile'}
					<!-- Profile hero card -->
					<div class="profile-hero">
						<div class="ph-avatar">{(profile?.callsign ?? 'U').charAt(0)}</div>
						<div class="ph-info">
							<div class="ph-name">{profile?.callsign ?? 'Commander'}</div>
							<div class="ph-rank">{profile?.rankTier?.name ?? 'Ensign'}</div>
							<div class="ph-stats">
								<div class="ph-stat">
									<div class="ph-stat-val">#{profile?.rr ?? 0}</div>
									<div class="ph-stat-key">RR</div>
								</div>
								<div class="ph-stat">
									<div class="ph-stat-val">{profile?.rr ?? 0}</div>
									<div class="ph-stat-key">RATING</div>
								</div>
								<div class="ph-stat">
									<div class="ph-stat-val">{profile?.wins ?? 0}</div>
									<div class="ph-stat-key">WINS</div>
								</div>
								<div class="ph-stat">
									<div class="ph-stat-val">{profile?.level ?? 1}</div>
									<div class="ph-stat-key">LEVEL</div>
								</div>
							</div>
						</div>
					</div>

					<div class="s-sec-title" style="margin-top: 20px;">ACCOUNT</div>
					<div class="s-row">
						<div class="s-label">Username</div>
						<span class="s-readonly">{profile?.callsign ?? 'Commander'}</span>
					</div>
					<div class="s-row">
						<div class="s-label">Email</div>
						<span class="s-readonly">{user?.email ?? ''}</span>
					</div>
					<div class="s-row">
						<div class="s-label">Region</div>
						<span class="s-readonly">{profile?.region ?? 'APAC'}</span>
					</div>
				{:else}
					{#each sectionData.rows as row (row.key ?? row.label)}
						{#if row.type === 'toggle'}
							{@const k = row.key}
							<div class="s-row">
								<div>
									<div class="s-label">{row.label}</div>
									{#if row.desc}
										<div class="s-desc">{row.desc}</div>
									{/if}
								</div>
								<button
									class="tog-sw"
									class:on={toggleState[k] ?? row.on ?? false}
									aria-label="Toggle {row.label}"
									onclick={() => {
										toggleState[k] = !(toggleState[k] ?? row.on ?? false);
									}}
								>
									<span class="sr-only">Toggle {row.label}</span>
									<div class="tog-knob"></div>
								</button>
							</div>
						{:else if row.type === 'keybind'}
							<div class="kb-row">
								<div class="kb-label">{row.label}</div>
								<span class="kb-key">{row.key}</span>
							</div>
						{:else if row.type === 'range'}
							{@const k = row.key}
							<div class="s-row">
								<div class="s-label">{row.label} Volume</div>
								<div class="range-wrap">
									<input
										type="range"
										class="rng-inp"
										min="0"
										max="100"
										value={rangeState[k]}
										oninput={(e) => {
											rangeState[k] = Number((e.target as HTMLInputElement).value);
										}}
									/>
									<span class="range-val">{rangeState[k]}%</span>
								</div>
							</div>
						{:else if row.type === 'select'}
							{@const k = row.key}
							<div class="s-row">
								<div class="s-label">{row.label}</div>
								<select class="sel-inp" bind:value={selectState[k]}>
									{#each row.options ?? [] as opt (opt)}
										<option value={opt}>{opt}</option>
									{/each}
								</select>
							</div>
						{:else if row.type === 'readonly'}
							<div class="s-row">
								<div class="s-label">{row.label}</div>
								<span class="s-readonly">{row.val}</span>
							</div>
						{/if}
					{/each}
				{/if}
			{/if}
		</div>
	</div>
</div>

<style>
	.page {
		display: flex;
		flex-direction: column;
		height: 100%;
		width: 100%;
		overflow: hidden;
	}

	.settings-layout {
		flex: 1;
		display: flex;
		overflow: hidden;
	}

	/* ── Sidebar Nav ───────────────────────────────── */
	.snav {
		width: 195px;
		border-right: 1px solid var(--border-dim);
		overflow-y: auto;
		scrollbar-width: thin;
		scrollbar-color: rgba(59, 130, 246, 0.12) transparent;
		flex-shrink: 0;
	}

	.snav-sec {
		padding: 10px 13px 3px;
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.18em;
		color: var(--text-dim);
		text-transform: uppercase;
	}

	.snav-it {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 8px 13px;
		cursor: pointer;
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 600;
		letter-spacing: 0.07em;
		color: var(--text-muted);
		transition: all 0.12s;
		border-left: 2px solid transparent;
		background: none;
		border-right: none;
		border-top: none;
		border-bottom: none;
		width: 100%;
		text-align: left;
	}

	.snav-it:hover {
		background: rgba(59, 130, 246, 0.04);
		color: var(--text);
	}

	.snav-it.on {
		background: rgba(59, 130, 246, 0.07);
		border-left-color: var(--primary);
		color: var(--primary);
	}

	.snav-ico {
		font-size: 12px;
		opacity: 0.65;
		width: 16px;
		text-align: center;
	}

	/* ── Content Area ──────────────────────────────── */
	.scontent {
		flex: 1;
		overflow-y: auto;
		padding: 22px 24px;
		scrollbar-width: thin;
		scrollbar-color: rgba(59, 130, 246, 0.2) transparent;
	}

	.s-sec-title {
		font-family: var(--font-title);
		font-size: 14px;
		font-weight: 700;
		letter-spacing: 0.15em;
		text-transform: uppercase;
		margin-bottom: 14px;
		color: var(--text);
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.s-sec-title::after {
		content: '';
		flex: 1;
		height: 1px;
		background: linear-gradient(90deg, var(--border-primary), transparent);
	}

	/* ── Settings Row ───────────────────────────────── */
	.s-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 10px 0;
		border-bottom: 1px solid rgba(59, 130, 246, 0.05);
	}

	.s-row:last-child {
		border-bottom: none;
	}

	.s-label {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 600;
		letter-spacing: 0.06em;
	}

	.s-desc {
		font-size: 9px;
		color: var(--text-muted);
		margin-top: 2px;
		max-width: 280px;
		line-height: 1.4;
	}

	.s-readonly {
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--primary);
	}

	/* ── Toggle Switch ──────────────────────────────── */
	.tog-sw {
		width: 36px;
		height: 19px;
		border-radius: 10px;
		background: rgba(59, 130, 246, 0.08);
		border: 1px solid rgba(59, 130, 246, 0.15);
		position: relative;
		cursor: pointer;
		transition: all 0.18s;
		flex-shrink: 0;
		padding: 0;
	}

	.tog-sw.on {
		background: rgba(59, 130, 246, 0.22);
		border-color: rgba(59, 130, 246, 0.45);
		box-shadow: 0 0 8px rgba(59, 130, 246, 0.18);
	}

	.tog-knob {
		position: absolute;
		top: 2px;
		left: 2px;
		width: 13px;
		height: 13px;
		border-radius: 50%;
		background: var(--text-dim);
		transition: all 0.18s;
	}

	.tog-sw.on .tog-knob {
		transform: translateX(17px);
		background: var(--primary);
		box-shadow: 0 0 5px var(--primary);
	}

	/* ── Select / Range Inputs ──────────────────────── */
	.sel-inp {
		background: rgba(59, 130, 246, 0.04);
		border: 1px solid rgba(59, 130, 246, 0.14);
		border-radius: 2px;
		padding: 4px 9px;
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-muted);
		cursor: pointer;
		appearance: none;
		min-width: 110px;
	}

	.range-wrap {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.rng-inp {
		appearance: none;
		background: rgba(59, 130, 246, 0.08);
		border-radius: 2px;
		height: 4px;
		width: 130px;
		cursor: pointer;
	}

	.rng-inp::-webkit-slider-thumb {
		appearance: none;
		width: 13px;
		height: 13px;
		background: var(--primary);
		border-radius: 50%;
		cursor: pointer;
		box-shadow: 0 0 6px var(--primary);
	}

	.rng-inp::-moz-range-thumb {
		width: 13px;
		height: 13px;
		background: var(--primary);
		border-radius: 50%;
		cursor: pointer;
		border: none;
		box-shadow: 0 0 6px var(--primary);
	}

	.range-val {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-muted);
		width: 30px;
		text-align: right;
	}

	/* ── Keybind Row ────────────────────────────────── */
	.kb-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 9px 0;
		border-bottom: 1px solid rgba(59, 130, 246, 0.05);
	}

	.kb-row:last-child {
		border-bottom: none;
	}

	.kb-label {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 600;
	}

	.kb-key {
		font-family: var(--font-mono);
		font-size: 10px;
		padding: 4px 10px;
		border: 1px solid var(--border-primary);
		border-radius: 3px;
		color: var(--primary);
		background: rgba(59, 130, 246, 0.05);
	}

	/* ── Profile Hero ──────────────────────────────── */
	.profile-hero {
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 16px;
		background: linear-gradient(160deg, rgba(59, 130, 246, 0.06), rgba(0, 0, 0, 0.3));
		border: 1px solid var(--border-primary);
		border-radius: 3px;
		margin-bottom: 20px;
		position: relative;
		overflow: hidden;
	}

	.profile-hero::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.4), transparent);
	}

	.ph-avatar {
		width: 56px;
		height: 56px;
		border-radius: 50%;
		background: linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(59, 130, 246, 0.04));
		border: 2px solid rgba(59, 130, 246, 0.32);
		display: grid;
		place-items: center;
		font-size: 22px;
		color: var(--primary);
		font-family: var(--font-title);
		font-weight: 700;
		flex-shrink: 0;
		box-shadow: 0 0 14px rgba(59, 130, 246, 0.14);
	}

	.ph-info {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.ph-name {
		font-family: var(--font-title);
		font-size: 16px;
		font-weight: 700;
		letter-spacing: 0.1em;
		color: var(--text);
	}

	.ph-rank {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-muted);
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	.ph-stats {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 8px;
		margin-top: 7px;
	}

	.ph-stat-val {
		font-family: var(--font-title);
		font-size: 15px;
		font-weight: 700;
		color: var(--primary);
	}

	.ph-stat-key {
		font-family: var(--font-mono);
		font-size: 7px;
		color: var(--text-dim);
		letter-spacing: 0.1em;
		margin-top: 1px;
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border-width: 0;
	}
</style>
