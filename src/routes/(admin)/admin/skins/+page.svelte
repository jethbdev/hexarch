<script lang="ts">
	import AdminPageHeader from '$lib/components/admin/AdminPageHeader.svelte';
	import AdminModal from '$lib/components/admin/AdminModal.svelte';
	import { Button, Badge, Chip } from '$lib/components/primitives';
	import { enhance } from '$app/forms';
	import { formatInt } from '$lib/format';
	import { getContext } from 'svelte';

	const showNotif = getContext<(msg: string, type?: 'success' | 'error') => void>('showNotif');

	let { data }: { data: any } = $props();

	const RARITY_COLORS: Record<string, string> = {
		common: 'var(--text-muted)',
		rare: 'var(--primary)',
		epic: 'var(--purple)',
		legendary: 'var(--gold)'
	};

	interface Bundle {
		id: string;
		name: string;
		rar: string;
		price: number;
		color: string;
		emoji: string;
		units: string[];
		desc: string;
		inShop: boolean;
		featured: boolean;
		limited: boolean;
		archived: boolean;
	}

	let bundles = $state<Bundle[]>([]);
	$effect(() => {
		bundles = (data?.bundles ?? []).map((b: any) => ({
			id: b.id,
			name: b.name,
			rar: (b.rarity ?? 'common').toLowerCase(),
			price: b.basePrice ?? 0,
			color: b.colorHex ?? '#3b82f6',
			emoji: b.emoji ?? '🎨',
			units: (b.bundleSkins ?? []).map((s: any) => s.skin?.unit?.name ?? ''),
			desc: b.description ?? '',
			inShop: b.listings?.length > 0,
			featured: b.listings?.some((l: any) => l.featured) ?? false,
			limited: b.limited ?? false,
			archived: b.archived ?? false
		}));
	});

	type Tab = 'all' | 'active' | 'draft';

	let activeTab = $state<Tab>('all');
	let showNewBundleModal = $state(false);

	// New bundle form
	let newName = $state('');
	let newRarity = $state('rare');
	let newPrice = $state('1200');
	let newUnits = $state('');
	let newColor = $state('#3b82f6');

	const filteredBundles = $derived(() => {
		if (activeTab === 'active') return bundles.filter((b) => !b.archived);
		if (activeTab === 'draft') return bundles.filter((b) => b.archived);
		return bundles;
	});

	const activeCount = $derived(bundles.filter((b) => !b.archived).length);
	const archivedCount = $derived(bundles.filter((b) => b.archived).length);
	const subtitle = $derived(
		`${bundles.length} bundles · ${activeCount} active · ${archivedCount} archived`
	);
</script>

<svelte:head>
	<title>Skin Bundles — HNT Admin</title>
</svelte:head>

<AdminPageHeader eyebrow="COSMETICS" title="Skin Bundles" sub={subtitle}>
	<div class="tabs">
		<button class="tab" class:tab-on={activeTab === 'all'} onclick={() => (activeTab = 'all')}
			>All</button
		>
		<button class="tab" class:tab-on={activeTab === 'active'} onclick={() => (activeTab = 'active')}
			>Active</button
		>
		<button class="tab" class:tab-on={activeTab === 'draft'} onclick={() => (activeTab = 'draft')}
			>Archived</button
		>
	</div>
	<Button variant="primary" size="sm" onclick={() => (showNewBundleModal = true)}
		>+ NEW BUNDLE</Button
	>
</AdminPageHeader>

