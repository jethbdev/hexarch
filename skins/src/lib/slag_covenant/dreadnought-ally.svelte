<div class="unit-sprite" aria-label="Slag Covenant dreadnought ally">
<svg width="180" height="120" viewBox="-90 -60 180 120">
<defs>
    <filter id="ally-glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur" />
      <feFlood flood-color="#2266ff" flood-opacity="0.85" result="color" />
      <feComposite in="color" in2="blur" operator="in" result="glow" />
      <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
    <filter id="enemy-glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur" />
      <feFlood flood-color="#ff3322" flood-opacity="0.85" result="color" />
      <feComposite in="color" in2="blur" operator="in" result="glow" />
      <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
    </filter>
  </defs>
<defs>
          <linearGradient id="dnHull" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#2e1e0a" />
            <stop offset="50%" stop-color="#1e1006" />
            <stop offset="100%" stop-color="#120804" />
          </linearGradient>
        </defs>
        <ellipse cx="0" cy="48" rx="82" ry="10" fill="#0a1840" opacity="0.5" />
        <g filter="url(#ally-glow)">
          <!-- Anvil hull — flat top, armored cheeks sloping out -->
          <polygon points="-78,-16 60,-16 86,0 60,16 -78,16" fill="url(#dnHull)" stroke="#3a1e08" stroke-width="1" />
          <polygon points="-78,16 60,16 86,28 60,38 -78,38" fill="#120804" stroke="#2a1408" stroke-width="0.8" />
          <polygon points="60,16 86,0 92,12 86,28 60,38" fill="#0c0602" />
          <polygon points="-78,-16 -78,16 -78,38 -84,34 -82,10 -84,-14" fill="#0c0602" />
          <polygon points="-78,38 60,38 86,46 60,48 -78,48" fill="#0a0602" />
          <!-- Armored cheek protrusions — new geometry -->
          <polygon points="-78,-16 -62,-22 -48,-16 -48,16 -62,22 -78,16" fill="#261808" stroke="#c85a00" stroke-width="0.7" />
          <polygon points="60,-16 72,-22 80,-10 80,10 72,22 60,16" fill="#261808" stroke="#c85a00" stroke-width="0.7" />
          <!-- Twin prow blades -->
          <polygon points="58,-14 80,-8 90,-2 80,2 68,0 58,-4" fill="#2a1408" stroke="#f0a020" stroke-width="0.9" />
          <polygon points="58,4 80,-2 90,2 80,8 68,4 58,14" fill="#2a1408" stroke="#f0a020" stroke-width="0.9" />
          <!-- Central iron tower superstructure -->
          <polygon points="-16,-16 16,-16 20,-38 10,-46 -10,-46 -20,-38" fill="#2e1e0a" stroke="#c85a00" stroke-width="1" />
          <polygon points="-12,-18 12,-18 15,-36 6,-42 -6,-42 -15,-36" fill="#1a0e04" stroke="#3a1e08" stroke-width="0.5" />
          <!-- Tower forge-core node -->
          <circle cx="0" cy="-36" r="6" fill="#1a0e04" stroke="#f0a020" stroke-width="1.5" />
          <circle cx="0" cy="-36" r="3" fill="#f0a020" opacity="0.95" />
          <!-- Tower magma windows -->
          <path d="M-10,-20 L-6,-28 L-2,-24" stroke="#c85a00" stroke-width="1" fill="none" opacity="0.9" />
          <path d="M10,-20 L6,-28 L2,-24" stroke="#c85a00" stroke-width="1" fill="none" opacity="0.9" />
          <!-- Tower crown spire -->
          <line x1="0" y1="-46" x2="0" y2="-56" stroke="#5a3010" stroke-width="2" opacity="0.9" />
          <line x1="0" y1="-56" x2="-18" y2="-48" stroke="#c85a00" stroke-width="1" opacity="0.7" />
          <line x1="0" y1="-56" x2="18" y2="-48" stroke="#c85a00" stroke-width="1" opacity="0.7" />
          <circle cx="0" cy="-56" r="2.5" fill="#f0a020" opacity="0.9" />
          <!-- Left forge-cannon platform -->
          <polygon points="-70,-8 -46,-8 -40,0 -46,8 -70,8 -76,0" fill="#261406" stroke="#c85a00" stroke-width="0.9" />
          <circle cx="-62" cy="0" r="4.5" fill="#0e0802" stroke="#f0a020" stroke-width="1.2" />
          <circle cx="-62" cy="0" r="2" fill="#c85a00" opacity="0.9" />
          <line x1="-58" y1="-2" x2="-26" y2="-2" stroke="#0e0802" stroke-width="6" stroke-linecap="round" />
          <line x1="-58" y1="-2" x2="-26" y2="-2" stroke="#2a1808" stroke-width="3" stroke-linecap="round" />
          <line x1="-58" y1="4" x2="-28" y2="4" stroke="#2a1808" stroke-width="2.5" stroke-linecap="round" />
          <!-- Right forge-cannon platform -->
          <polygon points="46,-8 70,-8 76,0 70,8 46,8" fill="#261406" stroke="#c85a00" stroke-width="0.9" />
          <circle cx="62" cy="0" r="4.5" fill="#0e0802" stroke="#f0a020" stroke-width="1.2" />
          <circle cx="62" cy="0" r="2" fill="#c85a00" opacity="0.9" />
          <line x1="58" y1="-2" x2="90" y2="-2" stroke="#0e0802" stroke-width="6" stroke-linecap="round" />
          <line x1="58" y1="-2" x2="90" y2="-2" stroke="#2a1808" stroke-width="3" stroke-linecap="round" />
          <line x1="58" y1="4" x2="88" y2="4" stroke="#2a1808" stroke-width="2.5" stroke-linecap="round" />
          <!-- Midship cannon -->
          <line x1="16" y1="-6" x2="82" y2="-6" stroke="#0a0602" stroke-width="4" stroke-linecap="round" />
          <line x1="16" y1="-6" x2="82" y2="-6" stroke="#1e1006" stroke-width="2" stroke-linecap="round" />
          <!-- Hull magma fractures -->
          <path d="M-50,-14 L-42,0 L-48,10" stroke="#c85a00" stroke-width="1" fill="none" opacity="0.7" />
          <path d="M20,-14 L28,0 L22,12" stroke="#c85a00" stroke-width="0.8" fill="none" opacity="0.7" />
          <path d="M-20,-14 L-14,-6 L-18,6" stroke="#c85a00" stroke-width="0.6" fill="none" opacity="0.5" />
          <!-- Stern exhaust ports -->
          <rect x="-78" y="26" width="30" height="12" rx="1" fill="#1a0e04" stroke="#3a1e08" stroke-width="0.5" />
          <circle cx="-68" cy="32" r="3" fill="#0e0802" stroke="#c85a00" stroke-width="0.8" />
          <circle cx="-68" cy="32" r="1.2" fill="#c85a00" opacity="0.7" />
          <circle cx="-58" cy="32" r="3" fill="#0e0802" stroke="#c85a00" stroke-width="0.8" />
          <circle cx="-58" cy="32" r="1.2" fill="#c85a00" opacity="0.7" />
          <!-- Forge-band waterline -->
          <line x1="-78" y1="38" x2="86" y2="38" stroke="#f0a020" stroke-width="0.7" opacity="0.4" />
          <circle cx="84" cy="12" r="2" fill="#c85a00" opacity="0.9" />
          <circle cx="-76" cy="24" r="1.8" fill="#f0a020" opacity="0.65" />
        </g>
      </svg>
</div>

<style>
	.unit-sprite {
		display: inline-flex;
		align-items: center;
		justify-content: center;
	}

	.unit-sprite :global(svg) {
		display: block;
		max-width: 100%;
		height: auto;
	}
</style>
