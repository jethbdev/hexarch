<div class="unit-sprite" aria-label="Lunar Silk Sovereign tank ally">
<svg width="130" height="95" viewBox="-65 -47 130 95">
<defs>
  <!-- Ally glow — cool blue -->
  <filter id="ally-glow" x="-30%" y="-30%" width="160%" height="160%">
    <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
    <feFlood flood-color="#2266ff" flood-opacity="0.9" result="color" />
    <feComposite in="color" in2="blur" operator="in" result="glow" />
    <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
  </filter>
  <!-- Enemy glow — deep crimson -->
  <filter id="enemy-glow" x="-30%" y="-30%" width="160%" height="160%">
    <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
    <feFlood flood-color="#ff3322" flood-opacity="0.9" result="color" />
    <feComposite in="color" in2="blur" operator="in" result="glow" />
    <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
  </filter>
  <!-- Legendary extra glow - gold halo -->
  <filter id="legendary-halo" x="-40%" y="-40%" width="180%" height="180%">
    <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="blur" />
    <feFlood flood-color="#C9A227" flood-opacity="0.4" result="color" />
    <feComposite in="color" in2="blur" operator="in" result="glow" />
    <feMerge><feMergeNode in="glow" /><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
  </filter>
  <!-- Shimmer gradient for wing veins -->
  <linearGradient id="wingVein" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#7FDFFF" stop-opacity="0.9" />
    <stop offset="50%" stop-color="#F0E6D2" stop-opacity="0.6" />
    <stop offset="100%" stop-color="#C9A227" stop-opacity="0.8" />
  </linearGradient>
  <!-- Gold radial for command domes -->
  <radialGradient id="goldDome" cx="35%" cy="30%">
    <stop offset="0%" stop-color="#F0E6D2" />
    <stop offset="60%" stop-color="#C9A227" />
    <stop offset="100%" stop-color="#0B1A2F" />
  </radialGradient>
  <!-- Bioluminescent eye spots -->
  <radialGradient id="eyeGlow" cx="40%" cy="35%">
    <stop offset="0%" stop-color="#7FDFFF" />
    <stop offset="70%" stop-color="#2266ff" stop-opacity="0.5" />
    <stop offset="100%" stop-color="transparent" />
  </radialGradient>
