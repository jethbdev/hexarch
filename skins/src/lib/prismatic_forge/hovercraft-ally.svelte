<div class="unit-sprite" aria-label="Prismatic Forge hovercraft ally">
<svg width="160" height="110" viewBox="-80 -52 160 110">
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
<!-- Prismatic Hovercraft: elliptical ceramic lifting body, four ion thrust pods, raised command module, ion skirt glow -->
            <ellipse cx="0" cy="44" rx="72" ry="8" fill="#0a1840" />
            <defs>
              <linearGradient id="hull-hv" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#eef8ff" />
                <stop offset="50%" stop-color="#b8d8f0" />
                <stop offset="100%" stop-color="#6898b8" />
              </linearGradient>
              <radialGradient id="skirt-glow" cx="50%" cy="100%" r="60%">
                <stop offset="0%" stop-color="#1a6aff" stop-opacity=".5" />
                <stop offset="100%" stop-color="#00d4ff" stop-opacity="0" />
              </radialGradient>
            </defs>
            <g filter="url(#ally-glow)">
              <!-- ion skirt glow beneath hull -->
              <ellipse cx="0" cy="28" rx="68" ry="10" fill="url(#skirt-glow)">
                <animate attributeName="ry" values="10;14;10" dur="1.4s" repeatCount="indefinite" />
                <animate attributeName="opacity" values=".6;1;.6" dur="1.4s" repeatCount="indefinite" />
              </ellipse>
              <!-- main lifting body -->
              <path d="M-68,20 L-72,8 L-60,-6 L-30,-18 L30,-18 L60,-6 L72,8 L68,20 Z" fill="url(#hull-hv)" stroke="#5a9abf" stroke-width=".7" />
              <!-- ion spine -->
              <line x1="-65" y1="10" x2="65" y2="10" stroke="#1a6aff" stroke-width="1.6" stroke-dasharray="8 4" opacity=".85">
                <animate attributeName="stroke-dashoffset" from="48" to="0" dur="1s" repeatCount="indefinite" />
              </line>
              <!-- raised command module — stepped prism -->
              <path d="M-18,-18 L-18,-38 L-6,-44 L6,-44 L18,-38 L18,-18 Z" fill="#ddeeff" stroke="#8ac4e8" stroke-width=".6" />
              <rect x="-14" y="-34" width="28" height="4" rx=".5" fill="#0a1428" stroke="#2af" stroke-width=".4" />
              <!-- antenna -->
              <line x1="0" y1="-44" x2="0" y2="-50" stroke="#9ac8e8" stroke-width="1.2" />
              <circle cx="0" cy="-50" r="1.8" fill="#2af" filter="url(#core-glow)">
                <animate attributeName="opacity" values=".6;1;.6" dur="1.8s" repeatCount="indefinite" />
              </circle>
              <!-- four ion thrust pods -->
              <ellipse cx="-58" cy="16" rx="10" ry="5" fill="#1a3050" stroke="#2af" stroke-width=".6" opacity=".9" />
              <circle cx="-58" cy="16" r="3" fill="#1a6aff" filter="url(#core-glow)">
                <animate attributeName="r" values="3;4.5;3" dur="1.2s" repeatCount="indefinite" />
              </circle>
              <ellipse cx="-30" cy="20" rx="8" ry="4" fill="#1a3050" stroke="#2af" stroke-width=".5" opacity=".8" />
              <circle cx="-30" cy="20" r="2.5" fill="#00d4ff" filter="url(#core-glow)">
                <animate attributeName="r" values="2.5;3.8;2.5" dur="1.5s" repeatCount="indefinite" />
              </circle>
              <ellipse cx="30" cy="20" rx="8" ry="4" fill="#1a3050" stroke="#2af" stroke-width=".5" opacity=".8" />
              <circle cx="30" cy="20" r="2.5" fill="#00d4ff" filter="url(#core-glow)">
                <animate attributeName="r" values="2.5;3.8;2.5" dur="1.7s" repeatCount="indefinite" />
              </circle>
              <ellipse cx="58" cy="16" rx="10" ry="5" fill="#1a3050" stroke="#2af" stroke-width=".6" opacity=".9" />
              <circle cx="58" cy="16" r="3" fill="#1a6aff" filter="url(#core-glow)">
                <animate attributeName="r" values="3;4.5;3" dur="1.4s" repeatCount="indefinite" />
              </circle>
              <!-- hull cutlines -->
              <line x1="-40" y1="-18" x2="-40" y2="22" stroke="#3a8aab" stroke-width=".4" opacity=".45" />
              <line x1="40" y1="-18" x2="40" y2="22" stroke="#3a8aab" stroke-width=".4" opacity=".45" />
              <line x1="-10" y1="-18" x2="-10" y2="22" stroke="#3a8aab" stroke-width=".3" opacity=".3" />
              <line x1="10" y1="-18" x2="10" y2="22" stroke="#3a8aab" stroke-width=".3" opacity=".3" />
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
