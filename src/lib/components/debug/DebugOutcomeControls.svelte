<script lang="ts">
  import { dispatch } from '$lib/engine/core/CommandDispatcher';
</script>

<div class="debug-section">
  <div class="debug-section-label">OUTCOME</div>
  <div class="debug-btn-grid">
    <button class="debug-btn green" onclick={() => dispatch({ type: 'FORCE_OUTCOME', outcome: 'victory' })}>
      VICTORY
    </button>
    <button class="debug-btn red" onclick={() => dispatch({ type: 'FORCE_OUTCOME', outcome: 'defeat' })}>
      DEFEAT
    </button>
  </div>
</div>
