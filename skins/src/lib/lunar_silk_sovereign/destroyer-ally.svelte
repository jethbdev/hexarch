<div class="unit-sprite" aria-label="Lunar Silk Sovereign destroyer ally">
<svg width="150" height="120" viewBox="-75 -60 150 120">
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
<defs>
  <linearGradient id="destHull" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#122540" />
    <stop offset="100%" stop-color="#0B1A2F" />
  </linearGradient>
</defs>
<!-- shadow -->
<ellipse cx="0" cy="44" rx="58" ry="8" fill="#0a1840" opacity="0.45" />
<!-- hull — refined organic chitin shape -->
<path d="M-56,9 Q-22,14 20,11 Q46,9 60,0 Q46,-9 20,-7 Q-22,-4 -56,-9 Z" fill="url(#destHull)" stroke="#C9A227" stroke-width="0.7" filter="url(#legendary-halo)" />
<!-- hull midrib -->
<path d="M-52,-3 Q20,-1 58,0" fill="none" stroke="#C9A227" stroke-width="0.35" opacity="0.45" />
<path d="M-52,3 Q20,2 58,0" fill="none" stroke="#C9A227" stroke-width="0.35" opacity="0.35" />
<!-- mandible prow -->
<path d="M60,-2 L74,-12 L68,-5 L74,0 L68,5 L74,12 L60,2 Z" fill="#0B1A2F" stroke="#C9A227" stroke-width="0.6" />
<circle cx="74" cy="0" r="1.8" fill="#7FDFFF" opacity="0.9"><animate attributeName="opacity" values="0.5;1;0.5" dur="1.8s" repeatCount="indefinite" /></circle>
<!-- UPPER wing-sail — large sweeping moth wing, richly detailed -->
<path d="M10,-7 C28,-26 52,-44 72,-54 C48,-46 24,-38 6,-28 C-10,-20 -16,-10 -10,-7 Z" fill="#F0E6D2" opacity="0.92" stroke="#C9A227" stroke-width="0.6">
  <animate attributeName="opacity" values="0.88;1;0.88" dur="3s" repeatCount="indefinite" />
</path>
<!-- upper wing secondary blade -->
<path d="M10,-7 C24,-22 44,-38 62,-48 C40,-40 20,-32 4,-24 C-8,-18 -12,-10 -8,-7 Z" fill="#F0E6D2" opacity="0.65" stroke="#C9A227" stroke-width="0.4" />
<!-- upper wing veins -->
<path d="M10,-7 Q30,-26 56,-48" fill="none" stroke="url(#wingVein)" stroke-width="0.7" opacity="0.8" />
<path d="M6,-9 Q22,-28 44,-46" fill="none" stroke="#7FDFFF" stroke-width="0.5" opacity="0.55" />
<path d="M14,-8 Q34,-24 58,-42" fill="none" stroke="#C9A227" stroke-width="0.4" opacity="0.5" />
<path d="M18,-8 Q38,-20 62,-36" fill="none" stroke="#7FDFFF" stroke-width="0.3" opacity="0.4" />
<!-- upper wing eye-spot -->
<ellipse cx="44" cy="-32" rx="4" ry="5" fill="#0B1A2F" stroke="#C9A227" stroke-width="0.5" opacity="0.7" />
<circle cx="44" cy="-32" r="2.5" fill="#7FDFFF" opacity="0.5"><animate attributeName="opacity" values="0.3;0.8;0.3" dur="2.5s" repeatCount="indefinite" /></circle>
<!-- LOWER wing-sail -->
<path d="M10,7 C28,26 52,44 72,54 C48,46 24,38 6,28 C-10,20 -16,10 -10,7 Z" fill="#F0E6D2" opacity="0.92" stroke="#C9A227" stroke-width="0.6">
  <animate attributeName="opacity" values="0.88;1;0.88" dur="3s" begin="1.5s" repeatCount="indefinite" />
</path>
<path d="M10,7 C24,22 44,38 62,48 C40,40 20,32 4,24 C-8,18 -12,10 -8,7 Z" fill="#F0E6D2" opacity="0.65" stroke="#C9A227" stroke-width="0.4" />
<!-- lower wing veins -->
<path d="M10,7 Q30,26 56,48" fill="none" stroke="url(#wingVein)" stroke-width="0.7" opacity="0.8" />
<path d="M6,9 Q22,28 44,46" fill="none" stroke="#7FDFFF" stroke-width="0.5" opacity="0.55" />
<path d="M14,8 Q34,24 58,42" fill="none" stroke="#C9A227" stroke-width="0.4" opacity="0.5" />
<!-- lower wing eye-spot -->
<ellipse cx="44" cy="32" rx="4" ry="5" fill="#0B1A2F" stroke="#C9A227" stroke-width="0.5" opacity="0.7" />
<circle cx="44" cy="32" r="2.5" fill="#7FDFFF" opacity="0.5"><animate attributeName="opacity" values="0.3;0.8;0.3" dur="2.5s" begin="1.2s" repeatCount="indefinite" /></circle>
<!-- amber command dome -->
<ellipse cx="-12" cy="-5" rx="14" ry="9" fill="#C9A227" opacity="0.18" stroke="#C9A227" stroke-width="0.7" />
<ellipse cx="-12" cy="-5" rx="10" ry="6" fill="url(#goldDome)" opacity="0.5" stroke="#C9A227" stroke-width="0.4" />
<circle cx="-10" cy="-6" r="2" fill="#F0E6D2" opacity="0.7" />
<!-- scale markings on hull -->
<ellipse cx="-36" cy="2" rx="7" ry="3.5" fill="#122540" stroke="#C9A227" stroke-width="0.3" />
<ellipse cx="-20" cy="3" rx="7" ry="3.5" fill="#122540" stroke="#C9A227" stroke-width="0.3" />
<ellipse cx="-4" cy="2.5" rx="7" ry="3.5" fill="#122540" stroke="#C9A227" stroke-width="0.3" />
<ellipse cx="14" cy="1.5" rx="7" ry="3.5" fill="#122540" stroke="#C9A227" stroke-width="0.3" />
<ellipse cx="32" cy="0.5" rx="7" ry="3.5" fill="#122540" stroke="#C9A227" stroke-width="0.3" />
<!-- silk trail at stern -->
<path d="M-56,0 Q-70,-10 -78,-7" fill="none" stroke="#F0E6D2" stroke-width="1.2" opacity="0.6" />
<path d="M-56,3 Q-70,14 -78,11" fill="none" stroke="#F0E6D2" stroke-width="1.2" opacity="0.6" />
<path d="M-54,-3 Q-68,-16 -76,-14" fill="none" stroke="#7FDFFF" stroke-width="0.7" opacity="0.45" />
<!-- sparkle highlights -->
<circle cx="-50" cy="-3" r="1.2" fill="#7FDFFF" opacity="0.7"><animate attributeName="opacity" values="0.4;1;0.4" dur="2.2s" repeatCount="indefinite" /></circle>
<circle cx="50" cy="-40" r="0.9" fill="#F0E6D2" opacity="0.5"><animate attributeName="opacity" values="0.3;0.9;0.3" dur="3.1s" repeatCount="indefinite" /></circle>
<circle cx="62" cy="42" r="0.8" fill="#C9A227" opacity="0.5"><animate attributeName="opacity" values="0.3;0.8;0.3" dur="2.8s" begin="1s" repeatCount="indefinite" /></circle>
<circle cx="-30" cy="-48" r="0.7" fill="#7FDFFF" opacity="0.3" />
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
