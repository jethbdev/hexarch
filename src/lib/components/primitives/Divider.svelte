<script lang="ts">
  interface Props {
    direction?: 'horizontal' | 'vertical';
    label?: string;
  }
  let { direction = 'horizontal', label = '' }: Props = $props();
</script>

{#if direction === 'vertical'}
  <div class="divider-v"></div>
{:else if label}
  <div class="divider-labeled">
    <span class="divider-line"></span>
    <span class="divider-text">{label}</span>
    <span class="divider-line"></span>
  </div>
{:else}
  <div class="divider-h"></div>
{/if}

<style>
  .divider-h {
    width: 100%;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--border-dim), transparent);
    margin: 8px 0;
  }
  .divider-v {
    width: 1px;
    height: 100%;
    background: linear-gradient(180deg, transparent, var(--border-dim), transparent);
    margin: 0 8px;
  }
  .divider-labeled {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 8px 0;
  }
  .divider-line {
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--border-dim));
  }
  .divider-labeled .divider-line:last-child {
    background: linear-gradient(90deg, var(--border-dim), transparent);
  }
  .divider-text {
    font-family: var(--font-mono);
    font-size: 9px;
    letter-spacing: 0.16em;
    color: var(--text-dim);
    text-transform: uppercase;
    white-space: nowrap;
  }
</style>
