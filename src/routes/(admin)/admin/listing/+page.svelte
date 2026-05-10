<script lang="ts">
	import AdminPageHeader from '$lib/components/admin/AdminPageHeader.svelte';
	import AdminModal from '$lib/components/admin/AdminModal.svelte';
	import { Button, Badge, ProgressBar, Chip } from '$lib/components/primitives';
	import { getContext } from 'svelte';

	const showNotif = getContext<(msg: string, type?: 'success' | 'error') => void>('showNotif');

	const BUNDLES = [
		{
			id: 'BND-001',
			name: 'Crimson Tide',
			rar: 'legendary',
			price: 2800,
			color: '#ff3355',
			emoji: '🔴',
			units: ['Destroyer', 'Battleship', 'Carrier'],
			desc: 'Born in blood and salt',
			inShop: true,
			featured: true,
			limited: false
		},
		{
			id: 'BND-002',
			name: 'Arctic Storm',
			rar: 'epic',
			price: 1800,
			color: '#06b6d4',
			emoji: '❄',
			units: ['Frigate', 'Destroyer'],
			desc: 'Frozen fury from the north',
			inShop: true,
			featured: false,
			limited: true
		},
		{
			id: 'BND-003',
			name: 'Iron Fleet',
			rar: 'rare',
			price: 1200,
			color: '#6b7280',
			emoji: '⚙',
			units: ['Cruiser', 'Frigate'],
			desc: 'Cold steel, colder resolve',
			inShop: true,
			featured: false,
			limited: false
		},
		{
			id: 'BND-004',
			name: 'Neon Drift',
			rar: 'epic',
			price: 1600,
			color: '#a855f7',
			emoji: '💜',
			units: ['Submarine', 'Destroyer'],
			desc: 'Ultraviolet depths',
			inShop: false,
			featured: false,
			limited: false
		},
		{
			id: 'BND-005',
			name: 'Solar Breach',
			rar: 'legendary',
			price: 3200,
			color: '#f97316',
			emoji: '☀',
			units: ['Carrier', 'Battleship', 'Cruiser', 'Destroyer'],
			desc: 'The sun bleeds orange',
			inShop: false,
			featured: false,
			limited: true
		},
		{
			id: 'BND-006',
			name: 'Void Protocol',
			rar: 'rare',
			price: 1000,
			color: '#3b82f6',
			emoji: '🌀',
			units: ['Submarine'],
			desc: 'Silent and unseen',
			inShop: true,
			featured: false,
			limited: false
		},
		{
			id: 'BND-007',
			name: 'Golden Wake',
			rar: 'legendary',
			price: 2400,
			color: '#ffcc44',
			emoji: '⭐',
			units: ['Battleship', 'Carrier'],
			desc: 'Prestige above all',
			inShop: false,
			featured: false,
			limited: false
		},
		{
			id: 'BND-008',
			name: 'Camo Ops',
			rar: 'common',
			price: 600,
			color: '#22c55e',
			emoji: '🟢',
			units: ['Frigate'],
			desc: 'Blend into the tide',
			inShop: true,
			featured: false,
			limited: false
		}
	];

	const RARITY_COLORS: Record<string, string> = {
		common: 'var(--text-muted)',
		rare: 'var(--primary)',
		epic: 'var(--purple)',
		legendary: 'var(--gold)'
	};

	const MAX_SLOTS = 8;

	interface Listing {
		bundleId: string;
		discount: number;
		featured: boolean;
		limited: boolean;
	}

	let listings = $state<Listing[]>(
		BUNDLES.filter((b) => b.inShop).map((b) => ({
			bundleId: b.id,
			discount: 0,
			featured: b.featured,
			limited: b.limited
		}))
	);

	let showAddModal = $state(false);
	let showEditModal = $state(false);
	let editBundleId = $state('');

	// Add modal state
	let addSelectedId = $state<string | null>(null);
	let addSearch = $state('');
	let addDiscount = $state(0);
	let addFeatured = $state(false);
	let addLimited = $state(false);

	// Edit modal state
	let editDiscount = $state(0);
	let editFeatured = $state(false);
	let editLimited = $state(false);

	const activeListings = $derived(listings.length);
	const featuredCount = $derived(listings.filter((l) => l.featured).length);
	const limitedCount = $derived(listings.filter((l) => l.limited).length);

	const addSelectedBundle = $derived(
		addSelectedId ? BUNDLES.find((b) => b.id === addSelectedId) : null
	);

	const addFinalPrice = $derived(
		addSelectedBundle ? Math.round(addSelectedBundle.price * (1 - addDiscount / 100)) : 0
	);

	const editBundle = $derived(editBundleId ? BUNDLES.find((b) => b.id === editBundleId) : null);

	const editListing = $derived(
		editBundleId ? listings.find((l) => l.bundleId === editBundleId) : null
	);

	const editFinalPrice = $derived(
		editBundle ? Math.round(editBundle.price * (1 - editDiscount / 100)) : 0
	);

	const availableBundles = $derived(() => {
		const listed = new Set(listings.map((l) => l.bundleId));
		const q = addSearch.toLowerCase();
		return BUNDLES.filter(
			(b) => !listed.has(b.id) && (b.name.toLowerCase().includes(q) || b.rar.includes(q))
		);
	});

	function openAddModal() {
		addSelectedId = null;
		addSearch = '';
		addDiscount = 0;
		addFeatured = false;
		addLimited = false;
		showAddModal = true;
	}

	function confirmAddListing() {
		if (!addSelectedId) return;
		if (listings.length >= MAX_SLOTS) {
			showNotif?.('Shop is full (8 slots max)', 'error');
			return;
		}
		listings.push({
			bundleId: addSelectedId,
			discount: addDiscount,
			featured: addFeatured,
			limited: addLimited
		});
		const b = BUNDLES.find((x) => x.id === addSelectedId);
		showAddModal = false;
		showNotif?.(`${b?.name ?? 'Bundle'} added to shop`);
	}

	function removeListing(bundleId: string) {
		listings = listings.filter((l) => l.bundleId !== bundleId);
		showNotif?.('Listing removed');
	}

	function openEditModal(bundleId: string) {
		editBundleId = bundleId;
		const l = listings.find((x) => x.bundleId === bundleId);
		if (!l) return;
		editDiscount = l.discount;
		editFeatured = l.featured;
		editLimited = l.limited;
		showEditModal = true;
	}

	function saveEditListing() {
		const l = listings.find((x) => x.bundleId === editBundleId);
		if (l) {
			l.discount = editDiscount;
			l.featured = editFeatured;
			l.limited = editLimited;
		}
		showEditModal = false;
		showNotif?.('Listing updated');
	}

	function discardChanges() {
		showNotif?.('Changes discarded', 'error');
	}

	function publishShop() {
		showNotif?.('Shop updated · Changes live for all players');
	}
