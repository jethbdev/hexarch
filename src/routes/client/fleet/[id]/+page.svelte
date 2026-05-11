<script lang="ts">
	import { goto } from '$app/navigation';
	import PageHeader from '$lib/components/client/PageHeader.svelte';
	import { Chip } from '$lib/components/primitives';
	import { UNIT_SKIN_MAP } from '$lib/data/unit-skins';

	let { data }: { data: any } = $props();
	const unit = $derived(data?.unit);
	const skinComponent = $derived(unit ? UNIT_SKIN_MAP[unit.slug] : undefined);

	const cat = $derived((unit?.category ?? 'SEA').toLowerCase());
	const chipColor = $derived(
		cat === 'land' ? 'green' : cat === 'amphibious' ? 'orange' : 'default'
	);

	const catLabel = $derived(cat.toUpperCase());

	const ability = $derived(unit?.ability);

	function handleBack() {
		goto('/client/fleet');
	}
</script>

{#if unit}
	<div class="unit-detail">
		<PageHeader title={unit.name} sub={unit.role} backHref="/client/fleet" />

		<div class="ud-body">
			<div class="ud-skin-section">
				<div class="ud-skin-container" class:sea={cat === 'sea'} class:land={cat === 'land'} class:amphibious={cat === 'amphibious'}>
					{#if skinComponent}
						<svelte:component this={skinComponent} size={200} />
					{/if}
				</div>
				<div class="ud-skin-label">
					<span class="ud-name">{unit.name}</span>
					<Chip color={chipColor}>{catLabel}</Chip>
				</div>
			</div>

			<div class="ud-stats">
				<h3 class="ud-section-title">COMBAT STATS</h3>
				<div class="ud-stats-grid">
					<div class="ud-stat">
						<span class="ud-stat-label">HP</span>
						<div class="ud-stat-bar-wrap">
							<div class="ud-stat-bar ud-stat-hp" style="width: {Math.min(100, ((unit.hpStat ?? 0) / 255) * 100)}%"></div>
						</div>
						<span class="ud-stat-val">{unit.hpStat ?? 0}</span>
					</div>
					<div class="ud-stat">
						<span class="ud-stat-label">MOVE</span>
						<div class="ud-stat-bar-wrap">
							<div class="ud-stat-bar ud-stat-move" style="width: {((unit.movRange ?? 0) / 6) * 100}%"></div>
						</div>
						<span class="ud-stat-val">{unit.movRange ?? 0}</span>
					</div>
					<div class="ud-stat">
						<span class="ud-stat-label">RANGE</span>
						<div class="ud-stat-bar-wrap">
							<div class="ud-stat-bar ud-stat-range" style="width: {((unit.atkRange ?? 0) / 6) * 100}%"></div>
						</div>
						<span class="ud-stat-val">{unit.atkRange ?? 0}</span>
					</div>
					<div class="ud-stat">
						<span class="ud-stat-label">ATK</span>
						<div class="ud-stat-bar-wrap">
							<div class="ud-stat-bar ud-stat-dmg" style="width: {((unit.atkStat ?? 0) / 10) * 100}%"></div>
						</div>
						<span class="ud-stat-val">{unit.atkStat ?? 0}</span>
					</div>
					<div class="ud-stat">
						<span class="ud-stat-label">DEF</span>
						<div class="ud-stat-bar-wrap">
							<div class="ud-stat-bar ud-stat-vision" style="width: {((unit.defStat ?? 0) / 10) * 100}%"></div>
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

				<div class="ud-ability-preview">
					<h3 class="ud-section-title">ABILITY PREVIEW</h3>
					<div class="ud-preview-box">
						<span class="ud-preview-label">COMING SOON</span>
					</div>
				</div>
			</div>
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
		overflow: hidden;
	}

	.ud-body {
		flex: 1;
		overflow-y: auto;
		padding: 18px 20px;
		scrollbar-width: thin;
		scrollbar-color: rgba(59, 130, 246, 0.2) transparent;
		display: flex;
		flex-direction: column;
		gap: 18px;
	}

	.ud-skin-section {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10px;
	}

	.ud-skin-container {
		width: 100%;
		max-width: 260px;
		height: 160px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: linear-gradient(135deg, rgba(59, 130, 246, 0.06), rgba(0, 0, 0, 0.25));
		border: 1px solid var(--border-dim);
		border-radius: 4px;
		position: relative;
		overflow: hidden;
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
		font-size: 18px;
		font-weight: 700;
		letter-spacing: 0.15em;
		text-transform: uppercase;
		color: var(--text);
	}

	.ud-section-title {
		font-family: var(--font-mono);
		font-size: 9px;
		font-weight: 600;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--text-dim);
		margin-bottom: 8px;
		padding-bottom: 4px;
		border-bottom: 1px solid var(--border-dim);
	}

	.ud-stats {
		background: linear-gradient(160deg, rgba(59, 130, 246, 0.04), rgba(0, 0, 0, 0.2));
		border: 1px solid rgba(59, 130, 246, 0.1);
		border-radius: 3px;
		padding: 12px 14px;
	}

	.ud-stats-grid {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.ud-stat {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.ud-stat-label {
		font-family: var(--font-mono);
		font-size: 8px;
		font-weight: 600;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--text-dim);
		width: 48px;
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
		font-size: 11px;
		font-weight: 600;
		color: var(--text);
		width: 50px;
		text-align: right;
		flex-shrink: 0;
	}

	.ud-ability {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.ud-ability-card {
		background: linear-gradient(160deg, rgba(59, 130, 246, 0.06), rgba(0, 0, 0, 0.25));
		border: 1px solid rgba(59, 130, 246, 0.12);
		border-radius: 3px;
		padding: 12px 14px;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.ud-ability-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
	}

	.ud-ability-name {
		font-family: var(--font-title);
		font-size: 14px;
		font-weight: 700;
		letter-spacing: 0.1em;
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
		font-size: 12px;
		color: var(--text-muted);
		line-height: 1.5;
		margin: 0;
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

	.ud-ability-preview {
		display: flex;
		flex-direction: column;
	}

	.ud-preview-box {
		width: 100%;
		height: 120px;
		border: 1px dashed rgba(59, 130, 246, 0.15);
		border-radius: 3px;
		background: rgba(0, 0, 0, 0.15);
		display: flex;
		align-items: center;
		justify-content: center;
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
