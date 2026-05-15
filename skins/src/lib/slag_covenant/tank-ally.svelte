<div class="unit-sprite" aria-label="Slag Covenant tank ally">
<svg width="130" height="95" viewBox="-65 -47 130 95">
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
          <linearGradient id="tkHull" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#2a1a08" />
            <stop offset="100%" stop-color="#160e04" />
          </linearGradient>
        </defs>
        <ellipse cx="0" cy="34" rx="56" ry="7" fill="#0a1840" opacity="0.45" />
        <g filter="url(#ally-glow)">
          <!-- Ingot-wedge hull — wider, sloped -->
          <polygon points="-52,0 40,0 54,8 54,26 -52,26 -56,18" fill="url(#tkHull)" stroke="#3a1e08" stroke-width="0.8" />
          <!-- Hull top slope -->
          <polygon points="-40,-10 38,-10 52,0 -52,0 -44,-6" fill="#2a1808" stroke="#2a1408" stroke-width="0.6" />
          <!-- Track guards with slag-drip plates -->
          <rect x="-52" y="20" width="106" height="8" rx="1" fill="#1e1006" stroke="#3a1e08" stroke-width="0.5" />
          <polygon points="-48,28 -44,28 -42,36 -46,36" fill="#1a0e04" stroke="#c85a00" stroke-width="0.4" />
          <polygon points="-30,28 -26,28 -24,36 -28,36" fill="#1a0e04" stroke="#c85a00" stroke-width="0.4" />
          <polygon points="-12,28 -8,28 -6,36 -10,36" fill="#1a0e04" stroke="#c85a00" stroke-width="0.4" />
          <polygon points="6,28 10,28 12,36 8,36" fill="#1a0e04" stroke="#c85a00" stroke-width="0.4" />
          <polygon points="24,28 28,28 30,36 26,36" fill="#1a0e04" stroke="#c85a00" stroke-width="0.4" />
          <!-- Faceted iron dome turret — octagonal not oval -->
          <polygon points="-18,-10 18,-10 24,-18 18,-28 -18,-28 -24,-18" fill="#2e1e0a" stroke="#c85a00" stroke-width="0.9" />
          <polygon points="-14,-12 14,-12 18,-18 14,-24 -14,-24 -18,-18" fill="#1a0e04" stroke="#3a1e08" stroke-width="0.5" />
          <!-- Forge-core node on dome top -->
          <circle cx="0" cy="-20" r="5" fill="#1a0e04" stroke="#f0a020" stroke-width="1.3" />
          <circle cx="0" cy="-20" r="2.5" fill="#f0a020" opacity="0.95" />
          <!-- Magma fractures on dome -->
          <path d="M-16,-12 L-10,-18 L-16,-24" stroke="#c85a00" stroke-width="0.8" fill="none" opacity="0.8" />
          <path d="M16,-12 L10,-18 L16,-24" stroke="#c85a00" stroke-width="0.8" fill="none" opacity="0.8" />
          <!-- Thick flared gun barrel -->
          <line x1="16" y1="-20" x2="62" y2="-22" stroke="#0e0802" stroke-width="9" stroke-linecap="round" />
          <line x1="16" y1="-20" x2="62" y2="-22" stroke="#2a1808" stroke-width="5.5" stroke-linecap="round" />
          <!-- Muzzle flare bell -->
          <ellipse cx="62" cy="-22" rx="5" ry="6" fill="#1e1006" stroke="#f0a020" stroke-width="1" />
          <ellipse cx="62" cy="-22" rx="2.5" ry="3" fill="#c85a00" opacity="0.8" />
          <!-- Hull magma seams -->
          <path d="M-30,0 L-24,10 L-30,18" stroke="#c85a00" stroke-width="0.9" fill="none" opacity="0.7" />
          <path d="M8,0 L14,10 L10,20" stroke="#c85a00" stroke-width="0.7" fill="none" opacity="0.6" />
          <!-- Forge-band on hull -->
          <line x1="-52" y1="18" x2="54" y2="18" stroke="#f0a020" stroke-width="0.5" opacity="0.4" />
          <!-- Track wheels — restyled as iron cogs -->
          <circle cx="-40" cy="30" r="8" fill="#1a0e04" stroke="#c85a00" stroke-width="0.8" />
          <circle cx="-40" cy="30" r="5" fill="#120802" />
          <circle cx="-40" cy="30" r="2" fill="#3a2010" />
          <circle cx="0" cy="30" r="8" fill="#1a0e04" stroke="#c85a00" stroke-width="0.8" />
          <circle cx="0" cy="30" r="5" fill="#120802" />
          <circle cx="0" cy="30" r="2" fill="#3a2010" />
          <circle cx="40" cy="30" r="8" fill="#1a0e04" stroke="#c85a00" stroke-width="0.8" />
          <circle cx="40" cy="30" r="5" fill="#120802" />
          <circle cx="40" cy="30" r="2" fill="#3a2010" />
          <!-- Track side plates -->
          <line x1="-52" y1="-4" x2="-52" y2="28" stroke="#1e1006" stroke-width="3.5" />
          <line x1="54" y1="2" x2="54" y2="28" stroke="#1e1006" stroke-width="3.5" />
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
