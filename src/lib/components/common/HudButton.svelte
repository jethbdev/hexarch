<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		type?: 'button' | 'submit' | 'reset';
		variant?: 'cta' | 'primary' | 'secondary' | 'ghost' | 'icon' | 'outline';
		size?: 'sm' | 'md' | 'lg' | 'xl';
		glow?: boolean;
		skew?: boolean;
		chamfer?: boolean;
		active?: boolean;
		disabled?: boolean;
		badge?: string | number;
		class?: string;
		id?: string;
		onclick?: (e: MouseEvent) => void;
		leftIcon?: Snippet;
		rightIcon?: Snippet;
		children?: Snippet;
	}

	let {
		type = 'button',
		variant = 'primary',
		size = 'md',
		glow = false,
		skew = false,
		chamfer = true,
		active = false,
		disabled = false,
		badge,
		class: className = '',
		id,
		onclick,
		leftIcon,
		rightIcon,
		children
	}: Props = $props();

	function handleClick(e: MouseEvent) {
		if (disabled) return;
		if (onclick) onclick(e);
	}

	const sizeClasses = {
		sm: 'px-3 py-1.5 text-xs font-semibold tracking-wide',
		md: 'px-5 py-2.5 text-sm font-bold tracking-wider',
		lg: 'px-7 py-3.5 text-base font-bold tracking-wider',
		xl: 'px-9 py-4.5 text-lg sm:text-xl font-extrabold tracking-widest'
	}[size];

	const variantClasses = {
		cta: `
			bg-[#131B27] text-white border-2 border-[#4DD9FF]
			shadow-[0_0_25px_rgba(77,217,255,0.55),0_6px_0_#0A0E15]
			hover:bg-[#1A2332] hover:shadow-[0_0_35px_rgba(77,217,255,0.8),0_4px_0_#0A0E15]
			active:translate-y-1 active:shadow-[0_0_15px_rgba(77,217,255,0.4)]
		`,
		primary: `
			bg-[#1A2332] text-white border border-[#2B3B52]
			hover:border-[#4DD9FF] hover:bg-[#243248] hover:text-[#4DD9FF]
			hover:shadow-[0_0_16px_rgba(77,217,255,0.35)]
			active:bg-[#131B27]
		`,
		secondary: `
			bg-[#E8ECF0] dark:bg-[#131C2A] text-[#1A2332] dark:text-white border border-[#CBD5E1] dark:border-[#1E2B3E]
			hover:bg-[#FFFFFF] dark:hover:bg-[#182333] hover:border-[#4DD9FF] hover:text-[#0D141F] dark:hover:text-white
			hover:shadow-[0_0_14px_rgba(77,217,255,0.3)]
			active:bg-[#D5DFE8]
		`,
		outline: `
			bg-transparent text-[#E8ECF0] border-2 border-[#2B3B52]
			hover:border-[#4DD9FF] hover:text-[#4DD9FF] hover:bg-[rgba(77,217,255,0.08)]
			hover:shadow-[0_0_12px_rgba(77,217,255,0.25)]
		`,
		ghost: `
			bg-transparent text-[#94A3B8]
			hover:text-[#4DD9FF] hover:bg-[rgba(77,217,255,0.08)]
		`,
		icon: `
			p-2.5 sm:p-3 bg-[#E8ECF0] dark:bg-[#131C2A] text-[#1A2332] dark:text-white border border-[#CBD5E1] dark:border-[#1E2B3E]
			hover:bg-white dark:hover:bg-[#182333] hover:border-[#4DD9FF] hover:text-[#0284C7] dark:hover:text-[#4DD9FF]
			hover:shadow-[0_0_14px_rgba(77,217,255,0.35)]
		`
	}[variant];

	const activeClasses = active
		? 'bg-[#1A2332] !border-[#4DD9FF] !text-[#4DD9FF] shadow-[0_0_18px_rgba(77,217,255,0.4)]'
		: '';

	const disabledClasses = disabled
		? 'opacity-40 grayscale cursor-not-allowed pointer-events-none'
		: 'cursor-pointer';

	const shapeClass = skew
		? 'clip-skew-cta'
		: chamfer
			? size === 'sm'
				? 'clip-chamfer-sm'
				: size === 'xl'
					? 'clip-chamfer-lg'
					: 'clip-chamfer-md'
			: 'rounded-xl';
</script>

<button
	{id}
	{type}
	onclick={handleClick}
	{disabled}
	class="
		relative inline-flex items-center justify-center gap-2.5
		font-display uppercase select-none transition-all duration-150
		hover:scale-[1.02] active:scale-[0.98]
		{sizeClasses}
		{variantClasses}
		{activeClasses}
		{disabledClasses}
		{shapeClass}
		{className}
	"
>
	{#if variant === 'cta'}
		<div
			class="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(77,217,255,0.15)] to-transparent opacity-60 pointer-events-none animate-pulse"
		></div>
	{/if}

	{#if variant === 'cta' || glow}
		<span class="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#4DD9FF]"></span>
	{/if}

	{#if leftIcon}
		<span class="inline-flex shrink-0 items-center justify-center">
			{@render leftIcon()}
		</span>
	{/if}

	{#if children}
		<span class="relative z-10 whitespace-nowrap">
			{@render children()}
		</span>
	{/if}

	{#if rightIcon}
		<span class="inline-flex shrink-0 items-center justify-center">
			{@render rightIcon()}
		</span>
	{/if}

	{#if badge !== undefined}
		<span
			class="absolute -top-1 -right-1 px-1.5 py-0.5 text-[10px] font-bold bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF] rounded-full shadow-[0_0_8px_rgba(77,217,255,0.6)]"
		>
			{badge}
		</span>
	{/if}
</button>
