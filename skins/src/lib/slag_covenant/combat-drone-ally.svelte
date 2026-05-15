<div class="unit-sprite" aria-label="Slag Covenant combat drone ally">
<svg width="150" height="105" viewBox="-75 -52 150 105">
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
<ellipse cx="0" cy="36" rx="42" ry="5" fill="#0a1840" opacity="0.3" />
        <g filter="url(#ally-glow)">
          <!-- Delta wing left — swept back -->
          <polygon points="-26,-2 -26,2 -72,20 -72,-20" fill="#1e1006" stroke="#3a1e08" stroke-width="0.7" />
          <!-- Serrated leading edge left -->
          <path d="M-28,0 L-38,-10 L-44,0 L-52,-12 L-58,0 L-66,-14 L-72,-20" stroke="#c85a00" stroke-width="1.2" fill="none" opacity="0.8" />
          <!-- Delta wing right -->
          <polygon points="26,-2 26,2 72,20 72,-20" fill="#1e1006" stroke="#3a1e08" stroke-width="0.7" />
          <!-- Serrated leading edge right -->
          <path d="M28,0 L38,-10 L44,0 L52,-12 L58,0 L66,-14 L72,-20" stroke="#c85a00" stroke-width="1.2" fill="none" opacity="0.8" />
          <!-- Angular iron ingot body -->
          <polygon points="-26,-8 26,-8 32,0 26,8 -26,8 -32,0" fill="#2e1e0a" stroke="#c85a00" stroke-width="0.9" />
          <!-- Forge-core node in body center -->
          <circle cx="0" cy="0" r="7" fill="#1a0e04" stroke="#f0a020" stroke-width="1.4" />
          <circle cx="0" cy="0" r="3.5" fill="#f0a020" opacity="0.95" />
          <!-- Magma fractures on body -->
          <path d="M-24,-6 L-16,0 L-20,6" stroke="#c85a00" stroke-width="0.9" fill="none" opacity="0.8" />
          <path d="M24,-6 L16,0 L20,6" stroke="#c85a00" stroke-width="0.9" fill="none" opacity="0.8" />
          <!-- Forward twin heat-lance prongs -->
          <line x1="26" y1="-4" x2="60" y2="-8" stroke="#1a0e04" stroke-width="4" stroke-linecap="round" />
          <line x1="26" y1="-4" x2="60" y2="-8" stroke="#3a2010" stroke-width="2.2" stroke-linecap="round" />
          <circle cx="60" cy="-8" r="2.5" fill="#f0a020" opacity="0.9" />
          <line x1="26" y1="4" x2="60" y2="8" stroke="#1a0e04" stroke-width="4" stroke-linecap="round" />
          <line x1="26" y1="4" x2="60" y2="8" stroke="#3a2010" stroke-width="2.2" stroke-linecap="round" />
          <circle cx="60" cy="8" r="2.5" fill="#f0a020" opacity="0.9" />
          <!-- Rear exhaust -->
          <polygon points="-26,-4 -32,0 -26,4 -34,2 -34,-2" fill="#1a0e04" stroke="#c85a00" stroke-width="0.6" />
          <circle cx="-34" cy="0" r="2.5" fill="#c85a00" opacity="0.8" />
          <!-- Wing engine pods -->
          <ellipse cx="-55" cy="0" rx="7" ry="4" fill="#1e1006" stroke="#c85a00" stroke-width="0.8" />
          <circle cx="-55" cy="0" r="2" fill="#f0a020" opacity="0.7" />
          <ellipse cx="55" cy="0" rx="7" ry="4" fill="#1e1006" stroke="#c85a00" stroke-width="0.8" />
          <circle cx="55" cy="0" r="2" fill="#f0a020" opacity="0.7" />
          <!-- Winglet tips glow -->
          <circle cx="-70" cy="0" r="1.5" fill="#c85a00" opacity="0.9" />
          <circle cx="70" cy="0" r="1.5" fill="#f0a020" opacity="0.8" />
          <!-- Sensor fin above body -->
          <line x1="0" y1="-8" x2="0" y2="-30" stroke="#5a3010" stroke-width="1" opacity="0.8" />
          <line x1="0" y1="-30" x2="-8" y2="-26" stroke="#c85a00" stroke-width="0.7" opacity="0.6" />
          <line x1="0" y1="-30" x2="8" y2="-26" stroke="#c85a00" stroke-width="0.7" opacity="0.6" />
          <circle cx="0" cy="-30" r="1.4" fill="#f0a020" opacity="0.9" />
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
