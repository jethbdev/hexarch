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
	<div class="unit-dossier-page">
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
					<div class="spec-panel combat-stats-panel panel clip-sm">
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
					<div class="spec-panel ability-spec-panel panel clip-sm">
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
								{#if mounted}
									<div class="ab-interactive-preview">
										<AbilityPreviewPanel ability={unit.ability} unitSlug={unit.slug} />
									</div>
								{/if}
							</div>
						{:else}
							<div class="ab-none">STANDARD WEAPONS PACKAGE ONLY</div>
						{/if}
					</div>
				</div>
			</div>

			<!-- Right Stage: Livery & Camouflage Wardrobe (Valorant Style) -->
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
				<div class="dw-equip-box panel clip-sm accent-cyan">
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
						<button class="cta-btn equip-btn" type="submit">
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
{:else}
	<div class="unit-dossier-page">
		<PageHeader title="NOT FOUND" backHref="/client/fleet" />
		<div class="dossier-main">
			<p class="ab-none">Vessel registry not found.</p>
		</div>
	</div>
{/if}

<style>
	.unit-dossier-page {
		display: flex;
		flex-direction: column;
		height: 100%;
		overflow: hidden;
		background: var(--bg);
	}

	.dossier-layout {
		flex: 1;
		display: flex;
		overflow: hidden;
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
		background: var(--panel-2);
		border: 1px solid var(--line);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.vtb-left {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.vtb-prefix {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.vtb-cat {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		padding: 2px 6px;
		border: 1px solid;
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}
	.cat-sea { color: var(--cyan); border-color: var(--cyan); background: rgba(62, 230, 255, 0.1); }
	.cat-land { color: var(--green); border-color: var(--green); background: rgba(62, 255, 163, 0.1); }
	.cat-amphibious { color: var(--amber); border-color: var(--amber); background: rgba(255, 176, 32, 0.1); }

	.vtb-name {
		font-family: var(--f-display);
		font-size: 16px;
		letter-spacing: 1px;
		color: var(--ink);
	}

	.vtb-right {
		display: flex;
		align-items: center;
		gap: 8px;
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	/* ── Drydock Viewport ── */
	.drydock-viewport {
		width: 100%;
		height: 220px;
		background:
			radial-gradient(circle at center, rgba(62, 230, 255, 0.08), transparent 70%),
			#05080b;
		border: 1px solid var(--line);
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		overflow: hidden;
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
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
		color: rgba(62, 230, 255, 0.35);
		line-height: 1;
		pointer-events: none;
	}
	.vp-reticle.tl { top: 8px; left: 10px; }
	.vp-reticle.tr { top: 8px; right: 10px; }
	.vp-reticle.bl { bottom: 8px; left: 10px; }
	.vp-reticle.br { bottom: 8px; right: 10px; }

	.vp-pedestal {
		position: absolute;
		width: 240px;
		height: 80px;
		border-radius: 50%;
		bottom: 16px;
		transform: rotateX(74deg);
		border: 1px solid rgba(62, 230, 255, 0.35);
		box-shadow: 0 0 24px rgba(62, 230, 255, 0.25);
		pointer-events: none;
	}

	.vp-model {
		position: relative;
		z-index: 5;
		filter: drop-shadow(0 0 24px rgba(62, 230, 255, 0.4));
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
		font-family: var(--f-mono);
		font-size: 7px;
		color: var(--cyan);
		letter-spacing: 1px;
		font-weight: 700;
	}

	.co-val {
		font-family: var(--f-head);
		font-size: 12px;
		font-weight: 700;
		color: var(--ink);
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}

	/* ── Specs & Ability Split ── */
	.dossier-specs-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 16px;
	}

	.spec-panel {
		background: var(--panel);
		border: 1px solid var(--line);
		padding: 14px;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.sp-hdr {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-bottom: 6px;
		border-bottom: 1px solid var(--line);
	}

	.sp-tag {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		color: var(--cyan);
		letter-spacing: 1px;
	}

	.sp-val, .sp-type {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
	}

	.stats-rows {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.stat-row {
		display: grid;
		grid-template-columns: 100px 1fr 60px;
		align-items: center;
		gap: 10px;
	}

	.sr-lbl {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
	}

	.sr-bar-wrap {
		height: 4px;
		background: rgba(255, 255, 255, 0.08);
		border-radius: 1px;
		overflow: hidden;
	}

	.sr-bar {
		height: 100%;
	}

	.bg-green { background: var(--green); box-shadow: 0 0 6px var(--green); }
	.bg-cyan { background: var(--cyan); box-shadow: 0 0 6px var(--cyan); }
	.bg-amber { background: var(--amber); box-shadow: 0 0 6px var(--amber); }
	.bg-red { background: var(--red); box-shadow: 0 0 6px var(--red); }

	.sr-val {
		font-family: var(--f-mono);
		font-size: 9px;
		font-weight: 700;
		text-align: right;
	}

	.hi-green { color: var(--green); }
	.hi-cyan { color: var(--cyan); }
	.hi-amber { color: var(--amber); }
	.hi-red { color: var(--red); }

	/* Ability Panel */
	.ab-content {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.ab-name-row {
		display: flex;
		align-items: center;
		gap: 6px;
	}

	.ab-icon {
		font-size: 11px;
		color: var(--cyan);
	}

	.ab-name {
		font-family: var(--f-head);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.5px;
		color: var(--ink);
		text-transform: uppercase;
	}

	.ab-desc {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		line-height: 1.4;
		margin: 0;
	}

	.ab-interactive-preview {
		margin-top: 6px;
	}

	.ab-none {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-faint);
		text-align: center;
		padding: 20px 0;
	}

	/* ── Right Stage: Wardrobe Rail ── */
	.dossier-wardrobe {
		width: 320px;
		border-left: 1px solid var(--line);
		background: var(--panel);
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
		border-bottom: 1px solid var(--line);
	}

	.dwh-title-wrap {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.dwh-tag {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		color: var(--cyan);
		letter-spacing: 1px;
	}

	.dwh-title {
		font-family: var(--f-display);
		font-size: 20px;
		letter-spacing: 1.5px;
		color: var(--ink);
		margin: 0;
		line-height: 1;
	}

	.dwh-count {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.wardrobe-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 10px;
	}

	.dw-equip-box {
		padding: 12px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.dweb-top {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
	}

	.dweb-name {
		font-family: var(--f-head);
		font-size: 13px;
		font-weight: 700;
		letter-spacing: 0.5px;
		text-transform: uppercase;
		color: var(--ink);
	}

	.dweb-rar {
		font-family: var(--f-mono);
		font-size: 7.5px;
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}

	.dweb-desc {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		line-height: 1.35;
		margin: 0;
	}

	.equip-form {
		margin-top: 4px;
	}

	.equip-btn {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		padding: 10px;
		font-size: 13px;
		letter-spacing: 1.5px;
	}

	.dw-presets {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding-top: 8px;
		border-top: 1px solid var(--line);
	}

	.dwp-tag {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.dwp-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 4px;
	}

	.dwp-btn {
		padding: 6px 10px;
		font-size: 8.5px;
		letter-spacing: 0.5px;
		text-align: left;
	}
</style>
