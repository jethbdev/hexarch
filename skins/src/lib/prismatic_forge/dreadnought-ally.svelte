<div class="unit-sprite" aria-label="Prismatic Forge dreadnought ally">
<svg width="190" height="130" viewBox="-95 -65 190 130">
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
<!-- Prismatic Dreadnought: massive diamond-prism hull, four ion-forge lance batteries, elevated orbital spire, full-length ion river -->
            <ellipse cx="0" cy="50" rx="88" ry="10" fill="#0a1840" />
            <defs>
              <linearGradient id="hull-dr" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#f4faff" />
                <stop offset="30%" stop-color="#d0e8f8" />
                <stop offset="100%" stop-color="#5a8aaa" />
              </linearGradient>
              <linearGradient id="spire-dr" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="100%" stop-color="#aad4f0" />
              </linearGradient>
            </defs>
            <g filter="url(#ally-glow)">
              <!-- main hull — diamond prism cross-section -->
              <path d="M-80,30 L-80,-10 L-58,-22 L-30,-28 L30,-28 L58,-22 L80,-10 L80,30 L58,38 L-58,38 Z" fill="url(#hull-dr)" stroke="#5a9abf" stroke-width=".8" />
              <!-- angled bow prow -->
              <path d="M58,-22 L80,-10 L92,6 L80,24 L58,38" fill="#9ac4dc" stroke="#5a9abf" stroke-width=".6" />
              <!-- armor bevel plates -->
              <path d="M-80,-10 L-92,0 L-92,22 L-80,30 Z" fill="#a8cce0" stroke="#5a9abf" stroke-width=".5" />
              <!-- ion river — triple lines -->
              <line x1="-86" y1="8" x2="86" y2="8" stroke="#1a6aff" stroke-width="2.5" stroke-dasharray="10 5" opacity=".9">
                <animate attributeName="stroke-dashoffset" from="60" to="0" dur="1s" repeatCount="indefinite" />
              </line>
              <line x1="-80" y1="14" x2="80" y2="14" stroke="#00d4ff" stroke-width=".8" stroke-dasharray="6 4" opacity=".5">
                <animate attributeName="stroke-dashoffset" from="-40" to="0" dur="1.4s" repeatCount="indefinite" />
              </line>
              <!-- central orbital spire -->
              <path d="M-8,-28 L-8,-52 L0,-58 L8,-58 L16,-52 L16,-28 Z" fill="url(#spire-dr)" stroke="#8ac4e8" stroke-width=".6" />
              <rect x="-6" y="-48" width="20" height="4" rx=".5" fill="#0a1428" stroke="#2af" stroke-width=".4" />
              <line x1="4" y1="-58" x2="4" y2="-62" stroke="#9ac8e8" stroke-width="1.5" />
              <circle cx="4" cy="-62" r="2.5" fill="#2af" filter="url(#core-glow)">
                <animate attributeName="opacity" values=".6;1;.6" dur="1.6s" repeatCount="indefinite" />
              </circle>
              <!-- port forward lance battery -->
              <path d="M-58,-22 L-38,-22 L-38,-40 L-48,-46 L-58,-40 Z" fill="#c8e0f0" stroke="#5a9abf" stroke-width=".5" />
              <line x1="-48" y1="-46" x2="-82" y2="-58" stroke="#0a1428" stroke-width="7" stroke-linecap="round" />
              <line x1="-48" y1="-46" x2="-82" y2="-58" stroke="#e8f4ff" stroke-width="4" stroke-linecap="round" />
              <line x1="-48" y1="-40" x2="-80" y2="-52" stroke="#9ac8e8" stroke-width="2" stroke-linecap="round" />
              <circle cx="-82" cy="-58" r="2.5" fill="#1a6aff" filter="url(#core-glow)">
                <animate attributeName="r" values="2.5;3.8;2.5" dur="1.4s" repeatCount="indefinite" />
              </circle>
              <!-- starboard forward lance battery -->
              <path d="M38,-22 L58,-22 L58,-40 L48,-46 L38,-40 Z" fill="#c8e0f0" stroke="#5a9abf" stroke-width=".5" />
              <line x1="48" y1="-46" x2="82" y2="-58" stroke="#0a1428" stroke-width="7" stroke-linecap="round" />
              <line x1="48" y1="-46" x2="82" y2="-58" stroke="#e8f4ff" stroke-width="4" stroke-linecap="round" />
              <line x1="48" y1="-40" x2="80" y2="-52" stroke="#9ac8e8" stroke-width="2" stroke-linecap="round" />
              <circle cx="82" cy="-58" r="2.5" fill="#00d4ff" filter="url(#core-glow)">
                <animate attributeName="r" values="2.5;3.8;2.5" dur="1.6s" repeatCount="indefinite" />
              </circle>
              <!-- rear lance emplacements (shorter) -->
              <line x1="-65" y1="8" x2="-88" y2="-10" stroke="#0a1428" stroke-width="5" stroke-linecap="round" />
              <line x1="-65" y1="8" x2="-88" y2="-10" stroke="#ddeeff" stroke-width="2.8" stroke-linecap="round" />
              <line x1="65" y1="8" x2="88" y2="-10" stroke="#0a1428" stroke-width="5" stroke-linecap="round" />
              <line x1="65" y1="8" x2="88" y2="-10" stroke="#ddeeff" stroke-width="2.8" stroke-linecap="round" />
              <!-- hull cutlines -->
              <line x1="-58" y1="-22" x2="-58" y2="38" stroke="#3a8aab" stroke-width=".4" opacity=".5" />
              <line x1="58" y1="-22" x2="58" y2="38" stroke="#3a8aab" stroke-width=".4" opacity=".5" />
              <line x1="-20" y1="-28" x2="-20" y2="38" stroke="#3a8aab" stroke-width=".3" opacity=".35" />
              <line x1="20" y1="-28" x2="20" y2="38" stroke="#3a8aab" stroke-width=".3" opacity=".35" />
              <!-- bow light -->
              <circle cx="88" cy="8" r="2.5" fill="#2af" opacity=".9">
                <animate attributeName="opacity" values=".5;1;.5" dur="2s" repeatCount="indefinite" />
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