</script>

<svelte:head>
	<title>Shop Listing — HNT Admin</title>
</svelte:head>

<AdminPageHeader
	eyebrow="SHOP MANAGEMENT"
	title="Shop Listing"
	sub="Control which bundles appear in the player store"
>
	<Button variant="primary" size="sm" onclick={openAddModal}>+ ADD LISTING</Button>
</AdminPageHeader>

<!-- Summary bar -->
<div class="summary-bar">
	<div class="summary-label">SHOP SLOTS</div>
	<div class="summary-progress">
		<ProgressBar value={activeListings} max={MAX_SLOTS} color="primary" height={6} />
	</div>
	<div class="summary-count">{activeListings} / {MAX_SLOTS}</div>
	<div class="summary-divider"></div>
	<Badge variant="red">{featuredCount} FEATURED</Badge>
	<Badge variant="gold">{limitedCount} LIMITED</Badge>
</div>

<!-- Active listings grid -->
<div class="section-label">Active Listings</div>
<div class="listing-grid">
	{#if listings.length === 0}
		<div class="empty-state">NO ACTIVE LISTINGS · CLICK "+ ADD LISTING" TO START</div>
	{:else}
		{#each listings as listing (listing.bundleId)}
			{@const b = BUNDLES.find((x) => x.id === listing.bundleId)}
			{@const finalPrice = Math.round((b?.price ?? 0) * (1 - listing.discount / 100))}
			{@const units = b?.units ?? []}
			<div
				class="listing-card"
				class:rarity-epic={b?.rar === 'epic'}
				class:rarity-legendary={b?.rar === 'legendary'}
			>
				<!-- overlay badges -->
				<div class="lc-overlays">
					<div class="lc-badges">
						{#if listing.featured}
							<Badge variant="gold">★ FEAT</Badge>
						{/if}
						{#if listing.limited}
							<Badge variant="red">⏱ LTD</Badge>
						{/if}
						{#if listing.discount > 0}
							<Badge variant="green">−{listing.discount}%</Badge>
						{/if}
					</div>
					<button class="lc-remove" onclick={() => removeListing(listing.bundleId)}>✕</button>
				</div>
				<div
					class="lc-banner"
					style="background: linear-gradient(135deg, {b?.color}18, {b?.color}05);"
				>
					<div class="lc-emoji" style="color: {b?.color};">{b?.emoji}</div>
				</div>
				<div class="lc-body">
					<div class="lc-name">{b?.name}</div>
					<div class="lc-rar" style="color: {RARITY_COLORS[b?.rar ?? 'common']};">
						{(b?.rar ?? '').toUpperCase()}
					</div>
					<div class="lc-tags">
						{#each units as unit (unit)}
							<Chip>{unit}</Chip>
						{/each}
					</div>
				</div>
				<!-- price row -->
				<div class="lc-price-row">
					<div class="lc-prices">
						{#if listing.discount > 0}
							<span class="lc-price-old">₡{b?.price.toLocaleString()}</span>
						{/if}
						<span class="lc-price-final">₡{finalPrice.toLocaleString()}</span>
					</div>
					<Button variant="ghost" size="sm" onclick={() => openEditModal(listing.bundleId)}
						>EDIT</Button
					>
				</div>
			</div>
		{/each}
	{/if}
</div>

<!-- Publish bar -->
<div class="publish-bar">
	<Button variant="ghost" size="sm" onclick={discardChanges}>DISCARD</Button>
	<Button variant="success" size="sm" onclick={publishShop}>✓ PUBLISH TO SHOP</Button>
</div>

<!-- ═══ Add Listing Modal ═══ -->
<AdminModal
	open={showAddModal}
	title="Add Shop Listing"
	width="680px"
	onclose={() => (showAddModal = false)}
>
	<div class="modal-two-col">
		<!-- Left: bundle picker -->
		<div class="modal-picker">
			<div class="picker-search">
				<span class="search-icon">🔍</span>
				<input class="search-input" placeholder="Filter bundles…" bind:value={addSearch} />
			</div>
			<div class="picker-grid">
				{#if availableBundles().length === 0}
					<div class="picker-empty">ALL BUNDLES LISTED</div>
				{:else}
					{#each availableBundles() as bundle (bundle.id)}
						<button
							class="picker-card"
							class:picker-card-selected={addSelectedId === bundle.id}
							onclick={() => {
								addSelectedId = bundle.id;
							}}
						>
							<div
								class="picker-banner"
								style="background: linear-gradient(135deg, {bundle.color}18, {bundle.color}05);"
							>
								<span>{bundle.emoji}</span>
							</div>
							<div class="picker-info">
								<div class="picker-name">{bundle.name}</div>
								<div class="picker-rar" style="color: {RARITY_COLORS[bundle.rar]};">
									{bundle.rar.toUpperCase()}
								</div>
								<div class="picker-price">₡{bundle.price.toLocaleString()}</div>
							</div>
						</button>
					{/each}
				{/if}
			</div>
		</div>
		<!-- Right: config -->
		<div class="modal-config">
			{#if addSelectedBundle}
				<div class="config-preview">
					<div
						class="config-preview-icon"
						style="background: {addSelectedBundle.color}15; border-color: {addSelectedBundle.color}30;"
					>
						{addSelectedBundle.emoji}
					</div>
					<div>
						<div class="config-preview-name">{addSelectedBundle.name}</div>
						<div class="config-preview-meta" style="color: {RARITY_COLORS[addSelectedBundle.rar]};">
							{addSelectedBundle.rar.toUpperCase()} · ₡{addSelectedBundle.price.toLocaleString()}
						</div>
					</div>
				</div>

				<!-- Discount -->
				<div class="field">
					<label class="field-label">
						Discount
						<span class="discount-live" style="color: var(--green);">-{addDiscount}%</span>
						→ Final price:
						<span style="color: var(--gold);">₡{addFinalPrice.toLocaleString()}</span>
					</label>
					<input type="range" class="slider" min="0" max="75" step="5" bind:value={addDiscount} />
					<div class="slider-labels">
						<span>NO DISCOUNT</span><span>−25%</span><span>−50%</span><span>−75%</span>
					</div>
				</div>

				<!-- Toggles -->
				<div class="toggle-section">
					<div class="toggle-row toggle-gold">
						<div>
							<div class="toggle-title" style="color: var(--gold);">★ Featured</div>
							<div class="toggle-sub">Shown first, larger card in player shop</div>
						</div>
						<button
							class="tog-sw"
							class:on={addFeatured}
							onclick={() => (addFeatured = !addFeatured)}
						>
							<div class="tog-knob"></div>
						</button>
					</div>
					<div class="toggle-row toggle-red">
						<div>
							<div class="toggle-title" style="color: var(--red);">⏱ Limited Time</div>
							<div class="toggle-sub">Displays countdown timer, creates urgency</div>
						</div>
						<button class="tog-sw" class:on={addLimited} onclick={() => (addLimited = !addLimited)}>
							<div class="tog-knob"></div>
						</button>
					</div>
				</div>
			{:else}
				<div class="config-placeholder">
					<div>
						<div class="config-placeholder-arrow">←</div>
						<div class="config-placeholder-text">SELECT A BUNDLE<br />TO CONFIGURE</div>
					</div>
				</div>
			{/if}
		</div>
	</div>
	{#snippet footer()}
		<Button variant="ghost" size="sm" onclick={() => (showAddModal = false)}>CANCEL</Button>
		<Button variant="success" size="sm" disabled={!addSelectedId} onclick={confirmAddListing}
			>+ ADD TO SHOP</Button
		>
	{/snippet}
</AdminModal>

<!-- ═══ Edit Listing Modal ═══ -->
<AdminModal
	open={showEditModal}
	title="Edit Listing — {editBundle?.name ?? ''}"
	width="480px"
	onclose={() => (showEditModal = false)}
>
	{#if editBundle && editListing}
		<div
			class="config-preview"
			style="margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid var(--border-dim);"
		>
			<div
				class="config-preview-icon"
				style="background: {editBundle.color}15; border-color: {editBundle.color}30;"
			>
				{editBundle.emoji}
			</div>
			<div>
				<div class="config-preview-name">{editBundle.name}</div>
				<div class="config-preview-meta" style="color: {RARITY_COLORS[editBundle.rar]};">
					{editBundle.rar.toUpperCase()} · Base ₡{editBundle.price.toLocaleString()}
				</div>
			</div>
		</div>

		<div class="field">
			<label class="field-label">
				Discount
				<span class="discount-live" style="color: var(--green);">-{editDiscount}%</span>
				→
				<span style="color: var(--gold);">₡{editFinalPrice.toLocaleString()}</span>
			</label>
			<input type="range" class="slider" min="0" max="75" step="5" bind:value={editDiscount} />
			<div class="slider-labels">
				<span>NO DISCOUNT</span><span>−25%</span><span>−50%</span><span>−75%</span>
			</div>
		</div>

		<div class="toggle-section">
			<div class="toggle-row toggle-gold">
				<div>
					<div class="toggle-title" style="color: var(--gold);">★ Featured</div>
				</div>
				<button
					class="tog-sw"
					class:on={editFeatured}
					onclick={() => (editFeatured = !editFeatured)}
				>
					<div class="tog-knob"></div>
				</button>
			</div>
			<div class="toggle-row toggle-red">
				<div>
					<div class="toggle-title" style="color: var(--red);">⏱ Limited Time</div>
				</div>
				<button class="tog-sw" class:on={editLimited} onclick={() => (editLimited = !editLimited)}>
					<div class="tog-knob"></div>
				</button>
			</div>
		</div>
	{/if}
	{#snippet footer()}
		{#if editBundleId}
			<Button
				variant="danger"
				size="sm"
				onclick={() => {
					removeListing(editBundleId);
					showEditModal = false;
				}}>REMOVE LISTING</Button
			>
		{/if}
		<div style="flex:1;"></div>
		<Button variant="ghost" size="sm" onclick={() => (showEditModal = false)}>CANCEL</Button>
		<Button variant="success" size="sm" onclick={saveEditListing}>SAVE CHANGES</Button>
	{/snippet}
</AdminModal>

<style>
	/* ── Summary Bar ───────────────────────── */
	.summary-bar {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 14px;
		padding: 10px 14px;
		background: rgba(59, 130, 246, 0.03);
		border: 1px solid var(--border-dim);
		border-radius: 3px;
	}
	.summary-label {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.12em;
		white-space: nowrap;
	}
	.summary-progress {
		flex: 1;
	}
	.summary-count {
		font-family: var(--font-title);
		font-size: 13px;
		font-weight: 700;
	}
	.summary-divider {
		width: 1px;
		height: 20px;
		background: var(--border-dim);
	}

	/* ── Section Label ─────────────────────── */
	.section-label {
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.22em;
		color: var(--text-dim);
		text-transform: uppercase;
		display: flex;
		align-items: center;
		gap: 8px;
		margin-bottom: 10px;
	}
	.section-label::after {
		content: '';
		flex: 1;
		height: 1px;
		background: linear-gradient(90deg, var(--border-dim), transparent);
	}

	/* ── Listing Grid ──────────────────────── */
	.listing-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
		gap: 10px;
		margin-bottom: 20px;
		min-height: 80px;
	}
	.empty-state {
		grid-column: 1 / -1;
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		padding: 24px;
		text-align: center;
		border: 1px dashed var(--border-dim);
		border-radius: 3px;
		letter-spacing: 0.12em;
	}

	/* ── Listing Card ──────────────────────── */
	.listing-card {
		background: linear-gradient(160deg, rgba(59, 130, 246, 0.04), rgba(0, 0, 0, 0.3));
		border: 1px solid rgba(59, 130, 246, 0.12);
		border-radius: 3px;
		overflow: hidden;
		position: relative;
		transition: all 0.14s;
	}
	.listing-card:hover {
		border-color: rgba(59, 130, 246, 0.28);
		transform: translateY(-1px);
	}
	.listing-card.rarity-epic {
		border-color: rgba(168, 85, 247, 0.15);
	}
	.listing-card.rarity-legendary {
		border-color: rgba(255, 204, 68, 0.18);
	}

	/* ── Card Overlays ─────────────────────── */
	.lc-overlays {
		position: absolute;
		top: 7px;
		left: 7px;
		right: 7px;
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		z-index: 2;
	}
	.lc-badges {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}
	.lc-remove {
		width: 20px;
		height: 20px;
		border-radius: 2px;
		background: rgba(255, 51, 85, 0.12);
		border: 1px solid rgba(255, 51, 85, 0.3);
		color: var(--red);
		font-size: 10px;
		display: grid;
		place-items: center;
		cursor: pointer;
		transition: all 0.12s;
		flex-shrink: 0;
	}
	.lc-remove:hover {
		background: rgba(255, 51, 85, 0.22);
	}

	/* ── Listing Card Banner ───────────────── */
	.lc-banner {
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		overflow: hidden;
	}
	.lc-banner::before {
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
	.lc-emoji {
		font-size: 26px;
		position: relative;
		z-index: 1;
	}

	/* ── Listing Card Body ──────────────────── */
	.lc-body {
		padding: 10px;
	}
	.lc-name {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}
	.lc-rar {
		font-family: var(--font-mono);
		font-size: 8px;
		margin-top: 2px;
	}
	.lc-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 3px;
		margin-top: 5px;
	}

	/* ── Price Row ──────────────────────────── */
	.lc-price-row {
		padding: 8px 10px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		border-top: 1px solid var(--border-dim);
	}
	.lc-prices {
		display: flex;
		align-items: center;
		gap: 5px;
	}
	.lc-price-old {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		text-decoration: line-through;
	}
	.lc-price-final {
		font-family: var(--font-title);
		font-size: 14px;
		font-weight: 700;
		color: var(--gold);
	}

	/* ── Publish Bar ───────────────────────── */
	.publish-bar {
		display: flex;
		justify-content: flex-end;
		padding: 12px 0;
		border-top: 1px solid var(--border-dim);
		gap: 8px;
	}

	/* ═══════════════════════════════════════
	   ADD LISTING MODAL - Two Column
	   ═══════════════════════════════════════ */
	.modal-two-col {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0;
		flex: 1;
		overflow: hidden;
		margin: -18px;
		height: 480px;
	}

	/* ── Left: Picker ──────────────────────── */
	.modal-picker {
		border-right: 1px solid var(--border-dim);
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}
	.picker-search {
		display: flex;
		align-items: center;
		gap: 0;
		padding: 10px 14px;
		border-bottom: 1px solid var(--border-dim);
		flex-shrink: 0;
	}
	.search-icon {
		padding: 0 8px;
		font-size: 12px;
		opacity: 0.4;
		flex-shrink: 0;
	}
	.search-input {
		flex: 1;
		background: none;
		border: none;
		padding: 6px 0;
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 10px;
		outline: none;
		letter-spacing: 0.05em;
	}
	.search-input::placeholder {
		color: var(--text-dim);
	}
	.picker-grid {
		overflow-y: auto;
		padding: 10px;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 7px;
		align-content: start;
		flex: 1;
	}
	.picker-empty {
		grid-column: 1 / -1;
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		padding: 16px;
		text-align: center;
		letter-spacing: 0.12em;
	}
	.picker-card {
		border: 1px solid var(--border-dim);
		background: rgba(59, 130, 246, 0.02);
		border-radius: 3px;
		cursor: pointer;
		overflow: hidden;
		transition: all 0.12s;
		text-align: left;
		padding: 0;
	}
	.picker-card:hover {
		border-color: rgba(59, 130, 246, 0.3);
	}
	.picker-card-selected {
		border-color: rgba(59, 130, 246, 0.5);
		background: rgba(59, 130, 246, 0.08);
	}
	.picker-banner {
		height: 48px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 20px;
	}
	.picker-info {
		padding: 6px 7px;
	}
	.picker-name {
		font-family: var(--font-title);
		font-size: 10px;
		font-weight: 700;
		letter-spacing: 0.06em;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.picker-rar {
		font-family: var(--font-mono);
		font-size: 7px;
	}
	.picker-price {
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 700;
		color: var(--gold);
		margin-top: 2px;
	}

	/* ── Right: Config ─────────────────────── */
	.modal-config {
		padding: 16px;
		overflow-y: auto;
		display: flex;
		flex-direction: column;
	}
	.config-placeholder {
		display: grid;
		place-items: center;
		height: 100%;
		opacity: 0.4;
		text-align: center;
		padding: 40px 20px;
	}
	.config-placeholder-arrow {
		font-size: 28px;
		margin-bottom: 8px;
	}
	.config-placeholder-text {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.12em;
	}

	/* ── Config Preview ─────────────────────── */
	.config-preview {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 16px;
		padding-bottom: 14px;
		border-bottom: 1px solid var(--border-dim);
	}
	.config-preview-icon {
		width: 44px;
		height: 44px;
		border-radius: 3px;
		display: grid;
		place-items: center;
		font-size: 22px;
		border: 1px solid;
		flex-shrink: 0;
	}
	.config-preview-name {
		font-family: var(--font-title);
		font-size: 14px;
		font-weight: 700;
		letter-spacing: 0.1em;
	}
	.config-preview-meta {
		font-family: var(--font-mono);
		font-size: 8px;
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
		margin-bottom: 8px;
		display: block;
	}
	.discount-live {
		margin-left: 4px;
	}

	/* ── Slider ─────────────────────────────── */
	.slider {
		width: 100%;
		accent-color: var(--green);
		cursor: pointer;
	}
	.slider-labels {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 7px;
		color: var(--text-dim);
		margin-top: 3px;
	}

	/* ── Toggle Section ────────────────────── */
	.toggle-section {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin-top: 4px;
	}
	.toggle-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 10px 12px;
		border-radius: 3px;
	}
	.toggle-gold {
		background: rgba(255, 204, 68, 0.04);
		border: 1px solid rgba(255, 204, 68, 0.1);
	}
	.toggle-red {
		background: rgba(255, 51, 85, 0.04);
		border: 1px solid rgba(255, 51, 85, 0.1);
	}
	.toggle-title {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.1em;
	}
	.toggle-sub {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		margin-top: 2px;
	}

	/* ── Toggle Switch ──────────────────────── */
	.tog-sw {
		width: 36px;
		height: 20px;
		background: rgba(59, 130, 246, 0.12);
		border: 1px solid rgba(59, 130, 246, 0.25);
		border-radius: 10px;
		position: relative;
		cursor: pointer;
		transition: all 0.15s;
		flex-shrink: 0;
	}
	.tog-sw.on {
		background: rgba(34, 238, 136, 0.18);
		border-color: rgba(34, 238, 136, 0.4);
	}
	.tog-knob {
		position: absolute;
		top: 2px;
		left: 2px;
		width: 14px;
		height: 14px;
		border-radius: 50%;
		background: var(--text-dim);
		transition: all 0.15s;
	}
	.tog-sw.on .tog-knob {
		left: 18px;
		background: var(--green);
	}
</style>
