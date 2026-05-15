<div class="unit-sprite" aria-label="Prismatic Forge combat drone ally">
<svg width="155" height="110" viewBox="-77 -55 155 110">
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
<!-- Prismatic Drone: diamond fuselage, swept delta wings with ion trailing edges, quad engine pods -->
            <ellipse cx="0" cy="42" rx="46" ry="5" fill="#0a1840" />
            <defs>
              <linearGradient id="hull-cd" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#f0f8ff" />
                <stop offset="100%" stop-color="#8ab8d8" />
              </linearGradient>
            </defs>
            <g filter="url(#ally-glow)">
              <!-- swept delta wings -->
              <path d="M-20,0 L-20,8 L-72,22 L-72,-18 Z" fill="#9ac8e0" stroke="#5a9abf" stroke-width=".6" />
              <path d="M20,0 L20,8 L72,22 L72,-18 Z" fill="#9ac8e0" stroke="#5a9abf" stroke-width=".6" />
              <!-- ion trailing edges on wings -->
              <line x1="-20" y1="8" x2="-72" y2="22" stroke="#1a6aff" stroke-width="1.5" stroke-dasharray="5 3" opacity=".85">
                <animate attributeName="stroke-dashoffset" from="32" to="0" dur=".9s" repeatCount="indefinite" />
              </line>
              <line x1="20" y1="8" x2="72" y2="22" stroke="#1a6aff" stroke-width="1.5" stroke-dasharray="5 3" opacity=".85">
                <animate attributeName="stroke-dashoffset" from="32" to="0" dur=".9s" repeatCount="indefinite" />
              </line>
              <!-- diamond fuselage -->
              <path d="M0,-40 L16,-16 L20,0 L20,8 L0,12 L-20,8 L-20,0 L-16,-16 Z" fill="url(#hull-cd)" stroke="#5a9abf" stroke-width=".7" />
              <!-- forward sensor dome -->
              <ellipse cx="10" cy="-4" rx="9" ry="6" fill="#0a1428" stroke="#2af" stroke-width=".6" opacity=".9" />
              <ellipse cx="11" cy="-5" rx="5" ry="3.5" fill="#1a4488" opacity=".8" />
              <circle cx="12" cy="-5" r="2" fill="#2af" opacity=".7">
                <animate attributeName="opacity" values=".5;.9;.5" dur="2s" repeatCount="indefinite" />
              </circle>
              <!-- quad engine pods -->
              <ellipse cx="-62" cy="2" rx="7" ry="4" fill="#1a3050" stroke="#2af" stroke-width=".5" opacity=".9" />
              <circle cx="-62" cy="2" r="2.5" fill="#1a6aff" filter="url(#core-glow)">
                <animate attributeName="opacity" values=".7;1;.7" dur="1.3s" repeatCount="indefinite" />
              </circle>
              <ellipse cx="62" cy="2" rx="7" ry="4" fill="#1a3050" stroke="#2af" stroke-width=".5" opacity=".9" />
              <circle cx="62" cy="2" r="2.5" fill="#00d4ff" filter="url(#core-glow)">
                <animate attributeName="opacity" values=".7;1;.7" dur="1.5s" repeatCount="indefinite" />
              </circle>
              <!-- forward prow spike -->
              <line x1="0" y1="-40" x2="0" y2="-50" stroke="#c8e0f0" stroke-width="1.5" />
              <circle cx="0" cy="-50" r="1.5" fill="#2af" filter="url(#core-glow)" />
              <!-- wing cross-sections -->
              <line x1="-48" y1="-8" x2="-48" y2="12" stroke="#3a8aab" stroke-width=".4" opacity=".5" />
              <line x1="48" y1="-8" x2="48" y2="12" stroke="#3a8aab" stroke-width=".4" opacity=".5" />
              <!-- spine glow -->
              <line x1="0" y1="-40" x2="0" y2="12" stroke="#5ab4ff" stroke-width=".6" stroke-dasharray="4 4" opacity=".4">
                <animate attributeName="stroke-dashoffset" from="0" to="32" dur="1.5s" repeatCount="indefinite" />
              </line>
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
