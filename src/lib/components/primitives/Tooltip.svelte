<script lang="ts">
  interface Props {
    text: string;
    position?: 'top' | 'bottom' | 'left' | 'right';
    children?: import('svelte').Snippet;
  }
  let { text, position = 'top', children }: Props = $props();
</script>

<div class="tooltip-wrap">
  {@render children?.()}
  <div class="tooltip tooltip-{position}" role="tooltip">{text}</div>
</div>

<style>
  .tooltip-wrap {
    position: relative;
    display: inline-flex;
  }
  .tooltip {
    position: absolute;
    background: var(--bg-raised);
    border: 1px solid var(--border-primary);
    color: var(--text);
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    padding: 5px 9px;
    border-radius: 3px;
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.15s ease, transform 0.15s ease;
    z-index: 999;
    box-shadow: 0 4px 12px rgba(0,0,0,0.5);
  }
  .tooltip-top    { bottom: calc(100% + 6px); left: 50%; transform: translateX(-50%) translateY(4px); }
  .tooltip-bottom { top:    calc(100% + 6px); left: 50%; transform: translateX(-50%) translateY(-4px); }
  .tooltip-left   { right:  calc(100% + 6px); top: 50%;  transform: translateY(-50%) translateX(4px); }
  .tooltip-right  { left:   calc(100% + 6px); top: 50%;  transform: translateY(-50%) translateX(-4px); }

  .tooltip-wrap:hover .tooltip-top,
  .tooltip-wrap:hover .tooltip-bottom {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
  .tooltip-wrap:hover .tooltip-left  { opacity: 1; transform: translateY(-50%) translateX(0); }
  .tooltip-wrap:hover .tooltip-right { opacity: 1; transform: translateY(-50%) translateX(0); }
</style>
