<script lang="ts">
	import '$lib/animations/providers/benin_bronze/beninBronze.css';

	interface Props {
		size?: number;
	}
	let { size = 32 }: Props = $props();
	const id = 'bbn-de';
</script>

<div class="unit-skin benin-unit" aria-label="Benin Bronze destroyer enemy">
	<svg width={size} height={size} viewBox="-70 -55 140 110" xmlns="http://www.w3.org/2000/svg">
		<defs>
			<filter id="{id}-enemy-glow" x="-30%" y="-30%" width="160%" height="160%">
				<feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur" />
				<feFlood flood-color="#ff3322" flood-opacity="0.8" result="color" />
				<feComposite in="color" in2="blur" operator="in" result="glow" />
				<feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
			</filter>
			<radialGradient id="{id}-core" cx="50%" cy="50%" r="50%">
				<stop offset="0%" stop-color="#F0C060" />
				<stop offset="100%" stop-color="#C87A2A" stop-opacity="0.3" />
			</radialGradient>
			<linearGradient id="{id}-flange" x1="0" x2="1" y1="0" y2="0">
				<stop offset="0%" stop-color="#7A4A14" />
				<stop offset="50%" stop-color="#C87A2A" />
				<stop offset="100%" stop-color="#4A2C0A" />
			</linearGradient>
		</defs>
		<g filter="url(#{id}-enemy-glow)">
			<ellipse cx="0" cy="38" rx="52" ry="7" fill="#050d18" opacity="0.4" />
			<path
				d="M -55,8 C -40,-12 10,-28 50,-5 C 30,-2 20,2 10,4 C -10,6 -30,14 -55,20 Z"
				fill="#5C3410"
				stroke="#C87A2A"
				stroke-width="0.8"
			/>
			<path
				d="M -55,20 C -30,14 -10,6 10,4 C 20,2 30,-2 50,-5 C 60,5 55,15 50,18 C 20,16 0,14 -20,16 C -38,18 -48,24 -55,28 Z"
				fill="#4A2C0A"
				stroke="#C87A2A"
				stroke-width="0.7"
			/>
			<path
				d="M 50,-5 C 55,-2 62,6 55,14 C 60,8 62,5 50,-5 Z"
				fill="#7A4A14"
				stroke="#E8A850"
				stroke-width="0.6"
			/>
			<path d="M -55,8 L -62,0 L -55,20 Z" fill="#5C3410" stroke="#C87A2A" stroke-width="0.5" />
			<rect x="-48" y="12" width="90" height="4" rx="1" fill="#3A1A08" stroke="#C87A2A" stroke-width="0.6" />
			<line x1="-30" y1="8" x2="-30" y2="20" stroke="#C87A2A" stroke-width="0.5" opacity="0.7" />
			<line x1="-10" y1="6" x2="-10" y2="20" stroke="#C87A2A" stroke-width="0.5" opacity="0.7" />
			<line x1="10" y1="6" x2="10" y2="18" stroke="#C87A2A" stroke-width="0.5" opacity="0.7" />
			<line x1="28" y1="5" x2="28" y2="17" stroke="#C87A2A" stroke-width="0.5" opacity="0.6" />
			<rect x="-8" y="4" width="16" height="10" rx="2" fill="#3A1A08" stroke="#E8A850" stroke-width="0.8" />
			<circle
				cx="0"
				cy="9"
				r="4"
				fill="url(#{id}-core)"
				opacity="0.9"
				style="animation: bb-bell-glow 2.8s ease-in-out infinite"
			/>
			<polygon points="0,5 3,9 0,13 -3,9" fill="none" stroke="#F0C060" stroke-width="0.7" opacity="0.9" />
			<polygon points="-20,2 -16,6 -20,10 -24,6" fill="none" stroke="#E8A850" stroke-width="0.5" opacity="0.65" />
			<polygon points="15,1 18,4 15,7 12,4" fill="none" stroke="#E8A850" stroke-width="0.5" opacity="0.6" />
			<circle cx="-40" cy="5" r="1" fill="#E8A850" opacity="0.7" />
			<circle cx="-32" cy="3" r="1" fill="#E8A850" opacity="0.7" />
			<circle cx="-24" cy="1" r="1" fill="#E8A850" opacity="0.6" />
			<path d="M -48,16 L -30,16" stroke="#5A9A70" stroke-width="0.7" opacity="0.6" />
			<path d="M 10,15 L 32,15" stroke="#5A9A70" stroke-width="0.7" opacity="0.6" />
			<path
				d="M -50,10 C -30,-6 20,-16 46,-3"
				stroke="#2A1008"
				stroke-width="1.2"
				fill="none"
				opacity="0.5"
			/>
			<circle cx="20" cy="11" r="0.9" fill="#E8A850" opacity="0.65" />
			<circle cx="36" cy="10" r="0.9" fill="#E8A850" opacity="0.6" />
			<circle cx="44" cy="8" r="0.8" fill="#E8A850" opacity="0.55" />
			<circle cx="48" cy="5" r="1.2" fill="#5A9A70" opacity="0.8" />
			<circle cx="43" cy="2" r="0.8" fill="#5A9A70" opacity="0.7" />
			<g style="animation: bb-knotwork-spin 4s linear infinite; transform-origin: 0px 9px">
				<circle cx="0" cy="-3" r="1.5" fill="none" stroke="#E8A850" stroke-width="0.7" opacity="0.6" />
				<circle cx="9" cy="9" r="1.2" fill="none" stroke="#E8A850" stroke-width="0.7" opacity="0.5" />
				<circle cx="0" cy="21" r="1.2" fill="none" stroke="#E8A850" stroke-width="0.7" opacity="0.5" />
				<circle cx="-9" cy="9" r="1.2" fill="none" stroke="#E8A850" stroke-width="0.7" opacity="0.5" />
			</g>
			<line
				x1="-46"
				y1="14"
				x2="46"
				y2="14"
				stroke="#D4880A"
				stroke-width="0.9"
				opacity="0.4"
				style="animation: bb-bronze-shimmer 0.7s ease-in-out infinite"
			/>
		</g>
	</svg>
</div>

<style>
	.benin-unit {
		display: flex;
		align-items: center;
		justify-content: center;
	}
</style>
