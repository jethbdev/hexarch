<script lang="ts">
	import { enhance } from '$app/forms';
	import { UNIT_SKIN_MAP } from '$lib/data/unit-skins';
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import SkinCard from '$lib/components/client/SkinCard.svelte';
	import StatusDot from '$lib/components/primitives/StatusDot.svelte';

	let { data }: { data: any } = $props();
	const units = $derived(data?.units ?? []);
	const allSkins = $derived(data?.skins ?? []);

	// Group skins by unitId
	const skinsByUnit = $derived(() => {
		const map: Record<string, any[]> = {};
		for (const s of allSkins) {
			(map[s.unitId] ??= []).push(s);
		}
		return map;
	});

	const unitsWithSkins = $derived(units.filter((u: any) => skinsByUnit()[u.id]?.length > 0));
	const defaultUnitId = $derived(unitsWithSkins[0]?.id ?? '');
	let activeUnitId = $state<string>('');
	const effectiveUnitId = $derived(activeUnitId || defaultUnitId);

	const activeUnit = $derived(
		units.find((u: any) => u.id === effectiveUnitId) ?? unitsWithSkins[0]
	);
	const activeSkins = $derived(skinsByUnit()[effectiveUnitId] ?? []);

	let activeSkinIdx = $state<number>(0);
	const activeSkin = $derived(activeSkins[activeSkinIdx] ?? activeSkins[0]);

	function selectUnit(id: string) {
		activeUnitId = id;
		activeSkinIdx = 0;
	}

	function selectSkin(idx: number) {
		activeSkinIdx = idx;
	}

	const presets = ['ALPHA FLEET', 'BRAVO SECTOR', 'DELTA TACTICAL', 'OMEGA BLACK OPS'];
	const unitCount = $derived(unitsWithSkins.length);
	const ActiveUnitSkin = $derived(activeUnit?.slug ? UNIT_SKIN_MAP[activeUnit.slug] : null);
</script>

