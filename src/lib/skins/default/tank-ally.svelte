<script lang="ts">
	interface Props {
		selected?: boolean;
		damaged?: boolean;
		critical?: boolean;
		moving?: boolean;
		attacking?: boolean;
		stealthed?: boolean;
		disabled?: boolean;
		defending?: boolean;
		direction?: 'n' | 'ne' | 'se' | 's' | 'sw' | 'nw';
		size?: number;
	}

	let {
		selected = false,
		damaged = false,
		critical = false,
		moving = false,
		attacking = false,
		stealthed = false,
		disabled = false,
		defending = false,
		direction = 'n',
		size = 32
	}: Props = $props();
</script>

<div
	class="unit-skin"
	class:critical
	class:selected
	style:opacity={stealthed ? 0.35 : 1}
	style:filter={disabled ? 'grayscale(0.8)' : 'none'}
	aria-label="Tank ally"
>
	<svg width={size} height={size} viewBox="-65 -47 130 95" xmlns="http://www.w3.org/2000/svg">
		<defs>
			<!-- Comic Gradients -->
			<linearGradient id="tk-comic-hull" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0%" stop-color="#4ade80" />
				<stop offset="35%" stop-color="#16a34a" />
				<stop offset="100%" stop-color="#052e16" />
			</linearGradient>
			<linearGradient id="tk-comic-tread" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0%" stop-color="#1e293b" />
				<stop offset="100%" stop-color="#090d14" />
			</linearGradient>
			<linearGradient id="tk-comic-top" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0%" stop-color="#86efac" />
				<stop offset="100%" stop-color="#22c55e" />
			</linearGradient>

			<!-- Glow -->
			<filter id="tk-comic-glow" x="-20%" y="-20%" width="140%" height="140%">
				<feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
				<feFlood flood-color="#22c55e" flood-opacity="0.6" result="color" />
				<feComposite in="color" in2="blur" operator="in" result="glow" />
				<feMerge>
					<feMergeNode in="glow" />
					<feMergeNode in="SourceGraphic" />
				</feMerge>
			</filter>
		</defs>

		<!-- Comic Ground Cast Shadow -->
		<ellipse cx="0" cy="32" rx="56" ry="10" fill="#040810" opacity="0.65" />

		<g filter="url(#tk-comic-glow)">
			<!-- ── HEAVY CATERPILLAR TREAD CHASSIS ── -->
			<rect
				x="-50"
				y="6"
				width="100"
				height="24"
				rx="5"
				fill="url(#tk-comic-tread)"
				stroke="#060d17"
				stroke-width="2.5"
			/>
			<!-- Road Wheels with Inked Rims -->
			<circle cx="-38" cy="18" r="6" fill="#334155" stroke="#060d17" stroke-width="2" />
			<circle cx="-20" cy="18" r="6" fill="#334155" stroke="#060d17" stroke-width="2" />
			<circle cx="-2" cy="18" r="6" fill="#334155" stroke="#060d17" stroke-width="2" />
			<circle cx="16" cy="18" r="6" fill="#334155" stroke="#060d17" stroke-width="2" />
			<circle cx="34" cy="18" r="6" fill="#334155" stroke="#060d17" stroke-width="2" />

			<circle cx="-38" cy="18" r="2" fill="#86efac" />
			<circle cx="-20" cy="18" r="2" fill="#86efac" />
			<circle cx="-2" cy="18" r="2" fill="#86efac" />
			<circle cx="16" cy="18" r="2" fill="#86efac" />
			<circle cx="34" cy="18" r="2" fill="#86efac" />

			<!-- Tread Links Graphic Teeth -->
			<line x1="-48" y1="6" x2="48" y2="6" stroke="#060d17" stroke-width="2" stroke-dasharray="4 2" />
			<line x1="-48" y1="30" x2="48" y2="30" stroke="#060d17" stroke-width="2" stroke-dasharray="4 2" />

			<!-- ── ARMORED TANK HULL ── -->
			<polygon
				points="-42,-6 38,-6 48,6 -48,6"
				fill="url(#tk-comic-hull)"
				stroke="#060d17"
				stroke-width="2.5"
				stroke-linejoin="round"
			/>
			<line x1="-40" y1="-4" x2="36" y2="-4" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />

			<!-- ── REVOLVING ASSAULT TURRET ── -->
			<polygon
				points="-24,-24 16,-24 22,-8 -28,-8"
				fill="url(#tk-comic-top)"
				stroke="#060d17"
				stroke-width="2.5"
				stroke-linejoin="round"
			/>
			<line x1="-22" y1="-22" x2="14" y2="-22" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />

			<!-- Commander Cupola Hatch -->
			<ellipse cx="-6" cy="-24" rx="7" ry="3" fill="#15803d" stroke="#060d17" stroke-width="1.8" />
			<!-- Cyan Optic Sensor -->
			<circle cx="-6" cy="-24" r="1.5" fill="#38bdf8" filter="drop-shadow(0 0 3px #38bdf8)" />

			<!-- ── HIGH-VELOCITY CANNON BARREL ── -->
			<rect x="18" y="-18" width="46" height="6" rx="1.5" fill="url(#tk-comic-top)" stroke="#060d17" stroke-width="2.5" />
			<line x1="20" y1="-16" x2="62" y2="-16" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" />
			
			<!-- Heavy Muzzle Brake -->
			<rect x="58" y="-21" width="8" height="12" rx="1.5" fill="#15803d" stroke="#060d17" stroke-width="2" />
			<circle cx="66" cy="-15" r="2" fill="#67e8f9" filter="drop-shadow(0 0 4px #22c55e)" />
		</g>
	</svg>
</div>

<style>
	.unit-skin {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), filter 0.2s ease;
	}
	.unit-skin:hover {
		transform: scale(1.08) translateY(-2px);
	}
	.selected {
		filter: drop-shadow(0 0 12px #22c55e);
	}
	.critical {
		animation: comicCritPulse 1s infinite alternate;
	}
	@keyframes comicCritPulse {
		0% { filter: drop-shadow(0 0 4px #ef4444); }
		100% { filter: drop-shadow(0 0 16px #ef4444); }
	}
</style>
