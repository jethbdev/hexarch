<script lang="ts">
	import { goto } from '$app/navigation';
	import { UNIT_SKIN_MAP } from '$lib/data/unit-skins';
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import { Button } from '$lib/components/primitives';
	import { formatInt } from '$lib/format';

	let { data }: { data: any } = $props();
	const bundle = $derived(data?.bundle);

	interface UnitSkinInfo {
		unitName: string;
		unitId: string;
		skinName: string;
		rarity: string;
	}

	const unitSkinInfos: UnitSkinInfo[] = $derived(
		bundle?.skins
			? bundle.skins.map((bs: any) => ({
					unitName: bs.skin?.unit?.name ?? '',
					unitId: bs.skin?.unit?.slug ?? '',
					skinName: bs.skin?.name ?? `${bundle.name} Hull`,
					rarity: (bs.skin?.rarity ?? 'epic').toLowerCase()
				}))
			: []
	);

	const rarityColor = (rar: string): string => {
		const map: Record<string, string> = {
			common: 'var(--text-muted)',
			rare: 'var(--primary)',
			epic: 'var(--purple)',
			legendary: 'var(--gold)'
		};
		return map[rar] ?? 'var(--text-muted)';
	};
</script>

<div class="rivals-bundle-page">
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
		{#if bundle}
			<PageHeader
				title={bundle.name.toUpperCase()}
				sub="{unitSkinInfos.length} SKINS INCLUDED // SPECIAL REQUISITION"
				backHref="/client/shop"
				backLabel="COMMISSARY"
			/>

			<div class="ibody">
				<div class="bdet-hero" style="background:{bundle.colorHex ?? '#1a1a2e'};">
					<div class="bdet-hero-text">
						{bundle.name.toUpperCase()}
					</div>
					{#if bundle.featured}
						<div class="fh-badge">⭐ FEATURED DEAL</div>
					{/if}
					<div class="bdet-hero-info">
						<div class="bdet-title">
							{bundle.name}
						</div>
						<div class="bdet-desc">{bundle.description ?? ''}</div>
						<div class="bdet-price-row">
							<span class="bdet-new">{formatInt(bundle.priceCr ?? 0)} CR</span>
							<button class="bdet-buy" onclick={() => goto('/client/shop')}>PURCHASE BUNDLE ›</button>
						</div>
					</div>
				</div>

				<div class="shop-sec-hdr">INCLUDED SKINS · {unitSkinInfos.length} UNITS</div>
				<div class="bdet-skins-grid">
					{#each unitSkinInfos as info (info.unitName)}
						<div class="bdet-skin-card">
							<div
								class="bdet-skin-preview"
								style="background:linear-gradient(135deg,{bundle.colorHex ?? '#3b82f6'}20,{bundle.colorHex ?? '#3b82f6'}08);"
							>
								{#if UNIT_SKIN_MAP[info.unitId]}
									<svelte:component this={UNIT_SKIN_MAP[info.unitId]} size={50} />
								{/if}
							</div>
							<div class="bdet-skin-info">
								<div class="bdet-skin-unit">{info.unitName}</div>
								<div class="bdet-skin-name" style="color:{rarityColor(info.rarity)};">
									{info.skinName.toUpperCase()}
								</div>
							</div>
						</div>
					{/each}
				</div>
			</div>
		{:else}
			<PageHeader title="NOT FOUND" sub="Bundle not available" backHref="/client/shop" />
			<div class="ibody">
				<div class="not-found">
					<p>This bundle is no longer available.</p>
					<Button variant="ghost" onclick={() => goto('/client/shop')}>← BACK TO SHOP</Button>
				</div>
			</div>
		{/if}
	</div>
</div>

<style>
	.rivals-bundle-page {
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
	}

	/* Hero */
	.bdet-hero {
		position: relative;
		height: 180px;
		overflow: hidden;
		margin-bottom: 20px;
		border: 1px solid #28364a;
		clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);
		box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
	}

	.bdet-hero-text {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		font-family: var(--f-hud);
		font-size: 64px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: #ffffff;
		opacity: 0.15;
		white-space: nowrap;
		pointer-events: none;
		z-index: 0;
	}

	.fh-badge {
		position: absolute;
		top: 14px;
		left: 14px;
		z-index: 3;
		display: flex;
		align-items: center;
		gap: 5px;
		padding: 4px 10px;
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		background: rgba(245, 197, 24, 0.2);
		border: 1px solid var(--rivals-gold);
		color: var(--rivals-gold);
		text-transform: uppercase;
		transform: skewX(-8deg);
	}

	.bdet-hero-info {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		padding: 16px 20px;
		background: linear-gradient(0deg, rgba(14, 18, 26, 0.95), transparent);
		z-index: 2;
	}

	.bdet-title {
		font-family: var(--f-hud);
		font-size: 26px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		line-height: 1;
		color: #ffffff;
		transform: skewX(-4deg);
	}

	.bdet-desc {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 700;
		color: #94a3b8;
		margin-top: 4px;
		letter-spacing: 0.04em;
	}

	.bdet-price-row {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-top: 8px;
	}

	.bdet-new {
		font-family: var(--f-hud);
		font-size: 22px;
		font-weight: 900;
		font-style: italic;
		color: var(--rivals-gold);
		letter-spacing: 0.05em;
	}

	.bdet-buy {
		margin-left: auto;
		padding: 8px 24px;
		border: none;
		font-family: var(--f-hud);
		font-size: 14px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		color: #000000;
		background: linear-gradient(90deg, #facc15, #ca8a04);
		transform: skewX(-10deg);
		box-shadow: 0 4px 16px rgba(245, 197, 24, 0.4);
		transition: all 0.16s;
		text-transform: uppercase;
		cursor: pointer;
	}

	.bdet-buy:hover {
		filter: brightness(1.1);
		transform: skewX(-10deg) translateY(-2px);
		box-shadow: 0 6px 20px rgba(245, 197, 24, 0.6);
	}

	/* Section header */
	.shop-sec-hdr {
		font-family: var(--f-hud);
		font-size: 18px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: #ffffff;
		margin-bottom: 12px;
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.shop-sec-hdr::after {
		content: '';
		flex: 1;
		height: 1px;
		background: linear-gradient(90deg, #28364a, transparent);
	}

	/* Skins grid */
	.bdet-skins-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
		gap: 16px;
	}

	.bdet-skin-card {
		background: #111722;
		border: 1px solid #243247;
		overflow: hidden;
		position: relative;
		transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
		clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		min-height: 190px;
	}

	.bdet-skin-card:hover {
		border-color: #38bdf8;
		transform: translateY(-4px);
		box-shadow: 0 14px 32px rgba(0, 0, 0, 0.7), 0 0 16px rgba(56, 189, 248, 0.35);
		background: #151e2c;
	}

	.bdet-skin-preview {
		height: 125px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 40px;
		position: relative;
		overflow: hidden;
		border-bottom: 1px solid #243247;
	}

	.bdet-skin-info {
		padding: 10px 14px;
		background: #111722;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.bdet-skin-unit {
		font-family: var(--f-hud);
		font-size: 16px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: #ffffff;
		transform: skewX(-4deg);
	}

	.bdet-skin-name {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		margin-top: 2px;
		letter-spacing: 0.06em;
	}

	/* Not found */
	.not-found {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 16px;
		padding: 60px 20px;
		font-family: var(--f-hud);
		font-size: 14px;
		font-weight: 800;
		color: #94a3b8;
		letter-spacing: 0.08em;
	}
</style>
