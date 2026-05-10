<script lang="ts">
  interface Props {
    size?: 'sm' | 'md' | 'lg';
    color?: 'primary' | 'muted';
  }
  let { size = 'md', color = 'primary' }: Props = $props();
</script>

<span class="spinner spinner-{size} spinner-{color}" role="status" aria-label="Loading"></span>

<style>
  .spinner {
    display: inline-block;
    border-style: solid;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
    flex-shrink: 0;
  }
  .spinner-sm  { width: 12px; height: 12px; border-width: 2px; }
  .spinner-md  { width: 20px; height: 20px; border-width: 2px; }
  .spinner-lg  { width: 32px; height: 32px; border-width: 3px; }

  .spinner-primary { border-color: rgba(59,130,246,0.2); border-top-color: var(--primary); }
  .spinner-muted   { border-color: rgba(106,154,184,0.15); border-top-color: var(--text-muted); }

  @keyframes spin { to { transform: rotate(360deg); } }
</style>
