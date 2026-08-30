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
		<div class="blk-title" style="margin-bottom:0;">SUPPLY & COMMISSARY DEPOT</div>
		<div class="shop-credits-display">
			<span class="scd-label">TACTICAL RESERVES</span>
			<span class="scd-val">◈ 1,000 CR</span>
		</div>
	</div>

	{#if featured.length > 0}
		<div class="blk-title">★ FEATURED SUPPLY DROPS</div>
		<div class="featured-strip">
			{#each featured as listing (listing.id)}
				<ShopFeaturedHero bundle={listing.bundle} />
			{/each}
		</div>
	{/if}

	<div class="blk-title">FLEET BUNDLES</div>
	<div class="bundles-grid">
		{#each allListings as listing (listing.id)}
			<BundleCard bundle={listing.bundle} />
		{/each}
	</div>

	<div class="blk-title">INDIVIDUAL LIVERY & CASINGS</div>
	<div class="skins-grid">
		{#each skins as skin (skin.id)}
			<div class="shop-skin-card panel clip-sm accent-cyan">
				<div class="ssc-banner">
					<span class="ssc-icon">{skin.unit?.icon ?? '🎨'}</span>
				</div>
				<div class="ssc-info">
					<div class="ssc-name">{skin.name}</div>
					<div class="ssc-unit">{skin.unit?.name ?? ''}</div>
					<div class="ssc-bot">
						<span class="ssc-price">{formatInt(skin.priceCr ?? 0)} CR</span>
						<span class="ssc-rarity rar-{skin.rarity?.toLowerCase() ?? 'common'}">
							{(skin.rarity ?? 'COMMON').toUpperCase()}
						</span>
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
		padding: 16px 20px;
		background: var(--bg);
	}

	.shop-topbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 20px;
		padding-bottom: 12px;
		border-bottom: 1px solid var(--line);
	}

	.shop-credits-display {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 6px 14px;
		border: 1px solid rgba(255, 176, 32, 0.3);
		background: var(--panel-2);
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}

	.scd-label {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		letter-spacing: 1px;
		text-transform: uppercase;
	}

	.scd-val {
		font-family: var(--f-display);
		font-size: 18px;
		color: var(--amber);
		letter-spacing: 1px;
	}

	.featured-strip {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 12px;
		margin-bottom: 24px;
	}

	.bundles-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
		gap: 12px;
		margin-bottom: 24px;
	}

	.skins-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
		gap: 12px;
	}

	.shop-skin-card {
		background: var(--panel);
		border: 1px solid var(--line);
		overflow: hidden;
		transition: all 0.15s;
		cursor: pointer;
	}

	.shop-skin-card:hover {
		border-color: var(--cyan);
		transform: translateY(-2px);
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
	}

	.ssc-banner {
		height: 80px;
		display: grid;
		place-items: center;
		background: var(--panel-2);
	}

	.ssc-icon {
		font-size: 32px;
		filter: drop-shadow(0 0 10px rgba(62, 230, 255, 0.3));
	}

	.ssc-info {
		padding: 10px;
	}

	.ssc-name {
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.5px;
		text-transform: uppercase;
		color: var(--ink);
	}

	.ssc-unit {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		margin-top: 1px;
		letter-spacing: 0.5px;
	}

	.ssc-bot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 8px;
		padding-top: 6px;
		border-top: 1px solid var(--line);
	}

	.ssc-price {
		font-family: var(--f-mono);
		font-size: 10px;
		font-weight: 700;
		color: var(--amber);
	}

	.ssc-rarity {
		font-family: var(--f-mono);
		font-size: 7.5px;
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}

	.rar-common {
		color: var(--ink-dim);
	}
	.rar-rare {
		color: var(--cyan);
	}
	.rar-epic {
		color: var(--purple);
	}
	.rar-legendary {
		color: var(--amber);
	}
</style>
