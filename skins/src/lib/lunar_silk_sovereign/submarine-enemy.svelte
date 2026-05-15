<div class="unit-sprite" aria-label="Lunar Silk Sovereign submarine enemy">
<svg width="170" height="100" viewBox="-85 -50 170 100">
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
<ellipse cx="0" cy="32" rx="68" ry="8" fill="#1a0808" opacity="0.4" />
<g filter="url(#enemy-glow)" transform="scale(-1,1)">
<ellipse cx="2" cy="4" rx="54" ry="24" fill="url(#subGlow)" stroke="#C9A227" stroke-width="1.0" />
<ellipse cx="2" cy="4" rx="48" ry="20" fill="#0f1c30" />
<path d="M-44,-12 Q2,-16 48,-12" fill="none" stroke="#C9A227" stroke-width="1.8" opacity="0.9" />
<path d="M-50,0 Q2,4 50,0" fill="none" stroke="#C9A227" stroke-width="2.4" opacity="0.8" />
<path d="M-44,16 Q2,20 48,16" fill="none" stroke="#C9A227" stroke-width="1.8" opacity="0.9" />
<path d="M-36,-20 Q2,-24 36,-20" fill="none" stroke="#C9A227" stroke-width="1.2" opacity="0.7" />
<path d="M-36,24 Q2,28 36,24" fill="none" stroke="#C9A227" stroke-width="1.2" opacity="0.7" />
<path d="M-20,-26 Q2,-28 22,-26" fill="none" stroke="#C9A227" stroke-width="0.8" opacity="0.5" />
<path d="M-20,30 Q2,32 22,30" fill="none" stroke="#C9A227" stroke-width="0.8" opacity="0.5" />
<ellipse cx="-24" cy="4" rx="8" ry="4" fill="#122540" stroke="#C9A227" stroke-width="0.3" opacity="0.6" />
<ellipse cx="0" cy="4" rx="8" ry="4" fill="#122540" stroke="#C9A227" stroke-width="0.3" opacity="0.6" />
<ellipse cx="24" cy="4" rx="8" ry="4" fill="#122540" stroke="#C9A227" stroke-width="0.3" opacity="0.6" />
<path d="M14,4 C32,-8 52,-20 68,-26 C50,-18 32,-10 18,-2 Z" fill="#F0E6D2" opacity="0.73" stroke="#C9A227" stroke-width="0.5" />
<path d="M14,4 C28,-6 46,-16 60,-20 C44,-14 28,-8 16,-2 Z" fill="#F0E6D2" opacity="0.5" stroke="#C9A227" stroke-width="0.3" />
<path d="M14,4 Q38,-8 62,-20" fill="none" stroke="url(#wingVein)" stroke-width="0.6" opacity="0.7" />
<path d="M14,4 C32,16 52,28 68,34 C50,26 32,18 18,10 Z" fill="#F0E6D2" opacity="0.73" stroke="#C9A227" stroke-width="0.5" />
<path d="M14,4 C28,14 46,24 60,28 C44,22 28,16 16,10 Z" fill="#F0E6D2" opacity="0.5" stroke="#C9A227" stroke-width="0.3" />
<path d="M14,4 Q38,16 62,28" fill="none" stroke="url(#wingVein)" stroke-width="0.6" opacity="0.7" />
<line x1="-8" y1="-20" x2="-8" y2="-44" stroke="#C9A227" stroke-width="2.5" />
<line x1="-8" y1="-20" x2="-8" y2="-44" stroke="#F0E6D2" stroke-width="1" opacity="0.6" />
<ellipse cx="-8" cy="-46" rx="5" ry="3" fill="#0B1A2F" stroke="#C9A227" stroke-width="1" />
<circle cx="-8" cy="-46" r="2.5" fill="#7FDFFF" opacity="0.8" />
<ellipse cx="-8" cy="-46" rx="12" ry="6" fill="none" stroke="#7FDFFF" stroke-width="0.8" opacity="0.5" />
<line x1="-8" y1="-42" x2="-18" y2="-38" stroke="#7FDFFF" stroke-width="0.9" opacity="0.7" />
<line x1="-8" y1="-42" x2="2" y2="-38" stroke="#7FDFFF" stroke-width="0.9" opacity="0.7" />
<circle cx="-30" cy="4" r="5" fill="#7FDFFF" opacity="0.12" />
<circle cx="-30" cy="4" r="2.5" fill="#7FDFFF" opacity="0.55" />
<circle cx="30" cy="4" r="5" fill="#7FDFFF" opacity="0.12" />
<circle cx="30" cy="4" r="2.5" fill="#7FDFFF" opacity="0.55" />
<path d="M-52,4 Q-68,-8 -82,-5" fill="none" stroke="#F0E6D2" stroke-width="1.8" opacity="0.65" />
<path d="M-52,7 Q-68,18 -82,15" fill="none" stroke="#F0E6D2" stroke-width="1.8" opacity="0.65" />
<path d="M-50,0 Q-66,-16 -80,-14" fill="none" stroke="#7FDFFF" stroke-width="1.0" opacity="0.5" />
<circle cx="-82" cy="-5" r="1.5" fill="#C9A227" opacity="0.7" />
<circle cx="-82" cy="15" r="1.5" fill="#C9A227" opacity="0.7" />
<path d="M52,-6 Q62,-2 56,0 Q62,2 52,6 Z" fill="#C9A227" opacity="0.5" />
<circle cx="62" cy="0" r="1.8" fill="#7FDFFF" opacity="0.8" />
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
