<div class="unit-sprite" aria-label="Lunar Silk Sovereign drone ally">
<svg width="130" height="105" viewBox="-65 -52 130 105">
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
  <radialGradient id="droneCore" cx="50%" cy="40%">
    <stop offset="0%" stop-color="#1a3a5a" />
    <stop offset="60%" stop-color="#0B1A2F" />
    <stop offset="100%" stop-color="#060d18" />
  </radialGradient>
</defs>
<!-- shadow -->
<ellipse cx="0" cy="38" rx="48" ry="7" fill="#0a1840" opacity="0.4" />

<!-- ── MAIN DRONE BODY — moth-chitin hexagonal frame ── -->
<!-- outer hex frame -->
<path d="M-22,0 L-11,-18 L11,-18 L22,0 L11,18 L-11,18 Z" fill="url(#droneCore)" stroke="#C9A227" stroke-width="0.9" filter="url(#legendary-halo)" />
<!-- inner hex -->
<path d="M-14,0 L-7,-12 L7,-12 L14,0 L7,12 L-7,12 Z" fill="#0f1c30" stroke="#C9A227" stroke-width="0.5" />
<!-- gold rib lines across hex -->
<line x1="-22" y1="0" x2="22" y2="0" stroke="#C9A227" stroke-width="0.4" opacity="0.5" />
<line x1="-11" y1="-18" x2="11" y2="18" stroke="#C9A227" stroke-width="0.4" opacity="0.4" />
<line x1="11" y1="-18" x2="-11" y2="18" stroke="#C9A227" stroke-width="0.4" opacity="0.4" />
<!-- core sensor eye — pulsing -->
<circle cx="0" cy="0" r="6" fill="#122540" stroke="#C9A227" stroke-width="0.6" />
<circle cx="0" cy="0" r="3.5" fill="url(#eyeGlow)" opacity="0.9" />
<circle cx="0" cy="0" r="1.8" fill="#7FDFFF" opacity="0.95">
  <animate attributeName="opacity" values="0.6;1;0.6" dur="1.4s" repeatCount="indefinite" />
  <animate attributeName="r" values="1.5;2.2;1.5" dur="1.4s" repeatCount="indefinite" />
</circle>
<circle cx="-1" cy="-1" r="0.8" fill="#F0E6D2" opacity="0.8" />
<!-- outer sensor ring -->
<circle cx="0" cy="0" r="9" fill="none" stroke="#7FDFFF" stroke-width="0.5" opacity="0.4">
  <animate attributeName="opacity" values="0.2;0.6;0.2" dur="2s" repeatCount="indefinite" />
</circle>
<circle cx="0" cy="0" r="18" fill="none" stroke="#C9A227" stroke-width="0.3" opacity="0.2">
  <animate attributeName="opacity" values="0.1;0.35;0.1" dur="3s" repeatCount="indefinite" />
</circle>

<!-- ── UPPER-LEFT MOTH WING ── -->
<path d="M-11,-18 C-28,-34 -46,-44 -56,-38 C-42,-30 -26,-22 -14,-14 Z" fill="#F0E6D2" opacity="0.88" stroke="#C9A227" stroke-width="0.6">
  <animate attributeName="opacity" values="0.75;0.95;0.75" dur="2.8s" repeatCount="indefinite" />
</path>
<!-- upper-left inner wing blade -->
<path d="M-11,-18 C-24,-30 -40,-38 -50,-33 C-38,-26 -24,-19 -14,-14 Z" fill="#F0E6D2" opacity="0.55" stroke="#C9A227" stroke-width="0.3" />
<!-- wing veins -->
<path d="M-12,-16 Q-32,-28 -50,-36" fill="none" stroke="url(#wingVein)" stroke-width="0.6" opacity="0.8" />
<path d="M-14,-15 Q-34,-24 -52,-30" fill="none" stroke="#7FDFFF" stroke-width="0.4" opacity="0.55" />
<!-- eye spot upper-left -->
<ellipse cx="-36" cy="-28" rx="3.5" ry="4" fill="#0B1A2F" stroke="#C9A227" stroke-width="0.5" opacity="0.8" />
<circle cx="-36" cy="-28" r="2" fill="#7FDFFF" opacity="0.6">
  <animate attributeName="opacity" values="0.3;0.9;0.3" dur="3s" repeatCount="indefinite" />
