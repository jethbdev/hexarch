<div class="unit-sprite" aria-label="Auric Dominion artillery ally">
<svg width="148" height="102" viewBox="-74 -51 148 102">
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
<ellipse cx="0" cy="38" rx="64" ry="8" fill="#0a0e08" opacity="0.5" />
            <g filter="url(#ally-glow)">
              <!-- Wider hull body with angled front armor -->
              <path d="M-60,6 Q-64,0 -58,-8 L52,-10 Q66,-8 68,0 Q66,8 52,12 L-58,8 Z" fill="url(#hull)" stroke="#C8973A" stroke-width="0.8" />
              <!-- Deck plate -->
              <path d="M-44,-8 L46,-10 Q58,-6 58,0 Q56,6 46,8 L-44,6 Z" fill="#E8DFC8" stroke="#C8973A" stroke-width="0.5" />
              <!-- Bow sweep fin -->
              <polygon points="52,-10 74,-6 70,0 52,-2" fill="#D8D0B8" stroke="#C8973A" stroke-width="0.8" />
              <polygon points="52,0 72,4 68,12 52,10" fill="#C8B898" stroke="#C8973A" stroke-width="0.6" />
              <!-- Stern fin -->
              <polygon points="-58,-8 -74,-4 -72,6 -58,6" fill="#C8B898" stroke="#C8973A" stroke-width="0.6" />
              <!-- Track skirts -->
              <rect x="-60" y="6" width="120" height="20" rx="2" fill="#D8C8A0" stroke="#C8973A" stroke-width="0.7" />
              <line x1="-58" y1="14" x2="58" y2="14" stroke="#C8973A" stroke-width="0.5" opacity="0.5" />
              <line x1="-62" y1="0" x2="66" y2="0" stroke="#C8973A" stroke-width="1.1" />
              <!-- Crescent gun mount — curved arc platform replacing turret -->
              <path d="M-24,-10 Q-8,-26 8,-10" fill="#E8DFC8" stroke="#C8973A" stroke-width="0.8" />
              <ellipse cx="-8" cy="-18" rx="14" ry="10" fill="#E0D8C0" stroke="#C8973A" stroke-width="0.7" />
              <ellipse cx="-8" cy="-18" rx="8" ry="6" fill="#D8CCA8" stroke="#C8973A" stroke-width="0.5" />
              <!-- Teal gem on gun mount -->
              <ellipse cx="-8" cy="-18" rx="3.5" ry="5" fill="url(#tealGem)" stroke="#1AA89C" stroke-width="0.8" opacity="0.9" />
              <!-- Artillery barrel — dramatically elevated and swept -->
              <path d="M4,-22 Q24,-38 74,-50" fill="none" stroke="#3A2A12" stroke-width="9" stroke-linecap="round" />
              <path d="M4,-22 Q24,-38 74,-50" fill="none" stroke="#C8973A" stroke-width="4" stroke-linecap="round" />
              <path d="M6,-18 Q26,-34 72,-46" fill="none" stroke="#E8DFC8" stroke-width="1.5" stroke-linecap="round" opacity="0.5" />
              <!-- Cab structure — swept wedge with crest -->
              <polygon points="-40,-10 -14,-10 -18,-24 -38,-24" fill="#E8DFC8" stroke="#C8973A" stroke-width="0.6" />
              <polygon points="-30,-24 -22,-36 -16,-24" fill="#D8C8A0" stroke="#C8973A" stroke-width="0.5" />
              <circle cx="-22" cy="-34" r="2" fill="#1AA89C" opacity="0.8" />
              <!-- Gold trim dots -->
              <circle cx="-44" cy="26" r="9" fill="#C8B890" stroke="#C8973A" stroke-width="0.9" />
              <circle cx="-44" cy="26" r="5" fill="#3A2A12" />
              <circle cx="-44" cy="26" r="2" fill="#C8973A" opacity="0.7" />
              <circle cx="-8" cy="26" r="9" fill="#C8B890" stroke="#C8973A" stroke-width="0.9" />
              <circle cx="-8" cy="26" r="5" fill="#3A2A12" />
              <circle cx="-8" cy="26" r="2" fill="#C8973A" opacity="0.7" />
              <circle cx="28" cy="26" r="9" fill="#C8B890" stroke="#C8973A" stroke-width="0.9" />
              <circle cx="28" cy="26" r="5" fill="#3A2A12" />
              <circle cx="28" cy="26" r="2" fill="#C8973A" opacity="0.7" />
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
