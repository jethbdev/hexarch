<script lang="ts">
  import { setContext } from 'svelte';
  import AdminTopbar from '$lib/components/admin/AdminTopbar.svelte';
  import AdminSidebar from '$lib/components/admin/AdminSidebar.svelte';

  let notifMessage = $state('');
  let notifType = $state<'success' | 'error'>('success');
  let notifVisible = $state(false);
  let notifTimer: ReturnType<typeof setTimeout>;

  function showNotif(message: string, type: 'success' | 'error' = 'success') {
    notifMessage = message;
    notifType = type;
    notifVisible = true;
    clearTimeout(notifTimer);
    notifTimer = setTimeout(() => { notifVisible = false; }, 2800);
  }

  setContext('showNotif', showNotif);

  interface Props { children?: import('svelte').Snippet; }
  let { children }: Props = $props();
</script>

<AdminTopbar />
<AdminSidebar />

<main class="main">
  {@render children?.()}
</main>

{#if notifVisible}
  <div class="notif" class:err={notifType === 'error'} class:show={notifVisible}>
    {notifType === 'error' ? '✕' : '✓'} {notifMessage}
  </div>
{/if}

<style>
  .main {
    margin-left: 210px;
    margin-top: 48px;
    height: calc(100vh - 48px);
    overflow-y: auto;
    padding: 16px;
    scrollbar-width: thin;
    scrollbar-color: rgba(59, 130, 246, 0.2) transparent;
  }

  .notif {
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 999;
    background: linear-gradient(160deg, #0a1e30, #050e1c);
    border: 1px solid rgba(34, 238, 136, 0.3);
    border-radius: 4px;
    padding: 12px 16px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--green);
    box-shadow: 0 0 20px rgba(34, 238, 136, 0.1);
    animation: slideIn 0.2s ease;
  }

  .notif.err {
    border-color: rgba(255, 51, 85, 0.3);
    color: var(--red);
    box-shadow: 0 0 20px rgba(255, 51, 85, 0.1);
  }

  @keyframes slideIn {
    from {
      transform: translateX(20px);
      opacity: 0;
    }
    to {
      transform: none;
      opacity: 1;
    }
  }
</style>
