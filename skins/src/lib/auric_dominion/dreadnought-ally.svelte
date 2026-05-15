<div class="unit-sprite" aria-label="Auric Dominion dreadnought ally">
<svg width="188" height="128" viewBox="-94 -64 188 128">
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
<ellipse cx="0" cy="52" rx="86" ry="10" fill="#0a0e08" opacity="0.55" />
            <g filter="url(#ally-glow)">
              <!-- Massive hull — wider and lower than base, arched upper deck -->
              <polygon points="-82,-6 64,-18 90,0 64,18 -82,6" fill="url(#hull)" stroke="#C8973A" stroke-width="0.9" />
              <!-- Mid deck armor -->
              <polygon points="-72,-6 58,-16 76,0 58,14 -72,6" fill="#E8DFC8" stroke="#C8973A" stroke-width="0.5" />
              <!-- Lower hull ledge -->
              <polygon points="-82,6 64,18 90,28 64,38 -82,26" fill="url(#hullDark)" stroke="#C8973A" stroke-width="0.7" />
              <!-- Bow triple-fin sweep (signature motif, most elaborate here) -->
              <polygon points="64,-18 96,-14 88,0 64,-6" fill="#D8D0B8" stroke="#C8973A" stroke-width="1" />
              <polygon points="66,-6 94,4 86,16 66,12" fill="#C8B898" stroke="#C8973A" stroke-width="0.8" />
              <polygon points="64,12 90,20 84,30 64,28" fill="#B8A870" stroke="#C8973A" stroke-width="0.6" />
              <!-- Stern sweep fins -->
              <polygon points="-82,-6 -100,-2 -98,10 -82,6" fill="#C8B898" stroke="#C8973A" stroke-width="0.7" />
              <polygon points="-82,6 -98,12 -96,22 -82,18" fill="#B0A078" stroke="#C8973A" stroke-width="0.6" />
              <!-- Gold keel line double-stripe -->
              <line x1="-88" y1="0" x2="86" y2="0" stroke="#C8973A" stroke-width="1.6" />
              <line x1="-86" y1="3" x2="84" y2="3" stroke="#C8973A" stroke-width="0.5" opacity="0.4" />
              <!-- Imperial crown superstructure — peaked dome with 3 spires -->
              <polygon points="-28,-18 -10,-30 10,-34 28,-30 34,-18 28,-10 -28,-10" fill="#E8DFC8" stroke="#C8973A" stroke-width="0.8" />
              <!-- Central spire -->
              <polygon points="0,-34 8,-58 16,-34" fill="#D8C8A0" stroke="#C8973A" stroke-width="0.8" />
              <!-- Left spire -->
              <polygon points="-10,-30 -4,-48 0,-30" fill="#D0C098" stroke="#C8973A" stroke-width="0.6" />
              <!-- Right spire -->
              <polygon points="10,-34 16,-50 22,-34" fill="#D0C098" stroke="#C8973A" stroke-width="0.6" />
              <!-- Teal gems at each spire -->
              <ellipse cx="8" cy="-54" rx="3" ry="4.5" fill="url(#tealGem)" stroke="#1AA89C" stroke-width="0.9" opacity="0.95" />
              <circle cx="-4" cy="-46" r="2.5" fill="#1AA89C" opacity="0.85" />
              <circle cx="16" cy="-48" r="2.5" fill="#1AA89C" opacity="0.85" />
              <!-- Central superstructure teal gem -->
              <ellipse cx="8" cy="-20" rx="5" ry="7" fill="url(#tealGem)" stroke="#1AA89C" stroke-width="0.8" opacity="0.9" />
              <!-- Port gun turret — swept circular base -->
              <ellipse cx="-54" cy="0" rx="16" ry="9" fill="#D8D0B8" stroke="#C8973A" stroke-width="0.8" />
              <polygon points="-70,-8 -38,-8 -38,-22 -70,-22" fill="#E0D8C0" stroke="#C8973A" stroke-width="0.5" />
              <line x1="-66" y1="-4" x2="-100" y2="-8" stroke="#3A2A12" stroke-width="7" stroke-linecap="round" />
              <line x1="-66" y1="-4" x2="-100" y2="-8" stroke="#C8973A" stroke-width="3" stroke-linecap="round" />
              <line x1="-64" y1="4" x2="-98" y2="6" stroke="#3A2A12" stroke-width="6" stroke-linecap="round" />
              <line x1="-64" y1="4" x2="-98" y2="6" stroke="#C8973A" stroke-width="2.5" stroke-linecap="round" />
              <!-- Starboard gun turret -->
              <ellipse cx="58" cy="0" rx="14" ry="8" fill="#D8D0B8" stroke="#C8973A" stroke-width="0.8" />
              <polygon points="44,-7 72,-7 72,-20 44,-20" fill="#E0D8C0" stroke="#C8973A" stroke-width="0.5" />
              <line x1="66" y1="-3" x2="100" y2="-8" stroke="#3A2A12" stroke-width="7" stroke-linecap="round" />
              <line x1="66" y1="-3" x2="100" y2="-8" stroke="#C8973A" stroke-width="3" stroke-linecap="round" />
              <line x1="64" y1="5" x2="98" y2="7" stroke="#3A2A12" stroke-width="6" stroke-linecap="round" />
              <line x1="64" y1="5" x2="98" y2="7" stroke="#C8973A" stroke-width="2.5" stroke-linecap="round" />
              <!-- Flank armor detail blocks -->
              <rect x="-36" y="-10" width="10" height="10" rx="1" fill="#D8C8A0" stroke="#C8973A" stroke-width="0.4" />
              <rect x="18" y="-10" width="10" height="10" rx="1" fill="#D8C8A0" stroke="#C8973A" stroke-width="0.4" />
              <rect x="30" y="-10" width="10" height="10" rx="1" fill="#D8C8A0" stroke="#C8973A" stroke-width="0.4" />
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
