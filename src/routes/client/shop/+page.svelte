<script lang="ts">
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import ShopFeaturedHero from '$lib/components/client/ShopFeaturedHero.svelte';
	import BundleCard from '$lib/components/client/BundleCard.svelte';
	import { formatInt } from '$lib/format';

	let { data }: { data: any } = $props();
	const listings = $derived(data?.listings ?? []);
	const skins = $derived(data?.skins ?? []);

	const featured = $derived(listings.filter((l: any) => l.featured));
	const allListings = $derived(listings.filter((l: any) => !l.featured));
</script>

<div class="shop-page">
	<PageHeader title="SUPPLY & COMMISSARY DEPOT" sub="BLACK MARKET & MUNITIONS REQUISITIONS" />

	<div class="ibody">
		<!-- Top Tactical Currency Status -->
		<div class="shop-status-banner">
			<div class="ssb-left">
				<span class="ssb-tag">// COMMISSARY TERMINAL</span>
				<span class="ssb-loc">SECTOR 04 DEPOT REQUISITIONS</span>
			</div>
			<div class="shop-credits-display">
				<span class="scd-label">TACTICAL RESERVES</span>
				<span class="scd-val">◈ 1,000 CR</span>
			</div>
		</div>

		<!-- Featured Supply Drops -->
		{#if featured.length > 0}
			<div class="shop-section">
				<div class="sec-hdr">
					<span class="sec-ico">★</span>
					<span class="sec-title">FEATURED SUPPLY DROPS</span>
				</div>
				<div class="featured-strip">
					{#each featured as listing (listing.id)}
						<ShopFeaturedHero bundle={listing.bundle} />
					{/each}
				</div>
			</div>
		{/if}

		<!-- Fleet Bundles -->
		<div class="shop-section">
			<div class="sec-hdr">
				<span class="sec-ico">◈</span>
				<span class="sec-title">FLEET BUNDLE PACKS</span>
			</div>
			<div class="bundles-grid">
				{#each allListings as listing (listing.id)}
					<BundleCard bundle={listing.bundle} />
				{/each}
			</div>
		</div>

		<!-- Individual Liveries & Casings -->
		<div class="shop-section">
			<div class="sec-hdr">
				<span class="sec-ico">⬡</span>
				<span class="sec-title">INDIVIDUAL LIVERY & CASINGS</span>
			</div>
			<div class="skins-grid">
				{#each skins as skin (skin.id)}
					<div class="shop-skin-card panel clip-sm accent-cyan">
						<div class="ssc-banner">
							<div class="ssc-grid"></div>
							<span class="ssc-icon">{skin.unit?.icon ?? '🎨'}</span>
						</div>
						<div class="ssc-info">
							<div class="ssc-name">{skin.name}</div>
							<div class="ssc-unit">{skin.unit?.name ?? 'FLEET UNIT'}</div>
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
	</div>
</div>

<style>
	.shop-page {
		display: flex;
		flex-direction: column;
		height: 100%;
		overflow: hidden;
		background: var(--bg);
	}

	.ibody {
		flex: 1;
		overflow-y: auto;
		padding: 18px 24px;
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	.shop-status-banner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 10px 16px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}

	.ssb-left {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.ssb-tag {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		color: var(--amber);
		letter-spacing: 1.5px;
	}

	.ssb-loc {
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		color: var(--ink);
		letter-spacing: 0.5px;
	}

	.shop-credits-display {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 6px 14px;
		border: 1px solid rgba(255, 176, 32, 0.35);
		background: rgba(255, 176, 32, 0.08);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.scd-label {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.scd-val {
		font-family: var(--f-display);
		font-size: 18px;
		color: var(--amber);
		letter-spacing: 1px;
		text-shadow: 0 0 10px rgba(255, 176, 32, 0.4);
	}

	.shop-section {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.sec-hdr {
		display: flex;
		align-items: center;
		gap: 8px;
		padding-bottom: 6px;
		border-bottom: 1px solid var(--line);
	}

	.sec-ico {
		font-size: 12px;
		color: var(--amber);
	}

	.sec-title {
		font-family: var(--f-display);
		font-size: 18px;
		letter-spacing: 1.5px;
		color: var(--ink);
	}

	.featured-strip {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
		gap: 16px;
	}

	.bundles-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
		gap: 16px;
	}

	.skins-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
		gap: 14px;
	}

	.shop-skin-card {
		background: var(--panel);
		border: 1px solid var(--line);
		overflow: hidden;
		transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
		cursor: pointer;
		display: flex;
		flex-direction: column;
	}

	.shop-skin-card:hover {
		border-color: var(--cyan);
		transform: translateY(-3px);
		box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4), 0 0 14px rgba(62, 230, 255, 0.2);
	}

	.ssc-banner {
		height: 90px;
		display: grid;
		place-items: center;
		background:
			radial-gradient(circle at center, rgba(62, 230, 255, 0.06), transparent 70%),
			#06080b;
		position: relative;
		border-bottom: 1px solid var(--line);
	}

	.ssc-grid {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
		background-size: 14px 14px;
	}

	.ssc-icon {
		font-size: 32px;
		filter: drop-shadow(0 0 12px rgba(62, 230, 255, 0.4));
		position: relative;
		z-index: 2;
	}

	.ssc-info {
		padding: 10px;
		display: flex;
		flex-direction: column;
		gap: 2px;
		flex: 1;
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
		font-family: var(--f-display);
		font-size: 16px;
		letter-spacing: 0.5px;
		color: var(--amber);
	}

	.ssc-rarity {
		font-family: var(--f-mono);
		font-size: 7.5px;
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}

	.rar-common { color: var(--ink-dim); }
	.rar-rare { color: var(--cyan); }
	.rar-epic { color: var(--purple); }
	.rar-legendary { color: var(--amber); }
</style>

