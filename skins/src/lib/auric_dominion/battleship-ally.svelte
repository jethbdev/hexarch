<div class="unit-sprite" aria-label="Auric Dominion battleship ally">
<svg width="168" height="118" viewBox="-84 -59 168 118">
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
<ellipse cx="0" cy="46" rx="74" ry="9" fill="#0a0e08" opacity="0.5" />
            <g filter="url(#ally-glow)">
              <!-- Triple-layered hull — wide base, stepped upper plates -->
              <polygon points="-72,-4 56,-14 80,0 56,14 -72,4" fill="url(#hull)" stroke="#C8973A" stroke-width="0.8" />
              <polygon points="-64,-4 52,-12 70,0 52,10 -64,4" fill="#E8DFC8" stroke="#C8973A" stroke-width="0.5" />
              <!-- Lower hull plate -->
              <polygon points="-72,4 56,14 80,22 56,30 -72,22" fill="url(#hullDark)" stroke="#C8973A" stroke-width="0.6" />
              <!-- Bow feather-sweep armor fins (3 layers, signature motif amplified) -->
              <polygon points="56,-14 84,-10 78,0 56,-4" fill="#D8D0B8" stroke="#C8973A" stroke-width="0.9" />
              <polygon points="58,-4 84,4 76,12 58,10" fill="#C8B898" stroke="#C8973A" stroke-width="0.7" />
              <polygon points="56,10 78,16 74,24 56,22" fill="#B8A880" stroke="#C8973A" stroke-width="0.6" />
              <!-- Stern swept fin -->
              <polygon points="-72,-4 -90,0 -88,12 -72,10" fill="#C8B898" stroke="#C8973A" stroke-width="0.7" />
              <!-- Gold filigree keel line -->
              <line x1="-78" y1="0" x2="76" y2="0" stroke="#C8973A" stroke-width="1.4" />
              <!-- Cathedral superstructure — arching peaked form -->
              <polygon points="-20,-14 18,-22 32,-14 28,-6 -20,-6" fill="#E8DFC8" stroke="#C8973A" stroke-width="0.8" />
              <!-- Central spire crown -->
              <polygon points="8,-22 18,-42 24,-22" fill="#D8C8A0" stroke="#C8973A" stroke-width="0.7" />
              <!-- Teal gem at spire apex -->
              <ellipse cx="18" cy="-38" rx="3" ry="4.5" fill="url(#tealGem)" stroke="#1AA89C" stroke-width="0.9" opacity="0.95" />
              <!-- Side arch supports -->
              <line x1="-20" y1="-14" x2="-24" y2="-38" stroke="#C8973A" stroke-width="1" />
              <line x1="32" y1="-14" x2="34" y2="-36" stroke="#C8973A" stroke-width="1" />
              <circle cx="-24" cy="-38" r="1.8" fill="#1AA89C" opacity="0.8" />
              <circle cx="34" cy="-36" r="1.8" fill="#1AA89C" opacity="0.8" />
              <!-- Forward gun battery (swept ceremonial cannons) -->
              <ellipse cx="-46" cy="0" rx="14" ry="8" fill="#D8D0B8" stroke="#C8973A" stroke-width="0.7" />
              <polygon points="-60,-6 -32,-6 -32,-18 -60,-18" fill="#E0D8C0" stroke="#C8973A" stroke-width="0.5" />
              <line x1="-54" y1="-4" x2="-90" y2="-8" stroke="#3A2A12" stroke-width="6" stroke-linecap="round" />
              <line x1="-54" y1="-4" x2="-90" y2="-8" stroke="#C8973A" stroke-width="2.5" stroke-linecap="round" />
              <line x1="-52" y1="4" x2="-88" y2="6" stroke="#3A2A12" stroke-width="5" stroke-linecap="round" />
              <line x1="-52" y1="4" x2="-88" y2="6" stroke="#C8973A" stroke-width="2" stroke-linecap="round" />
              <!-- Aft gun battery -->
              <ellipse cx="50" cy="0" rx="12" ry="7" fill="#D8D0B8" stroke="#C8973A" stroke-width="0.7" />
              <polygon points="38,-6 62,-6 62,-18 38,-18" fill="#E0D8C0" stroke="#C8973A" stroke-width="0.5" />
              <line x1="56" y1="-3" x2="92" y2="-7" stroke="#3A2A12" stroke-width="6" stroke-linecap="round" />
              <line x1="56" y1="-3" x2="92" y2="-7" stroke="#C8973A" stroke-width="2.5" stroke-linecap="round" />
              <line x1="54" y1="4" x2="90" y2="6" stroke="#3A2A12" stroke-width="5" stroke-linecap="round" />
              <line x1="54" y1="4" x2="90" y2="6" stroke="#C8973A" stroke-width="2" stroke-linecap="round" />
              <!-- Teal gem mid-deck node -->
              <ellipse cx="0" cy="-5" rx="4" ry="6" fill="url(#tealGem)" stroke="#1AA89C" stroke-width="0.7" opacity="0.8" />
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
