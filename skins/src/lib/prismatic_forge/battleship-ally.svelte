<div class="unit-sprite" aria-label="Prismatic Forge battleship ally">
<svg width="170" height="120" viewBox="-85 -58 170 120">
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
<!-- Prismatic Battleship: wide-beam ceramic slab hull with twin ion lance turrets, raised command citadel, slanted armor flanges -->
            <ellipse cx="0" cy="46" rx="76" ry="8" fill="#0a1840" />
            <defs>
              <linearGradient id="hull-bs" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#f0f8ff" />
                <stop offset="40%" stop-color="#c8dff0" />
                <stop offset="100%" stop-color="#6a9ab8" />
              </linearGradient>
              <linearGradient id="citadel-bs" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#ddeeff" />
                <stop offset="100%" stop-color="#9ac8e0" />
              </linearGradient>
            </defs>
            <g filter="url(#ally-glow)">
              <!-- lower hull slab — wide trapezoid -->
              <path d="M-76,28 L-76,-8 L-60,-18 L60,-18 L76,-8 L76,28 Z" fill="url(#hull-bs)" stroke="#5a9abf" stroke-width=".7" />
              <!-- angled armor flanges port/starboard -->
              <path d="M-76,-8 L-86,0 L-86,22 L-76,28 Z" fill="#a8cce0" stroke="#5a9abf" stroke-width=".5" />
              <path d="M76,-8 L86,0 L86,22 L76,28 Z" fill="#a8cce0" stroke="#5a9abf" stroke-width=".5" />
              <!-- upper deck -->
              <path d="M-60,-18 L60,-18 L68,-8 L-68,-8 Z" fill="#ddeeff" stroke="#8ac4e8" stroke-width=".4" />
              <!-- ion spine running full length -->
              <line x1="-80" y1="8" x2="80" y2="8" stroke="#1a6aff" stroke-width="2" stroke-dasharray="8 4" opacity=".85">
                <animate attributeName="stroke-dashoffset" from="48" to="0" dur="1.1s" repeatCount="indefinite" />
              </line>
              <!-- raised command citadel — hexagonal prism -->
              <path d="M-10,-18 L-10,-38 L0,-44 L10,-44 L20,-38 L20,-18 Z" fill="url(#citadel-bs)" stroke="#8ac4e8" stroke-width=".6" />
              <rect x="-8" y="-34" width="26" height="5" rx=".5" fill="#0a1428" stroke="#2af" stroke-width=".4" opacity=".9" />
              <!-- mast -->
              <line x1="5" y1="-44" x2="5" y2="-55" stroke="#9ac8e8" stroke-width="1.3" />
              <circle cx="5" cy="-55" r="2" fill="#2af" filter="url(#core-glow)">
                <animate attributeName="opacity" values=".7;1;.7" dur="1.8s" repeatCount="indefinite" />
              </circle>
              <!-- port ion lance turret -->
              <path d="M-60,-18 L-40,-18 L-40,-34 L-50,-38 L-60,-34 Z" fill="#c8e0f0" stroke="#5a9abf" stroke-width=".5" />
              <line x1="-50" y1="-38" x2="-78" y2="-50" stroke="#0a1428" stroke-width="6" stroke-linecap="round" />
              <line x1="-50" y1="-38" x2="-78" y2="-50" stroke="#ddeeff" stroke-width="3.5" stroke-linecap="round" />
              <line x1="-50" y1="-33" x2="-76" y2="-45" stroke="#9ac8e8" stroke-width="1.5" stroke-linecap="round" />
              <circle cx="-78" cy="-50" r="2" fill="#1a6aff" filter="url(#core-glow)">
                <animate attributeName="opacity" values=".8;1;.8" dur="1.5s" repeatCount="indefinite" />
              </circle>
              <!-- starboard ion lance turret -->
              <path d="M40,-18 L60,-18 L60,-34 L50,-38 L40,-34 Z" fill="#c8e0f0" stroke="#5a9abf" stroke-width=".5" />
              <line x1="50" y1="-38" x2="78" y2="-50" stroke="#0a1428" stroke-width="6" stroke-linecap="round" />
              <line x1="50" y1="-38" x2="78" y2="-50" stroke="#ddeeff" stroke-width="3.5" stroke-linecap="round" />
              <line x1="50" y1="-33" x2="76" y2="-45" stroke="#9ac8e8" stroke-width="1.5" stroke-linecap="round" />
              <circle cx="78" cy="-50" r="2" fill="#00d4ff" filter="url(#core-glow)">
                <animate attributeName="opacity" values=".8;1;.8" dur="1.7s" repeatCount="indefinite" />
              </circle>
              <!-- hull cutlines -->
              <line x1="-60" y1="-18" x2="-60" y2="28" stroke="#3a8aab" stroke-width=".4" opacity=".5" />
              <line x1="60" y1="-18" x2="60" y2="28" stroke="#3a8aab" stroke-width=".4" opacity=".5" />
              <line x1="-20" y1="-18" x2="-20" y2="28" stroke="#3a8aab" stroke-width=".3" opacity=".4" />
              <line x1="20" y1="-18" x2="20" y2="28" stroke="#3a8aab" stroke-width=".3" opacity=".4" />
              <!-- nav lights -->
              <circle cx="82" cy="10" r="2" fill="#2af" opacity=".9">
                <animate attributeName="opacity" values=".5;1;.5" dur="2.5s" repeatCount="indefinite" />
              </circle>
              <circle cx="-82" cy="10" r="2" fill="#2266ff" opacity=".8">
                <animate attributeName="opacity" values=".4;.9;.4" dur="3s" repeatCount="indefinite" />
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
