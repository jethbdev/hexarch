<script lang="ts">
	import { goto } from '$app/navigation';
	import { UNIT_SKIN_MAP } from '$lib/data/unit-skins';
	import type { Unit } from '$lib/data/player';

	interface Props {
		unit: Unit;
	}

	let { unit }: Props = $props();

	function handleClick() {
		goto(`/client/fleet/${unit.id}`);
	}

	const SkinComponent = $derived(UNIT_SKIN_MAP[unit.slug]);
</script>

<article
	class="fleet-card panel clip-sm"
	class:sea={unit.category === 'sea' || unit.category === 'SEA'}
	class:land={unit.category === 'land' || unit.category === 'LAND'}
	class:amphibious={unit.category === 'amphibious' || unit.category === 'AMPHIBIOUS'}
	onclick={handleClick}
	role="button"
	tabindex="0"
	onkeydown={(e) => {
		if (e.key === 'Enter' || e.key === ' ') handleClick();
	}}
>
	<div class="fleet-img">
		{#if SkinComponent}
			<SkinComponent size={100} />
		{/if}
	</div>
	<div class="fleet-info">
		<div class="fc-name">{unit.name}</div>
		<div class="fc-role">{unit.role}</div>
		<div class="fc-cat-tag">{unit.category.toUpperCase()}</div>
		<div class="fc-ability">
			<div class="fc-ability-header">
				<span class="fc-ability-name">{unit.ability.name}</span>
				<span class="fc-ability-type">{unit.ability.type}</span>
			</div>
			<div class="fc-ability-preview">
				<div class="fc-ability-preview-box">
					<span class="fc-ability-preview-label">TACTICAL MODULE PREVIEW</span>
				</div>
			</div>
		</div>
	</div>
</article>

<style>
	.fleet-card {
		background: var(--panel);
		border: 1px solid var(--line);
		cursor: pointer;
		transition: all 0.15s;
		overflow: hidden;
		position: relative;
	}

	.fleet-card.sea {
		border-left: 2px solid var(--cyan);
	}

	.fleet-card.land {
		border-left: 2px solid var(--green);
	}

	.fleet-card.amphibious {
		border-left: 2px solid var(--amber);
	}

	.fleet-card:hover {
		border-color: var(--cyan);
		transform: translateY(-2px);
		box-shadow: 0 6px 24px rgba(0, 0, 0, 0.4);
	}

	.fleet-card:focus-visible {
		outline: 1px solid var(--cyan);
		outline-offset: 2px;
	}

	.fleet-img {
		width: 100%;
		height: 96px;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		overflow: hidden;
		background: var(--panel-2);
	}

	.fleet-info {
		padding: 10px 12px;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.fc-name {
		font-family: var(--f-head);
		font-size: 13px;
		font-weight: 700;
		letter-spacing: 0.5px;
		text-transform: uppercase;
		color: var(--ink);
	}

	.fc-role {
		font-size: 8.5px;
		color: var(--cyan);
		font-family: var(--f-mono);
		letter-spacing: 0.5px;
		margin-bottom: 4px;
	}

	.fc-cat-tag {
		align-self: flex-start;
		font-family: var(--f-mono);
		font-size: 7.5px;
		padding: 1px 5px;
		border: 1px solid var(--line-strong);
		background: rgba(255, 255, 255, 0.04);
		color: var(--ink-dim);
		clip-path: polygon(2px 0, 100% 0, 100% calc(100% - 2px), calc(100% - 2px) 100%, 0 100%, 0 2px);
	}

	.fc-ability {
		margin-top: 8px;
	}

	.fc-ability-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 6px;
	}

	.fc-ability-name {
		font-family: var(--f-head);
		font-size: 9.5px;
		font-weight: 700;
		color: var(--ink);
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}

	.fc-ability-type {
		font-family: var(--f-mono);
		font-size: 7.5px;
		color: var(--ink-dim);
		letter-spacing: 0.5px;
		text-transform: uppercase;
		padding: 1px 4px;
		border: 1px solid var(--line);
		background: var(--panel-2);
	}

	.fc-ability-preview {
		margin-top: 5px;
	}

	.fc-ability-preview-box {
		width: 100%;
		height: 24px;
		border: 1px dashed var(--line);
		background: rgba(0, 0, 0, 0.3);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.fc-ability-preview-label {
		font-family: var(--f-mono);
		font-size: 7px;
		color: var(--ink-faint);
		letter-spacing: 1px;
		text-transform: uppercase;
	}
</style>

