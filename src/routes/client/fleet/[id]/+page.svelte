<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import { Chip } from '$lib/components/primitives';
	import { UNIT_SKIN_MAP } from '$lib/data/unit-skins';
	import AbilityPreviewPanel from '$lib/components/fleet/AbilityPreviewPanel.svelte';
	import { slugToUnitType } from '$lib/components/fleet/PreviewAnimationController';
	import { resolveSkin, hasSkin } from '$lib/skins/registry/SkinRegistry';

	let { data }: { data: any } = $props();
	const unit = $derived(data?.unit);

	type SkinSlide = { id: string; label: string; detail: string };

	const cat = $derived((unit?.category ?? 'SEA').toLowerCase());
	const chipColor = $derived(
		cat === 'land' ? 'green' : cat === 'amphibious' ? 'orange' : 'default'
	);

	const catLabel = $derived(cat.toUpperCase());

	const ability = $derived(unit?.ability);

	const unitType = $derived(unit?.slug ? slugToUnitType(unit.slug) : undefined);

	const skinSlides = $derived.by((): SkinSlide[] => {
		if (!unitType) {
			return [{ id: 'default', label: 'Standard', detail: 'Fleet livery' }];
		}
		const slides: SkinSlide[] = [
			{ id: 'default', label: 'Standard', detail: 'Fleet livery' }
		];
		if (hasSkin(unitType, 'blue', 'benin_bronze')) {
			slides.push({
				id: 'benin_bronze',
				label: 'Benin Bronze',
				detail: 'Amber bronze line — knotwork & cast motifs'
			});
		}
		return slides;
	});

	let skinCarouselIndex = $state(0);

	$effect(() => {
		void unit?.id;
		skinCarouselIndex = 0;
	});

	$effect(() => {
		const n = skinSlides.length;
		if (n > 0 && skinCarouselIndex >= n) skinCarouselIndex = 0;
	});

	const currentSkinSlide = $derived(skinSlides[skinCarouselIndex] ?? skinSlides[0]);
	const selectedSkinPack = $derived(currentSkinSlide?.id ?? 'default');

	const displaySkinComponent = $derived.by(() => {
		if (!unit) return undefined;
		if (unitType) return resolveSkin(unitType, 'blue', selectedSkinPack);
		return UNIT_SKIN_MAP[unit.slug];
	});

	function prevSkinSlide() {
		const n = skinSlides.length;
		if (n < 2) return;
		skinCarouselIndex = (skinCarouselIndex - 1 + n) % n;
	}

	function nextSkinSlide() {
		const n = skinSlides.length;
		if (n < 2) return;
		skinCarouselIndex = (skinCarouselIndex + 1) % n;
	}

	// Defer preview panel until after hydration — `$effect` can flip too early and mismatch SSR HTML.
	let mounted = $state(false);
	onMount(() => {
		mounted = true;
	});

	function handleBack() {
		goto('/client/fleet');
	}
</script>

