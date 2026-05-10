<script lang="ts">
  import { getState } from '$lib/engine/state/gameState.svelte';

  const state = getState();
  const highlightedHexes = $derived(state.tutorial.highlightedHexes);
  const isActive = $derived(state.tutorial.active);
</script>

{#if isActive && highlightedHexes.size > 0}
  <g class="tutorial-highlights">
    {#each [...highlightedHexes] as hexKey}
      {@const [q, r] = hexKey.split(',').map(Number)}
      <circle
        cx={0}
        cy={0}
        r={24}
        class="tutorial-hex-highlight"
        data-q={q}
        data-r={r}
      />
    {/each}
  </g>
{/if}

<style>
  .tutorial-hex-highlight {
    fill: rgba(59, 130, 246, 0.15);
    stroke: var(--primary);
    stroke-width: 2;
    stroke-dasharray: 4 2;
    animation: hex-pulse 1.5s ease-in-out infinite;
  }
</style>
