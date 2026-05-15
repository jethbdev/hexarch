<div class="unit-sprite" aria-label="Lunar Silk Sovereign battleship ally">
<svg width="160" height="110" viewBox="-80 -60 160 120">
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
<ellipse cx="0" cy="40" rx="70" ry="9" fill="#0a1840" opacity="0.45" />
<g filter="url(#ally-glow)">
<path d="M-72,10 Q-30,15 30,12 Q68,10 76,0 Q68,-10 30,-8 Q-30,-5 -72,-8 Z" fill="#0B1A2F" stroke="#C9A227" stroke-width="0.7" />
<line x1="-62" y1="0" x2="62" y2="0" stroke="#C9A227" stroke-width="0.3" opacity="0.4" />
<line x1="-58" y1="4" x2="58" y2="4" stroke="#C9A227" stroke-width="0.3" opacity="0.4" />
<line x1="-54" y1="-4" x2="54" y2="-4" stroke="#C9A227" stroke-width="0.3" opacity="0.4" />
<path d="M-22,-8 C-2,-35 28,-50 68,-52 C38,-48 8,-42 -12,-35 C-28,-28 -32,-18 -28,-8 Z" fill="#F0E6D2" opacity="0.85" stroke="#C9A227" stroke-width="0.6" />
<path d="M-18,-8 C2,-25 22,-38 52,-42 C28,-38 2,-32 -12,-28 C-22,-22 -24,-15 -20,-8 Z" fill="#F0E6D2" opacity="0.7" stroke="#C9A227" stroke-width="0.5" />
<path d="M-22,8 C-2,35 28,50 68,52 C38,48 8,42 -12,35 C-28,28 -32,18 -28,8 Z" fill="#F0E6D2" opacity="0.85" stroke="#C9A227" stroke-width="0.6" />
<path d="M-18,8 C2,25 22,38 52,42 C28,38 2,32 -12,28 C-22,22 -24,15 -20,8 Z" fill="#F0E6D2" opacity="0.7" stroke="#C9A227" stroke-width="0.5" />
<path d="M-22,-8 Q8,-25 48,-40" fill="none" stroke="#7FDFFF" stroke-width="0.6" opacity="0.6" />
<path d="M-22,8 Q8,25 48,40" fill="none" stroke="#7FDFFF" stroke-width="0.6" opacity="0.6" />
<path d="M-18,-8 Q2,-20 22,-32" fill="none" stroke="#7FDFFF" stroke-width="0.5" opacity="0.5" />
<path d="M-18,8 Q2,20 22,32" fill="none" stroke="#7FDFFF" stroke-width="0.5" opacity="0.5" />
<rect x="-32" y="-22" width="26" height="14" rx="1" fill="#0B1A2F" stroke="#C9A227" stroke-width="0.5" />
<rect x="-26" y="-30" width="18" height="10" rx="1" fill="#122540" stroke="#C9A227" stroke-width="0.5" />
<rect x="-20" y="-38" width="12" height="10" rx="1" fill="#0B1A2F" stroke="#C9A227" stroke-width="0.5" />
<rect x="-16" y="-44" width="8" height="8" rx="0.5" fill="#C9A227" opacity="0.3" />
<path d="M-58,-12 A10,10 0 0,1 -38,-12 A8,8 0 0,0 -58,-12" fill="#C9A227" opacity="0.25" stroke="#C9A227" stroke-width="0.6" />
<circle cx="-48" cy="-12" r="3" fill="#7FDFFF" opacity="0.6"><animate attributeName="opacity" values="0.4;0.9;0.4" dur="2.3s" repeatCount="indefinite" /></circle>
<path d="M38,-12 A10,10 0 0,1 58,-12 A8,8 0 0,0 38,-12" fill="#C9A227" opacity="0.25" stroke="#C9A227" stroke-width="0.6" />
<circle cx="48" cy="-12" r="3" fill="#7FDFFF" opacity="0.6"><animate attributeName="opacity" values="0.4;0.9;0.4" dur="3s" repeatCount="indefinite" /></circle>
<line x1="-14" y1="-44" x2="-14" y2="-52" stroke="#C9A227" stroke-width="1.5" />
<path d="M-14,-52 Q-4,-50 2,-48 Q-4,-46 -14,-48" fill="#F0E6D2" opacity="0.8" />
<ellipse cx="70" cy="0" rx="4" ry="2" fill="#7FDFFF" opacity="0.5" />
<ellipse cx="-70" cy="0" rx="3" ry="2" fill="#7FDFFF" opacity="0.4" />
<circle cx="74" cy="-2" r="1" fill="#7FDFFF" opacity="0.7"><animate attributeName="opacity" values="0.5;1;0.5" dur="1.6s" repeatCount="indefinite" /></circle>
<circle cx="50" cy="-48" r="1" fill="#F0E6D2" opacity="0.3" />
<circle cx="60" cy="-42" r="0.8" fill="#7FDFFF" opacity="0.25" />
<circle cx="50" cy="48" r="1" fill="#F0E6D2" opacity="0.3" />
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
