<script lang="ts">
	import { enhance } from '$app/forms';
	import { onMount } from 'svelte';
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import { UNIT_SKIN_MAP } from '$lib/data/unit-skins';
	import AbilityPreviewPanel from '$lib/components/fleet/AbilityPreviewPanel.svelte';
	import { slugToUnitType } from '$lib/components/fleet/PreviewAnimationController';
	import { resolveSkin, hasSkin } from '$lib/skins/registry/SkinRegistry';
	import SkinCard from '$lib/components/client/SkinCard.svelte';
	import StatusDot from '$lib/components/primitives/StatusDot.svelte';

	let { data }: { data: any } = $props();
	const unit = $derived(data?.unit);
	const dbSkins = $derived(data?.skins ?? []);
	const equippedSkinId = $derived(data?.equippedSkinId);

	const cat = $derived((unit?.category ?? 'SEA').toLowerCase());
	const unitType = $derived(unit?.slug ? slugToUnitType(unit.slug) : undefined);

	// Assemble complete skins list (combining DB skins and procedural skin packs)
	const allAvailableSkins = $derived.by(() => {
		const list: any[] = [];
		// Default standard issue
		list.push({
			id: 'default',
			name: 'Standard Issue',
			rarity: 'common',
			icon: '⚓',
			unitId: unit?.id,
			desc: 'Standard naval fleet camouflage and military markings.'
		});

		if (unitType && hasSkin(unitType, 'blue', 'benin_bronze')) {
			list.push({
				id: 'benin_bronze',
				name: 'Benin Bronze',
				rarity: 'epic',
				icon: '🛡️',
				unitId: unit?.id,
				desc: 'Amber bronze hull plating with traditional cast motifs.'
			});
		}

		for (const s of dbSkins) {
			if (!list.some((existing) => existing.id === s.id || existing.name === s.name)) {
				list.push(s);
			}
		}
		return list;
	});

	let selectedSkinIdx = $state(0);
	const activeSkin = $derived(allAvailableSkins[selectedSkinIdx] ?? allAvailableSkins[0]);

	// Resolve the visual component to display in the drydock viewport
	const displaySkinComponent = $derived.by(() => {
		if (!unit) return undefined;
		const skinId = activeSkin?.id ?? 'default';
		if (unitType && (skinId === 'benin_bronze' || skinId === 'default')) {
			return resolveSkin(unitType, 'blue', skinId);
		}
		return UNIT_SKIN_MAP[unit.slug];
	});

	let mounted = $state(false);
	onMount(() => {
		mounted = true;
	});

	const presets = ['ALPHA SQUADRON', 'BRAVO FLEET', 'DELTA TACTICAL', 'OMEGA BLACK OPS'];
</script>