</defs>
<ellipse cx="0" cy="34" rx="55" ry="8" fill="#0a1840" opacity="0.45" />
<g filter="url(#ally-glow)">
<ellipse cx="-6" cy="2" rx="34" ry="16" fill="#0B1A2F" stroke="#C9A227" stroke-width="0.7" />
<ellipse cx="-6" cy="2" rx="26" ry="12" fill="#0f1c30" />
<path d="M-32,-2 Q-6,6 18,-2 Q-6,-10 -32,-2 Z" fill="#122540" stroke="#C9A227" stroke-width="0.4" />
<path d="M-26,4 Q-6,10 12,4 Q-6,-2 -26,4 Z" fill="#122540" stroke="#C9A227" stroke-width="0.4" />
<path d="M-6,-8 C-26,-20 -46,-26 -56,-22 C-42,-18 -26,-12 -16,-8 Z" fill="#F0E6D2" opacity="0.8" stroke="#C9A227" stroke-width="0.5" />
<path d="M-6,12 C-26,24 -46,30 -56,26 C-42,22 -26,16 -16,12 Z" fill="#F0E6D2" opacity="0.8" stroke="#C9A227" stroke-width="0.5" />
<path d="M-6,-8 Q-26,-14 -46,-20" fill="none" stroke="#7FDFFF" stroke-width="0.4" opacity="0.5" />
<path d="M-6,12 Q-26,18 -46,24" fill="none" stroke="#7FDFFF" stroke-width="0.4" opacity="0.5" />
<line x1="-26" y1="-8" x2="-46" y2="-25" stroke="#0B1A2F" stroke-width="4" stroke-linecap="round" />
<line x1="-26" y1="-8" x2="-46" y2="-25" stroke="#C9A227" stroke-width="1.5" stroke-linecap="round" />
<circle cx="-46" cy="-25" r="3" fill="#C9A227" opacity="0.5" />
<line x1="-26" y1="12" x2="-46" y2="29" stroke="#0B1A2F" stroke-width="4" stroke-linecap="round" />
<line x1="-26" y1="12" x2="-46" y2="29" stroke="#C9A227" stroke-width="1.5" stroke-linecap="round" />
<circle cx="-46" cy="29" r="3" fill="#C9A227" opacity="0.5" />
<line x1="14" y1="-8" x2="34" y2="-25" stroke="#0B1A2F" stroke-width="4" stroke-linecap="round" />
<line x1="14" y1="-8" x2="34" y2="-25" stroke="#C9A227" stroke-width="1.5" stroke-linecap="round" />
<circle cx="34" cy="-25" r="3" fill="#C9A227" opacity="0.5" />
<line x1="14" y1="12" x2="34" y2="29" stroke="#0B1A2F" stroke-width="4" stroke-linecap="round" />
<line x1="14" y1="12" x2="34" y2="29" stroke="#C9A227" stroke-width="1.5" stroke-linecap="round" />
<circle cx="34" cy="29" r="3" fill="#C9A227" opacity="0.5" />
<circle cx="-26" cy="-8" r="2" fill="#C9A227" opacity="0.4" />
<circle cx="-26" cy="12" r="2" fill="#C9A227" opacity="0.4" />
<circle cx="14" cy="-8" r="2" fill="#C9A227" opacity="0.4" />
<circle cx="14" cy="12" r="2" fill="#C9A227" opacity="0.4" />
<path d="M18,0 Q34,-5 48,-3 Q58,-2 54,0 Q58,2 48,3 Q34,5 18,0" fill="#0B1A2F" stroke="#C9A227" stroke-width="0.6" />
<ellipse cx="54" cy="0" rx="4" ry="3" fill="#7FDFFF" opacity="0.5" />
<circle cx="58" cy="0" r="1.5" fill="#7FDFFF" opacity="0.9"><animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" /></circle>
<ellipse cx="-18" cy="-12" rx="10" ry="7" fill="#122540" stroke="#C9A227" stroke-width="0.5" />
<circle cx="-18" cy="-12" r="5" fill="#0B1A2F" />
<circle cx="-18" cy="-12" r="2.5" fill="#7FDFFF" opacity="0.7" />
<circle cx="-16" cy="-13" r="1" fill="#F0E6D2" opacity="0.8" />
<ellipse cx="28" cy="2" rx="12" ry="8" fill="#0B1A2F" stroke="#C9A227" stroke-width="0.5" />
<path d="M36,2 Q46,-2 50,0 Q46,6 36,2" fill="#F0E6D2" opacity="0.6" />
<circle cx="38" cy="2" r="2" fill="#7FDFFF" opacity="0.4" />
</g>
</svg>
</div>

<style>
	.unit-sprite {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		isolation: isolate;
	}

	.unit-sprite::before {
		content: '';
		position: absolute;
		inset: -10% -14%;
		border-radius: 999px;
		background: radial-gradient(
			ellipse at center,
			rgba(201, 162, 39, 0.22) 0%,
			rgba(127, 223, 255, 0.16) 38%,
			rgba(11, 26, 47, 0) 75%
		);
		filter: blur(8px);
		animation: lunar-aura 3.6s ease-in-out infinite;
		z-index: -1;
		pointer-events: none;
	}

	.unit-sprite :global(svg) {
		display: block;
		max-width: 100%;
		height: auto;
		animation: lunar-glow 2.8s ease-in-out infinite;
	}

	@keyframes lunar-glow {
		0%, 100% {
			filter:
				drop-shadow(0 0 5px rgba(201, 162, 39, 0.24))
				drop-shadow(0 0 10px rgba(127, 223, 255, 0.14));
		}
		50% {
			filter:
				drop-shadow(0 0 8px rgba(127, 223, 255, 0.45))
				drop-shadow(0 0 14px rgba(201, 162, 39, 0.28));
		}
	}

	@keyframes lunar-aura {
		0%, 100% {
			opacity: 0.55;
			transform: scale(0.98);
		}
		50% {
			opacity: 0.9;
			transform: scale(1.04);
		}
	}
</style>
