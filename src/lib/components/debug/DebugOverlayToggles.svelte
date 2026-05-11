<script lang="ts">
  import { getState } from '$lib/engine/state/gameState.svelte';

  const state = getState();

  const toggles = [
    { key: 'showCoords', label: 'COORDS' },
    { key: 'showFog',    label: 'FOG' },
    { key: 'showPaths',  label: 'PATHS' },
    { key: 'showVision', label: 'VISION' },
    { key: 'showCenter', label: 'MID ZONE' },
  ] as const;
</script>

<div class="debug-section">
  <div class="debug-section-label">OVERLAYS</div>
  <div class="debug-toggle-grid">
    {#each toggles as tog}
      <label class="debug-toggle" class:active={state.debug[tog.key]}>
        <input type="checkbox" bind:checked={state.debug[tog.key]} />
        {tog.label}
      </label>
    {/each}
  </div>
</div>
