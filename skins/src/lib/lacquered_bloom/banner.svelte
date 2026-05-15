<div class="banner-wrap" aria-label="Mystbloom banner">
<svg width="600" height="200" viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg" style="display:block;border-radius:6px">
  <defs>
    <linearGradient id="bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2a1833"/>
      <stop offset="40%" stop-color="#4a2b5c"/>
      <stop offset="100%" stop-color="#281a2f"/>
    </linearGradient>
    <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#7d4a6c" stop-opacity="0"/>
      <stop offset="30%" stop-color="#e5a4c8"/>
      <stop offset="50%" stop-color="#ffd8ef"/>
      <stop offset="70%" stop-color="#e5a4c8"/>
      <stop offset="100%" stop-color="#7d4a6c" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="center-glow" cx="50%" cy="50%" r="45%">
      <stop offset="0%" stop-color="#c84f9f" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#c84f9f" stop-opacity="0"/>
    </radialGradient>
    <style>
      @keyframes petalDrift1{0%{transform:translate(0,0) rotate(0deg) opacity:0.7}50%{transform:translate(8px,-12px) rotate(20deg) opacity:0.9}100%{transform:translate(14px,-28px) rotate(40deg) opacity:0}}
      @keyframes petalDrift2{0%{transform:translate(0,0) rotate(-10deg) opacity:0.6}60%{transform:translate(-10px,-18px) rotate(15deg) opacity:0.85}100%{transform:translate(-20px,-38px) rotate(35deg) opacity:0}}
      @keyframes shimmer{0%,100%{opacity:0.4}50%{opacity:1}}
      .p1{animation:petalDrift1 3.5s ease-in-out infinite}
      .p2{animation:petalDrift2 4.2s ease-in-out infinite 0.8s}
      .p3{animation:petalDrift1 2.9s ease-in-out infinite 1.6s}
      .shim{animation:shimmer 2.5s ease-in-out infinite}
    </style>
  </defs>

  <!-- background -->
  <rect width="600" height="200" fill="url(#bg-grad)"/>
  <rect width="600" height="200" fill="url(#center-glow)"/>

  <!-- lacquer panel texture lines -->
  <line x1="0" y1="40" x2="600" y2="40" stroke="#7d4a6c" stroke-width="0.5" opacity="0.5"/>
  <line x1="0" y1="160" x2="600" y2="160" stroke="#7d4a6c" stroke-width="0.5" opacity="0.5"/>
  <!-- vertical panel dividers -->
  <line x1="80" y1="0" x2="80" y2="200" stroke="#4a2a42" stroke-width="0.4" opacity="0.4"/>
  <line x1="520" y1="0" x2="520" y2="200" stroke="#4a2a42" stroke-width="0.4" opacity="0.4"/>

  <!-- decorative border — hammered bronze double-line frame -->
  <rect x="6" y="6" width="588" height="188" fill="none" stroke="#e5a4c8" stroke-width="1.5" opacity="0.6" rx="2"/>
  <rect x="10" y="10" width="580" height="180" fill="none" stroke="#c84f9f" stroke-width="0.7" opacity="0.5" rx="1"/>

  <!-- corner ornaments — petal-diamond motifs -->
  <!-- top-left -->
  <polygon points="6,6 26,6 6,26" fill="#c84f9f" opacity="0.7"/>
  <polygon points="14,6 22,14 14,22 6,14" fill="#e5a4c8" opacity="0.5"/>
  <!-- top-right -->
  <polygon points="594,6 574,6 594,26" fill="#c84f9f" opacity="0.7"/>
  <polygon points="586,6 578,14 586,22 594,14" fill="#e5a4c8" opacity="0.5"/>
  <!-- bottom-left -->
  <polygon points="6,194 26,194 6,174" fill="#c84f9f" opacity="0.7"/>
  <polygon points="14,194 22,186 14,178 6,186" fill="#e5a4c8" opacity="0.5"/>
  <!-- bottom-right -->
  <polygon points="594,194 574,194 594,174" fill="#c84f9f" opacity="0.7"/>
  <polygon points="586,194 578,186 586,178 594,186" fill="#e5a4c8" opacity="0.5"/>

  <!-- horizontal gold shimmer line -->
  <rect x="0" y="99" width="600" height="2" fill="url(#gold-grad)" class="shim"/>

  <!-- left decorative peony cluster (geometric) -->
  <g opacity="0.5">
    <!-- petal cluster left -->
    <ellipse cx="100" cy="100" rx="28" ry="12" fill="#c84f9f" transform="rotate(-30 100 100)"/>
    <ellipse cx="100" cy="100" rx="28" ry="12" fill="#c84f9f" transform="rotate(30 100 100)"/>
    <ellipse cx="100" cy="100" rx="28" ry="12" fill="#c84f9f" transform="rotate(0 100 100)"/>
    <ellipse cx="100" cy="100" rx="28" ry="12" fill="#c84f9f" transform="rotate(60 100 100)"/>
    <ellipse cx="100" cy="100" rx="28" ry="12" fill="#c84f9f" transform="rotate(-60 100 100)"/>
    <ellipse cx="100" cy="100" rx="28" ry="12" fill="#c84f9f" transform="rotate(90 100 100)"/>
    <circle cx="100" cy="100" r="10" fill="#e5a4c8" opacity="0.7"/>
    <circle cx="100" cy="100" r="5" fill="#ffd8ef" opacity="0.6"/>
    <!-- ring -->
    <circle cx="100" cy="100" r="32" fill="none" stroke="#e5a4c8" stroke-width="0.8" opacity="0.4"/>
  </g>
  <!-- right decorative peony cluster -->
  <g opacity="0.5">
    <ellipse cx="500" cy="100" rx="28" ry="12" fill="#c84f9f" transform="rotate(-30 500 100)"/>
    <ellipse cx="500" cy="100" rx="28" ry="12" fill="#c84f9f" transform="rotate(30 500 100)"/>
    <ellipse cx="500" cy="100" rx="28" ry="12" fill="#c84f9f" transform="rotate(0 500 100)"/>
    <ellipse cx="500" cy="100" rx="28" ry="12" fill="#c84f9f" transform="rotate(60 500 100)"/>
    <ellipse cx="500" cy="100" rx="28" ry="12" fill="#c84f9f" transform="rotate(-60 500 100)"/>
    <ellipse cx="500" cy="100" rx="28" ry="12" fill="#c84f9f" transform="rotate(90 500 100)"/>
    <circle cx="500" cy="100" r="10" fill="#e5a4c8" opacity="0.7"/>
    <circle cx="500" cy="100" r="5" fill="#ffd8ef" opacity="0.6"/>
    <circle cx="500" cy="100" r="32" fill="none" stroke="#e5a4c8" stroke-width="0.8" opacity="0.4"/>
  </g>

  <!-- animated falling petals -->
  <g class="p1" style="transform-origin:180px 140px">
    <ellipse cx="180" cy="140" rx="7" ry="4" fill="#ffd8ef" opacity="0.75" transform="rotate(-20 180 140)"/>
  </g>
  <g class="p2" style="transform-origin:380px 120px">
    <ellipse cx="380" cy="120" rx="6" ry="3.5" fill="#f3b8da" opacity="0.65" transform="rotate(15 380 120)"/>
  </g>
  <g class="p3" style="transform-origin:290px 160px">
    <ellipse cx="290" cy="160" rx="5" ry="3" fill="#ffd8ef" opacity="0.6" transform="rotate(-35 290 160)"/>
  </g>

  <!-- main title -->
  <text x="300" y="85" text-anchor="middle" font-family="serif" font-size="38" font-weight="bold"
        fill="#ffd8ef" letter-spacing="10" stroke="#c84f9f" stroke-width="1" opacity="0.95">MYST</text>
  <text x="300" y="128" text-anchor="middle" font-family="serif" font-size="38" font-weight="bold"
        fill="#e5a4c8" letter-spacing="14" stroke="#5a3a52" stroke-width="1.2" opacity="0.95">BLOOM</text>

  <!-- subtitle line -->
  <text x="300" y="152" text-anchor="middle" font-family="monospace" font-size="8"
        fill="#c58ab1" letter-spacing="4" opacity="0.7">IMPERIAL ARMS COLLECTION</text>

  <!-- rarity badge -->
  
  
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
