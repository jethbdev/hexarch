<div class="unit-sprite" aria-label="New default capture point ally">
<svg xmlns="http://www.w3.org/2000/svg" width="110" height="110" viewBox="-55 -55 110 110">
<defs>
  <filter id="ally-glow" x="-25%" y="-25%" width="150%" height="150%">
    <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/>
    <feFlood flood-color="#2266ff" flood-opacity="0.85" result="color"/>
    <feComposite in="color" in2="blur" operator="in" result="glow"/>
    <feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
<ellipse cx="0" cy="36" rx="38" ry="8" fill="#000" opacity="0.35"/>
<g filter="url(#ally-glow)">
  <!-- outer capture ring -->
  <ellipse cx="0" cy="14" rx="36" ry="10" fill="none" stroke="#2266ff" stroke-width="2.2" opacity="0.95"/>
  <ellipse cx="0" cy="14" rx="36" ry="10" fill="none" stroke="#2266ff" stroke-width="0.5" opacity="0.3"/>
  <!-- inner ring -->
  <ellipse cx="0" cy="14" rx="24" ry="6.5" fill="none" stroke="#2266ff" stroke-width="1.2" opacity="0.6"/>
  <!-- connector spokes -->
  <line x1="-36" y1="14" x2="-24" y2="14" stroke="#2266ff" stroke-width="1.2"/>
  <line x1="24"  y1="14" x2="36"  y2="14" stroke="#2266ff" stroke-width="1.2"/>
  <line x1="-19" y1="5"  x2="-13" y2="8"  stroke="#2266ff" stroke-width="1"/>
  <line x1="13"  y1="8"  x2="19"  y2="5"  stroke="#2266ff" stroke-width="1"/>
  <line x1="-19" y1="23" x2="-13" y2="20" stroke="#2266ff" stroke-width="1"/>
  <line x1="13"  y1="20" x2="19"  y2="23" stroke="#2266ff" stroke-width="1"/>
  <!-- central core -->
  <circle cx="0" cy="14" r="9"   fill="#071528" stroke="#2266ff" stroke-width="1.2"/>
  <circle cx="0" cy="14" r="5"   fill="#2266ff" opacity="0.5"/>
  <circle cx="0" cy="14" r="2.5" fill="#2266ff" opacity="0.95"/>
  <!-- mast -->
  <line x1="0" y1="5" x2="0" y2="-36" stroke="#1a4480" stroke-width="1.5" opacity="0.9"/>
  <!-- flag -->
  <polygon points="0,-36 0,-18 22,-27" fill="#2266ff" opacity="0.95"/>
  <polygon points="0,-36 0,-18 22,-27" fill="none" stroke="#4488ff" stroke-width="0.4" opacity="0.5"/>
  <!-- beacon -->
  <circle cx="0" cy="-40" r="3.5" fill="#2266ff" opacity="0.9"/>
  <ellipse cx="0" cy="-40" rx="12" ry="4"   fill="none" stroke="#2266ff" stroke-width="0.8" opacity="0.5"/>
  <ellipse cx="0" cy="-40" rx="20" ry="6.5" fill="none" stroke="#2266ff" stroke-width="0.4" opacity="0.28"/>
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
