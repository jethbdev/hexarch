<script lang="ts">
  interface Props {
    status: 'online' | 'offline' | 'busy' | 'warning';
    pulse?: boolean;
  }
  let { status, pulse = false }: Props = $props();
</script>

<span class="dot dot-{status}" class:pulse></span>

<style>
  .dot {
    display: inline-block;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .dot-online  { background: var(--green);    box-shadow: 0 0 6px rgba(34,238,136,0.5); }
  .dot-offline { background: var(--text-dim); }
  .dot-busy    { background: var(--red);      box-shadow: 0 0 6px rgba(255,51,85,0.5); }
  .dot-warning { background: var(--gold);     box-shadow: 0 0 6px rgba(255,204,68,0.5); }

  .dot.pulse { animation: pulse-ring 1.5s ease-out infinite; }

  @keyframes pulse-ring {
    0%   { box-shadow: 0 0 0 0 currentColor; }
    70%  { box-shadow: 0 0 0 5px transparent; }
    100% { box-shadow: 0 0 0 0 transparent; }
  }
</style>
