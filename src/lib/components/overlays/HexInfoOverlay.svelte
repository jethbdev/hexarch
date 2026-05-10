<script lang="ts">
  import type { HexTile, UnitState } from '$lib/engine/state/types';

  interface Props {
    tile: HexTile | null;
    unit?: UnitState | null;
    x?: number;
    y?: number;
    visible?: boolean;
  }
  let { tile, unit = null, x = 0, y = 0, visible = false }: Props = $props();

  const terrainColors: Record<string, string> = {
    open:         'var(--primary)',
    island:       'var(--green)',
    storm:        '#a060ff',
    current:      '#00c8e0',
    high_terrain: 'var(--gold)',
  };

  const terrainColor = $derived(tile ? (terrainColors[tile.terrain] ?? 'var(--text-muted)') : 'var(--text-muted)');
  const terrainLabel = $derived(tile ? tile.terrain.replace('_', ' ').toUpperCase() : '');
</script>

{#if visible && tile}
  <div class="hex-overlay" style:left="{x + 14}px" style:top="{y - 10}px">
    <div class="hex-coord">{tile.q}, {tile.r}</div>
    <div class="hex-terrain" style:color={terrainColor}>{terrainLabel}</div>
    {#if tile.isControlPoint}
      <div class="hex-badge">CONTROL PT</div>
    {/if}
    {#if unit}
      <div class="hex-unit-divider"></div>
      <div class="hex-unit-name">{unit.type.replace(/_/g, ' ').toUpperCase()}</div>
      <div class="hex-unit-hp">HP {unit.hp}/{unit.maxHp}</div>
    {/if}
  </div>
{/if}

<style>
  .hex-overlay {
    position: absolute;
    background: var(--bg-raised);
    border: 1px solid var(--border-primary);
    border-radius: 3px;
    padding: 8px 10px;
    pointer-events: none;
    z-index: 500;
    min-width: 100px;
    box-shadow: 0 4px 16px rgba(0,0,0,0.6);
  }
  .hex-overlay::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(59,130,246,0.5), transparent);
  }
  .hex-coord {
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-dim);
    letter-spacing: 0.1em;
    margin-bottom: 3px;
  }
  .hex-terrain {
    font-family: var(--font-title);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.1em;
  }
  .hex-badge {
    font-family: var(--font-mono);
    font-size: 8px;
    letter-spacing: 0.12em;
    color: var(--gold);
    margin-top: 2px;
  }
  .hex-unit-divider {
    height: 1px;
    background: var(--border-dim);
    margin: 6px 0 4px;
  }
  .hex-unit-name {
    font-family: var(--font-title);
    font-size: 11px;
    font-weight: 600;
    color: var(--text);
    letter-spacing: 0.06em;
  }
  .hex-unit-hp {
    font-family: var(--font-mono);
    font-size: 9px;
    color: var(--text-muted);
    margin-top: 1px;
  }
</style>
