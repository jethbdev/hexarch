<div class="banner-wrap" aria-label="Slag Covenant banner">
<svg width="600" height="200" viewBox="0 0 600 200" style="display:block;border-radius:8px">
  <defs>
    <linearGradient id="bannerBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0e0a04"/>
      <stop offset="40%" stop-color="#1a0e04"/>
      <stop offset="100%" stop-color="#0a0804"/>
    </linearGradient>
    <linearGradient id="titleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#c85a00"/>
      <stop offset="50%" stop-color="#f0a020"/>
      <stop offset="100%" stop-color="#c85a00"/>
    </linearGradient>
    <linearGradient id="seam1" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#c85a00" stop-opacity="0"/>
      <stop offset="30%" stop-color="#f0a020" stop-opacity="0.9"/>
      <stop offset="70%" stop-color="#c85a00" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#c85a00" stop-opacity="0"/>
    </linearGradient>
    <filter id="glowFilter">
      <feGaussianBlur stdDeviation="3" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f0a020"/>
      <stop offset="100%" stop-color="#8a4000"/>
    </linearGradient>
  </defs>

  <!-- BG -->
  <rect width="600" height="200" fill="url(#bannerBg)"/>

  <!-- Angular iron plate shapes -->
  <polygon points="0,0 160,0 120,200 0,200" fill="#12080200" opacity="0.5"/>
  <polygon points="0,0 200,0 160,200 0,200" fill="#1a0e04" opacity="0.6"/>
  <polygon points="600,0 400,0 440,200 600,200" fill="#1a0e04" opacity="0.6"/>
  <!-- Plate seam lines -->
  <line x1="0" y1="60" x2="600" y2="40" stroke="#2a1408" stroke-width="1"/>
  <line x1="0" y1="140" x2="600" y2="160" stroke="#2a1408" stroke-width="1"/>
  <line x1="160" y1="0" x2="120" y2="200" stroke="#3a1e08" stroke-width="1.5"/>
  <line x1="440" y1="0" x2="480" y2="200" stroke="#3a1e08" stroke-width="1.5"/>

  <!-- Magma seam horizontals (banner decor) -->
  <rect x="0" y="56" width="600" height="2" fill="url(#seam1)" opacity="0.7"/>
  <rect x="0" y="140" width="600" height="2" fill="url(#seam1)" opacity="0.6"/>

  <!-- Forge-crack decorative paths (left) -->
  <path d="M40,20 L60,55 L50,80 L70,110 L55,145" stroke="#c85a00" stroke-width="1.5" fill="none" opacity="0.6"/>
  <path d="M20,30 L45,65 L35,90" stroke="#f0a020" stroke-width="0.8" fill="none" opacity="0.4"/>
  <!-- Forge-crack decorative paths (right) -->
  <path d="M560,20 L540,55 L550,85 L530,115 L548,148" stroke="#c85a00" stroke-width="1.5" fill="none" opacity="0.6"/>
  <path d="M580,35 L556,68 L565,95" stroke="#f0a020" stroke-width="0.8" fill="none" opacity="0.4"/>

  <!-- Forge-core nodes (left cluster) -->
  <circle cx="80" cy="100" r="12" fill="#1a0e04" stroke="#c85a00" stroke-width="1.5"/>
  <circle cx="80" cy="100" r="7" fill="#2e1a08" stroke="#f0a020" stroke-width="1"/>
  <circle cx="80" cy="100" r="3" fill="#f0a020" opacity="0.9"/>
  <!-- Forge-core nodes (right cluster) -->
  <circle cx="520" cy="100" r="12" fill="#1a0e04" stroke="#c85a00" stroke-width="1.5"/>
  <circle cx="520" cy="100" r="7" fill="#2e1a08" stroke="#f0a020" stroke-width="1"/>
  <circle cx="520" cy="100" r="3" fill="#f0a020" opacity="0.9"/>

  <!-- Iron border top/bottom -->
  <rect x="0" y="0" width="600" height="6" fill="#3a1e08"/>
  <rect x="0" y="194" width="600" height="6" fill="#3a1e08"/>
  <!-- Magma line on borders -->
  <rect x="0" y="4" width="600" height="2" fill="url(#seam1)" opacity="0.8"/>
  <rect x="0" y="194" width="600" height="2" fill="url(#seam1)" opacity="0.8"/>

  <!-- Rivets along top plate -->
  <circle cx="30" cy="3" r="2.5" fill="#3a2810" stroke="#c85a00" stroke-width="0.5"/>
  <circle cx="80" cy="3" r="2.5" fill="#3a2810" stroke="#c85a00" stroke-width="0.5"/>
  <circle cx="130" cy="3" r="2.5" fill="#3a2810" stroke="#c85a00" stroke-width="0.5"/>
  <circle cx="470" cy="3" r="2.5" fill="#3a2810" stroke="#c85a00" stroke-width="0.5"/>
  <circle cx="520" cy="3" r="2.5" fill="#3a2810" stroke="#c85a00" stroke-width="0.5"/>
  <circle cx="570" cy="3" r="2.5" fill="#3a2810" stroke="#c85a00" stroke-width="0.5"/>

  <!-- Title -->
  <text x="300" y="95" text-anchor="middle" font-family="monospace" font-size="48" font-weight="bold"
    fill="url(#titleGrad)" letter-spacing="10" filter="url(#glowFilter)" opacity="0.95">SLAG</text>
  <text x="300" y="148" text-anchor="middle" font-family="monospace" font-size="28" font-weight="bold"
    fill="#f0a020" letter-spacing="18" opacity="0.85">COVENANT</text>

  <!-- Small diagonal lightning bolt motifs (Doombringer inspired) -->
  <polygon points="115,70 122,85 118,85 125,102 118,102 126,118 119,95 123,95 116,78" fill="#f0a020" opacity="0.5"/>
  <polygon points="485,70 478,85 482,85 475,102 482,102 474,118 481,95 477,95 484,78" fill="#f0a020" opacity="0.5"/>
</svg>
</div>

<style>
	.banner-wrap {
		display: flex;
		justify-content: center;
		width: 100%;
	}

	.banner-wrap :global(svg) {
		display: block;
		max-width: 100%;
		height: auto;
	}
</style>