<div class="bundle-grid">
	{#each filteredBundles() as bundle (bundle.id)}
		<div
			class="bundle-card"
			class:rarity-epic={bundle.rar === 'epic'}
			class:rarity-legendary={bundle.rar === 'legendary'}
			class:card-archived={bundle.archived}
		>
			<div
				class="bc-banner"
				style="background: linear-gradient(135deg, {bundle.color}18, {bundle.color}05);"
			>
				<div class="bc-title" style="color: {bundle.color};">{bundle.emoji}</div>
			</div>
			<div class="bc-body">
				<div class="bc-name">{bundle.name}</div>
				<div class="bc-rar" style="color: {RARITY_COLORS[bundle.rar]};">
					{bundle.rar.toUpperCase()}
				</div>
				<div class="bc-tags">
					{#each bundle.units as unit (unit)}
						<Chip>{unit}</Chip>
					{/each}
				</div>
				<div class="bc-desc">{bundle.desc}</div>
			</div>
			<div class="bc-footer">
				<div class="bc-price">₡ {formatInt(bundle.price)}</div>
				<div class="bc-badges">
					{#if bundle.inShop}
						<Badge variant="green">IN SHOP</Badge>
					{:else}
						<Badge variant="dim">NOT LISTED</Badge>
					{/if}
					{#if bundle.limited}
						<Badge variant="red">LTD</Badge>
					{/if}
					{#if bundle.featured}
						<Badge variant="gold">★ FEAT</Badge>
					{/if}
				</div>
			</div>
			<div class="bc-actions">
				<Button variant="ghost" size="sm" onclick={() => showNotif?.('Editing ' + bundle.name)}
					>EDIT</Button
				>
				{#if bundle.archived}
					<form
						method="POST"
						action="?/archive"
						use:enhance={() => {
							return ({ result }) => {
								if (result.type === 'success') showNotif?.(`${bundle.name} restored`);
							};
						}}
						style="display: inline"
					>
						<input type="hidden" name="bundleId" value={bundle.id} />
						<Button variant="success" size="sm" type="submit">RESTORE</Button>
					</form>
				{:else}
					<form
						method="POST"
						action="?/archive"
						use:enhance={() => {
							return ({ result }) => {
								if (result.type === 'success') showNotif?.(`${bundle.name} archived`);
							};
						}}
						style="display: inline"
					>
						<input type="hidden" name="bundleId" value={bundle.id} />
						<Button variant="danger" size="sm" type="submit">ARCHIVE</Button>
					</form>
				{/if}
			</div>
		</div>
	{/each}
</div>

<!-- New Bundle Modal -->
<AdminModal
	open={showNewBundleModal}
	title="New Skin Bundle"
	width="480px"
	onclose={() => (showNewBundleModal = false)}
>
	<form
		id="create-bundle-form"
		method="POST"
		action="?/create"
		use:enhance={() => {
			return ({ result }) => {
				if (result.type === 'success') {
					showNewBundleModal = false;
					newName = '';
					newRarity = 'rare';
					newPrice = '1200';
					newUnits = '';
					newColor = '#3b82f6';
					showNotif?.('Bundle created');
				}
			};
		}}
	>
		<input type="hidden" name="emoji" value="📦" />
		<input type="hidden" name="description" value="" />
		<div class="field">
			<label class="field-label">Bundle Name</label>
			<input
				class="finput"
				name="name"
				placeholder="e.g. Phantom Fleet"
				bind:value={newName}
				required
			/>
		</div>
		<div class="grid-2">
			<div class="field">
				<label class="field-label">Rarity</label>
				<select class="fselect" name="rarity" bind:value={newRarity}>
					<option value="common">Common</option>
					<option value="rare">Rare</option>
					<option value="epic">Epic</option>
					<option value="legendary">Legendary</option>
				</select>
			</div>
			<div class="field">
				<label class="field-label">Price (₡)</label>
				<input
					class="finput"
					type="number"
					name="basePrice"
					placeholder="1200"
					bind:value={newPrice}
				/>
			</div>
		</div>
		<div class="field">
			<label class="field-label">Units (comma-separated)</label>
			<input class="finput" placeholder="Destroyer, Cruiser, Carrier" bind:value={newUnits} />
		</div>
		<div class="field">
			<label class="field-label">Banner Color</label>
			<div class="color-row">
				<input class="finput color-input" type="color" name="colorHex" bind:value={newColor} />
				<span class="color-preview" style="background: {newColor};">{newColor}</span>
			</div>
		</div>
		<div class="info-box">
			Bundles are created as <strong>drafts</strong> by default. Add them to the player shop from
			the
			<strong>Shop Listing</strong> page.
		</div>
	</form>
	{#snippet footer()}
		<Button variant="ghost" size="sm" onclick={() => (showNewBundleModal = false)}>CANCEL</Button>
		<Button variant="primary" size="sm" type="submit" form="create-bundle-form"
			>CREATE BUNDLE</Button
		>
	{/snippet}
</AdminModal>

<style>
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

	/* ── Bundle Grid ───────────────────────── */
	.bundle-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
		gap: 10px;
	}

	/* ── Bundle Card ───────────────────────── */
	.bundle-card {
		background: linear-gradient(160deg, rgba(59, 130, 246, 0.04), rgba(0, 0, 0, 0.3));
		border: 1px solid rgba(59, 130, 246, 0.12);
		border-radius: 3px;
		overflow: hidden;
		position: relative;
		transition: all 0.14s;
	}
	.bundle-card:hover {
		border-color: rgba(59, 130, 246, 0.28);
		transform: translateY(-1px);
	}
	.bundle-card.rarity-epic {
		border-color: rgba(168, 85, 247, 0.15);
	}
	.bundle-card.rarity-legendary {
		border-color: rgba(255, 204, 68, 0.18);
	}
	.bundle-card.card-archived {
		opacity: 0.55;
	}
	.bundle-card.card-archived:hover {
		opacity: 0.75;
	}

	/* ── Card Banner ────────────────────────── */
	.bc-banner {
		height: 70px;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		overflow: hidden;
	}
	.bc-banner::before {
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			45deg,
			rgba(0, 0, 0, 0.1) 0px,
			rgba(0, 0, 0, 0.1) 1px,
			transparent 1px,
			transparent 8px
		);
	}
	.bc-title {
		font-family: var(--font-title);
		font-size: 18px;
		font-weight: 900;
		letter-spacing: 0.2em;
		opacity: 0.9;
		text-shadow: 0 0 20px currentColor;
		position: relative;
		z-index: 1;
	}

	/* ── Card Body ──────────────────────────── */
	.bc-body {
		padding: 10px;
	}
	.bc-name {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}
	.bc-rar {
		font-family: var(--font-mono);
		font-size: 8px;
		margin-top: 2px;
	}
	.bc-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 3px;
		margin-top: 6px;
	}
	.bc-desc {
		font-size: 9px;
		color: var(--text-muted);
		margin-top: 5px;
		font-style: italic;
	}

	/* ── Card Footer ────────────────────────── */
	.bc-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 7px 10px;
		border-top: 1px solid var(--border-dim);
		margin-top: 6px;
	}
	.bc-price {
		font-family: var(--font-title);
		font-size: 13px;
		font-weight: 700;
		color: var(--gold);
	}
	.bc-badges {
		display: flex;
		gap: 4px;
	}

	/* ── Card Actions ────────────────────────── */
	.bc-actions {
		padding: 8px 10px;
		border-top: 1px solid var(--border-dim);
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

	/* ── Color Row ─────────────────────────── */
	.color-row {
		display: flex;
		align-items: center;
		gap: 10px;
	}
	.color-input {
		width: 40px !important;
		height: 32px;
		padding: 2px !important;
		cursor: pointer;
		flex-shrink: 0;
	}
	.color-preview {
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--text-dim);
		padding: 4px 8px;
		border-radius: 2px;
		letter-spacing: 0.05em;
	}

	/* ── Info Box ──────────────────────────── */
	.info-box {
		padding: 10px 12px;
		background: rgba(59, 130, 246, 0.04);
		border: 1px solid rgba(59, 130, 246, 0.12);
		border-radius: 3px;
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		line-height: 1.6;
		letter-spacing: 0.05em;
	}
	.info-box strong {
		color: var(--text-muted);
	}
</style>
