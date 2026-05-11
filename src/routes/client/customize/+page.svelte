<script lang="ts">
	import { enhance } from '$app/forms';
	import { UNIT_SKIN_MAP } from '$lib/data/unit-skins';
	import { Button } from '$lib/components/primitives';
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import SkinCard from '$lib/components/client/SkinCard.svelte';

	let { data }: { data: any } = $props();
	const units = $derived(data?.units ?? []);
	const allSkins = $derived(data?.skins ?? []);
	const ownedIds = $derived(new Set((data?.owned ?? []).map((o: any) => o.skinId)));
	const equippedMap = $derived(
		Object.fromEntries((data?.equipped ?? []).map((e: any) => [e.unitId, e.skinId]))
	);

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
	/** User’s unit tab; empty string means “show default unit” so SSR matches client. */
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

	const presets = ['ALPHA', 'BRAVO', 'DELTA', 'OMEGA'];
	const unitCount = $derived(unitsWithSkins.length);
</script>

<div class="cust-page">
	<PageHeader title="CUSTOMIZE" sub="{unitCount} UNITS AVAILABLE" />
	<div class="cust-layout">
		<aside class="cust-sidebar">
			{#each unitsWithSkins as unit (unit.id)}
				<button
					class="csb-it"
					class:on={effectiveUnitId === unit.id}
					onclick={() => selectUnit(unit.id)}
				>
					<span class="csb-ico">
						{#if UNIT_SKIN_MAP[unit.slug]}
							<svelte:component this={UNIT_SKIN_MAP[unit.slug]} size={22} />
						{/if}
					</span>
					<span class="csb-lbl">{unit.name}</span>
				</button>
			{/each}
		</aside>

		<section class="cust-main">
			<div class="slabel">{activeUnit.name.toUpperCase()} SKINS</div>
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

		<aside class="cust-detail">
			<div class="det-uname">{activeUnit.name.toUpperCase()}</div>

			<div class="det-prev">
				{#if UNIT_SKIN_MAP[activeUnit?.slug]}
					<svelte:component this={UNIT_SKIN_MAP[activeUnit?.slug]} size={100} />
				{/if}
			</div>

			<div class="det-skin-name">{activeSkin?.name ?? 'Default'}</div>
			<div class="det-rar rar-{activeSkin?.rarity ?? 'common'}">
				{activeSkin?.rarity?.toUpperCase() ?? 'COMMON'}
			</div>

			<form method="POST" action="?/equip" use:enhance>
				<input type="hidden" name="unitId" value={activeUnit?.id ?? ''} />
				<input type="hidden" name="skinId" value={activeSkin?.id ?? ''} />
				<Button variant="primary" size="md" type="submit">
					EQUIP
				</Button>
			</form>

			<div class="slabel">LOAD PRESET</div>
			<div class="preset-grid">
				{#each presets as preset (preset)}
					<Button variant="ghost" size="sm" onclick={() => console.log('preset', preset)}>
						{preset}
					</Button>
				{/each}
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
	}

	.cust-layout {
		flex: 1;
		display: flex;
		overflow: hidden;
		height: 100%;
	}

	/* ── Sidebar ── */
	.cust-sidebar {
		width: 175px;
		border-right: 1px solid var(--border-dim);
		flex-shrink: 0;
		overflow-y: auto;
		scrollbar-width: thin;
		scrollbar-color: rgba(59, 130, 246, 0.12) transparent;
	}

	.csb-it {
		display: flex;
		align-items: center;
		gap: 9px;
		padding: 9px 14px;
		cursor: pointer;
		transition: all 0.12s;
		border-bottom: 1px solid rgba(59, 130, 246, 0.04);
		position: relative;
		background: transparent;
		border-left: none;
		border-right: none;
		border-top: none;
		color: var(--text);
		width: 100%;
		text-align: left;
		font-family: inherit;
		font-size: inherit;
	}

	.csb-it:hover {
		background: rgba(59, 130, 246, 0.04);
	}

	.csb-it.on {
		background: rgba(59, 130, 246, 0.07);
	}

	.csb-it.on::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0;
		bottom: 0;
		width: 2px;
		background: var(--primary);
		box-shadow: 0 0 5px var(--primary);
	}

	.csb-ico {
		width: 22px;
		height: 22px;
		display: flex;
		align-items: center;
		justify-content: center;
		opacity: 0.7;
	}

	.csb-lbl {
		font-family: var(--font-title);
		font-size: 11px;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-muted);
	}

	.csb-it.on .csb-lbl {
		color: var(--primary);
	}

	/* ── Main ── */
	.cust-main {
		flex: 1;
		overflow-y: auto;
		padding: 16px;
		scrollbar-width: thin;
		scrollbar-color: rgba(59, 130, 246, 0.2) transparent;
	}

	.slabel {
		font-family: var(--font-mono);
		font-size: 9px;
		letter-spacing: 0.2em;
		color: var(--text-dim);
		text-transform: uppercase;
		display: flex;
		align-items: center;
		gap: 8px;
		margin-bottom: 12px;
	}

	.slabel::after {
		content: '';
		flex: 1;
		height: 1px;
		background: linear-gradient(90deg, var(--border-dim), transparent);
	}

	.skin-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
		gap: 9px;
	}

	/* ── Detail ── */
	.cust-detail {
		width: 230px;
		border-left: 1px solid var(--border-dim);
		flex-shrink: 0;
		padding: 14px;
		overflow-y: auto;
		scrollbar-width: thin;
		scrollbar-color: rgba(59, 130, 246, 0.12) transparent;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.det-uname {
		font-family: var(--font-title);
		font-size: 14px;
		font-weight: 700;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	.det-prev {
		background: linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(0, 0, 0, 0.3));
		border: 1px solid rgba(59, 130, 246, 0.12);
		border-radius: 3px;
		height: 130px;
		display: grid;
		place-items: center;
		position: relative;
		overflow: hidden;
	}

	.det-prev::after {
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

	.det-skin-name {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 600;
		letter-spacing: 0.1em;
		text-align: center;
		text-transform: uppercase;
	}

	.det-rar {
		font-family: var(--font-mono);
		font-size: 9px;
		text-align: center;
		letter-spacing: 0.08em;
	}

	.rar-common {
		color: var(--text-muted);
	}

	.rar-rare {
		color: var(--primary);
	}

	.rar-epic {
		color: var(--purple);
	}

	.rar-legendary {
		color: var(--gold);
	}

	.preset-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 5px;
	}
</style>
