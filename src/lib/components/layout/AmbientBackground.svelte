<div class="ambient-bg" aria-hidden="true">
	<!-- Titanium Slate Ambient Depth Gradient -->
	<div class="titanium-depth"></div>

	<!-- Hexagonal Grid SVG Layer -->
	<svg class="hex-svg" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
		<defs>
			<!-- Pure Regular Hexagon Honeycomb Pattern (Cyan) -->
			<pattern id="hex-grid-cyan" width="69.282" height="120" patternUnits="userSpaceOnUse">
				<path
					d="M0 20 L34.641 0 L69.282 20 L69.282 60 L34.641 80 L0 60 Z M34.641 80 L34.641 120"
					fill="none"
					stroke="var(--cyan)"
					stroke-width="1"
					stroke-opacity="0.14"
				/>
			</pattern>

			<!-- Pure Regular Hexagon Honeycomb Pattern (Red / Threat) -->
			<pattern id="hex-grid-red" width="69.282" height="120" patternUnits="userSpaceOnUse">
				<path
					d="M0 20 L34.641 0 L69.282 20 L69.282 60 L34.641 80 L0 60 Z M34.641 80 L34.641 120"
					fill="none"
					stroke="var(--red)"
					stroke-width="1"
					stroke-opacity="0.09"
				/>
			</pattern>

			<!-- Radial Vignette Masks -->
			<radialGradient id="hex-vignette-tl" cx="15%" cy="15%" r="75%">
				<stop offset="0%" stop-color="#fff" stop-opacity="1" />
				<stop offset="45%" stop-color="#fff" stop-opacity="0.6" />
				<stop offset="85%" stop-color="#fff" stop-opacity="0" />
			</radialGradient>

			<radialGradient id="hex-vignette-br" cx="85%" cy="85%" r="75%">
				<stop offset="0%" stop-color="#fff" stop-opacity="1" />
				<stop offset="45%" stop-color="#fff" stop-opacity="0.5" />
				<stop offset="85%" stop-color="#fff" stop-opacity="0" />
			</radialGradient>

			<mask id="mask-hex-tl">
				<rect width="100%" height="100%" fill="url(#hex-vignette-tl)" />
			</mask>

			<mask id="mask-hex-br">
				<rect width="100%" height="100%" fill="url(#hex-vignette-br)" />
			</mask>
		</defs>

		<!-- Render Cyan Honeycomb (Top-Left quadrant) -->
		<rect width="100%" height="100%" fill="url(#hex-grid-cyan)" mask="url(#mask-hex-tl)" />

		<!-- Render Red Honeycomb (Bottom-Right quadrant) -->
		<rect width="100%" height="100%" fill="url(#hex-grid-red)" mask="url(#mask-hex-br)" />
	</svg>

	<!-- Ambient Lighting Orbs -->
	<div class="orb orb-cyan"></div>
	<div class="orb orb-red"></div>
	<div class="orb orb-amber"></div>

	<!-- Tactical Scanline Beam -->
	<div class="scan"></div>
</div>

<style>
	.ambient-bg {
		position: fixed;
		inset: 0;
		z-index: 0;
		pointer-events: none;
		overflow: hidden;
		background: radial-gradient(circle at 50% 30%, #131a24 0%, #0d131a 100%);
	}

	.titanium-depth {
		position: absolute;
		inset: 0;
		background:
			radial-gradient(ellipse 70% 50% at 50% 50%, rgba(30, 43, 58, 0.4) 0%, transparent 80%),
			linear-gradient(180deg, rgba(197, 209, 220, 0.03) 0%, transparent 30%, rgba(0, 0, 0, 0.25) 100%);
	}

	.hex-svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.ambient-bg .orb {
		position: absolute;
		border-radius: 50%;
		filter: blur(90px);
		opacity: 0.35;
	}
	.ambient-bg .orb-cyan {
		width: 480px;
		height: 480px;
		left: -160px;
		top: -180px;
		background: radial-gradient(circle, rgba(62, 230, 255, 0.12), transparent 70%);
		animation: orbFloat 30s ease-in-out infinite;
	}
	.ambient-bg .orb-red {
		width: 440px;
		height: 440px;
		right: -180px;
		bottom: -160px;
		background: radial-gradient(circle, rgba(255, 70, 85, 0.09), transparent 70%);
		animation: orbFloat 34s ease-in-out infinite reverse;
	}
	.ambient-bg .orb-amber {
		width: 340px;
		height: 340px;
		right: 12%;
		top: -140px;
		background: radial-gradient(circle, rgba(255, 176, 32, 0.06), transparent 70%);
		animation: orbFloat 38s ease-in-out infinite;
	}

	@keyframes orbFloat {
		0%,
		100% {
			transform: translate(0, 0);
		}
		50% {
			transform: translate(30px, -20px);
		}
	}

	.ambient-bg .scan {
		position: absolute;
		left: 0;
		right: 0;
		height: 1px;
		top: -1px;
		opacity: 0.15;
		background: linear-gradient(90deg, transparent, rgba(62, 230, 255, 0.9), transparent);
		box-shadow: 0 0 12px 1px rgba(62, 230, 255, 0.35);
		animation: vScan 14s linear infinite;
	}

	@keyframes vScan {
		0% {
			top: -2px;
		}
		100% {
			top: 100vh;
		}
	}
</style>


