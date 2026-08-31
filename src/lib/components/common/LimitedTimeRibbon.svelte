<script lang="ts">
	import { onMount } from 'svelte';
	import { Clock, Sparkles } from 'lucide-svelte';

	interface Props {
		initialSeconds?: number;
		label?: string;
		class?: string;
	}

	let {
		initialSeconds = 86400 * 3 + 14200,
		label = 'LIMITED TIME PROTOCOL',
		class: className = ''
	}: Props = $props();

	let secondsLeft = $state(initialSeconds);

	onMount(() => {
		const timer = setInterval(() => {
			if (secondsLeft > 0) {
				secondsLeft -= 1;
			}
		}, 1000);
		return () => clearInterval(timer);
	});

	const days = $derived(Math.floor(secondsLeft / 86400));
	const hours = $derived(Math.floor((secondsLeft % 86400) / 3600));
	const mins = $derived(Math.floor((secondsLeft % 3600) / 60));
	const secs = $derived(secondsLeft % 60);

	const pad = (n: number) => n.toString().padStart(2, '0');
</script>

<div
	class="
		inline-flex items-center gap-2 sm:gap-3 px-3.5 py-1.5
		bg-[#131B27] text-white border-2 border-[#4DD9FF]
		clip-ribbon shadow-[0_0_20px_rgba(77,217,255,0.45)]
		select-none
		{className}
	"
>
	<div class="flex items-center gap-1.5">
		<Sparkles class="w-3.5 h-3.5 text-[#4DD9FF] animate-pulse" />
		<span
			class="font-display font-black text-xs sm:text-sm tracking-wider text-[#4DD9FF] uppercase drop-shadow-[0_0_6px_#4DD9FF]"
		>
			{label}
		</span>
	</div>

	<div class="h-3 w-[1px] bg-[#2B3B52]"></div>

	<div class="flex items-center gap-1 font-tech font-bold text-xs sm:text-sm text-[#E8ECF0]">
		<Clock class="w-3.5 h-3.5 text-[#4DD9FF]" />
		<span>{days}d</span>
		<span class="text-[#4DD9FF]">:</span>
		<span>{pad(hours)}h</span>
		<span class="text-[#4DD9FF]">:</span>
		<span>{pad(mins)}m</span>
		<span class="text-[#4DD9FF]">:</span>
		<span>{pad(secs)}s</span>
	</div>
</div>
