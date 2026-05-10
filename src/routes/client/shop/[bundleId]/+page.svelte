<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { BUNDLES, SKINS, UNITS } from '$lib/data/player';
	import { UNIT_SKIN_MAP } from '$lib/data/unit-skins';
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import { Button } from '$lib/components/primitives';

	const unitByName = new Map(UNITS.map((u) => [u.name, u]));

	const bundleId = $derived($page.params.bundleId);
	const bundle = $derived(BUNDLES.find((b) => b.id === bundleId));

	interface UnitSkinInfo {
		unitName: string;
		unitId: string;
		skinName: string;
		rarity: string;
	}

	const unitSkinInfos: UnitSkinInfo[] = $derived(
		bundle
			? bundle.units.map((unitName) => {
					const unit = unitByName.get(unitName);
					const unitId = unit?.id ?? unitName.toLowerCase().replace(/ /g, '-');
					const skinData = SKINS[unitId] ?? SKINS[unitName.toLowerCase().replace(/ /g, '')];
					const nonDefaultSkin = skinData?.find((s) => s.name !== 'Default Hull');
					return {
						unitName,
						unitId,
						skinName: nonDefaultSkin?.name ?? `${bundle.name} Hull`,
						rarity: nonDefaultSkin?.rarity ?? 'epic'
					};
				})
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

{#if bundle}
	<PageHeader
		title={bundle.name.toUpperCase()}
		sub="{bundle.units.length} SKINS · {bundle.disc} OFF"
		backHref="/shop"
	/>

	<div class="ibody">
		<div class="bdet-hero" style="background:{bundle.bg};">
			<div class="bdet-hero-text" style="color:{bundle.textColor || 'var(--text)'};">
				{bundle.name.toUpperCase()}
			</div>
			{#if bundle.featured}
				<div class="fh-badge">⭐ FEATURED DEAL</div>
			{/if}
			<div class="bdet-hero-info">
				<div class="bdet-title" style="color:{bundle.textColor || 'var(--text)'};">
					{bundle.name}
				</div>
				<div class="bdet-desc">{bundle.desc}</div>
				<div class="bdet-price-row">
					<span class="bdet-old">{bundle.price.toLocaleString()} cr</span>
					<span class="bdet-new">{bundle.sale.toLocaleString()} cr</span>
					<span class="bdet-disc">{bundle.disc}</span>
					<button class="bdet-buy" onclick={() => goto('/shop')}>⊳ PURCHASE BUNDLE</button>
				</div>
			</div>
		</div>

		<div class="shop-sec-hdr">INCLUDED SKINS · {bundle.units.length} UNITS</div>
		<div class="bdet-skins-grid">
			{#each unitSkinInfos as info (info.unitName)}
				<div class="bdet-skin-card">
					<div
						class="bdet-skin-preview"
						style="background:linear-gradient(135deg,{bundle.color}18,{bundle.color}06);"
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
	<PageHeader title="NOT FOUND" sub="Bundle not available" backHref="/shop" />
	<div class="ibody">
		<div class="not-found">
			<p>This bundle is no longer available.</p>
			<Button variant="ghost" onclick={() => goto('/shop')}>← BACK TO SHOP</Button>
		</div>
	</div>
{/if}

<style>
	.ibody {
		flex: 1;
		overflow-y: auto;
		padding: 18px 20px;
		scrollbar-width: thin;
		scrollbar-color: rgba(59, 130, 246, 0.2) transparent;
	}

	/* Hero */
	.bdet-hero {
		position: relative;
		height: 180px;
		border-radius: 4px;
		overflow: hidden;
		margin-bottom: 18px;
		border: 1px solid rgba(255, 204, 68, 0.2);
	}

	.bdet-hero::before {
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
		pointer-events: none;
		z-index: 1;
	}

	.bdet-hero-text {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		font-family: var(--font-title);
		font-size: 52px;
		font-weight: 900;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		opacity: 0.25;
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
		padding: 3px 8px;
		border-radius: 2px;
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.12em;
		background: rgba(255, 204, 68, 0.18);
		border: 1px solid rgba(255, 204, 68, 0.4);
		color: var(--gold);
		text-transform: uppercase;
	}

	.bdet-hero-info {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		padding: 16px 20px;
		background: linear-gradient(0deg, rgba(0, 0, 0, 0.82), transparent);
		z-index: 2;
	}

	.bdet-title {
		font-family: var(--font-title);
		font-size: 26px;
		font-weight: 700;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		line-height: 1;
	}

	.bdet-desc {
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-muted);
		margin-top: 4px;
		letter-spacing: 0.06em;
	}

	.bdet-price-row {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-top: 8px;
	}

	.bdet-old {
		font-family: var(--font-mono);
		font-size: 11px;
		color: var(--text-dim);
		text-decoration: line-through;
	}

	.bdet-new {
		font-family: var(--font-title);
		font-size: 20px;
		font-weight: 700;
		color: var(--gold);
		letter-spacing: 0.06em;
	}

	.bdet-disc {
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--green);
	}

	.bdet-buy {
		margin-left: auto;
		padding: 8px 22px;
		border: 1px solid rgba(255, 204, 68, 0.42);
		border-radius: 3px;
		font-family: var(--font-title);
		font-size: 13px;
		font-weight: 700;
		letter-spacing: 0.2em;
		color: var(--gold);
		background: rgba(255, 204, 68, 0.09);
		transition: all 0.16s;
		text-transform: uppercase;
		position: relative;
		overflow: hidden;
		cursor: pointer;
	}

	.bdet-buy::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(255, 204, 68, 0.5), transparent);
	}

	.bdet-buy:hover {
		background: rgba(255, 204, 68, 0.18);
		box-shadow: 0 0 18px rgba(255, 204, 68, 0.1);
	}

	/* Section header */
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

	/* Skins grid */
	.bdet-skins-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
		gap: 10px;
	}

	.bdet-skin-card {
		background: linear-gradient(160deg, rgba(59, 130, 246, 0.04), rgba(0, 0, 0, 0.35));
		border: 1px solid rgba(59, 130, 246, 0.1);
		border-radius: 3px;
		overflow: hidden;
		position: relative;
		transition: all 0.14s;
	}

	.bdet-skin-card:hover {
		border-color: rgba(59, 130, 246, 0.28);
		transform: translateY(-2px);
		box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);
	}

	.bdet-skin-preview {
		height: 110px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 40px;
		position: relative;
		overflow: hidden;
	}

	.bdet-skin-preview::after {
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			0deg,
			transparent,
			transparent 3px,
			rgba(0, 0, 0, 0.06) 4px
		);
		pointer-events: none;
	}

	.bdet-skin-info {
		padding: 9px 11px;
	}

	.bdet-skin-unit {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text);
	}

	.bdet-skin-name {
		font-family: var(--font-mono);
		font-size: 8px;
		margin-top: 2px;
		letter-spacing: 0.07em;
	}

	/* Not found */
	.not-found {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 16px;
		padding: 60px 20px;
		font-family: var(--font-mono);
		font-size: 11px;
		color: var(--text-muted);
		letter-spacing: 0.08em;
	}
</style>
