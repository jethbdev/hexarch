<div class="unit-sprite" aria-label="Prismatic Forge destroyer ally">
<svg width="150" height="115" viewBox="-75 -57 150 115">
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
<!-- Prismatic Destroyer: needle-prow trimaran hull, ion spine, swept wing stabilizers -->
            <ellipse cx="0" cy="42" rx="58" ry="6" fill="#0a1840" />
            <defs>
              <linearGradient id="hull-d" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#e8f4ff" />
                <stop offset="50%" stop-color="#b8d8f0" />
                <stop offset="100%" stop-color="#7aaccc" />
              </linearGradient>
              <linearGradient id="spine-d" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#1a6aff" />
                <stop offset="100%" stop-color="#00d4ff" />
              </linearGradient>
            </defs>
            <g filter="url(#ally-glow)">
              <!-- trimaran outer floats -->
              <ellipse cx="-30" cy="22" rx="22" ry="5" fill="#8ab8d8" stroke="#5a9abf" stroke-width=".5" />
              <ellipse cx="30" cy="22" rx="22" ry="5" fill="#8ab8d8" stroke="#5a9abf" stroke-width=".5" />
              <!-- main needle hull -->
              <path d="M-55,18 L-55,-2 L-20,-14 L0,-18 L20,-14 L62,-2 L68,6 L62,14 L20,10 L0,14 L-20,10 L-55,18 Z" fill="url(#hull-d)" stroke="#5a9abf" stroke-width=".6" />
              <!-- upper deck plates -->
              <path d="M-40,-2 L40,-2 L55,6 L40,12 L-40,12 Z" fill="#cce4f8" stroke="#8ac4e8" stroke-width=".4" />
              <!-- ion spine conduit -->
              <line x1="-50" y1="6" x2="60" y2="6" stroke="#1a6aff" stroke-width="1.8" stroke-dasharray="6 3" opacity=".9">
                <animate attributeName="stroke-dashoffset" from="36" to="0" dur="1s" repeatCount="indefinite" />
              </line>
              <!-- forward swept command fin -->
              <path d="M10,-2 L28,-2 L36,-22 L22,-22 Z" fill="#ddeeff" stroke="#8ac4e8" stroke-width=".5" />
              <rect x="12" y="-20" width="18" height="3" rx=".5" fill="#0a1428" stroke="#2af" stroke-width=".4" opacity=".9" />
              <!-- ion core nodes -->
              <circle cx="45" cy="6" r="3.5" fill="#1a6aff" opacity=".9" filter="url(#core-glow)">
                <animate attributeName="r" values="3.5;4.8;3.5" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values=".9;1;.9" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="-38" cy="6" r="2.5" fill="#00d4ff" opacity=".8" filter="url(#core-glow)">
                <animate attributeName="r" values="2.5;3.5;2.5" dur="2.3s" repeatCount="indefinite" />
              </circle>
              <!-- mast antenna -->
              <line x1="20" y1="-22" x2="20" y2="-48" stroke="#9ac8e8" stroke-width="1.2" />
              <line x1="20" y1="-48" x2="10" y2="-44" stroke="#5ab4ff" stroke-width=".7" opacity=".8" />
              <line x1="20" y1="-48" x2="30" y2="-44" stroke="#5ab4ff" stroke-width=".7" opacity=".8" />
              <circle cx="20" cy="-48" r="1.6" fill="#2af" filter="url(#core-glow)" />
              <!-- wing stabilizers -->
              <path d="M-55,-2 L-55,18 L-70,10 L-68,-6 Z" fill="#a8cce0" stroke="#5a9abf" stroke-width=".5" />
              <path d="M-55,-2 L-68,-6 L-60,-16 L-46,-10 Z" fill="#c8e0f0" stroke="#5a9abf" stroke-width=".5" />
              <!-- cutline detail marks -->
              <line x1="-35" y1="-2" x2="-35" y2="12" stroke="#3a8aab" stroke-width=".4" opacity=".5" />
              <line x1="5" y1="-2" x2="5" y2="12" stroke="#3a8aab" stroke-width=".4" opacity=".5" />
              <line x1="35" y1="-2" x2="35" y2="12" stroke="#3a8aab" stroke-width=".4" opacity=".5" />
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
