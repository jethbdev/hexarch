<script lang="ts">
  import GameLayout from '$lib/components/layout/GameLayout.svelte';
  import { getState } from '$lib/engine/state/gameState.svelte';
  import { initializeMatch } from '$lib/engine/core/GameEngine';
  import type { ProtocolId } from '$lib/engine/state/types';

  const state = getState();

  // Initialize at top-level before child components render
  if (!state.units.length || !state.players[0]?.protocol) {
    let p1Protocol: ProtocolId = 'blitz';
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('hexarch_selected_commander') as ProtocolId;
      if (stored) p1Protocol = stored;
    }
    initializeMatch({ type: 'sea', p1Protocol, p2Protocol: 'rapid_response' });
  }
</script>

<svelte:head>
  <title>HEXARCH // ACTIVE BATTLEFIELD</title>
</svelte:head>

<GameLayout />
