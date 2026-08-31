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

<div class="rivals-shop-page">
	<!-- Split Canvas Background -->
	<div class="split-canvas-bg">
		<div class="canvas-left-mint"></div>
		<div class="canvas-right-emerald">
			<div class="emerald-halftone"></div>
		</div>
		<div class="decal-speedline-1"></div>
		<div class="decal-speedline-2"></div>
	</div>

	<div class="page-content-stage">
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
						<div class="shop-skin-card">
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
</div>

<style>
	.rivals-shop-page {
		position: relative;
		display: flex;
		flex-direction: column;
		height: 100%;
		overflow: hidden;
		background: #0c1017;
	}

	.split-canvas-bg {
		position: absolute;
		inset: 0;
		pointer-events: none;
		overflow: hidden;
		z-index: 0;
	}

	.canvas-left-mint {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #130c17 0%, #0c070f 50%, #060308 100%);
		background-image: radial-gradient(rgba(245, 197, 24, 0.08) 1.2px, transparent 1.2px);
		background-size: 16px 16px;
		clip-path: polygon(0 0, 68% 0, 56% 100%, 0 100%);
	}

	.canvas-right-emerald {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #f59e0b 0%, #d97706 40%, #881337 100%);
		clip-path: polygon(68% 0, 100% 0, 100% 100%, 56% 100%);
	}

	.emerald-halftone {
		position: absolute;
		inset: 0;
		background-image: radial-gradient(rgba(245, 197, 24, 0.2) 1.5px, transparent 1.5px);
		background-size: 10px 10px;
		opacity: 0.35;
	}

	.decal-speedline-1 {
		position: absolute;
		top: 96px;
		left: 40px;
		width: 18px;
		height: 40px;
		background: rgba(245, 197, 24, 0.5);
		clip-path: polygon(0 0, 100% 50%, 0 100%);
		box-shadow: 0 0 12px rgba(245, 197, 24, 0.4);
	}

	.decal-speedline-2 {
		position: absolute;
		bottom: 112px;
		left: 24px;
		width: 22px;
		height: 44px;
		background: rgba(245, 197, 24, 0.8);
		clip-path: polygon(0 100%, 100% 0, 0 0);
		box-shadow: 0 0 16px rgba(245, 197, 24, 0.5);
	}

	.page-content-stage {
		position: relative;
		z-index: 10;
		display: flex;
		flex-direction: column;
		height: 100%;
		min-height: 0;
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
		padding: 10px 18px;
		background: rgba(18, 24, 36, 0.92);
		border: 1px solid #28364a;
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
		clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
	}

	.ssb-left {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.ssb-tag {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		color: var(--rivals-gold);
		letter-spacing: 0.1em;
	}

	.ssb-loc {
		font-family: var(--f-hud);
		font-size: 14px;
		font-weight: 800;
		font-style: italic;
		color: #ffffff;
		letter-spacing: 0.05em;
	}

	.shop-credits-display {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 6px 16px;
		border: 1px solid rgba(245, 197, 24, 0.4);
		background: rgba(245, 197, 24, 0.12);
		transform: skewX(-10deg);
	}

	.scd-label {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #94a3b8;
		letter-spacing: 0.08em;
		transform: skewX(10deg);
	}

	.scd-val {
		font-family: var(--f-hud);
		font-size: 20px;
		font-weight: 900;
		font-style: italic;
		color: var(--rivals-gold);
		letter-spacing: 0.04em;
		transform: skewX(10deg);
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
		border-bottom: 1px solid #28364a;
	}

	.sec-ico {
		font-size: 14px;
		color: var(--rivals-gold);
	}

	.sec-title {
		font-family: var(--f-hud);
		font-size: 20px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.05em;
		color: #ffffff;
		transform: skewX(-6deg);
	}

	.featured-strip {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
		gap: 16px;
	}

	.bundles-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
		gap: 18px;
	}

	.skins-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
		gap: 16px;
	}

	.shop-skin-card {
		background: #121824;
		border: 1px solid #28364a;
		overflow: hidden;
		transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
		cursor: pointer;
		display: flex;
		flex-direction: column;
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
		clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
	}

	.shop-skin-card:hover {
		border-color: #38bdf8;
		transform: translateY(-3px);
		box-shadow: 0 12px 32px rgba(0, 0, 0, 0.6), 0 0 16px rgba(56, 189, 248, 0.25);
	}

	.ssc-banner {
		height: 96px;
		display: grid;
		place-items: center;
		background:
			radial-gradient(circle at center, rgba(56, 189, 248, 0.1), transparent 70%),
			#090d14;
		position: relative;
		border-bottom: 1px solid #28364a;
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
		font-size: 36px;
		filter: drop-shadow(0 0 14px rgba(56, 189, 248, 0.4));
		position: relative;
		z-index: 2;
	}

	.ssc-info {
		padding: 12px;
		display: flex;
		flex-direction: column;
		gap: 2px;
		flex: 1;
	}

	.ssc-name {
		font-family: var(--f-hud);
		font-size: 16px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: #ffffff;
		transform: skewX(-4deg);
	}

	.ssc-unit {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #38bdf8;
		letter-spacing: 0.06em;
	}

	.ssc-bot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 10px;
		padding-top: 8px;
		border-top: 1px solid #28364a;
	}

	.ssc-price {
		font-family: var(--f-hud);
		font-size: 18px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: var(--rivals-gold);
	}

	.ssc-rarity {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		padding: 2px 6px;
		border-radius: 2px;
	}

	.rar-common { color: #94a3b8; background: rgba(148, 163, 184, 0.1); }
	.rar-rare { color: #38bdf8; background: rgba(56, 189, 248, 0.12); border: 1px solid rgba(56, 189, 248, 0.3); }
	.rar-epic { color: #c084fc; background: rgba(192, 132, 252, 0.12); border: 1px solid rgba(192, 132, 252, 0.3); }
	.rar-legendary { color: var(--rivals-gold); background: rgba(245, 197, 24, 0.12); border: 1px solid rgba(245, 197, 24, 0.3); }
</style>