{#if unit}
	<div class="unit-detail">
		<PageHeader title={unit.name} sub={unit.role} backHref="/client/fleet" />

		<div class="ud-body">
			<section class="ud-summary" aria-label="Unit overview">
				<aside class="ud-aside">
					<div
						class="ud-skin-container"
						class:sea={cat === 'sea'}
						class:land={cat === 'land'}
						class:amphibious={cat === 'amphibious'}
					>
						{#if displaySkinComponent}
							{@const SkinComp = displaySkinComponent}
							<SkinComp size={140} />
						{:else}
							<div class="ud-skin-fallback" aria-hidden="true">—</div>
						{/if}
					</div>
					<div class="ud-skin-livery" aria-label="Unit livery">
						<div class="ud-skin-livery-head">
							<span class="ud-skin-livery-label">Livery</span>
							{#if skinSlides.length > 1}
								<div class="ud-skin-livery-nav">
									<button
										type="button"
										class="ud-skin-livery-btn"
										onclick={prevSkinSlide}
										aria-label="Previous livery variant"
									>
										‹
									</button>
									<button
										type="button"
										class="ud-skin-livery-btn"
										onclick={nextSkinSlide}
										aria-label="Next livery variant"
									>
										›
									</button>
								</div>
							{/if}
						</div>
						<span class="ud-skin-livery-val">{currentSkinSlide?.label ?? ''}</span>
						<p class="ud-skin-livery-detail">{currentSkinSlide?.detail ?? ''}</p>
					</div>
					<div class="ud-skin-label">
						<span class="ud-name">{unit.name}</span>
						<Chip color={chipColor}>{catLabel}</Chip>
					</div>
				</aside>

				<div class="ud-main-col">
					<div class="ud-stats">
						<h3 class="ud-section-title">COMBAT STATS</h3>
						<div class="ud-stats-grid">
							<div class="ud-stat">
								<span class="ud-stat-label">HP</span>
								<div class="ud-stat-bar-wrap">
									<div
										class="ud-stat-bar ud-stat-hp"
										style="width: {Math.min(100, ((unit.hpStat ?? 0) / 255) * 100)}%"
									></div>
								</div>
								<span class="ud-stat-val">{unit.hpStat ?? 0}</span>
							</div>
							<div class="ud-stat">
								<span class="ud-stat-label">MOVE</span>
								<div class="ud-stat-bar-wrap">
									<div
										class="ud-stat-bar ud-stat-move"
										style="width: {((unit.movRange ?? 0) / 6) * 100}%"
									></div>
								</div>
								<span class="ud-stat-val">{unit.movRange ?? 0}</span>
							</div>
							<div class="ud-stat">
								<span class="ud-stat-label">RANGE</span>
								<div class="ud-stat-bar-wrap">
									<div
										class="ud-stat-bar ud-stat-range"
										style="width: {((unit.atkRange ?? 0) / 6) * 100}%"
									></div>
								</div>
								<span class="ud-stat-val">{unit.atkRange ?? 0}</span>
							</div>
							<div class="ud-stat">
								<span class="ud-stat-label">ATK</span>
								<div class="ud-stat-bar-wrap">
									<div
										class="ud-stat-bar ud-stat-dmg"
										style="width: {((unit.atkStat ?? 0) / 10) * 100}%"
									></div>
								</div>
								<span class="ud-stat-val">{unit.atkStat ?? 0}</span>
							</div>
							<div class="ud-stat ud-stat--full">
								<span class="ud-stat-label">DEF</span>
								<div class="ud-stat-bar-wrap">
									<div
										class="ud-stat-bar ud-stat-vision"
										style="width: {((unit.defStat ?? 0) / 10) * 100}%"
									></div>
								</div>
								<span class="ud-stat-val">{unit.defStat ?? 0}</span>
							</div>
						</div>
					</div>

					<div class="ud-ability">
						<h3 class="ud-section-title">ABILITY</h3>
						{#if ability}
							<div class="ud-ability-card">
								<div class="ud-ability-header">
									<span class="ud-ability-name">{ability.name}</span>
									<span class="ud-ability-type">{ability.type ?? ''}</span>
								</div>
								{#if ability.description}
									<p class="ud-ability-desc">{ability.description}</p>
								{:else}
									<p class="ud-ability-desc ud-ability-desc--empty">Description pending</p>
								{/if}
								<div class="ud-ability-cooldown">
									<span class="ud-cooldown-label">COOLDOWN</span>
									<span class="ud-cooldown-val">{ability.cooldown ?? 0} rounds</span>
								</div>
							</div>
						{:else}
							<div class="ud-ability-card">
								<p class="ud-ability-desc ud-ability-desc--empty">No ability data</p>
							</div>
						{/if}
					</div>
				</div>
			</section>

			<section class="ud-preview-host" aria-label="Ability preview">
				{#if mounted && unitType}
					<AbilityPreviewPanel {unitType} skinKey={selectedSkinPack} />
				{:else}
					<div class="ud-preview-box">
						<span class="ud-preview-label">LOADING PREVIEW…</span>
					</div>
				{/if}
			</section>
		</div>
	</div>
{:else}
	<div class="unit-detail">
		<PageHeader title="NOT FOUND" backHref="/client/fleet" />
		<div class="ud-body">
			<p class="ud-notfound">Unit not found.</p>
		</div>
	</div>
{/if}

<style>
	.unit-detail {
		display: flex;
		flex-direction: column;
		height: 100%;
		min-height: 0;
		overflow: hidden;
	}

	.ud-body {
		flex: 1;
		min-height: 0;
		overflow: hidden;
		padding: 10px 16px 12px;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.ud-summary {
		display: grid;
		grid-template-columns: 172px minmax(0, 1fr);
		gap: 14px 18px;
		flex-shrink: 0;
		align-items: start;
	}

	.ud-aside {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: 8px;
		min-width: 0;
	}

	.ud-main-col {
		display: flex;
		flex-direction: column;
		gap: 10px;
		min-width: 0;
	}

	.ud-preview-host {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}

	/* Fit ability preview into remaining viewport without page scroll */
	.ud-preview-host :global(.ability-preview-panel) {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
	}

	.ud-preview-host :global(.panel-body) {
		flex: 1;
		min-height: 0;
		overflow: hidden;
		padding: 8px 10px;
		gap: 10px;
	}

	.ud-preview-host :global(.map-column) {
		min-height: 0;
	}

	.ud-preview-host :global(.preview-mini-map .map-frame) {
		min-height: 0;
	}

	.ud-preview-host :global(.preview-mini-map .hex-svg) {
		min-height: 0;
	}

	.ud-preview-host :global(.desc-column) {
		min-height: 0;
		overflow: hidden;
		display: flex;
		flex-direction: column;
	}

	.ud-preview-host :global(.desc-prose) {
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 4;
		overflow: hidden;
		font-size: 11px;
		line-height: 1.45;
	}

	.ud-preview-host :global(.desc-details) {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		scrollbar-width: thin;
	}

	.ud-skin-container {
		width: 100%;
		height: 118px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: linear-gradient(135deg, rgba(59, 130, 246, 0.06), rgba(0, 0, 0, 0.25));
		border: 1px solid var(--border-dim);
		border-radius: 4px;
		position: relative;
		overflow: hidden;
	}

	.ud-skin-fallback {
		font-size: 28px;
		color: var(--text-dim);
		opacity: 0.35;
	}

	.ud-skin-livery {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 6px 6px 6px;
		border-radius: 3px;
		border: 1px solid rgba(59, 130, 246, 0.1);
		background: rgba(0, 0, 0, 0.18);
	}

	.ud-skin-livery-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
	}

	.ud-skin-livery-nav {
		display: flex;
		gap: 4px;
	}

	.ud-skin-livery-btn {
		flex: 0 0 24px;
		height: 22px;
		padding: 0;
		border-radius: 2px;
		border: 1px solid var(--border-dim);
		background: rgba(0, 0, 0, 0.35);
		color: var(--primary-light);
		font-size: 14px;
		line-height: 1;
		cursor: pointer;
	}

	.ud-skin-livery-btn:hover {
		background: rgba(59, 130, 246, 0.12);
		border-color: rgba(59, 130, 246, 0.35);
	}

	.ud-skin-livery-label {
		font-family: var(--font-mono);
		font-size: 8px;
		font-weight: 600;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--text-dim);
	}

	.ud-skin-livery-val {
		font-family: var(--font-mono);
		font-size: 9px;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text);
	}

	.ud-skin-livery-detail {
		margin: 0;
		font-size: 8px;
		line-height: 1.35;
		color: var(--text-dim);
	}

	.ud-skin-container::before {
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			0deg,
			transparent,
			transparent 4px,
			rgba(0, 0, 0, 0.04) 5px
		);
		pointer-events: none;
	}

	.ud-skin-container.land {
		background: linear-gradient(135deg, rgba(34, 238, 136, 0.06), rgba(0, 0, 0, 0.25));
	}

	.ud-skin-container.amphibious {
		background: linear-gradient(135deg, rgba(249, 115, 22, 0.06), rgba(0, 0, 0, 0.25));
	}

	.ud-skin-label {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.ud-name {
		font-family: var(--font-title);
		font-size: 14px;
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--text);
	}

	.ud-section-title {
		font-family: var(--font-mono);
		font-size: 8px;
		font-weight: 600;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--text-dim);
		margin: 0 0 6px;
		padding-bottom: 3px;
		border-bottom: 1px solid var(--border-dim);
	}

	.ud-stats {
		background: linear-gradient(160deg, rgba(59, 130, 246, 0.04), rgba(0, 0, 0, 0.2));
		border: 1px solid rgba(59, 130, 246, 0.1);
		border-radius: 3px;
		padding: 8px 10px;
	}

	.ud-stats-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 5px 10px;
	}

	.ud-stat--full {
		grid-column: 1 / -1;
	}

	.ud-stat {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.ud-stat-label {
		font-family: var(--font-mono);
		font-size: 7px;
		font-weight: 600;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--text-dim);
		width: 40px;
		flex-shrink: 0;
	}

	.ud-stat-bar-wrap {
		flex: 1;
		height: 5px;
		border-radius: 3px;
		background: rgba(255, 255, 255, 0.04);
		overflow: hidden;
	}

	.ud-stat-bar {
		height: 100%;
		border-radius: 3px;
		transition: width 0.4s ease;
	}

	.ud-stat-hp {
		background: linear-gradient(90deg, #16a34a, var(--green));
	}

	.ud-stat-move {
		background: linear-gradient(90deg, #2563eb, #60a5fa);
	}

	.ud-stat-range {
		background: linear-gradient(90deg, #d97706, #f59e0b);
	}

	.ud-stat-dmg {
		background: linear-gradient(90deg, var(--red), #ff6b85);
	}

	.ud-stat-vision {
		background: linear-gradient(90deg, #7c3aed, #a78bfa);
	}

	.ud-stat-val {
		font-family: var(--font-mono);
		font-size: 10px;
		font-weight: 600;
		color: var(--text);
		width: 36px;
		text-align: right;
		flex-shrink: 0;
	}

	.ud-ability {
		display: flex;
		flex-direction: column;
		gap: 0;
	}

	.ud-ability-card {
		background: linear-gradient(160deg, rgba(59, 130, 246, 0.06), rgba(0, 0, 0, 0.25));
		border: 1px solid rgba(59, 130, 246, 0.12);
		border-radius: 3px;
		padding: 8px 10px;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.ud-ability-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
	}

	.ud-ability-name {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--primary);
	}

	.ud-ability-type {
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text-dim);
		padding: 2px 7px;
		border: 1px solid var(--border-dim);
		border-radius: 2px;
		background: rgba(59, 130, 246, 0.06);
	}

	.ud-ability-desc {
		font-size: 11px;
		color: var(--text-muted);
		line-height: 1.45;
		margin: 0;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 3;
		overflow: hidden;
	}

	.ud-ability-desc--empty {
		font-style: italic;
		opacity: 0.5;
	}

	.ud-ability-cooldown {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-top: 6px;
		border-top: 1px solid rgba(59, 130, 246, 0.08);
	}

	.ud-cooldown-label {
		font-family: var(--font-mono);
		font-size: 8px;
		font-weight: 600;
		letter-spacing: 0.15em;
		text-transform: uppercase;
		color: var(--text-dim);
	}

	.ud-cooldown-val {
		font-family: var(--font-mono);
		font-size: 11px;
		font-weight: 600;
		color: var(--primary);
	}

	.ud-preview-box {
		width: 100%;
		flex: 1;
		min-height: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		border: 1px dashed rgba(59, 130, 246, 0.15);
		border-radius: 3px;
		background: rgba(0, 0, 0, 0.15);
		position: relative;
		overflow: hidden;
	}

	.ud-preview-box::before {
		content: '';
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			45deg,
			transparent,
			transparent 8px,
			rgba(59, 130, 246, 0.02) 9px
		);
		pointer-events: none;
	}

	.ud-preview-label {
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.25em;
		text-transform: uppercase;
		color: var(--text-dim);
		opacity: 0.35;
		position: relative;
		z-index: 1;
	}

	.ud-notfound {
		text-align: center;
		color: var(--text-dim);
		font-family: var(--font-mono);
		font-size: 12px;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		padding: 40px 0;
	}
</style>
