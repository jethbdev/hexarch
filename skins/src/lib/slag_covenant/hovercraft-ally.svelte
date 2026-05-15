<div class="unit-sprite" aria-label="Slag Covenant hovercraft ally">
<svg width="150" height="100" viewBox="-75 -50 150 100">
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
<ellipse cx="0" cy="40" rx="66" ry="8" fill="#0a1840" opacity="0.4" />
        <g filter="url(#ally-glow)">
          <!-- Forge-barge flat hull with angled prow -->
          <polygon points="-62,16 52,16 64,22 64,36 -62,36 -66,28" fill="#1e1006" stroke="#3a1e08" stroke-width="0.8" />
          <!-- Angled iron prow plates -->
          <polygon points="42,16 62,18 64,22 62,26 42,24 36,20" fill="#2a1808" stroke="#c85a00" stroke-width="0.8" />
          <path d="M44,17 L58,20 L60,22 L58,24 L44,22" stroke="#f0a020" stroke-width="0.5" fill="none" opacity="0.6" />
          <!-- Stern plate -->
          <polygon points="-62,16 -62,36 -66,33 -66,20" fill="#1a0e04" stroke="#3a1e08" stroke-width="0.5" />
          <!-- Port iron bulkhead -->
          <rect x="-56" y="4" width="24" height="14" rx="1" fill="#2a1808" stroke="#c85a00" stroke-width="0.8" />
          <rect x="-54" y="6" width="20" height="10" rx="0.5" fill="#1a0e04" stroke="#3a1e08" stroke-width="0.4" />
          <!-- Port forge-core -->
          <circle cx="-44" cy="11" r="4" fill="#1a0e04" stroke="#f0a020" stroke-width="1.1" />
          <circle cx="-44" cy="11" r="2" fill="#c85a00" opacity="0.9" />
          <!-- Starboard iron bulkhead -->
          <rect x="8" y="4" width="24" height="14" rx="1" fill="#2a1808" stroke="#c85a00" stroke-width="0.8" />
          <rect x="10" y="6" width="20" height="10" rx="0.5" fill="#1a0e04" stroke="#3a1e08" stroke-width="0.4" />
          <!-- Starboard forge-core -->
          <circle cx="20" cy="11" r="4" fill="#1a0e04" stroke="#f0a020" stroke-width="1.1" />
          <circle cx="20" cy="11" r="2" fill="#c85a00" opacity="0.9" />
          <!-- Central command pod — squat iron box -->
          <polygon points="-6,4 36,4 40,0 36,-8 -6,-8 -10,0" fill="#2e1e0a" stroke="#c85a00" stroke-width="0.9" />
          <polygon points="-4,2 34,2 37,-1 34,-6 -4,-6 -7,-1" fill="#1a0e04" stroke="#3a1e08" stroke-width="0.4" />
          <!-- Command forge-core node -->
          <circle cx="14" cy="-2" r="4.5" fill="#1a0e04" stroke="#f0a020" stroke-width="1.2" />
          <circle cx="14" cy="-2" r="2" fill="#f0a020" opacity="0.95" />
          <!-- Mast from command pod -->
          <line x1="14" y1="-8" x2="14" y2="-36" stroke="#5a3010" stroke-width="1.2" opacity="0.9" />
          <line x1="14" y1="-36" x2="4" y2="-32" stroke="#c85a00" stroke-width="0.7" opacity="0.7" />
          <line x1="14" y1="-36" x2="24" y2="-32" stroke="#c85a00" stroke-width="0.7" opacity="0.7" />
          <circle cx="14" cy="-36" r="1.5" fill="#f0a020" opacity="0.9" />
          <!-- Magma fractures on command pod -->
          <path d="M-2,2 L4,-2 L0,-6" stroke="#c85a00" stroke-width="0.7" fill="none" opacity="0.8" />
          <path d="M24,2 L30,-2 L26,-6" stroke="#c85a00" stroke-width="0.7" fill="none" opacity="0.8" />
          <!-- Molten exhaust jets beneath hull -->
          <ellipse cx="-44" cy="36" rx="8" ry="3" fill="#1a0e04" stroke="#c85a00" stroke-width="0.8" />
          <ellipse cx="-44" cy="36" rx="4" ry="1.5" fill="#c85a00" opacity="0.7" />
          <ellipse cx="-18" cy="36" rx="8" ry="3" fill="#1a0e04" stroke="#c85a00" stroke-width="0.8" />
          <ellipse cx="-18" cy="36" rx="4" ry="1.5" fill="#c85a00" opacity="0.7" />
          <ellipse cx="8" cy="36" rx="8" ry="3" fill="#1a0e04" stroke="#c85a00" stroke-width="0.8" />
          <ellipse cx="8" cy="36" rx="4" ry="1.5" fill="#c85a00" opacity="0.7" />
          <ellipse cx="34" cy="36" rx="8" ry="3" fill="#1a0e04" stroke="#c85a00" stroke-width="0.8" />
          <ellipse cx="34" cy="36" rx="4" ry="1.5" fill="#c85a00" opacity="0.7" />
          <!-- Hull seam and forge band -->
          <path d="M-30,18 L-22,28 L-26,34" stroke="#c85a00" stroke-width="0.8" fill="none" opacity="0.7" />
          <line x1="-62" y1="34" x2="64" y2="34" stroke="#f0a020" stroke-width="0.5" opacity="0.4" />
          <circle cx="62" cy="22" r="1.4" fill="#c85a00" opacity="0.9" />
          <circle cx="-60" cy="28" r="1.2" fill="#f0a020" opacity="0.7" />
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
