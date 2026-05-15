<div class="unit-sprite" aria-label="Auric Dominion destroyer ally">
<svg width="148" height="112" viewBox="-74 -56 148 112">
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
<ellipse cx="0" cy="40" rx="58" ry="7" fill="#0a0e08" opacity="0.5" />
            <!-- New swept hull — sharp angled prow, layered armor plates, high stern -->
            <g filter="url(#ally-glow)">
              <!-- Main hull body — swept low profile -->
              <polygon points="-58,0 -48,-10 40,-12 62,-2 58,8 40,14 -48,10" fill="url(#hull)" stroke="#C8973A" stroke-width="0.7" />
              <!-- Upper armor plate — raised mid section -->
              <polygon points="-30,-10 38,-12 54,-2 38,4 -30,4" fill="#E8DFC8" stroke="#C8973A" stroke-width="0.5" />
              <!-- Swept bow fin — signature motif -->
              <polygon points="42,-12 68,-8 62,0 42,-2" fill="#D8D0B8" stroke="#C8973A" stroke-width="0.8" />
              <!-- Secondary fin below bow -->
              <polygon points="44,-2 64,2 58,8 44,6" fill="#C8B898" stroke="#C8973A" stroke-width="0.6" />
              <!-- Stern armor fin -->
              <polygon points="-48,-10 -64,-6 -62,4 -48,10" fill="#C8B898" stroke="#C8973A" stroke-width="0.6" />
              <!-- Gold filigree stripe along waterline -->
              <line x1="-56" y1="2" x2="60" y2="0" stroke="#C8973A" stroke-width="1.2" />
              <!-- Swept crystalline command tower (replaces rectangular bridge) -->
              <polygon points="-18,-12 6,-18 20,-16 16,-8 -18,-8" fill="#E8DFC8" stroke="#C8973A" stroke-width="0.7" />
              <!-- Tower crest fin sweep -->
              <polygon points="6,-18 22,-28 18,-16 6,-16" fill="#D8D0B8" stroke="#C8973A" stroke-width="0.6" />
              <!-- Teal gem node on tower -->
              <ellipse cx="6" cy="-22" rx="3.5" ry="5" fill="url(#tealGem)" stroke="#1AA89C" stroke-width="0.8" opacity="0.9" />
              <!-- Mast — angled swept spire instead of vertical pole -->
              <line x1="6" y1="-28" x2="-4" y2="-50" stroke="#C8973A" stroke-width="1.4" />
              <line x1="6" y1="-28" x2="14" y2="-46" stroke="#C8973A" stroke-width="0.8" opacity="0.6" />
              <circle cx="-4" cy="-50" r="2" fill="#1AA89C" opacity="0.9" />
              <!-- Fore deck armor block -->
              <rect x="22" y="-12" width="14" height="8" rx="1" fill="#D8C8A8" stroke="#C8973A" stroke-width="0.5" />
              <!-- Forward gun — sweeping barrel style -->
              <line x1="30" y1="-8" x2="72" y2="-14" stroke="#3A2A12" stroke-width="5" stroke-linecap="round" />
              <line x1="30" y1="-8" x2="72" y2="-14" stroke="#C8973A" stroke-width="2" stroke-linecap="round" />
              <!-- Gold trim accent dots -->
              <circle cx="-40" cy="0" r="1.5" fill="#C8973A" opacity="0.8" />
              <circle cx="-20" cy="-1" r="1.5" fill="#C8973A" opacity="0.7" />
              <circle cx="0" cy="-1" r="1.5" fill="#C8973A" opacity="0.7" />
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
