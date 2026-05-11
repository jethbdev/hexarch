<script lang="ts">
	/**
	 * AnimationLayer.svelte
	 * A transparent SVG overlay that animation engine functions draw into.
	 * Sits above EffectsLayer (terrain FX) but below unit DOM elements.
	 * Receives no props — the AnimationController draws directly into this SVG.
	 */
	import { onMount } from 'svelte';

	interface Props {
		viewBox: string;
		onMount?: (svg: SVGSVGElement) => void;
	}

	let { viewBox, onMount: onMountCb }: Props = $props();
	let svgEl: SVGSVGElement;

	onMount(() => {
		onMountCb?.(svgEl);
	});
</script>

<svg
	bind:this={svgEl}
	class="animation-layer"
	{viewBox}
	xmlns="http://www.w3.org/2000/svg"
	style:pointer-events="none"
	style:overflow="visible"
>
	<!-- Animations are drawn here imperatively by the engine helpers -->
</svg>

<style>
	.animation-layer {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		z-index: 3;

		/* All CSS keyframe animations used by engine helpers */
		--anim-duration-fast: 0.22s;
		--anim-duration-mid: 0.55s;
		--anim-duration-slow: 1.1s;
	}

	/* ── Float text ─────────────────────────────────── */
	:global(.animation-layer text) {
		pointer-events: none;
		user-select: none;
	}

	/*
	 * All @keyframes live here — engine helpers set element.style.animation
	 * to reference these names.
	 */
	@keyframes anim-float-text {
		0% {
			opacity: 0;
			transform: translateY(0);
		}
		15% {
			opacity: 1;
		}
		80% {
			opacity: 0.9;
			transform: translateY(-22px);
		}
		100% {
			opacity: 0;
			transform: translateY(-28px);
		}
	}

	@keyframes anim-muzzle-flash {
		0% {
			opacity: 0.9;
			r: 4;
		}
		100% {
			opacity: 0;
			r: 12;
		}
	}

	@keyframes anim-shockwave {
		0% {
			opacity: 0.7;
			stroke-width: 2.5;
		}
		100% {
			opacity: 0;
			stroke-width: 0.5;
			transform: scale(2.2);
		}
	}

	@keyframes anim-impact-pop {
		0% {
			opacity: 0.6;
			transform: scale(0.3);
		}
		50% {
			opacity: 0.8;
			transform: scale(1.1);
		}
		100% {
			opacity: 0;
			transform: scale(1.6);
		}
	}

	@keyframes anim-spark-fly {
		0% {
			opacity: 0.9;
		}
		100% {
			opacity: 0;
			transform: translate(var(--dx), var(--dy)) scale(0.2);
		}
	}

	@keyframes anim-sonar-expand {
		0% {
			opacity: 0.7;
			r: 4;
		}
		100% {
			opacity: 0;
			r: 80;
		}
	}

	@keyframes anim-reveal-flash {
		0% {
			opacity: 0;
		}
		30% {
			opacity: 0.7;
		}
		100% {
			opacity: 0;
		}
	}

	@keyframes anim-data-pop {
		0% {
			opacity: 0;
			transform: scale(0.5);
		}
		20% {
			opacity: 1;
			transform: scale(1.05);
		}
		80% {
			opacity: 0.9;
			transform: scale(1);
		}
		100% {
			opacity: 0;
		}
	}

	@keyframes anim-data-beam {
		0% {
			opacity: 0;
			stroke-dashoffset: 60;
		}
		30% {
			opacity: 0.8;
		}
		100% {
			opacity: 0;
			stroke-dashoffset: 0;
		}
	}

	@keyframes anim-water-ripple {
		0% {
			opacity: 0.6;
			rx: 4;
			ry: 2;
		}
		100% {
			opacity: 0;
			rx: 52;
			ry: 18;
		}
	}

	@keyframes anim-water-surge {
		0% {
			opacity: 0.7;
			ry: 3;
		}
		100% {
			opacity: 0;
			ry: 16;
			rx: 28;
		}
	}

	@keyframes anim-droplet-up {
		0% {
			opacity: 0.85;
			transform: translate(0, 0);
		}
		100% {
			opacity: 0;
			transform: translate(var(--dx), var(--dy));
		}
	}

	@keyframes anim-droplet-fall {
		0% {
			opacity: 0.65;
			transform: translateY(0);
		}
		100% {
			opacity: 0;
			transform: translateY(var(--dy2));
		}
	}

	@keyframes anim-foam-blob {
		0% {
			opacity: 0;
			r: 2;
		}
		40% {
			opacity: 0.5;
		}
		100% {
			opacity: 0;
			r: 9;
		}
	}

	@keyframes anim-emp-wave {
		0% {
			opacity: 0.8;
			r: 4;
			stroke-width: 2;
		}
		100% {
			opacity: 0;
			r: 60;
			stroke-width: 0.5;
		}
	}

	@keyframes anim-emp-zap {
		0%,
		20%,
		60% {
			opacity: 0.9;
		}
		40%,
		80% {
			opacity: 0.2;
		}
		100% {
			opacity: 0;
		}
	}

	@keyframes anim-aoe-ring {
		0% {
			opacity: 0.6;
			r: 8;
		}
		100% {
			opacity: 0;
			r: 52;
		}
	}

	@keyframes anim-napalm-pool {
		0% {
			opacity: 0;
			r: 2;
		}
		30% {
			opacity: 0.7;
		}
		100% {
			opacity: 0;
			r: 14;
		}
	}

	@keyframes anim-scan-spin {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}

	@keyframes anim-cannon-charge {
		0% {
			opacity: 0;
			r: 2;
		}
		70% {
			opacity: 0.9;
			r: 12;
		}
		100% {
			opacity: 0.7;
			r: 8;
		}
	}

	@keyframes anim-unit-shake {
		0%,
		100% {
			transform: translateX(0);
		}
		20% {
			transform: translateX(-5px);
		}
		40% {
			transform: translateX(6px);
		}
		60% {
			transform: translateX(-4px);
		}
		80% {
			transform: translateX(3px);
		}
	}

	@keyframes anim-speed-trail {
		0% {
			opacity: 0.6;
		}
		100% {
			opacity: 0;
			transform: translateX(-18px);
		}
	}

	@keyframes anim-shield-absorb {
		0% {
			opacity: 0.9;
			stroke-width: 4;
		}
		100% {
			opacity: 0;
			stroke-width: 0.5;
			transform: scale(1.8);
		}
	}

	@keyframes anim-critical-pulse {
		0%,
		100% {
			opacity: 1;
		}
		50% {
			opacity: 0.4;
		}
	}
</style>
