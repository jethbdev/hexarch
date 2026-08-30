<script lang="ts">
  interface Props {
    class?: string;
    clip?: boolean;
    accent?: 'cyan' | 'red' | 'amber';
    children?: import('svelte').Snippet;
  }
  let { class: extraClass = '', clip = false, accent, children }: Props = $props();
</script>

<div
  class="panel {extraClass}"
  class:clip
  class:accent-cyan={accent === 'cyan'}
  class:accent-red={accent === 'red'}
  class:accent-amber={accent === 'amber'}
>
  {@render children?.()}
</div>

