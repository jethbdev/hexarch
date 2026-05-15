<div class="unit-sprite" aria-label="Auric Dominion marine squad ally">
<svg width="138" height="108" viewBox="-69 -54 138 108">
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
<ellipse cx="0" cy="38" rx="54" ry="7" fill="#0a0e08" opacity="0.5" />
            <g filter="url(#ally-glow)">
              <!-- Skiff hull — narrow and high-sided, fan-prow -->
              <polygon points="-52,-6 32,-10 58,0 32,10 -52,6" fill="url(#hull)" stroke="#C8973A" stroke-width="0.8" />
              <!-- Swept fan prow fins — 3 blade sweep (signature motif, marine) -->
              <polygon points="32,-10 60,-6 54,0 32,-2" fill="#D8D0B8" stroke="#C8973A" stroke-width="0.9" />
              <polygon points="34,-2 60,4 54,12 34,8" fill="#C8B898" stroke="#C8973A" stroke-width="0.7" />
              <polygon points="32,8 54,14 50,20 32,16" fill="#B8A878" stroke="#C8973A" stroke-width="0.5" />
              <!-- Stern curved fin -->
              <polygon points="-52,-6 -66,-2 -64,8 -52,6" fill="#C8B898" stroke="#C8973A" stroke-width="0.6" />
              <!-- Lower hull tier -->
              <polygon points="-52,6 32,10 58,18 32,24 -52,20" fill="url(#hullDark)" stroke="#C8973A" stroke-width="0.5" />
              <!-- Gold waterline filigree -->
              <line x1="-56" y1="0" x2="56" y2="0" stroke="#C8973A" stroke-width="1.2" />
              <!-- Command pavilion — arched roof structure (no rectangular block) -->
              <path d="M-30,-10 Q-10,-26 10,-20 L14,-10 Z" fill="#E8DFC8" stroke="#C8973A" stroke-width="0.7" />
              <!-- Pavilion crest spire -->
              <polygon points="-8,-26 -2,-42 4,-26" fill="#D8C8A0" stroke="#C8973A" stroke-width="0.6" />
              <ellipse cx="-2" cy="-40" rx="2.5" ry="3.5" fill="url(#tealGem)" stroke="#1AA89C" stroke-width="0.8" opacity="0.9" />
              <!-- Forward gun — sweep style -->
              <line x1="10" y1="-16" x2="54" y2="-20" stroke="#3A2A12" stroke-width="5" stroke-linecap="round" />
              <line x1="10" y1="-16" x2="54" y2="-20" stroke="#C8973A" stroke-width="2" stroke-linecap="round" />
              <!-- Soldier silhouettes as gold relief figures (stylized, not circles) -->
              <rect x="-48" y="-14" width="5" height="10" rx="1" fill="#C8973A" opacity="0.6" />
              <rect x="-40" y="-14" width="5" height="10" rx="1" fill="#C8973A" opacity="0.6" />
              <rect x="-32" y="-14" width="5" height="10" rx="1" fill="#C8973A" opacity="0.5" />
              <!-- Gem node on hull mid -->
              <ellipse cx="20" cy="-2" rx="3" ry="5" fill="url(#tealGem)" stroke="#1AA89C" stroke-width="0.7" opacity="0.8" />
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
