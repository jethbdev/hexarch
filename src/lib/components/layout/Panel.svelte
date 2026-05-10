<script lang="ts">
  interface Props {
    class?: string;
    children?: import('svelte').Snippet;
  }
  let { class: extraClass = '', children }: Props = $props();
</script>

<div class="panel {extraClass}">
  {@render children?.()}
</div>

<style>
  .panel {
    background: linear-gradient(160deg, #060f1e 0%, #040c18 60%, #020810 100%);
    border: 1px solid var(--border-primary);
    border-radius: 4px;
    box-shadow:
      0 0 0 1px rgba(59,130,246,0.1),
      0 0 0 3px rgba(0,0,0,0.5),
      0 8px 32px rgba(0,0,0,0.7),
      0 20px 60px rgba(0,0,0,0.5),
      inset 0 1px 0 rgba(59,130,246,0.08),
      inset 0 -1px 0 rgba(0,0,0,0.3);
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .panel::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(59,130,246,0.04) 0%, transparent 50%);
    pointer-events: none;
    border-radius: inherit;
  }
  .panel::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(59,130,246,0.5), transparent);
    pointer-events: none;
  }
</style>
