<script lang="ts">
  import { page } from '$app/stores';
  import TopNav from '$lib/components/client/TopNav.svelte';
  import { signOut } from '$lib/auth-client';
  import type { Snippet } from 'svelte';

  interface Props { children?: Snippet; data: any; }
  let { children, data }: Props = $props();
  const nav = $derived(data?.nav);
</script>

<div class="relative w-full h-screen flex flex-col select-none overflow-hidden bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-200">
  <TopNav
    playerName={nav?.callsign ?? 'Commander'}
    playerUid={nav?.userId?.slice(0, 10) ?? '100004135'}
    playerLevel={nav?.level ?? 1}
    playerRank={nav?.rank ?? 'apex'}
    xpCurrent={nav?.xpCurrent ?? 4200}
    xpMax={nav?.xpMax ?? 8000}
    credits={nav?.credits ?? 12450}
    inboxUnread={nav?.inboxUnread ?? 2}
    activePath={$page.url.pathname}
    onSignOut={() => signOut()}
  />
  <main class="flex-1 min-h-0 w-full overflow-y-auto overflow-x-hidden relative">
    {@render children?.()}
  </main>
</div>
