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

<div class="cust-page">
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
				<button class="cta-btn equip-btn" type="submit">
					<span>APPLY TO HULL</span>
					<span class="equip-arrow">›</span>
				</button>
			</form>

			<div class="preset-section">
				<div class="preset-title">TACTICAL SQUADRON PRESETS</div>
				<div class="preset-grid">
					{#each presets as preset (preset)}
						<button class="ghost-btn preset-btn" onclick={() => console.log('preset', preset)}>
							{preset}
						</button>
					{/each}
				</div>
			</div>
		</aside>
	</div>
</div>

<style>
	.cust-page {
		display: flex;
		flex-direction: column;
		height: 100%;
		overflow: hidden;
		background: var(--bg);
	}

	.cust-layout {
		flex: 1;
		display: flex;
		overflow: hidden;
		height: 100%;
	}

	/* ── Sidebar ── */
	.cust-sidebar {
		width: 220px;
		border-right: 1px solid var(--line);
		background: var(--panel);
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
		border-bottom: 1px solid var(--line);
		background: var(--panel-2);
	}

	.csb-sec-title {
		font-family: var(--f-mono);
		font-size: 8px;
		font-weight: 700;
		letter-spacing: 1px;
		color: var(--ink-dim);
	}

	.csb-count {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--cyan);
		font-weight: 700;
	}

	.csb-list {
		flex: 1;
		overflow-y: auto;
		padding: 6px;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.csb-it {
		display: flex;
		align-items: center;
		gap: 10px;
		padding: 8px 10px;
		cursor: pointer;
		transition: all 0.15s;
		background: transparent;
		border: 1px solid transparent;
		color: var(--ink-dim);
		width: 100%;
		text-align: left;
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
	}

	.csb-it:hover {
		background: var(--panel-2);
		color: var(--ink);
	}

	.csb-it.on {
		background: rgba(62, 230, 255, 0.1);
		border-color: var(--cyan);
		color: var(--cyan);
		box-shadow: 0 0 12px rgba(62, 230, 255, 0.2);
	}

	.csb-ico {
		width: 26px;
		height: 26px;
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
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.5px;
		text-transform: uppercase;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.csb-role {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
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
		border-bottom: 1px solid var(--line);
	}

	.msh-title-wrap {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.msh-tag {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--cyan);
		letter-spacing: 1.5px;
		font-weight: 700;
	}

	.msh-title {
		font-family: var(--f-display);
		font-size: 24px;
		letter-spacing: 1.5px;
		color: var(--ink);
		margin: 0;
		line-height: 1;
	}

	.msh-count {
		font-family: var(--f-mono);
		font-size: 8.5px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.skin-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
		gap: 14px;
	}

	/* ── Detail Panel ── */
	.cust-detail {
		width: 280px;
		border-left: 1px solid var(--line);
		background: var(--panel);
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
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--cyan);
		letter-spacing: 1px;
		font-weight: 700;
	}

	.det-uname {
		font-family: var(--f-display);
		font-size: 24px;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		color: var(--ink);
		line-height: 1;
	}

	.det-role-tag {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.det-prev {
		background:
			radial-gradient(circle at center, rgba(62, 230, 255, 0.08), transparent 70%),
			#05080b;
		border: 1px solid var(--line);
		height: 160px;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		overflow: hidden;
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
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
		width: 180px;
		height: 60px;
		border-radius: 50%;
		bottom: 12px;
		transform: rotateX(74deg);
		border: 1px solid rgba(62, 230, 255, 0.3);
		box-shadow: 0 0 20px rgba(62, 230, 255, 0.2);
		pointer-events: none;
	}

	.prev-unit-wrap {
		position: relative;
		z-index: 5;
		filter: drop-shadow(0 0 20px rgba(62, 230, 255, 0.4));
	}

	.det-meta-box {
		padding: 8px 12px;
		background: var(--panel-2);
		border: 1px solid var(--line);
		clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px);
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.det-skin-name {
		font-family: var(--f-head);
		font-size: 14px;
		font-weight: 700;
		letter-spacing: 0.5px;
		text-transform: uppercase;
		color: var(--ink);
	}

	.det-rar {
		display: flex;
		align-items: center;
		gap: 6px;
		font-family: var(--f-mono);
		font-size: 8px;
		letter-spacing: 1px;
		text-transform: uppercase;
	}

	.rar-dot {
		width: 5px;
		height: 5px;
		border-radius: 50%;
	}

	.rar-common .rar-dot { background: var(--ink-dim); }
	.rar-rare .rar-dot { background: var(--cyan); box-shadow: 0 0 6px var(--cyan); }
	.rar-epic .rar-dot { background: var(--purple); box-shadow: 0 0 6px var(--purple); }
	.rar-legendary .rar-dot { background: var(--amber); box-shadow: 0 0 6px var(--amber); }

	.equip-form {
		width: 100%;
	}

	.equip-btn {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		padding: 12px;
		font-size: 14px;
		letter-spacing: 1.5px;
		cursor: pointer;
	}

	.preset-section {
		display: flex;
		flex-direction: column;
		gap: 6px;
		margin-top: 4px;
		padding-top: 10px;
		border-top: 1px solid var(--line);
	}

	.preset-title {
		font-family: var(--f-mono);
		font-size: 8px;
		color: var(--ink-dim);
		letter-spacing: 1px;
	}

	.preset-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 4px;
	}

	.preset-btn {
		padding: 6px 10px;
		font-size: 9px;
		letter-spacing: 1px;
		text-align: left;
	}
</style>


