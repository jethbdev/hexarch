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
    background: rgba(4, 7, 12, 0.85);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9000;
    padding: 20px;
  }
  .modal-panel {
    background: rgba(18, 24, 36, 0.98);
    border: 1px solid #28364a;
    clip-path: polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.8), 0 0 24px rgba(56, 189, 248, 0.15);
    display: flex;
    flex-direction: column;
    max-height: 85vh;
    position: relative;
    overflow: hidden;
  }
  .modal-panel::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--rivals-gold), transparent);
    pointer-events: none;
  }
  .modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 20px;
    border-bottom: 1px solid #28364a;
    background: rgba(14, 18, 26, 0.8);
  }
  .modal-title {
    font-family: var(--f-hud);
    font-size: 20px;
    font-weight: 900;
    font-style: italic;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #ffffff;
    transform: skewX(-4deg);
  }
  .modal-close {
    background: none;
    border: none;
    color: #94a3b8;
    font-size: 16px;
    font-weight: 900;
    cursor: pointer;
    padding: 4px 8px;
    transition: color 0.12s;
  }
  .modal-close:hover { color: var(--rivals-gold); }
  .modal-body {
    padding: 20px;
    overflow-y: auto;
    flex: 1;
    color: #cbd5e1;
    font-family: var(--f-mono);
    font-size: 12px;
    line-height: 1.6;
  }
  .modal-footer {
    padding: 14px 20px;
    border-top: 1px solid #28364a;
    display: flex;
    gap: 10px;
    justify-content: flex-end;
    background: rgba(14, 18, 26, 0.6);
  }
</style>