<div class="rivals-cust-page">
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
		<PageHeader title="DRYDOCK // LIVERY & CASINGS" sub="{unitCount} COMBAT HULLS REGISTERED" />

		<div class="cust-layout">
			<!-- Left Rail: Hull Selector -->
			<aside class="cust-sidebar">
				<div class="csb-header">
					<span class="csb-sec-title">FLEET VESSELS</span>
					<span class="csb-count">{unitCount}</span>
				</div>
				<div class="csb-list">
					{#each unitsWithSkins as unit (unit.id)}
						{@const IconComp = UNIT_SKIN_MAP[unit.slug]}
						<button
							class="csb-it"
							class:on={effectiveUnitId === unit.id}
							onclick={() => selectUnit(unit.id)}
						>
							<span class="csb-ico">
								{#if IconComp}
									<IconComp size={22} />
								{/if}
							</span>
							<div class="csb-it-text">
								<span class="csb-lbl">{unit.name}</span>
								<span class="csb-role">{unit.role}</span>
							</div>
						</button>
					{/each}
				</div>
			</aside>

			<!-- Center Grid: Pattern Matrix -->
			<section class="cust-main">
				<div class="main-sec-header">
					<div class="msh-title-wrap">
						<span class="msh-tag">// PATTERN CATALOG</span>
						<h2 class="msh-title">{activeUnit?.name?.toUpperCase() ?? 'VESSEL'} CAMOUFLAGE</h2>
					</div>
					<span class="msh-count">{activeSkins.length} SCHEMES</span>
				</div>

				<div class="skin-grid">
					{#each activeSkins as skin, i (i)}
						<SkinCard
							{skin}
							equipped={i === 0}
							active={activeSkinIdx === i}
							onclick={() => selectSkin(i)}
						/>
					{/each}
				</div>
			</section>

			<!-- Right Detail: Drydock Viewport -->
			<aside class="cust-detail">
				<div class="det-header">
					<span class="det-sec-tag">// DRYDOCK TELEMETRY</span>
					<div class="det-uname">{activeUnit?.name?.toUpperCase() ?? ''}</div>
					<div class="det-role-tag">{activeUnit?.role?.toUpperCase() ?? ''}</div>
				</div>

				<!-- Illuminated Radar Pedestal Viewport -->
				<div class="det-prev">
					<div class="prev-grid-bg"></div>
					<div class="prev-pedestal">
						<div class="ped-ring r1"></div>
						<div class="ped-ring r2"></div>
					</div>
					<div class="prev-unit-wrap">
						{#if ActiveUnitSkin}
							<ActiveUnitSkin size={120} />
						{/if}
					</div>
				</div>

				<!-- Pattern Info & CTA -->
				<div class="det-meta-box">
					<div class="det-skin-name">{activeSkin?.name ?? 'Standard Issue'}</div>
					<div class="det-rar rar-{activeSkin?.rarity?.toLowerCase() ?? 'common'}">
						<span class="rar-dot"></span>
						{activeSkin?.rarity?.toUpperCase() ?? 'COMMON'} TIER
					</div>
				</div>

				<form method="POST" action="?/equip" use:enhance class="equip-form">
					<input type="hidden" name="unitId" value={activeUnit?.id ?? ''} />
					<input type="hidden" name="skinId" value={activeSkin?.id ?? ''} />
					<button class="rivals-equip-cta" type="submit">
						<span>APPLY TO HULL</span>
						<span class="equip-arrow">›</span>
					</button>
				</form>

				<div class="preset-section">
					<div class="preset-title">TACTICAL SQUADRON PRESETS</div>
					<div class="preset-grid">
						{#each presets as preset (preset)}
							<button class="preset-btn" onclick={() => console.log('preset', preset)}>
								{preset}
							</button>
						{/each}
					</div>
				</div>
			</aside>
		</div>
	</div>
</div>

<style>
	.rivals-cust-page {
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
		background: linear-gradient(135deg, #d4e4f0 0%, #e2edf5 50%, #c8dceb 100%);
		background-image: radial-gradient(rgba(0, 0, 0, 0.15) 1.2px, transparent 1.2px);
		background-size: 8px 8px;
		clip-path: polygon(0 0, 68% 0, 56% 100%, 0 100%);
	}

	.canvas-right-emerald {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, #38a169 0%, #2f855a 50%, #1e5a3c 100%);
		clip-path: polygon(68% 0, 100% 0, 100% 100%, 56% 100%);
	}

	.emerald-halftone {
		position: absolute;
		inset: 0;
		background-image: radial-gradient(rgba(0, 0, 0, 0.18) 1.5px, transparent 1.5px);
		background-size: 8px 8px;
		opacity: 0.25;
	}

	.decal-speedline-1 {
		position: absolute;
		top: 96px;
		left: 40px;
		width: 16px;
		height: 32px;
		background: rgba(15, 23, 42, 0.12);
		clip-path: polygon(0 0, 100% 50%, 0 100%);
	}

	.decal-speedline-2 {
		position: absolute;
		bottom: 112px;
		left: 24px;
		width: 20px;
		height: 40px;
		background: rgba(56, 189, 248, 0.8);
		clip-path: polygon(0 100%, 100% 0, 0 0);
	}

	.page-content-stage {
		position: relative;
		z-index: 10;
		display: flex;
		flex-direction: column;
		height: 100%;
		min-height: 0;
	}

	.cust-layout {
		flex: 1;
		display: flex;
		overflow: hidden;
		height: 100%;
	}

	/* ── Sidebar ── */
	.cust-sidebar {
		width: 230px;
		border-right: 1px solid #28364a;
		background: #121824;
		flex-shrink: 0;
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}

	.csb-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 10px 14px;
		border-bottom: 1px solid #28364a;
		background: #0d121c;
	}

	.csb-sec-title {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		letter-spacing: 0.08em;
		color: #94a3b8;
	}

	.csb-count {
		font-family: var(--f-hud);
		font-size: 11px;
		color: var(--rivals-gold);
		font-weight: 900;
	}

	.csb-list {
		flex: 1;
		overflow-y: auto;
		padding: 8px;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.csb-it {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 8px 12px;
		cursor: pointer;
		transition: all 0.15s;
		background: transparent;
		border: 1px solid transparent;
		color: #94a3b8;
		width: 100%;
		text-align: left;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
		transform: skewX(-6deg);
	}

	.csb-it span, .csb-it div {
		transform: skewX(6deg);
	}

	.csb-it:hover {
		background: #182232;
		color: #ffffff;
		border-color: #28364a;
	}

	.csb-it.on {
		background: rgba(245, 197, 24, 0.15);
		border-left: 3px solid var(--rivals-gold);
		border-color: var(--rivals-gold);
		color: var(--rivals-gold);
		box-shadow: 0 0 12px rgba(245, 197, 24, 0.3);
	}

	.csb-ico {
		width: 28px;
		height: 28px;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.csb-it-text {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.csb-lbl {
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.csb-role {
		font-family: var(--f-hud);
		font-size: 9px;
		font-weight: 800;
		color: #64748b;
		letter-spacing: 0.06em;
	}

	/* ── Main Catalog Grid ── */
	.cust-main {
		flex: 1;
		overflow-y: auto;
		padding: 18px 24px;
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.main-sec-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		padding-bottom: 8px;
		border-bottom: 1px solid #28364a;
	}

	.msh-title-wrap {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.msh-tag {
		font-family: var(--f-hud);
		font-size: 10px;
		color: #64748b;
		letter-spacing: 0.08em;
		font-weight: 800;
	}

	.msh-title {
		font-family: var(--f-hud);
		font-size: 28px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.05em;
		color: #ffffff;
		margin: 0;
		line-height: 1;
		transform: skewX(-6deg);
	}

	.msh-count {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: var(--rivals-gold);
	}

	.skin-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
		gap: 14px;
	}

	/* ── Detail Panel ── */
	.cust-detail {
		width: 290px;
		border-left: 1px solid #28364a;
		background: #121824;
		flex-shrink: 0;
		padding: 16px;
		overflow-y: auto;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.det-header {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.det-sec-tag {
		font-family: var(--f-hud);
		font-size: 10px;
		color: #64748b;
		letter-spacing: 0.08em;
		font-weight: 800;
	}

	.det-uname {
		font-family: var(--f-hud);
		font-size: 24px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: #ffffff;
		line-height: 1;
		transform: skewX(-4deg);
	}

	.det-role-tag {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #38bdf8;
		letter-spacing: 0.06em;
	}

	.det-prev {
		background:
			radial-gradient(circle at center, rgba(56, 189, 248, 0.1), transparent 70%),
			#080c14;
		border: 1px solid #28364a;
		height: 170px;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		overflow: hidden;
		clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
	}

	.prev-grid-bg {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
		background-size: 16px 16px;
		pointer-events: none;
	}

	.prev-pedestal {
		position: absolute;
		width: 200px;
		height: 60px;
		border-radius: 50%;
		bottom: 12px;
		transform: rotateX(74deg);
		border: 1px solid rgba(245, 197, 24, 0.4);
		box-shadow: 0 0 20px rgba(245, 197, 24, 0.3);
		pointer-events: none;
	}

	.prev-unit-wrap {
		position: relative;
		z-index: 5;
		filter: drop-shadow(0 0 20px rgba(56, 189, 248, 0.5));
	}

	.det-meta-box {
		padding: 10px 14px;
		background: #090d14;
		border: 1px solid #28364a;
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.det-skin-name {
		font-family: var(--f-hud);
		font-size: 16px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: #ffffff;
		transform: skewX(-4deg);
	}

	.det-rar {
		display: flex;
		align-items: center;
		gap: 6px;
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.rar-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
	}

	.rar-common .rar-dot { background: #94a3b8; }
	.rar-rare .rar-dot { background: #38bdf8; box-shadow: 0 0 6px #38bdf8; }
	.rar-epic .rar-dot { background: #c084fc; box-shadow: 0 0 6px #c084fc; }
	.rar-legendary .rar-dot { background: var(--rivals-gold); box-shadow: 0 0 6px var(--rivals-gold); }

	.rivals-equip-cta {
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

	.rivals-equip-cta:hover {
		filter: brightness(1.1);
		transform: skewX(-10deg) translateY(-2px);
		box-shadow: 0 6px 20px rgba(245, 197, 24, 0.6);
	}

	.rivals-equip-cta span {
		transform: skewX(10deg);
	}

	.preset-section {
		display: flex;
		flex-direction: column;
		gap: 6px;
		margin-top: 4px;
		padding-top: 10px;
		border-top: 1px solid #28364a;
	}

	.preset-title {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 900;
		color: #94a3b8;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.preset-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 6px;
	}

	.preset-btn {
		padding: 8px 12px;
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
		text-align: left;
		background: #141c28;
		border: 1px solid #28364a;
		color: #e2e8f0;
		cursor: pointer;
		transform: skewX(-8deg);
		transition: all 0.15s ease;
	}

	.preset-btn:hover {
		border-color: #38bdf8;
		background: #1d273a;
		color: #ffffff;
	}
</style>


