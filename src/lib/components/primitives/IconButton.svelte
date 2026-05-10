<script lang="ts">
  interface Props {
    label: string;
    variant?: 'primary' | 'ghost' | 'danger';
    size?: 'sm' | 'md';
    disabled?: boolean;
    onclick?: () => void;
    children?: import('svelte').Snippet;
  }
  let { label, variant = 'ghost', size = 'md', disabled = false, onclick, children }: Props = $props();
</script>

<button
  class="icon-btn icon-btn-{variant} icon-btn-{size}"
  aria-label={label}
  title={label}
  {disabled}
  {onclick}
>
  {@render children?.()}
</button>

<style>
  .icon-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 3px;
    cursor: pointer;
    transition: all 0.15s ease;
    flex-shrink: 0;
  }
  .icon-btn-sm { width: 28px; height: 28px; }
  .icon-btn-md { width: 36px; height: 36px; }

  .icon-btn-ghost {
    background: transparent;
    border: 1px solid var(--border-dim);
    color: var(--text-dim);
  }
  .icon-btn-ghost:hover:not(:disabled) {
    border-color: var(--border-primary);
    color: var(--primary-light);
    background: var(--primary-glow);
  }

  .icon-btn-primary {
    background: var(--primary-glow);
    border: 1px solid var(--border-primary);
    color: var(--primary-light);
  }
  .icon-btn-primary:hover:not(:disabled) {
    background: var(--primary-glow-strong);
    box-shadow: 0 0 10px rgba(59,130,246,0.25);
  }

  .icon-btn-danger {
    background: var(--red-glow);
    border: 1px solid var(--border-red);
    color: var(--red);
  }
  .icon-btn-danger:hover:not(:disabled) {
    box-shadow: 0 0 10px rgba(255,51,85,0.25);
  }

  .icon-btn:disabled { opacity: 0.38; cursor: not-allowed; }
</style>
