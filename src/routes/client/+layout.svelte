<script lang="ts">
  import { page } from '$app/stores';
  import TopNav from '$lib/components/client/TopNav.svelte';
  import { signOut } from '$lib/auth-client';
  import type { Snippet } from 'svelte';

  interface Props { children?: Snippet; data: any; }
  let { children, data }: Props = $props();
  const nav = $derived(data?.nav);
</script>

<div class="client-layout">
  <TopNav
    playerName={nav?.callsign ?? 'Commander'}
    playerUid={nav?.userId?.slice(0, 10) ?? '100004135'}
    playerLevel={nav?.level ?? 1}
    playerRank={nav?.rank ?? 'Ensign'}
    xpCurrent={nav?.xpCurrent ?? 0}
    xpMax={nav?.xpMax ?? 1000}
    credits={nav?.credits ?? 0}
    inboxUnread={nav?.inboxUnread ?? 0}
    activePath={$page.url.pathname}
    onSignOut={() => signOut()}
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
