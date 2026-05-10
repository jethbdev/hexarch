<script lang="ts">
  import type { UnitState } from '$lib/engine/state/types';
  import { getState } from '$lib/engine/state/gameState.svelte';
  import HpBar from './HpBar.svelte';

  interface Props {
    unit: UnitState;
    selected: boolean;
  }
  let { unit, selected }: Props = $props();

  const gs = getState();

  function handleClick() {
    gs.ui.selectedUnit = selected ? null : unit.id;
  }
</script>

<div class="unit-card" class:selected onclick={handleClick} role="button" tabindex="0"
  onkeydown={(e) => e.key === 'Enter' && handleClick()}>
  <div class="unit-top">
    <span class="unit-name">{unit.type.replace(/_/g, ' ').toUpperCase()}</span>
    <span class="unit-hp-label">{unit.hp}/{unit.maxHp} HP</span>
  </div>
  <HpBar current={unit.hp} max={unit.maxHp} />
  <div class="unit-tags">
    <span class="tag">MOV {unit.move}</span>
    <span class="tag">RNG {unit.range}</span>
    <span class="tag">DMG {unit.damage}</span>
    {#if unit.currentCooldown > 0}
      <span class="tag cd">CD {unit.currentCooldown}</span>
    {/if}
    {#if unit.isStealthed}
      <span class="tag stealth">HIDDEN</span>
    {/if}
    {#if unit.isDefending}
      <span class="tag defend">DEFEND</span>
    {/if}
  </div>
</div>

<style>
  .unit-card {
    background: linear-gradient(135deg, rgba(59,130,246,0.04), rgba(0,0,0,0.2));
    border: 1px solid rgba(59,130,246,0.12);
    border-radius: 3px;
    padding: 10px;
    margin-bottom: 7px;
    position: relative;
    transition: border-color 0.15s, box-shadow 0.15s;
    cursor: pointer;
    outline: none;
  }
  .unit-card::before {
    content: '';
    position: absolute;
    left: 0; top: 2px; bottom: 2px;
    width: 2px;
    background: var(--primary);
    border-radius: 0 2px 2px 0;
    box-shadow: 0 0 6px var(--primary);
  }
  .unit-card:hover, .unit-card:focus-visible {
    border-color: rgba(59,130,246,0.3);
    box-shadow: 0 0 12px rgba(59,130,246,0.08);
  }
  .unit-card.selected {
    border-color: var(--primary);
    box-shadow: 0 0 16px rgba(59,130,246,0.15), inset 0 0 20px rgba(59,130,246,0.04);
  }
  .unit-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 6px;
  }
  .unit-name {
    font-family: var(--font-title);
    font-weight: 600;
    font-size: 12px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text);
  }
  .unit-hp-label {
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--text-muted);
  }
  .unit-tags {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    margin-top: 2px;
  }
  .tag {
    font-family: var(--font-mono);
    font-size: 9px;
    letter-spacing: 0.08em;
    padding: 2px 5px;
    border-radius: 2px;
    border: 1px solid rgba(59,130,246,0.15);
    background: rgba(59,130,246,0.04);
    color: var(--text-muted);
  }
  .tag.cd      { border-color: rgba(255,204,68,0.25); color: var(--gold); background: rgba(255,204,68,0.05); }
  .tag.stealth { border-color: rgba(34,238,136,0.25); color: var(--green); background: rgba(34,238,136,0.05); }
  .tag.defend  { border-color: rgba(59,130,246,0.3);  color: var(--primary-light); background: rgba(59,130,246,0.06); }
</style>
