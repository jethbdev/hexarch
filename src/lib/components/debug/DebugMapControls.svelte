<script lang="ts">
  import { dispatch } from '$lib/engine/core/CommandDispatcher';

  function setMap(type: 'sea' | 'land') {
    dispatch({ type: 'SET_MAP_TYPE', mapType: type });
  }
  function reroll() {
    dispatch({ type: 'REROLL_MAP' });
  }
</script>

<div class="debug-section">
  <div class="debug-section-label">MAP</div>
  <div class="debug-btn-grid">
    <button class="debug-btn" onclick={() => setMap('sea')}>SEA</button>
    <button class="debug-btn" onclick={() => setMap('land')}>LAND</button>
    <button class="debug-btn accent" onclick={reroll}>REROLL</button>
  </div>
</div>
