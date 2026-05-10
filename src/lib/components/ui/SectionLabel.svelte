<script lang="ts">
  interface Props { children?: import('svelte').Snippet; }
  let { children }: Props = $props();
</script>

<div class="section-label">{@render children?.()}</div>

<style>
  .section-label {
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.2em;
    color: var(--text-dim);
    text-transform: uppercase;
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .section-label::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, var(--border-dim), transparent);
  }
</style>
