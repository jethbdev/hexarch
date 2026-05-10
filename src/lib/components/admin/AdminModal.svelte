<script lang="ts">
	import { Modal } from '$lib/components/primitives';

	interface Props {
		open: boolean;
		title?: string;
		width?: string;
		onclose?: () => void;
		children?: import('svelte').Snippet;
		footer?: import('svelte').Snippet;
	}
	let { open, title = '', width = '480px', onclose, children, footer }: Props = $props();
</script>

<Modal {open} {title} {width} {onclose} {footer}>
	{@render children?.()}
</Modal>
