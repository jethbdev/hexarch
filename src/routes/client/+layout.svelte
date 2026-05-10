<script lang="ts">
  import { page } from '$app/stores';
  import TopNav from '$lib/components/client/TopNav.svelte';
  import { PLAYER } from '$lib/data/player';
  import type { Snippet } from 'svelte';

  interface Props { children?: Snippet; }
  let { children }: Props = $props();
</script>

<div class="client-layout">
  <TopNav
    playerName={PLAYER.name}
    playerLevel={PLAYER.level}
    playerRank={PLAYER.rank}
    xpCurrent={PLAYER.xpCurrent}
    xpMax={PLAYER.xpMax}
    credits={PLAYER.credits}
    inboxUnread={PLAYER.inboxUnread}
    activePath={$page.url.pathname}
    onSignOut={() => console.log('sign out')}
  />
  <main class="client-main">
    {@render children?.()}
  </main>
</div>

<style>
  .client-layout {
    display: flex;
    flex-direction: column;
    height: 100vh;
    overflow: hidden;
  }

  .client-main {
    flex: 1;
    min-height: 0;
    overflow: hidden;
  }
</style>