</circle>

<!-- ── UPPER-RIGHT MOTH WING ── -->
<path d="M11,-18 C28,-34 46,-44 56,-38 C42,-30 26,-22 14,-14 Z" fill="#F0E6D2" opacity="0.88" stroke="#C9A227" stroke-width="0.6">
  <animate attributeName="opacity" values="0.75;0.95;0.75" dur="2.8s" begin="1.4s" repeatCount="indefinite" />
</path>
<path d="M11,-18 C24,-30 40,-38 50,-33 C38,-26 24,-19 14,-14 Z" fill="#F0E6D2" opacity="0.55" stroke="#C9A227" stroke-width="0.3" />
<path d="M12,-16 Q32,-28 50,-36" fill="none" stroke="url(#wingVein)" stroke-width="0.6" opacity="0.8" />
<path d="M14,-15 Q34,-24 52,-30" fill="none" stroke="#7FDFFF" stroke-width="0.4" opacity="0.55" />
<ellipse cx="36" cy="-28" rx="3.5" ry="4" fill="#0B1A2F" stroke="#C9A227" stroke-width="0.5" opacity="0.8" />
<circle cx="36" cy="-28" r="2" fill="#7FDFFF" opacity="0.6">
  <animate attributeName="opacity" values="0.3;0.9;0.3" dur="3s" begin="1.5s" repeatCount="indefinite" />
</circle>

<!-- ── LOWER-LEFT MOTH WING ── -->
<path d="M-11,18 C-28,34 -46,44 -56,38 C-42,30 -26,22 -14,14 Z" fill="#F0E6D2" opacity="0.82" stroke="#C9A227" stroke-width="0.6">
  <animate attributeName="opacity" values="0.7;0.92;0.7" dur="3.2s" begin="0.7s" repeatCount="indefinite" />
</path>
<path d="M-11,18 C-24,30 -40,38 -50,33 C-38,26 -24,19 -14,14 Z" fill="#F0E6D2" opacity="0.5" stroke="#C9A227" stroke-width="0.3" />
<path d="M-12,16 Q-32,28 -50,36" fill="none" stroke="url(#wingVein)" stroke-width="0.6" opacity="0.8" />
<path d="M-14,15 Q-34,24 -52,30" fill="none" stroke="#7FDFFF" stroke-width="0.4" opacity="0.55" />
<ellipse cx="-36" cy="28" rx="3.5" ry="4" fill="#0B1A2F" stroke="#C9A227" stroke-width="0.5" opacity="0.8" />
<circle cx="-36" cy="28" r="2" fill="#7FDFFF" opacity="0.55"><animate attributeName="opacity" values="0.3;0.8;0.3" dur="3.4s" repeatCount="indefinite" /></circle>

<!-- ── LOWER-RIGHT MOTH WING ── -->
<path d="M11,18 C28,34 46,44 56,38 C42,30 26,22 14,14 Z" fill="#F0E6D2" opacity="0.82" stroke="#C9A227" stroke-width="0.6">
  <animate attributeName="opacity" values="0.7;0.92;0.7" dur="3.2s" begin="2.1s" repeatCount="indefinite" />
</path>
<path d="M11,18 C24,30 40,38 50,33 C38,26 24,19 14,14 Z" fill="#F0E6D2" opacity="0.5" stroke="#C9A227" stroke-width="0.3" />
<path d="M12,16 Q32,28 50,36" fill="none" stroke="url(#wingVein)" stroke-width="0.6" opacity="0.8" />
<path d="M14,15 Q34,24 52,30" fill="none" stroke="#7FDFFF" stroke-width="0.4" opacity="0.55" />
<ellipse cx="36" cy="28" rx="3.5" ry="4" fill="#0B1A2F" stroke="#C9A227" stroke-width="0.5" opacity="0.8" />
<circle cx="36" cy="28" r="2" fill="#7FDFFF" opacity="0.55"><animate attributeName="opacity" values="0.3;0.8;0.3" dur="3.4s" begin="1.7s" repeatCount="indefinite" /></circle>

