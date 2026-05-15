<div class="unit-sprite" aria-label="Prismatic Forge tank ally">
<svg width="140" height="105" viewBox="-70 -50 140 105">
<defs>
  <filter id="ally-glow" x="-25%" y="-25%" width="150%" height="150%">
    <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
    <feFlood flood-color="#2266ff" flood-opacity=".9" result="color" />
    <feComposite in="color" in2="blur" operator="in" result="glow" />
    <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
  </filter>
  <filter id="enemy-glow" x="-25%" y="-25%" width="150%" height="150%">
    <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
    <feFlood flood-color="#ff3322" flood-opacity=".9" result="color" />
    <feComposite in="color" in2="blur" operator="in" result="glow" />
    <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
  </filter>
  <filter id="core-glow" x="-80%" y="-80%" width="260%" height="260%">
    <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
    <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
  </filter>
</defs>
<!-- Prismatic Tank: low-profile ceramic wedge body, octagonal turret dome, forward ion lance, hex tread panels -->
            <ellipse cx="0" cy="40" rx="60" ry="7" fill="#0a1840" />
            <defs>
              <linearGradient id="hull-tk" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#eef8ff" />
                <stop offset="50%" stop-color="#b8d8f0" />
                <stop offset="100%" stop-color="#6898b8" />
              </linearGradient>
            </defs>
            <g filter="url(#ally-glow)">
              <!-- hex tread panels -->
              <rect x="-58" y="12" width="116" height="20" rx="3" fill="#6898b8" stroke="#4a78a0" stroke-width=".6" />
              <!-- hex pattern on treads -->
              <line x1="-52" y1="12" x2="-52" y2="32" stroke="#3a6888" stroke-width=".5" opacity=".6" />
              <line x1="-36" y1="12" x2="-36" y2="32" stroke="#3a6888" stroke-width=".5" opacity=".6" />
              <line x1="-20" y1="12" x2="-20" y2="32" stroke="#3a6888" stroke-width=".5" opacity=".6" />
              <line x1="-4" y1="12" x2="-4" y2="32" stroke="#3a6888" stroke-width=".5" opacity=".6" />
              <line x1="12" y1="12" x2="12" y2="32" stroke="#3a6888" stroke-width=".5" opacity=".6" />
              <line x1="28" y1="12" x2="28" y2="32" stroke="#3a6888" stroke-width=".5" opacity=".6" />
              <line x1="44" y1="12" x2="44" y2="32" stroke="#3a6888" stroke-width=".5" opacity=".6" />
              <!-- main wedge hull -->
              <path d="M-58,12 L-58,-4 L-44,-16 L44,-16 L58,-4 L58,12 Z" fill="url(#hull-tk)" stroke="#5a9abf" stroke-width=".7" />
              <!-- ion spine -->
              <line x1="-55" y1="4" x2="55" y2="4" stroke="#1a6aff" stroke-width="1.5" stroke-dasharray="7 4" opacity=".8">
                <animate attributeName="stroke-dashoffset" from="44" to="0" dur="1.2s" repeatCount="indefinite" />
              </line>
              <!-- octagonal turret dome -->
              <path d="M-16,-16 L-20,-26 L-12,-34 L0,-36 L12,-34 L20,-26 L16,-16 Z" fill="#ddeeff" stroke="#8ac4e8" stroke-width=".6" />
              <circle cx="0" cy="-26" r="7" fill="#c8e0f0" stroke="#8ac4e8" stroke-width=".5" />
              <circle cx="0" cy="-26" r="4" fill="#0a1428" />
              <!-- ion lance barrel — angled forward -->
              <line x1="16" y1="-26" x2="65" y2="-32" stroke="#0a1428" stroke-width="8" stroke-linecap="round" />
              <line x1="16" y1="-26" x2="65" y2="-32" stroke="#e8f4ff" stroke-width="5" stroke-linecap="round" />
              <line x1="16" y1="-22" x2="63" y2="-28" stroke="#9ac8e8" stroke-width="2" stroke-linecap="round" />
              <circle cx="65" cy="-32" r="2.5" fill="#1a6aff" filter="url(#core-glow)">
                <animate attributeName="opacity" values=".7;1;.7" dur="1.5s" repeatCount="indefinite" />
              </circle>
              <!-- hull cutlines -->
              <line x1="-30" y1="-16" x2="-30" y2="12" stroke="#3a8aab" stroke-width=".4" opacity=".5" />
              <line x1="30" y1="-16" x2="30" y2="12" stroke="#3a8aab" stroke-width=".4" opacity=".5" />
              <!-- forward ion node -->
              <circle cx="50" cy="4" r="2.8" fill="#00d4ff" filter="url(#core-glow)">
                <animate attributeName="r" values="2.8;4;2.8" dur="2s" repeatCount="indefinite" />
              </circle>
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
