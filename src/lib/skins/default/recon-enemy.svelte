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

	const color = '#ff3355';
	const darkColor = '#cc2244';
</script>

<div
	class="unit-skin"
	class:critical
	class:selected
	style:opacity={stealthed ? 0.35 : 1}
	style:filter={disabled ? 'grayscale(0.8)' : 'none'}
	aria-label="Recon enemy"
>
	<svg width={size} height={size} viewBox="-60 -45 120 90" xmlns="http://www.w3.org/2000/svg">
		<defs>
			<filter id="ally-glow" x="-20%" y="-20%" width="140%" height="140%">
				<feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur" />
				<feFlood flood-color="#2266ff" flood-opacity="0.85" result="color" />
				<feComposite in="color" in2="blur" operator="in" result="glow" />
				<feMerge>
					<feMergeNode in="glow" />
					<feMergeNode in="SourceGraphic" />
				</feMerge>
			</filter>
			<filter id="enemy-glow" x="-20%" y="-20%" width="140%" height="140%">
				<feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur" />
				<feFlood flood-color="#ff3322" flood-opacity="0.85" result="color" />
				<feComposite in="color" in2="blur" operator="in" result="glow" />
				<feMerge>
					<feMergeNode in="glow" />
					<feMergeNode in="SourceGraphic" />
				</feMerge>
			</filter>
		</defs>
		<ellipse cx="0" cy="30" rx="48" ry="7" fill="#1a0808" opacity="0.4" />
		<g filter="url(#enemy-glow)" transform="scale(-1,1)">
			<rect
				x="-42"
				y="2"
				width="84"
				height="18"
				rx="2"
				fill="#2a3c1e"
				stroke="#1e2e14"
				stroke-width="0.7"
			/>
			<line x1="-42" y1="8" x2="42" y2="8" stroke="#162210" stroke-width="0.5" opacity="0.6" />
			<line x1="-42" y1="14" x2="42" y2="14" stroke="#162210" stroke-width="0.4" opacity="0.4" />
			<rect
				x="-26"
				y="-10"
				width="40"
				height="14"
				rx="2"
				fill="#32481e"
				stroke="#243618"
				stroke-width="0.5"
			/>
			<rect
				x="-24"
				y="-8"
				width="36"
				height="5"
				rx="1"
				fill="#1e2c14"
				stroke="#162210"
				stroke-width="0.3"
				opacity="0.6"
			/>
			<ellipse cx="4" cy="-22" rx="12" ry="9" fill="#28401a" stroke="#1e3014" stroke-width="0.7" />
			<circle cx="4" cy="-22" r="6" fill="#223818" />
			<circle cx="4" cy="-22" r="2.5" fill="#1a2c12" />
			<line x1="4" y1="-31" x2="4" y2="-40" stroke="#4a7a9b" stroke-width="1.2" opacity="0.8" />
			<line x1="4" y1="-40" x2="-6" y2="-36" stroke="#2af" stroke-width="0.8" opacity="0.6" />
			<line x1="4" y1="-40" x2="14" y2="-36" stroke="#2af" stroke-width="0.8" opacity="0.6" />
			<circle cx="4" cy="-40" r="1.5" fill="#2af" opacity="0.85" />
			<ellipse
				cx="4"
				cy="-40"
				rx="10"
				ry="5"
				fill="none"
				stroke="#2af"
				stroke-width="0.9"
				opacity="0.6"
			/>
			<ellipse
				cx="4"
				cy="-40"
				rx="6"
				ry="3"
				fill="none"
				stroke="#2af"
				stroke-width="0.6"
				opacity="0.4"
			/>
			<circle cx="-36" cy="11" r="8" fill="#1a2610" stroke="#243618" stroke-width="0.5" />
			<circle cx="-36" cy="11" r="5" fill="#121c0c" />
			<circle cx="-36" cy="11" r="2" fill="#0c1408" />
			<circle cx="4" cy="11" r="8" fill="#1a2610" stroke="#243618" stroke-width="0.5" />
			<circle cx="4" cy="11" r="5" fill="#121c0c" />
			<circle cx="4" cy="11" r="2" fill="#0c1408" />
			<circle cx="38" cy="11" r="8" fill="#1a2610" stroke="#243618" stroke-width="0.5" />
			<circle cx="38" cy="11" r="5" fill="#121c0c" />
			<circle cx="38" cy="11" r="2" fill="#0c1408" />
			<line x1="-42" y1="-6" x2="-42" y2="20" stroke="#1e2c14" stroke-width="2.5" />
			<line x1="42" y1="-4" x2="42" y2="20" stroke="#1e2c14" stroke-width="2.5" />
		</g>

		{#if selected}
			<circle
				cx="0"
				cy="0"
				r="52"
				fill="none"
				stroke={color}
				stroke-width="2"
				stroke-dasharray="4 2"
				opacity="0.8"
			/>
		{/if}

		{#if damaged}
			<line x1="-30" y1="-20" x2="30" y2="20" stroke="#ffcc44" stroke-width="1.5" opacity="0.7" />
			<line x1="-20" y1="20" x2="30" y2="-15" stroke="#ffcc44" stroke-width="1" opacity="0.5" />
		{/if}

		{#if defending}
			<ellipse
				cx="0"
				cy="0"
				rx="55"
				ry="30"
				fill="none"
				stroke="#22ee88"
				stroke-width="1.5"
				stroke-dasharray="4 3"
				opacity="0.6"
			/>
		{/if}
	</svg>
</div>

<style>
	.unit-skin {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 100%;
	}
	.unit-skin :global(svg) {
		display: block;
		max-width: 100%;
		height: auto;
	}
	.critical {
		animation: critical-pulse 1s ease-in-out infinite;
	}
	.selected {
		filter: drop-shadow(0 0 4px rgba(255, 51, 85, 0.5));
	}
	@keyframes critical-pulse {
		0%,
		100% {
			opacity: 1;
		}
		50% {
			opacity: 0.5;
		}
	}
</style>
