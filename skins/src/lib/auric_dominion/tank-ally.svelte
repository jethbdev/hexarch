<div class="unit-sprite" aria-label="Auric Dominion tank ally">
<svg width="138" height="102" viewBox="-69 -51 138 102">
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
    <linearGradient id="hull" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#F5F0E8" />
      <stop offset="60%" style="stop-color:#D8D0B8" />
      <stop offset="100%" style="stop-color:#B8A888" />
    </linearGradient>
    <linearGradient id="hullDark" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#D8D0B8" />
      <stop offset="100%" style="stop-color:#8a7a5a" />
    </linearGradient>
    <linearGradient id="tealGem" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#80E8E0" />
      <stop offset="100%" style="stop-color:#0a6050" />
    </linearGradient>
    <linearGradient id="goldFill" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#E8C870" />
      <stop offset="100%" style="stop-color:#8a5a10" />
    </linearGradient>
  </defs>
<ellipse cx="0" cy="38" rx="58" ry="8" fill="#0a0e08" opacity="0.5" />
            <g filter="url(#ally-glow)">
              <!-- Hull body — arched top, wider than base, with curved armor profile -->
              <path d="M-56,8 Q-60,0 -52,-8 L46,-12 Q62,-10 64,0 Q62,10 46,14 L-52,10 Z" fill="url(#hull)" stroke="#C8973A" stroke-width="0.8" />
              <!-- Upper deck plate — curved crest -->
              <path d="M-38,-8 L40,-12 Q54,-8 54,0 Q52,6 38,8 L-38,6 Z" fill="#E8DFC8" stroke="#C8973A" stroke-width="0.5" />
              <!-- Bow forward swept fin (signature motif on land units — angled side skirt) -->
              <polygon points="46,-12 70,-8 66,0 46,-2" fill="#D8D0B8" stroke="#C8973A" stroke-width="0.8" />
              <polygon points="46,0 66,4 62,12 46,10" fill="#C8B898" stroke="#C8973A" stroke-width="0.6" />
              <!-- Rear angled fin -->
              <polygon points="-52,-8 -68,-4 -66,6 -52,8" fill="#C8B898" stroke="#C8973A" stroke-width="0.6" />
              <!-- Track skirts — sculpted plate armor instead of plain bands -->
              <rect x="-56" y="6" width="112" height="20" rx="2" fill="#D8C8A0" stroke="#C8973A" stroke-width="0.7" />
              <line x1="-54" y1="14" x2="54" y2="14" stroke="#C8973A" stroke-width="0.5" opacity="0.5" />
              <!-- Gold keel line -->
              <line x1="-58" y1="0" x2="62" y2="0" stroke="#C8973A" stroke-width="1.1" />
              <!-- Dome turret — circular crown form not ellipse like base -->
              <circle cx="-4" cy="-14" r="17" fill="#E0D8C0" stroke="#C8973A" stroke-width="0.9" />
              <circle cx="-4" cy="-14" r="11" fill="#E8DFC8" stroke="#C8973A" stroke-width="0.6" />
              <!-- Teal gem eye in turret center -->
              <ellipse cx="-4" cy="-14" rx="5" ry="7" fill="url(#tealGem)" stroke="#1AA89C" stroke-width="0.9" opacity="0.9" />
              <!-- Swept ceremonial cannon — arching barrel -->
              <path d="M8,-16 Q28,-24 68,-26" fill="none" stroke="#3A2A12" stroke-width="7" stroke-linecap="round" />
              <path d="M8,-16 Q28,-24 68,-26" fill="none" stroke="#C8973A" stroke-width="3" stroke-linecap="round" />
              <!-- Turret crown arc detail -->
              <path d="M-20,-12 Q-4,-28 12,-12" fill="none" stroke="#C8973A" stroke-width="0.8" opacity="0.6" />
              <!-- Wheels — sculpted gold-rimmed discs -->
              <circle cx="-44" cy="22" r="10" fill="#C8B890" stroke="#C8973A" stroke-width="1" />
              <circle cx="-44" cy="22" r="5" fill="#3A2A12" />
              <circle cx="-44" cy="22" r="2" fill="#C8973A" opacity="0.7" />
              <circle cx="0" cy="22" r="10" fill="#C8B890" stroke="#C8973A" stroke-width="1" />
              <circle cx="0" cy="22" r="5" fill="#3A2A12" />
              <circle cx="0" cy="22" r="2" fill="#C8973A" opacity="0.7" />
              <circle cx="44" cy="22" r="10" fill="#C8B890" stroke="#C8973A" stroke-width="1" />
              <circle cx="44" cy="22" r="5" fill="#3A2A12" />
              <circle cx="44" cy="22" r="2" fill="#C8973A" opacity="0.7" />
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
