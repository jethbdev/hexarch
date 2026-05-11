<script lang="ts">
	import { goto } from '$app/navigation';
	import { Chip } from '$lib/components/primitives';
	import { UNIT_SKIN_MAP } from '$lib/data/unit-skins';
	import type { Unit } from '$lib/data/player';

	interface Props {
		unit: Unit;
	}

	let { unit }: Props = $props();

	const chipColor = $derived(
		unit.category === 'land' ? 'green' : unit.category === 'amphibious' ? 'orange' : 'default'
	);

	function handleClick() {
		goto(`/client/fleet/${unit.id}`);
	}

	const skinComponent = $derived(UNIT_SKIN_MAP[unit.slug]);
</script>

<article
	class="fleet-card"
	class:sea={unit.category === 'sea'}
	class:land={unit.category === 'land'}
	class:amphibious={unit.category === 'amphibious'}
	onclick={handleClick}
	role="button"
	tabindex="0"
	onkeydown={(e) => {
		if (e.key === 'Enter' || e.key === ' ') handleClick();
	}}
>
	<div class="fleet-img">
		{#if skinComponent}
			<svelte:component this={skinComponent} size={120} />
		{/if}
	</div>
	<div class="fleet-info">
		<div class="fc-name">{unit.name}</div>
		<div class="fc-role">{unit.role}</div>
		<Chip color={chipColor}>{unit.category.toUpperCase()}</Chip>
		<div class="fc-ability">
			<div class="fc-ability-header">
				<span class="fc-ability-name">{unit.ability.name}</span>
				<span class="fc-ability-type">{unit.ability.type}</span>
			</div>
			<div class="fc-ability-preview">
				<div class="fc-ability-preview-box">
					<span class="fc-ability-preview-label">PREVIEW</span>
				</div>
			</div>
		</div>
	</div>
</article>

<style>
	.fleet-card {
		background: linear-gradient(160deg, rgba(59, 130, 246, 0.04), rgba(0, 0, 0, 0.3));
		border: 1px solid rgba(59, 130, 246, 0.12);
		border-radius: 3px;
		cursor: pointer;
		transition: all 0.14s;
		overflow: hidden;
		position: relative;
	}

	.fleet-card::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.22), transparent);
	}

	.fleet-card::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		bottom: 0;
		width: 2px;
		border-radius: 0 2px 2px 0;
		opacity: 0;
		transition: opacity 0.14s;
	}

	.fleet-card.sea::after {
		background: var(--primary);
		box-shadow: 0 0 6px var(--primary);
	}

	.fleet-card.land::after {
		background: var(--green);
		box-shadow: 0 0 6px var(--green);
	}

	.fleet-card.amphibious::after {
		background: var(--orange);
		box-shadow: 0 0 6px var(--orange);
	}

	.fleet-card:hover {
		border-color: rgba(59, 130, 246, 0.32);
		transform: translateY(-2px);
		box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);
	}

	.fleet-card:hover::after {
		opacity: 1;
	}

	.fleet-card:focus-visible {
		outline: 1px solid var(--primary);
		outline-offset: 2px;
	}

	.fleet-img {
		width: 100%;
		height: 100px;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		overflow: hidden;
		background: linear-gradient(135deg, rgba(59, 130, 246, 0.04), rgba(0, 0, 0, 0.2));
	}

	.fleet-img::before {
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

	.fleet-card.land .fleet-img {
		background: linear-gradient(135deg, rgba(34, 238, 136, 0.04), rgba(0, 0, 0, 0.2));
	}

	.fleet-card.amphibious .fleet-img {
		background: linear-gradient(135deg, rgba(249, 115, 22, 0.04), rgba(0, 0, 0, 0.2));
	}

	.fleet-info {
		padding: 9px 12px 11px;
		display: flex;
		flex-direction: column;
		gap: 1px;
	}

	.fc-name {
		font-family: var(--font-title);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: var(--text);
	}

	.fc-role {
		font-size: 9px;
		color: var(--primary);
		font-family: var(--font-mono);
		letter-spacing: 0.05em;
		margin-top: 1px;
		margin-bottom: 4px;
	}

	.fc-ability {
		margin-top: 7px;
	}

	.fc-ability-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 6px;
	}

	.fc-ability-name {
		font-family: var(--font-mono);
		font-size: 9px;
		font-weight: 600;
		color: var(--text);
		letter-spacing: 0.05em;
		text-transform: uppercase;
	}

	.fc-ability-type {
		font-family: var(--font-mono);
		font-size: 7px;
		color: var(--text-dim);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		padding: 1px 5px;
		border: 1px solid var(--border-dim);
		border-radius: 2px;
		background: rgba(59, 130, 246, 0.06);
	}

	.fc-ability-preview {
		margin-top: 5px;
	}

	.fc-ability-preview-box {
		width: 100%;
		height: 28px;
		border: 1px dashed rgba(59, 130, 246, 0.15);
		border-radius: 2px;
		background: rgba(0, 0, 0, 0.2);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.fc-ability-preview-label {
		font-family: var(--font-mono);
		font-size: 7px;
		color: var(--text-dim);
		letter-spacing: 0.15em;
		text-transform: uppercase;
		opacity: 0.5;
	}
</style>