<!-- ── ARM STRUTS — 4 thin chitin rods connecting body to wing roots ── -->
<line x1="-14" y1="-14" x2="-11" y2="-18" stroke="#C9A227" stroke-width="1.6" stroke-linecap="round" />
<line x1="14" y1="-14" x2="11" y2="-18" stroke="#C9A227" stroke-width="1.6" stroke-linecap="round" />
<line x1="-14" y1="14" x2="-11" y2="18" stroke="#C9A227" stroke-width="1.6" stroke-linecap="round" />
<line x1="14" y1="14" x2="11" y2="18" stroke="#C9A227" stroke-width="1.6" stroke-linecap="round" />
<!-- strut joints — gold nodes -->
<circle cx="-11" cy="-18" r="2.2" fill="#C9A227" opacity="0.7" />
<circle cx="11" cy="-18" r="2.2" fill="#C9A227" opacity="0.7" />
<circle cx="-11" cy="18" r="2.2" fill="#C9A227" opacity="0.7" />
<circle cx="11" cy="18" r="2.2" fill="#C9A227" opacity="0.7" />

<!-- ── FORWARD STINGER CANNON — crystalline silk-thread emitter ── -->
<path d="M22,0 Q32,-2 40,0 Q32,2 22,0" fill="#0B1A2F" stroke="#C9A227" stroke-width="0.7" />
<line x1="36" y1="0" x2="48" y2="0" stroke="#C9A227" stroke-width="1.8" stroke-linecap="round" />
<line x1="36" y1="0" x2="48" y2="0" stroke="#7FDFFF" stroke-width="0.8" stroke-linecap="round" opacity="0.6" />
<!-- crystal tip -->
<polygon points="46,-2 54,0 46,2" fill="#7FDFFF" opacity="0.9" />
<circle cx="54" cy="0" r="1.8" fill="#7FDFFF" opacity="0.95">
  <animate attributeName="opacity" values="0.5;1;0.5" dur="1.2s" repeatCount="indefinite" />
</circle>
<!-- silk vein on barrel -->
<path d="M38,-1 Q43,0 48,0" fill="none" stroke="#F0E6D2" stroke-width="0.5" opacity="0.5" />

<!-- ── ANTENNA PAIR — top ── -->
<line x1="-4" y1="-18" x2="-8" y2="-40" stroke="#C9A227" stroke-width="0.9" opacity="0.8" />
<line x1="4" y1="-18" x2="8" y2="-40" stroke="#C9A227" stroke-width="0.9" opacity="0.8" />
<!-- antenna tips — glowing knobs -->
<circle cx="-8" cy="-40" r="1.8" fill="#7FDFFF" opacity="0.9">
  <animate attributeName="opacity" values="0.4;1;0.4" dur="1.8s" repeatCount="indefinite" />
</circle>
<circle cx="8" cy="-40" r="1.8" fill="#7FDFFF" opacity="0.9">
  <animate attributeName="opacity" values="0.4;1;0.4" dur="1.8s" begin="0.9s" repeatCount="indefinite" />
</circle>
<!-- antenna curl ornament -->
<path d="M-8,-40 Q-12,-44 -8,-46 Q-4,-44 -6,-40" fill="none" stroke="#C9A227" stroke-width="0.6" opacity="0.7" />
<path d="M8,-40 Q12,-44 8,-46 Q4,-44 6,-40" fill="none" stroke="#C9A227" stroke-width="0.6" opacity="0.7" />

<!-- dust sparkles -->
<circle cx="-50" cy="-32" r="0.9" fill="#F0E6D2" opacity="0.4"><animate attributeName="opacity" values="0.2;0.7;0.2" dur="3.5s" repeatCount="indefinite" /></circle>
<circle cx="52" cy="-28" r="0.8" fill="#C9A227" opacity="0.4"><animate attributeName="opacity" values="0.2;0.6;0.2" dur="2.8s" begin="1s" repeatCount="indefinite" /></circle>
<circle cx="-48" cy="32" r="0.7" fill="#7FDFFF" opacity="0.35"><animate attributeName="opacity" values="0.2;0.6;0.2" dur="4s" begin="2s" repeatCount="indefinite" /></circle>
<circle cx="50" cy="30" r="0.8" fill="#F0E6D2" opacity="0.3" />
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
