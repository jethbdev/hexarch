<div class="unit-sprite" aria-label="Slag Covenant artillery ally">
<svg width="140" height="95" viewBox="-70 -47 140 95">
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
  </defs>
<ellipse cx="0" cy="36" rx="60" ry="7" fill="#0a1840" opacity="0.4" />
        <g filter="url(#ally-glow)">
          <!-- Siege-sled flat chassis -->
          <polygon points="-58,2 44,2 58,10 58,26 -58,26 -62,18" fill="#1e1006" stroke="#3a1e08" stroke-width="0.7" />
          <!-- Angled front shield plate -->
          <polygon points="36,-2 56,2 58,10 56,18 36,22 30,10" fill="#2a1808" stroke="#c85a00" stroke-width="0.9" />
          <path d="M38,0 L50,4 L52,10 L50,16 L38,18" stroke="#f0a020" stroke-width="0.6" fill="none" opacity="0.6" />
          <!-- Rear mortar pivot cradle -->
          <polygon points="-50,2 -22,2 -18,-6 -22,-22 -44,-22 -50,-6" fill="#2e1e0a" stroke="#c85a00" stroke-width="0.9" />
          <!-- Mortar bell mouth — wide base, narrower at breech -->
          <ellipse cx="-36" cy="-8" rx="12" ry="10" fill="#1a0e04" stroke="#f0a020" stroke-width="1.2" />
          <ellipse cx="-36" cy="-8" rx="7" ry="6" fill="#0e0802" stroke="#c85a00" stroke-width="0.7" />
          <ellipse cx="-36" cy="-8" rx="3" ry="3" fill="#c85a00" opacity="0.9" />
          <!-- Mortar forge-core node -->
          <circle cx="-36" cy="-8" r="1.5" fill="#f0a020" opacity="0.95" />
          <!-- Gun barrel up-angled — from mortar top -->
          <line x1="-26" y1="-14" x2="54" y2="-42" stroke="#0a0602" stroke-width="11" stroke-linecap="round" />
          <line x1="-26" y1="-14" x2="54" y2="-42" stroke="#2a1808" stroke-width="6.5" stroke-linecap="round" />
          <line x1="-24" y1="-10" x2="52" y2="-38" stroke="#3a2010" stroke-width="3.5" stroke-linecap="round" />
          <!-- Muzzle forge-core -->
          <circle cx="54" cy="-42" r="4" fill="#1e1006" stroke="#f0a020" stroke-width="1" />
          <circle cx="54" cy="-42" r="2" fill="#c85a00" opacity="0.9" />
          <!-- Chassis magma seams -->
          <path d="M-10,4 L-4,14 L-8,22" stroke="#c85a00" stroke-width="0.8" fill="none" opacity="0.7" />
          <path d="M16,4 L22,14 L18,22" stroke="#c85a00" stroke-width="0.6" fill="none" opacity="0.6" />
          <!-- Rear exhaust vents -->
          <rect x="-58" y="14" width="24" height="10" rx="1" fill="#140a02" stroke="#2a1408" stroke-width="0.4" />
          <circle cx="-52" cy="19" r="3" fill="#0e0802" stroke="#c85a00" stroke-width="0.7" />
          <circle cx="-52" cy="19" r="1.2" fill="#c85a00" opacity="0.7" />
          <circle cx="-44" cy="19" r="3" fill="#0e0802" stroke="#c85a00" stroke-width="0.7" />
          <circle cx="-44" cy="19" r="1.2" fill="#c85a00" opacity="0.7" />
          <!-- Track guards with slag-drips -->
          <rect x="-58" y="20" width="116" height="8" rx="1" fill="#1e1006" stroke="#3a1e08" stroke-width="0.5" />
          <line x1="-58" y1="22" x2="58" y2="22" stroke="#f0a020" stroke-width="0.4" opacity="0.4" />
          <!-- Wheels (cog style) -->
          <circle cx="-46" cy="30" r="8" fill="#1a0e04" stroke="#c85a00" stroke-width="0.8" />
          <circle cx="-46" cy="30" r="5" fill="#120802" />
          <circle cx="-46" cy="30" r="2" fill="#3a2010" />
          <circle cx="-8" cy="30" r="8" fill="#1a0e04" stroke="#c85a00" stroke-width="0.8" />
          <circle cx="-8" cy="30" r="5" fill="#120802" />
          <circle cx="-8" cy="30" r="2" fill="#3a2010" />
          <circle cx="32" cy="30" r="8" fill="#1a0e04" stroke="#c85a00" stroke-width="0.8" />
          <circle cx="32" cy="30" r="5" fill="#120802" />
          <circle cx="32" cy="30" r="2" fill="#3a2010" />
          <line x1="-58" y1="-2" x2="-58" y2="28" stroke="#1e1006" stroke-width="3.5" />
          <line x1="58" y1="4" x2="58" y2="28" stroke="#1e1006" stroke-width="3.5" />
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
