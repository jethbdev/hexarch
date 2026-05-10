<script lang="ts">
  import GameLayout from '$lib/components/layout/GameLayout.svelte';
  import TutorialOverlay from '$lib/components/tutorial/TutorialOverlay.svelte';
  import { initializeTutorial } from '$lib/engine/tutorial/TutorialEngine';

  // Initialize at top-level before child components render
  initializeTutorial();
</script>

<svelte:head>
  <title>Hex Naval Tactics — Tutorial</title>
</svelte:head>

<GameLayout />
<TutorialOverlay />
