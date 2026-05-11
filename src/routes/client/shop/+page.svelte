<script lang="ts">
	import ShopFeaturedHero from '$lib/components/client/ShopFeaturedHero.svelte';
	import BundleCard from '$lib/components/client/BundleCard.svelte';
	import { formatInt } from '$lib/format';

	let { data }: { data: any } = $props();
	const listings = $derived(data?.listings ?? []);
	const skins = $derived(data?.skins ?? []);

	const featured = $derived(listings.filter((l: any) => l.featured));
	const allListings = $derived(listings.filter((l: any) => !l.featured));
</script>

<div class="ibody">
	<div class="shop-topbar">
		<div class="shop-sec-hdr" style="margin-bottom:0;">COMMAND STORE</div>
		<div class="shop-credits-display">
			<span class="scd-label">AVAILABLE</span>
			<span class="scd-val">◈ 1,000 CR</span>
		</div>
	</div>

	{#if featured.length > 0}
		<div class="shop-sec-hdr">⭐ FEATURED DEALS</div>
		<div class="featured-strip">
			{#each featured as listing (listing.id)}
				<ShopFeaturedHero bundle={listing.bundle} />
			{/each}
		</div>
	{/if}

	<div class="shop-sec-hdr">ALL BUNDLES</div>
	<div class="bundles-grid">
		{#each allListings as listing (listing.id)}
			<BundleCard bundle={listing.bundle} />
		{/each}
	</div>

	<div class="shop-sec-hdr">INDIVIDUAL SKINS</div>
	<div class="skins-grid">
		{#each skins as skin (skin.id)}
			<div class="shop-skin-card">
				<div class="ssc-banner" style="background:linear-gradient(135deg,#3b82f618,#3b82f606);">
					<span class="ssc-icon">{skin.unit?.icon ?? '🎨'}</span>
				</div>
				<div class="ssc-info">
					<div class="ssc-name">{skin.name}</div>
					<div class="ssc-unit">{skin.unit?.name ?? ''}</div>
					<div class="ssc-bot">
						<span class="ssc-price">{formatInt(skin.priceCr ?? 0)} cr</span>
						<span class="ssc-rarity rar-{skin.rarity?.toLowerCase() ?? 'common'}">{(skin.rarity ?? 'COMMON').toUpperCase()}</span>
					</div>
				</div>
			</div>
		{/each}
	</div>
</div>

<style>
	.ibody {
		flex: 1;
		overflow-y: auto;
		padding: 18px 20px;
		scrollbar-width: thin;
		scrollbar-color: rgba(59, 130, 246, 0.2) transparent;
	}

	.shop-topbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 18px;
	}

	.shop-credits-display {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 6px 14px;
		border: 1px solid rgba(255, 204, 68, 0.18);
		border-radius: 3px;
		background: rgba(255, 204, 68, 0.04);
	}

	.scd-label {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.scd-val {
		font-family: var(--font-title);
		font-size: 16px;
		font-weight: 700;
		color: var(--gold);
		letter-spacing: 0.08em;
	}

	.shop-sec-hdr {
		font-family: var(--font-title);
		font-size: 14px;
		font-weight: 700;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--primary);
		margin-bottom: 10px;
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.shop-sec-hdr::after {
		content: '';
		flex: 1;
		height: 1px;
		background: linear-gradient(90deg, var(--border-primary), transparent);
	}

	.featured-strip {
		display: flex;
		gap: 10px;
		margin-bottom: 22px;
	}

	.bundles-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));
		gap: 10px;
		margin-bottom: 24px;
	}

	.skins-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
		gap: 10px;
		margin-bottom: 24px;
	}

	.shop-skin-card {
		background: linear-gradient(160deg, rgba(59, 130, 246, 0.04), rgba(0, 0, 0, 0.3));
		border: 1px solid rgba(59, 130, 246, 0.1);
		border-radius: 3px;
		overflow: hidden;
		cursor: pointer;
		transition: all 0.14s;
	}

	.shop-skin-card:hover {
		border-color: rgba(59, 130, 246, 0.28);
		transform: translateY(-2px);
	}

	.ssc-banner {
		height: 76px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 32px;
		position: relative;
		overflow: hidden;
	}

	.ssc-banner::after {
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			0deg,
			transparent,
			transparent 2px,
			rgba(0, 0, 0, 0.08) 3px
		);
		pointer-events: none;
	}

	.ssc-icon {
		filter: drop-shadow(0 0 10px rgba(59, 130, 246, 0.4));
		position: relative;
		z-index: 1;
	}

	.ssc-info {
		padding: 9px 11px;
	}

	.ssc-name {
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text);
	}

	.ssc-unit {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-muted);
		margin-top: 1px;
		letter-spacing: 0.07em;
	}

	.ssc-bot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 7px;
	}

	.ssc-price {
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--gold);
		letter-spacing: 0.05em;
	}

	.ssc-rarity {
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.08em;
	}

	.rar-common {
		color: var(--text-muted);
	}

	.rar-rare {
		color: var(--primary);
	}

	.rar-epic {
		color: var(--purple);
	}

	.rar-legendary {
		color: var(--gold);
	}
</style>
