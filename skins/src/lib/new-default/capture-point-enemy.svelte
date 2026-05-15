<div class="unit-sprite" aria-label="New default capture point enemy">
<svg xmlns="http://www.w3.org/2000/svg" width="110" height="110" viewBox="-55 -55 110 110">
<defs>
  <filter id="enemy-glow" x="-25%" y="-25%" width="150%" height="150%">
    <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/>
    <feFlood flood-color="#ff3322" flood-opacity="0.85" result="color"/>
    <feComposite in="color" in2="blur" operator="in" result="glow"/>
    <feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
<ellipse cx="0" cy="36" rx="38" ry="8" fill="#1a0000" opacity="0.4"/>
<g filter="url(#enemy-glow)">
  <ellipse cx="0" cy="14" rx="36" ry="10" fill="none" stroke="#ff3355" stroke-width="2.2" opacity="0.95"/>
  <ellipse cx="0" cy="14" rx="36" ry="10" fill="none" stroke="#ff3355" stroke-width="0.5" opacity="0.3"/>
  <ellipse cx="0" cy="14" rx="24" ry="6.5" fill="none" stroke="#ff3355" stroke-width="1.2" opacity="0.6"/>
  <line x1="-36" y1="14" x2="-24" y2="14" stroke="#ff3355" stroke-width="1.2"/>
  <line x1="24"  y1="14" x2="36"  y2="14" stroke="#ff3355" stroke-width="1.2"/>
  <line x1="-19" y1="5"  x2="-13" y2="8"  stroke="#ff3355" stroke-width="1"/>
  <line x1="13"  y1="8"  x2="19"  y2="5"  stroke="#ff3355" stroke-width="1"/>
  <line x1="-19" y1="23" x2="-13" y2="20" stroke="#ff3355" stroke-width="1"/>
  <line x1="13"  y1="20" x2="19"  y2="23" stroke="#ff3355" stroke-width="1"/>
  <circle cx="0" cy="14" r="9"   fill="#160308" stroke="#ff3355" stroke-width="1.2"/>
  <circle cx="0" cy="14" r="5"   fill="#ff3355" opacity="0.5"/>
  <circle cx="0" cy="14" r="2.5" fill="#ff3355" opacity="0.95"/>
  <line x1="0" y1="5" x2="0" y2="-36" stroke="#7a1a1a" stroke-width="1.5" opacity="0.9"/>
  <polygon points="0,-36 0,-18 22,-27" fill="#ff3355" opacity="0.95"/>
  <polygon points="0,-36 0,-18 22,-27" fill="none" stroke="#ff6677" stroke-width="0.4" opacity="0.5"/>
  <circle cx="0" cy="-40" r="3.5" fill="#ff3355" opacity="0.9"/>
  <ellipse cx="0" cy="-40" rx="12" ry="4"   fill="none" stroke="#ff3355" stroke-width="0.8" opacity="0.5"/>
  <ellipse cx="0" cy="-40" rx="20" ry="6.5" fill="none" stroke="#ff3355" stroke-width="0.4" opacity="0.28"/>
</g>
</svg>
</div>

<style>
	.unit-sprite {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 100%;
	}

	.unit-sprite :global(svg) {
		display: block;
		max-width: 100%;
		height: auto;
	}
</style>
