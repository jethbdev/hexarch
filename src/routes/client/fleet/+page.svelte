<script lang="ts">
	import { goto } from '$app/navigation';
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import FilterTabs from '$lib/components/client/FilterTabs.svelte';
	import { UNIT_SKIN_MAP } from '$lib/data/unit-skins';

	let { data }: { data: any } = $props();
	const units = $derived(data?.units ?? []);

	let activeFilter = $state<string>('all');
	let selectedUnitIndex = $state<number>(0);

	const tabs = [
		{ key: 'all', label: 'ALL UNITS' },
		{ key: 'sea', label: 'NAVAL SURFACE' },
		{ key: 'land', label: 'ARMORED LAND' },
		{ key: 'amphibious', label: 'AMPHIBIOUS' }
	];

	const filteredUnits = $derived(
		activeFilter === 'all'
			? units
			: units.filter((u: any) => u.category?.toLowerCase() === activeFilter.toLowerCase())
	);

	const selectedUnit = $derived(filteredUnits[selectedUnitIndex] ?? filteredUnits[0] ?? units[0]);
	const SkinComp = $derived(selectedUnit ? UNIT_SKIN_MAP[selectedUnit.slug] : null);
</script>

<div class="rivals-fleet-page">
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
		<PageHeader title="COMBAT ARMORY" sub="{units.length} LAND & NAVAL UNITS REGISTERED TO COMMAND" />

		<div class="filter-bar-wrap">
			<FilterTabs {tabs} active={activeFilter} onchange={(key) => { activeFilter = key; selectedUnitIndex = 0; }} />
		</div>

		<div class="fleet-main-split">
			<!-- Left Stage: Hero Spotlight -->
			{#if selectedUnit}
				<div class="hero-spotlight-card">
					<div class="spotlight-header">
						<div class="sh-left">
							<span class="sh-tag">// UNIT SPOTLIGHT</span>
							<h2 class="sh-name">{selectedUnit.name}</h2>
							<div class="sh-badges">
								<span class="sh-cat cat-{selectedUnit.category?.toLowerCase()}">{selectedUnit.category?.toUpperCase() ?? 'SEA'}</span>
								<span class="sh-role">{selectedUnit.role}</span>
							</div>
						</div>
					</div>

					<!-- 3D Pedestal Viewport -->
					<div class="spotlight-viewport">
						<div class="vp-grid"></div>
						<div class="vp-scan"></div>
						<div class="vp-pedestal">
							<div class="ped-ring r1"></div>
							<div class="ped-ring r2"></div>
						</div>

						<div class="vp-unit-model">
							{#if SkinComp}
								<SkinComp size={140} />
							{/if}
						</div>
					</div>

					<!-- Combat Specs Matrix -->
					<div class="spotlight-specs-grid">
						<div class="spec-bar-row">
							<span class="sbr-lbl">HULL INTEGRITY</span>
							<div class="sbr-track">
								<div class="sbr-fill bg-green" style="width: {Math.min(100, ((selectedUnit.hpStat ?? selectedUnit.stats?.hp ?? 100) / 200) * 100)}%;"></div>
							</div>
							<span class="sbr-val text-green">{selectedUnit.hpStat ?? selectedUnit.stats?.hp ?? 100} HP</span>
						</div>

						<div class="spec-bar-row">
							<span class="sbr-lbl">PROPULSION SPEED</span>
							<div class="sbr-track">
								<div class="sbr-fill bg-cyan" style="width: {((selectedUnit.movRange ?? selectedUnit.stats?.move ?? 2) / 6) * 100}%;"></div>
							</div>
							<span class="sbr-val text-cyan">{selectedUnit.movRange ?? selectedUnit.stats?.move ?? 2} HEX</span>
						</div>

						<div class="spec-bar-row">
							<span class="sbr-lbl">FIRING RANGE</span>
							<div class="sbr-track">
								<div class="sbr-fill bg-gold" style="width: {((selectedUnit.atkRange ?? selectedUnit.stats?.range ?? 1) / 6) * 100}%;"></div>
							</div>
							<span class="sbr-val text-gold">{selectedUnit.atkRange ?? selectedUnit.stats?.range ?? 1} HEX</span>
						</div>

						<div class="spec-bar-row">
							<span class="sbr-lbl">ARMAMENT ATK</span>
							<div class="sbr-track">
								<div class="sbr-fill bg-red" style="width: {((selectedUnit.atkStat ?? selectedUnit.stats?.atk ?? 35) / 100) * 100}%;"></div>
							</div>
							<span class="sbr-val text-red">{selectedUnit.atkStat ?? selectedUnit.stats?.atk ?? 35} ATK</span>
						</div>
					</div>

					<!-- Tactical Engagement Ability -->
					<div class="spotlight-ability-box">
						<div class="ab-title-row">
							<span class="ab-icon">⚡</span>
							<span class="ab-name">{selectedUnit.ability?.name ?? 'WEAPONS PACKAGE'}</span>
							<span class="ab-type">{selectedUnit.ability?.type ?? 'ACTIVE'}</span>
						</div>
						<p class="ab-desc">{selectedUnit.ability?.description ?? 'Standard naval artillery barrage and tactical weapons loadout.'}</p>
					</div>

					<!-- Inspect CTA Button -->
					<button class="rivals-spotlight-cta" onclick={() => goto(`/client/fleet/${selectedUnit.id}`)}>
						<span>INSPECT DRYDOCK & CAMOUFLAGE</span>
						<span class="cta-arrow">›</span>
					</button>
				</div>
			{/if}

			<!-- Right Stage: Vessel Roster Grid -->
			<div class="roster-grid-stage">
				<div class="roster-grid-header">
					<span class="rgh-tag">// FLEET REGISTRY</span>
					<span class="rgh-count">{filteredUnits.length} VESSELS IN THEATER</span>
				</div>

				<div class="roster-card-grid">
					{#each filteredUnits as unit, idx (unit.id)}
						{@const UnitSkin = UNIT_SKIN_MAP[unit.slug]}
						{@const isSelected = selectedUnit?.id === unit.id}
						{@const cat = (unit.category ?? 'SEA').toLowerCase()}
						<button
							class="roster-unit-card cat-theme-{cat}"
							class:is-active={isSelected}
							onclick={() => (selectedUnitIndex = idx)}
						>
							{#if isSelected}
								<div class="ruc-corner-ribbon">
									<span>SELECTED</span>
								</div>
							{/if}

							<!-- Top Category & Role Row -->
							<div class="ruc-top-bar">
								<span class="ruc-cat-tag cat-{cat}">{unit.category?.toUpperCase() ?? 'SEA'}</span>
								<span class="ruc-stat-badge">{unit.stats?.range ?? unit.atkRange ?? 1} RNG</span>
							</div>

							<!-- Main Hero Portrait Canvas -->
							<div class="ruc-stage">
								<div class="ruc-glow"></div>
								<div class="ruc-scanlines"></div>
								<div class="ruc-pedestal">
									<div class="ped-ellipse"></div>
								</div>
								<div class="ruc-vessel-wrap">
									{#if UnitSkin}
										<UnitSkin size={85} />
									{/if}
								</div>
							</div>

							<!-- Bottom Identity & Role Strip -->
							<div class="ruc-footer">
								<div class="ruc-title-row">
									<h4 class="ruc-name">{unit.name}</h4>
								</div>
								<div class="ruc-meta-row">
									<span class="ruc-role-pill">{unit.role}</span>
									<span class="ruc-hp-val">{unit.hpStat ?? unit.stats?.hp ?? 100} HP</span>
								</div>
							</div>

							<div class="ruc-edge-bracket bl"></div>
							<div class="ruc-edge-bracket br"></div>
						</button>
					{/each}
				</div>
			</div>
		</div>
	</div>
</div>

<style>
	.rivals-fleet-page {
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

	.filter-bar-wrap {
		display: flex;
		align-items: center;
		padding: 8px 24px;
		background: rgba(19, 23, 31, 0.92);
		border-bottom: 1px solid #28364a;
		flex-shrink: 0;
	}

	.fleet-main-split {
		flex: 1;
		display: grid;
		grid-template-columns: 420px 1fr;
		gap: 20px;
		padding: 20px 24px;
		overflow: hidden;
		min-height: 0;
	}

	/* Hero Spotlight */
	.hero-spotlight-card {
		background: rgba(18, 24, 36, 0.95);
		border: 1px solid #28364a;
		clip-path: polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px);
		box-shadow: 0 16px 40px rgba(0, 0, 0, 0.6);
		padding: 20px;
		display: flex;
		flex-direction: column;
		gap: 14px;
		overflow-y: auto;
	}

	.spotlight-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
	}

	.sh-tag {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: var(--rivals-gold);
		letter-spacing: 0.08em;
	}

	.sh-name {
		font-family: var(--f-hud);
		font-size: 32px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
		line-height: 1;
		transform: skewX(-6deg);
		margin: 2px 0 6px;
	}

	.sh-badges {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.sh-cat {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 900;
		font-style: italic;
		padding: 2px 8px;
		border: 1px solid;
		transform: skewX(-6deg);
	}
	.cat-sea { color: #38bdf8; border-color: #38bdf8; background: rgba(56, 189, 248, 0.15); }
	.cat-land { color: #34d399; border-color: #34d399; background: rgba(52, 211, 153, 0.15); }
	.cat-amphibious { color: var(--rivals-gold); border-color: var(--rivals-gold); background: rgba(245, 197, 24, 0.15); }

	.sh-role {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #94a3b8;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.spotlight-viewport {
		position: relative;
		width: 100%;
		height: 170px;
		background: radial-gradient(circle at center, rgba(56, 189, 248, 0.12), transparent 70%), #090d14;
		border: 1px solid #28364a;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
	}

	.vp-grid {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
		background-size: 16px 16px;
	}

	.vp-scan {
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.25) 2px, rgba(0, 0, 0, 0.25) 4px);
	}

	.vp-pedestal {
		position: absolute;
		bottom: 12px;
		width: 180px;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.ped-ring {
		position: absolute;
		border: 1.5px solid rgba(56, 189, 248, 0.5);
		border-radius: 50%;
		transform: rotateX(70deg);
	}
	.ped-ring.r1 { width: 160px; height: 160px; box-shadow: 0 0 14px rgba(56, 189, 248, 0.4); }
	.ped-ring.r2 { width: 100px; height: 100px; border-color: rgba(245, 197, 24, 0.6); }

	.vp-unit-model {
		position: relative;
		z-index: 5;
		filter: drop-shadow(0 0 16px rgba(56, 189, 248, 0.4));
	}

	/* Specs Grid */
	.spotlight-specs-grid {
		display: flex;
		flex-direction: column;
		gap: 6px;
		background: #0b0f17;
		padding: 10px 12px;
		border: 1px solid #232f42;
	}

	.spec-bar-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 10px;
	}

	.sbr-lbl {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 800;
		color: #94a3b8;
		letter-spacing: 0.05em;
		width: 110px;
	}

	.sbr-track {
		flex: 1;
		height: 5px;
		background: rgba(255, 255, 255, 0.08);
		overflow: hidden;
	}

	.sbr-fill {
		height: 100%;
		transition: width 0.3s ease;
	}
	.bg-green { background: #10b981; }
	.bg-cyan { background: #38bdf8; }
	.bg-gold { background: var(--rivals-gold); }
	.bg-red { background: #ef4444; }

	.sbr-val {
		font-family: var(--f-hud);
		font-size: 12px;
		font-weight: 900;
		font-style: italic;
		width: 55px;
		text-align: right;
	}
	.text-green { color: #10b981; }
	.text-cyan { color: #38bdf8; }
	.text-gold { color: var(--rivals-gold); }
	.text-red { color: #ef4444; }

	/* Ability Box */
	.spotlight-ability-box {
		background: #0b0f17;
		border: 1px solid #232f42;
		padding: 10px 12px;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.ab-title-row {
		display: flex;
		align-items: center;
		gap: 6px;
	}

	.ab-icon { color: var(--rivals-gold); font-size: 12px; }

	.ab-name {
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
		flex: 1;
		letter-spacing: 0.04em;
	}

	.ab-type {
		font-family: var(--f-hud);
		font-size: 9px;
		font-weight: 800;
		color: #38bdf8;
		border: 1px solid rgba(56, 189, 248, 0.4);
		padding: 1px 6px;
		background: rgba(56, 189, 248, 0.1);
	}

	.ab-desc {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 700;
		color: #94a3b8;
		line-height: 1.35;
		margin: 0;
	}

	.rivals-spotlight-cta {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		padding: 12px;
		background: linear-gradient(90deg, #facc15, #ca8a04);
		border: none;
		color: #000000;
		font-family: var(--f-hud);
		font-size: 15px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		cursor: pointer;
		transform: skewX(-10deg);
		box-shadow: 0 4px 18px rgba(245, 197, 24, 0.4);
		transition: all 0.15s ease;
		margin-top: auto;
	}

	.rivals-spotlight-cta span { transform: skewX(10deg); }
	.rivals-spotlight-cta .cta-arrow { font-size: 18px; }

	.rivals-spotlight-cta:hover {
		filter: brightness(1.1);
		transform: skewX(-10deg) translateY(-2px);
		box-shadow: 0 8px 24px rgba(245, 197, 24, 0.6);
	}

	/* Right Stage: Roster Cards */
	.roster-grid-stage {
		display: flex;
		flex-direction: column;
		gap: 12px;
		overflow-y: auto;
		min-height: 0;
	}

	.roster-grid-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-bottom: 6px;
		border-bottom: 1px solid #28364a;
	}

	.rgh-tag {
		font-family: var(--f-hud);
		font-size: 13px;
		font-weight: 900;
		font-style: italic;
		color: #ffffff;
		letter-spacing: 0.06em;
	}

	.rgh-count {
		font-family: var(--f-hud);
		font-size: 11px;
		font-weight: 800;
		color: #38bdf8;
		letter-spacing: 0.06em;
	}

	.roster-card-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
		gap: 16px;
	}

	/* ════ NEW MARVEL RIVALS HERO SELECTION CARD ════ */
	.roster-unit-card {
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		min-height: 215px;
		background: #111722;
		border: 1px solid #243247;
		padding: 10px;
		cursor: pointer;
		text-align: left;
		transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
		clip-path: polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px);
		overflow: hidden;
		user-select: none;
	}

	.roster-unit-card:hover {
		border-color: #38bdf8;
		transform: translateY(-4px);
		box-shadow: 0 14px 32px rgba(0, 0, 0, 0.7), 0 0 20px rgba(56, 189, 248, 0.35);
		background: #151e2c;
	}

	.roster-unit-card.is-active {
		border: 2px solid var(--rivals-gold);
		background: linear-gradient(180deg, #182335 0%, #101622 100%);
		box-shadow: 0 14px 36px rgba(0, 0, 0, 0.8), 0 0 24px rgba(245, 197, 24, 0.45);
	}

	/* Active Gold Corner Ribbon */
	.ruc-corner-ribbon {
		position: absolute;
		top: 0;
		right: 0;
		background: linear-gradient(90deg, #facc15, #ca8a04);
		color: #000000;
		font-family: var(--f-hud);
		font-size: 9.5px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.08em;
		padding: 2px 10px;
		z-index: 20;
		clip-path: polygon(8px 0, 100% 0, 100% 100%, 0 100%);
		box-shadow: 0 0 10px rgba(245, 197, 24, 0.6);
	}

	.ruc-top-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		z-index: 10;
		position: relative;
	}

	.ruc-cat-tag {
		font-family: var(--f-hud);
		font-size: 9px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.06em;
		padding: 2px 6px;
		border: 1px solid;
		transform: skewX(-6deg);
	}

	.ruc-stat-badge {
		font-family: var(--f-hud);
		font-size: 9.5px;
		font-weight: 800;
		color: #94a3b8;
		background: rgba(0, 0, 0, 0.4);
		border: 1px solid #28364a;
		padding: 1px 6px;
		transform: skewX(-6deg);
	}

	/* Center Canvas Stage */
	.ruc-stage {
		position: relative;
		flex: 1;
		min-height: 105px;
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 6px 0;
		overflow: hidden;
	}

	.ruc-glow {
		position: absolute;
		inset: 0;
		background: radial-gradient(circle at center, rgba(56, 189, 248, 0.15), transparent 70%);
		opacity: 0.6;
		transition: opacity 0.2s ease;
	}

	.roster-unit-card.is-active .ruc-glow {
		background: radial-gradient(circle at center, rgba(245, 197, 24, 0.22), transparent 70%);
		opacity: 1;
	}

	.ruc-scanlines {
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.2) 2px, rgba(0, 0, 0, 0.2) 4px);
		pointer-events: none;
	}

	.ruc-pedestal {
		position: absolute;
		bottom: 8px;
		width: 120px;
		height: 24px;
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;
	}

	.ped-ellipse {
		width: 110px;
		height: 24px;
		border-radius: 50%;
		border: 1px solid rgba(56, 189, 248, 0.35);
		box-shadow: 0 0 12px rgba(56, 189, 248, 0.25);
		transform: rotateX(70deg);
	}

	.roster-unit-card.is-active .ped-ellipse {
		border-color: rgba(245, 197, 24, 0.6);
		box-shadow: 0 0 16px rgba(245, 197, 24, 0.4);
	}

	.ruc-vessel-wrap {
		position: relative;
		z-index: 10;
		filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.7));
		transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.roster-unit-card:hover .ruc-vessel-wrap {
		transform: scale(1.14) translateY(-3px);
		filter: drop-shadow(0 12px 24px rgba(0, 0, 0, 0.9)) drop-shadow(0 0 14px rgba(56, 189, 248, 0.5));
	}

	.roster-unit-card.is-active .ruc-vessel-wrap {
		filter: drop-shadow(0 12px 24px rgba(0, 0, 0, 0.9)) drop-shadow(0 0 16px rgba(245, 197, 24, 0.6));
	}

	/* Footer Info Strip */
	.ruc-footer {
		position: relative;
		z-index: 10;
		padding-top: 6px;
		border-top: 1px solid #243247;
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.roster-unit-card.is-active .ruc-footer {
		border-top-color: rgba(245, 197, 24, 0.4);
	}

	.ruc-title-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.ruc-name {
		font-family: var(--f-hud);
		font-size: 17px;
		font-weight: 900;
		font-style: italic;
		letter-spacing: 0.04em;
		color: #ffffff;
		line-height: 1;
		transform: skewX(-4deg);
		margin: 0;
		text-transform: uppercase;
	}

	.roster-unit-card.is-active .ruc-name {
		color: var(--rivals-gold);
		text-shadow: 0 0 10px rgba(245, 197, 24, 0.4);
	}

	.ruc-meta-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.ruc-role-pill {
		font-family: var(--f-hud);
		font-size: 9.5px;
		font-weight: 800;
		color: #94a3b8;
		letter-spacing: 0.05em;
		text-transform: uppercase;
	}

	.ruc-hp-val {
		font-family: var(--f-hud);
		font-size: 10px;
		font-weight: 900;
		font-style: italic;
		color: #10b981;
	}

	.ruc-edge-bracket {
		position: absolute;
		width: 6px;
		height: 6px;
		border-color: #3b4d66;
		pointer-events: none;
	}
	.ruc-edge-bracket.bl { bottom: 4px; left: 4px; border-bottom: 2px solid; border-left: 2px solid; }
	.ruc-edge-bracket.br { bottom: 4px; right: 4px; border-bottom: 2px solid; border-right: 2px solid; }
</style>



