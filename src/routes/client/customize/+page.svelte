<script lang="ts">
	import { enhance } from '$app/forms';
	import { UNIT_SKIN_MAP } from '$lib/data/unit-skins';
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import SkinCard from '$lib/components/client/SkinCard.svelte';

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

	const ActiveUnitSkin = $derived(activeUnit?.slug ? UNIT_SKIN_MAP[activeUnit.slug] : null);
</script>

<div class="cust-page">
	<PageHeader title="LIVERY & HULL CUSTOMIZATION" sub="{unitCount} UNITS REGISTERED" />
	<div class="cust-layout">
		<aside class="cust-sidebar">
			{#each unitsWithSkins as unit (unit.id)}
				{@const IconComp = UNIT_SKIN_MAP[unit.slug]}
				<button
					class="csb-it"
					class:on={effectiveUnitId === unit.id}
					onclick={() => selectUnit(unit.id)}
				>
					<span class="csb-ico">
						{#if IconComp}
							<IconComp size={20} />
						{/if}
					</span>
					<span class="csb-lbl">{unit.name}</span>
				</button>
			{/each}
		</aside>

		<section class="cust-main">
			<div class="blk-title">{activeUnit?.name?.toUpperCase() ?? 'VESSEL'} PATTERNS</div>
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
			<div class="det-uname">{activeUnit?.name?.toUpperCase() ?? ''}</div>

			<div class="det-prev">
				{#if ActiveUnitSkin}
					<ActiveUnitSkin size={90} />
				{/if}
			</div>

			<div class="det-skin-name">{activeSkin?.name ?? 'Standard Issue'}</div>
			<div class="det-rar rar-{activeSkin?.rarity ?? 'common'}">
				{activeSkin?.rarity?.toUpperCase() ?? 'COMMON'}
			</div>

			<form method="POST" action="?/equip" use:enhance>
				<input type="hidden" name="unitId" value={activeUnit?.id ?? ''} />
				<input type="hidden" name="skinId" value={activeSkin?.id ?? ''} />
				<button class="cta-btn equip-btn" type="submit">
					EQUIP PATTERN
				</button>
			</form>

			<div class="blk-title" style="margin-top: 14px;">TACTICAL PRESETS</div>
			<div class="preset-grid">
				{#each presets as preset (preset)}
					<button class="ghost-btn preset-btn" onclick={() => console.log('preset', preset)}>
						{preset}
					</button>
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
		width: 190px;
		border-right: 1px solid var(--line);
		background: var(--panel);
		flex-shrink: 0;
		overflow-y: auto;
		padding: 8px 6px;
	}

	.csb-it {
		display: flex;
		align-items: center;
		gap: 9px;
		padding: 8px 12px;
		cursor: pointer;
		transition: all 0.14s;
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
	}

	.csb-ico {
		width: 22px;
		height: 22px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.csb-lbl {
		font-family: var(--f-head);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}

	/* ── Main ── */
	.cust-main {
		flex: 1;
		overflow-y: auto;
		padding: 18px 24px;
	}

	.skin-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
		gap: 12px;
	}

	/* ── Detail ── */
	.cust-detail {
		width: 250px;
		border-left: 1px solid var(--line);
		background: var(--panel);
		flex-shrink: 0;
		padding: 16px;
		overflow-y: auto;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.det-uname {
		font-family: var(--f-display);
		font-size: 20px;
		letter-spacing: 1.5px;
		text-transform: uppercase;
		color: var(--ink);
	}

	.det-prev {
		background: var(--panel-2);
		border: 1px solid var(--line);
		height: 120px;
		display: grid;
		place-items: center;
		position: relative;
		overflow: hidden;
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
	}

	.det-skin-name {
		font-family: var(--f-head);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.5px;
		text-align: center;
		text-transform: uppercase;
		color: var(--ink);
	}

	.det-rar {
		font-family: var(--f-mono);
		font-size: 8.5px;
		text-align: center;
		letter-spacing: 1px;
		text-transform: uppercase;
	}

	.rar-common {
		color: var(--ink-dim);
	}
	.rar-rare {
		color: var(--cyan);
	}
	.rar-epic {
		color: var(--purple);
	}
	.rar-legendary {
		color: var(--amber);
	}

	.equip-btn {
		width: 100%;
		padding: 10px;
		font-size: 13px;
		letter-spacing: 1.5px;
	}

	.preset-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 6px;
	}

	.preset-btn {
		padding: 6px;
		font-size: 9.5px;
		letter-spacing: 1px;
	}
</style>

