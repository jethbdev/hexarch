<script lang="ts">
  interface Props {
    open: boolean;
    title?: string;
    width?: string;
    onclose?: () => void;
    children?: import('svelte').Snippet;
    footer?: import('svelte').Snippet;
  }
  let { open, title = '', width = '420px', onclose, children, footer }: Props = $props();

  function handleBackdrop(e: MouseEvent) {
    if (e.target === e.currentTarget) onclose?.();
  }
</script>

{#if open}
  <div class="modal-backdrop" onclick={handleBackdrop} onkeydown={(e) => e.key === 'Escape' && onclose?.()} role="dialog" aria-modal="true" tabindex="-1">
    <div class="modal-panel" style:width>
      {#if title}
        <div class="modal-header">
          <span class="modal-title">{title}</span>
          <button class="modal-close" onclick={() => onclose?.()}>✕</button>
        </div>
      {/if}
      <div class="modal-body">
        {@render children?.()}
      </div>
      {#if footer}
        <div class="modal-footer">
          {@render footer()}
        </div>
      {/if}
    </div>
  </div>
{/if}

<style>
  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(2, 9, 18, 0.85);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9000;
  }
  .modal-panel {
    background: linear-gradient(160deg, #0a1e30 0%, #050e1c 60%, #030a14 100%);
    border: 1px solid var(--border-primary);
    border-radius: 4px;
    box-shadow: var(--panel-shadow), 0 0 60px rgba(59,130,246,0.12);
    display: flex;
    flex-direction: column;
    max-height: 80vh;
    position: relative;
    overflow: hidden;
  }
  .modal-panel::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(59,130,246,0.6), transparent);
    pointer-events: none;
  }
  .modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 18px;
    border-bottom: 1px solid var(--border-dim);
  }
  .modal-title {
    font-family: var(--font-title);
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--text);
  }
  .modal-close {
    background: none;
    border: none;
    color: var(--text-dim);
    font-size: 14px;
    cursor: pointer;
    padding: 2px 6px;
    border-radius: 2px;
    transition: color 0.1s;
  }
  .modal-close:hover { color: var(--text); }
  .modal-body {
    padding: 18px;
    overflow-y: auto;
    flex: 1;
    color: var(--text-muted);
    font-size: 13px;
    line-height: 1.5;
  }
  .modal-footer {
    padding: 12px 18px;
    border-top: 1px solid var(--border-dim);
    display: flex;
    gap: 8px;
    justify-content: flex-end;
  }
</style>