{#if unit}
	<div class="rivals-dossier-page">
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
			<PageHeader
				title={unit.name}
				sub="{unit.role} // HULL DOSSIER & DRYDOCK"
				backHref="/client/fleet"
				backLabel="FLEET HANGAR"
			/>

			<div class="dossier-layout">
				<!-- Left/Center Stage: Vessel Inspection & Telemetry -->
				<div class="dossier-main">
					<!-- Top Telemetry Bar -->
					<div class="vessel-tag-bar">
						<div class="vtb-left">
							<span class="vtb-prefix">// CLASSIFICATION</span>
							<span class="vtb-cat cat-{cat}">{unit.category?.toUpperCase() ?? 'SEA'}</span>
							<span class="vtb-name">{unit.name}</span>
						</div>
						<div class="vtb-right">
							<StatusDot status="online" pulse />
							<span class="vtb-status">DRYDOCK STATUS: OPERATIONAL</span>
						</div>
					</div>

					<!-- Center Stage: Illuminated Radar Pedestal -->
					<div class="drydock-viewport">
						<div class="vp-grid"></div>
						<div class="vp-scan"></div>
						<div class="vp-reticle tl">+</div>
						<div class="vp-reticle tr">+</div>
						<div class="vp-reticle bl">+</div>
						<div class="vp-reticle br">+</div>

						<div class="vp-pedestal">
							<div class="ped-ring r1"></div>
							<div class="ped-ring r2"></div>
						</div>

						<div class="vp-model">
							{#if displaySkinComponent}
								{@const SkinComp = displaySkinComponent}
								<SkinComp size={160} />
							{/if}
						</div>

						<div class="vp-callout">
							<span class="co-tag">ACTIVE PREVIEW</span>
							<span class="co-val">{activeSkin?.name ?? 'Standard Issue'}</span>
						</div>
					</div>

					<!-- Stats & Ability Split -->
					<div class="dossier-specs-grid">
						<!-- Combat Stats -->
						<div class="spec-panel combat-stats-panel">
							<div class="sp-hdr">
								<span class="sp-tag">// COMBAT SPECIFICATIONS</span>
								<span class="sp-val">MAX EFFICIENCY</span>
							</div>
							<div class="stats-rows">
								<div class="stat-row">
									<span class="sr-lbl">HULL INTEGRITY</span>
									<div class="sr-bar-wrap">
										<div class="sr-bar bg-green" style="width: {Math.min(100, ((unit.hpStat ?? unit.stats?.hp ?? 100) / 200) * 100)}%"></div>
									</div>
									<span class="sr-val hi-green">{unit.hpStat ?? unit.stats?.hp ?? 100} HP</span>
								</div>
								<div class="stat-row">
									<span class="sr-lbl">PROPULSION SPEED</span>
									<div class="sr-bar-wrap">
										<div class="sr-bar bg-cyan" style="width: {((unit.movRange ?? unit.stats?.move ?? 2) / 6) * 100}%"></div>
									</div>
									<span class="sr-val hi-cyan">{unit.movRange ?? unit.stats?.move ?? 2} HEX</span>
								</div>
								<div class="stat-row">
									<span class="sr-lbl">FIRING RANGE</span>
									<div class="sr-bar-wrap">
										<div class="sr-bar bg-amber" style="width: {((unit.atkRange ?? unit.stats?.range ?? 1) / 6) * 100}%"></div>
									</div>
									<span class="sr-val hi-amber">{unit.atkRange ?? unit.stats?.range ?? 1} HEX</span>
								</div>
								<div class="stat-row">
									<span class="sr-lbl">ARMAMENT DAMAGE</span>
									<div class="sr-bar-wrap">
										<div class="sr-bar bg-red" style="width: {((unit.atkStat ?? unit.stats?.atk ?? 35) / 100) * 100}%"></div>
									</div>
									<span class="sr-val hi-red">{unit.atkStat ?? unit.stats?.atk ?? 35} ATK</span>
								</div>
							</div>
						</div>

						<!-- Tactical Ability Panel -->
						<div class="spec-panel ability-spec-panel">
							<div class="sp-hdr">
								<span class="sp-tag">// TACTICAL ENGAGEMENT MODULE</span>
								<span class="sp-type">{unit.ability?.type ?? 'ACTIVE'}</span>
							</div>
							{#if unit.ability}
								<div class="ab-content">
									<div class="ab-name-row">
										<span class="ab-icon">⚡</span>
										<span class="ab-name">{unit.ability.name}</span>
									</div>
									<p class="ab-desc">{unit.ability.description}</p>
									{#if mounted && unitType}
										<div class="ab-interactive-preview">
											<AbilityPreviewPanel {unitType} />
										</div>
									{/if}
								</div>
							{:else}
								<div class="ab-none">STANDARD WEAPONS PACKAGE ONLY</div>
							{/if}
						</div>
					</div>
				</div>

				<!-- Right Stage: Livery & Camouflage Wardrobe -->
				<aside class="dossier-wardrobe">
					<div class="dw-header">
						<div class="dwh-title-wrap">
							<span class="dwh-tag">// LIVERY WARDROBE</span>
							<h3 class="dwh-title">CAMOUFLAGE SCHEMES</h3>
						</div>
						<span class="dwh-count">{allAvailableSkins.length} REGISTERED</span>
					</div>

					<!-- Skins Grid -->
					<div class="wardrobe-grid">
						{#each allAvailableSkins as skin, i (skin.id ?? i)}
							<SkinCard
								{skin}
								equipped={skin.id === (equippedSkinId ?? 'default')}
								active={selectedSkinIdx === i}
								onclick={() => (selectedSkinIdx = i)}
							/>
						{/each}
					</div>

					<!-- Active Skin Dossier & Equip CTA -->
					<div class="dw-equip-box">
						<div class="dweb-top">
							<div class="dweb-name">{activeSkin?.name ?? 'Standard Issue'}</div>
							<div class="dweb-rar rar-{activeSkin?.rarity?.toLowerCase() ?? 'common'}">
								// {activeSkin?.rarity?.toUpperCase() ?? 'COMMON'} TIER
							</div>
						</div>
						<p class="dweb-desc">{activeSkin?.desc ?? 'Official combat fleet casing and markings.'}</p>

						<form method="POST" action="?/equip" use:enhance class="equip-form">
							<input type="hidden" name="unitId" value={unit.id} />
							<input type="hidden" name="skinId" value={activeSkin?.id ?? 'default'} />
							<button class="rivals-hull-cta" type="submit">
								<span>APPLY TO HULL</span>
								<span class="equip-arrow">›</span>
							</button>
						</form>
					</div>

					<!-- Tactical Presets -->
					<div class="dw-presets">
						<span class="dwp-tag">TACTICAL SQUADRON LOADOUTS</span>
						<div class="dwp-grid">
							{#each presets as preset (preset)}
								<button class="ghost-btn dwp-btn" onclick={() => console.log('preset', preset)}>
									{preset}
								</button>
							{/each}
						</div>
					</div>
				</aside>
			</div>
		</div>
	</div>
{:else}
	<div class="rivals-dossier-page">
		<PageHeader title="NOT FOUND" backHref="/client/fleet" />
		<div class="dossier-main">
			<p class="ab-none">Vessel registry not found.</p>
		</div>
	</div>
{/if}

<style>
	.rivals-dossier-page {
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
		background: linear-gradient(135deg, #0e121a 0%, #090c12 50%, #05070a 100%);
		background-image: radial-gradient(rgba(245, 158, 11, 0.08) 1.2px, transparent 1.2px);
		background-size: 16px 16px;
		clip-path: polygon(0 0, 68% 0, 56% 100%, 0 100%);
	}

	.canvas-right-emerald {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #d97706 0%, #b45309 40%, #451a03 100%);
		clip-path: polygon(68% 0, 100% 0, 100% 100%, 56% 100%);
	}

	.emerald-halftone {
		position: absolute;
		inset: 0;
		background-image: radial-gradient(rgba(245, 158, 11, 0.2) 1.5px, transparent 1.5px);
		background-size: 10px 10px;
		opacity: 0.35;
	}

	.decal-speedline-1 {
		position: absolute;
		top: 96px;
		left: 40px;
		width: 18px;
		height: 40px;
		background: rgba(245, 158, 11, 0.4);
		clip-path: polygon(0 0, 100% 50%, 0 100%);
		box-shadow: 0 0 12px rgba(245, 158, 11, 0.3);
	}

	.decal-speedline-2 {
		position: absolute;
		bottom: 112px;
		left: 24px;
		width: 22px;
		height: 44px;
		background: rgba(245, 158, 11, 0.8);
		clip-path: polygon(0 100%, 100% 0, 0 0);
		box-shadow: 0 0 16px rgba(245, 158, 11, 0.5);
	}

	.page-content-stage {
		position: relative;
		z-index: 10;
		display: flex;
		flex-direction: column;
		height: 100%;
		min-height: 0;
	}

	.dossier-layout {
		flex: 1;
		display: flex;
		overflow: hidden;
		min-height: 0;
	}

	/* ── Main Left/Center Stage ── */
	.dossier-main {
		flex: 1;
		overflow-y: auto;
		padding: 16px 24px;
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.vessel-tag-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 8px 14px;
		background: #121824;
		border: 1px solid #28364a;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
	}

	.vtb-left {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.vtb-prefix {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #64748b;
		letter-spacing: 0.08em;
	}

	.vtb-cat {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		font-style: italic;
		padding: 2px 8px;
		border: 1px solid #38bdf8;
		transform: skewX(-6deg);
	}
	.cat-sea { color: #38bdf8; border-color: #38bdf8; background: rgba(56, 189, 248, 0.12); }
	.cat-land { color: #10b981; border-color: #10b981; background: rgba(16, 185, 129, 0.12); }
	.cat-amphibious { color: var(--rivals-gold); border-color: var(--rivals-gold); background: rgba(245, 197, 24, 0.12); }

	.vtb-name {
		font-family: var(--f-hud);
		font-size: 18px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		transform: skewX(-4deg);
	}

	.vtb-right {
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #94a3b8;
		letter-spacing: 0.06em;
	}

	/* ── Drydock Viewport ── */
	.drydock-viewport {
		width: 100%;
		height: 230px;
		background:
			radial-gradient(circle at center, rgba(56, 189, 248, 0.1), transparent 70%),
			#080c14;
		border: 1px solid #28364a;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		overflow: hidden;
		clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
	}

	.vp-grid {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
		background-size: 16px 16px;
		pointer-events: none;
	}

	.vp-scan {
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			0deg,
			transparent,
			transparent 2px,
			rgba(0, 0, 0, 0.2) 2px,
			rgba(0, 0, 0, 0.2) 4px
		);
		pointer-events: none;
	}

	.vp-reticle {
		position: absolute;
		font-family: var(--f-mono);
		font-size: 11px;
		color: rgba(56, 189, 248, 0.4);
		line-height: 1;
		pointer-events: none;
	}
	.vp-reticle.tl { top: 8px; left: 10px; }
	.vp-reticle.tr { top: 8px; right: 10px; }
	.vp-reticle.bl { bottom: 8px; left: 10px; }
	.vp-reticle.br { bottom: 8px; right: 10px; }

	.vp-pedestal {
		position: absolute;
		width: 260px;
		height: 80px;
		border-radius: 50%;
		bottom: 16px;
		transform: rotateX(74deg);
		border: 1px solid rgba(245, 197, 24, 0.4);
		box-shadow: 0 0 24px rgba(245, 197, 24, 0.3);
		pointer-events: none;
	}

	.vp-model {
		position: relative;
		z-index: 5;
		filter: drop-shadow(0 0 24px rgba(56, 189, 248, 0.5));
		animation: float-slow 4s ease-in-out infinite alternate;
	}

	@keyframes float-slow {
		from { transform: translateY(-4px); }
		to { transform: translateY(4px); }
	}

	.vp-callout {
		position: absolute;
		bottom: 10px;
		left: 14px;
		display: flex;
		flex-direction: column;
		gap: 2px;
		z-index: 6;
	}

	.co-tag {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		color: #38bdf8;
		letter-spacing: 0.08em;
	}

	.co-val {
		font-family: var(--f-hud);
		font-size: 14px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		transform: skewX(-4deg);
	}

	/* ── Specs & Ability Split ── */
	.dossier-specs-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 16px;
	}

	.spec-panel {
		background: #121824;
		border: 1px solid #28364a;
		padding: 16px;
		display: flex;
		flex-direction: column;
		gap: 12px;
		clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
	}

	.sp-hdr {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-bottom: 8px;
		border-bottom: 1px solid #28364a;
	}

	.sp-tag {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 900;
		font-style: italic;
		color: var(--rivals-gold);
		letter-spacing: 0.06em;
	}

	.sp-val, .sp-type {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #94a3b8;
		letter-spacing: 0.06em;
	}

	.stats-rows {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.stat-row {
		display: grid;
		grid-template-columns: 110px 1fr 65px;
		align-items: center;
		gap: 10px;
	}

	.sr-lbl {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #64748b;
		letter-spacing: 0.06em;
	}

	.sr-bar-wrap {
		height: 6px;
		background: rgba(255, 255, 255, 0.08);
		border-radius: 1px;
		overflow: hidden;
	}

	.sr-bar {
		height: 100%;
	}

	.bg-green { background: #10b981; box-shadow: 0 0 6px rgba(16, 185, 129, 0.6); }
	.bg-cyan { background: #38bdf8; box-shadow: 0 0 6px rgba(56, 189, 248, 0.6); }
	.bg-amber { background: var(--rivals-gold); box-shadow: 0 0 6px rgba(245, 197, 24, 0.6); }
	.bg-red { background: #ef4444; box-shadow: 0 0 6px rgba(239, 68, 68, 0.6); }

	.sr-val {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 900;
		font-style: italic;
		text-align: right;
	}

	.hi-green { color: #10b981; }
	.hi-cyan { color: #38bdf8; }
	.hi-amber { color: var(--rivals-gold); }
	.hi-red { color: #ef4444; }

	/* Ability Panel */
	.ab-content {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.ab-name-row {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.ab-icon {
		font-size: 14px;
		color: var(--rivals-gold);
	}

	.ab-name {
		font-family: var(--f-hud);
		font-size: 15px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		text-transform: uppercase;
		transform: skewX(-4deg);
	}

	.ab-desc {
		font-family: var(--f-mono);
		font-size: 9.5px;
		color: #94a3b8;
		line-height: 1.4;
		margin: 0;
	}

	.ab-interactive-preview {
		margin-top: 6px;
	}

	.ab-none {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 800;
		color: #64748b;
		text-align: center;
		padding: 20px 0;
		letter-spacing: 0.06em;
	}

	/* ── Right Stage: Wardrobe Rail ── */
	.dossier-wardrobe {
		width: 320px;
		border-left: 1px solid #28364a;
		background: #121824;
		flex-shrink: 0;
		padding: 16px;
		overflow-y: auto;
		display: flex;
		flex-direction: column;
		gap: 14px;
	}

	.dw-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		padding-bottom: 8px;
		border-bottom: 1px solid #28364a;
	}

	.dwh-title-wrap {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.dwh-tag {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		color: #64748b;
		letter-spacing: 0.08em;
	}

	.dwh-title {
		font-family: var(--f-hud);
		font-size: 22px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		margin: 0;
		line-height: 1;
		transform: skewX(-6deg);
	}

	.dwh-count {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: var(--rivals-gold);
	}

	.wardrobe-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 10px;
	}

	.dw-equip-box {
		padding: 14px;
		background: #090d14;
		border: 1px solid #28364a;
		display: flex;
		flex-direction: column;
		gap: 6px;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
	}

	.dweb-top {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
	}

	.dweb-name {
		font-family: var(--f-hud);
		font-size: 16px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: #ffffff;
		transform: skewX(-4deg);
	}

	.dweb-rar {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.dweb-desc {
		font-family: var(--f-mono);
		font-size: 9px;
		color: #94a3b8;
		line-height: 1.4;
		margin: 0;
	}

	.equip-form {
		margin-top: 6px;
	}

	.rivals-hull-cta {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		padding: 12px;
		background: linear-gradient(90deg, #facc15, #ca8a04);
		color: #000000;
		font-family: var(--f-hud);
		font-size: 16px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		border: none;
		cursor: pointer;
		transform: skewX(-10deg);
		box-shadow: 0 4px 16px rgba(245, 197, 24, 0.4);
		transition: all 0.15s ease;
	}

	.rivals-hull-cta span {
		transform: skewX(10deg);
	}

	.rivals-hull-cta:hover {
		filter: brightness(1.1);
		transform: skewX(-10deg) translateY(-2px);
		box-shadow: 0 6px 22px rgba(245, 197, 24, 0.6);
	}

	.dw-presets {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding-top: 8px;
		border-top: 1px solid #28364a;
	}

	.dwp-tag {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		color: #64748b;
		letter-spacing: 0.08em;
	}

	.dwp-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 6px;
	}

	.dwp-btn {
		padding: 7px 12px;
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		font-style: italic;
		letter-spacing: 0.05em;
		text-align: left;
		background: #090d14;
		border: 1px solid #28364a;
		color: #cbd5e1;
		transform: skewX(-6deg);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.dwp-btn:hover {
		border-color: #38bdf8;
		color: #ffffff;
		background: #182232;
	}
</style>
