<div class="banner-wrap" aria-label="Emberclaw banner">
<svg width="600" height="200" viewBox="150 0 600 200" style="display:block;border-radius:6px" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#050305"/>
      <stop offset="35%" stop-color="#1a0800"/>
      <stop offset="65%" stop-color="#0d0500"/>
      <stop offset="100%" stop-color="#050205"/>
    </linearGradient>
    <radialGradient id="ember-core" cx="50%" cy="50%" r="40%">
      <stop offset="0%" stop-color="#c45a00" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#0d0d0f" stop-opacity="0"/>
    </radialGradient>
    <filter id="banner-glow">
      <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="text-glow">
      <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="blur"/>
      <feFlood flood-color="#ff8c00" flood-opacity="0.9" result="c"/>
      <feComposite in="c" in2="blur" operator="in" result="g"/>
      <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <style>
      @keyframes bannerPulse{0%,100%{opacity:0.4}50%{opacity:0.9}}
      @keyframes drip{0%{transform:translateY(0)}100%{transform:translateY(6px);opacity:0}}
      .b-ember{animation:bannerPulse 2s ease-in-out infinite}
    </style>
  </defs>
  <rect width="900" height="200" fill="url(#bg-grad)"/>
  <rect width="900" height="200" fill="url(#ember-core)"/>
  <!-- spine ridge line decoration -->
  <polyline points="0,40 60,36 120,42 180,35 240,41 300,34 360,40 420,33 480,40 540,34 600,40 660,35 720,41 780,36 840,40 900,35" fill="none" stroke="#3d1a00" stroke-width="1.5" opacity="0.6"/>
  <polyline points="0,160 60,164 120,158 180,165 240,159 300,166 360,160 420,167 480,160 540,166 600,160 660,165 720,159 780,164 840,160 900,165" fill="none" stroke="#3d1a00" stroke-width="1.5" opacity="0.6"/>
  <!-- claw marks -->
  <g opacity="0.25">
    <line x1="30" y1="0" x2="70" y2="200" stroke="#c45a00" stroke-width="1.2"/>
    <line x1="50" y1="0" x2="90" y2="200" stroke="#c45a00" stroke-width="0.8"/>
    <line x1="70" y1="0" x2="110" y2="200" stroke="#c45a00" stroke-width="0.6"/>
    <line x1="810" y1="0" x2="770" y2="200" stroke="#c45a00" stroke-width="1.2"/>
    <line x1="830" y1="0" x2="790" y2="200" stroke="#c45a00" stroke-width="0.8"/>
    <line x1="850" y1="0" x2="810" y2="200" stroke="#c45a00" stroke-width="0.6"/>
  </g>
  <!-- left dragon skull motif -->
  <g transform="translate(90,100)" filter="url(#banner-glow)">
    <ellipse cx="0" cy="0" rx="30" ry="20" fill="#1a0800" stroke="#c45a00" stroke-width="1"/>
    <ellipse cx="12" cy="-5" rx="8" ry="5" fill="#0d0500" stroke="#ff8c00" stroke-width="0.8"/>
    <circle cx="12" cy="-5" r="3" fill="#ff8c00" opacity="0.7" class="b-ember"/>
    <polygon points="30,0 46,-8 44,0 46,8" fill="#3d1a00" stroke="#c45a00" stroke-width="0.7"/>
    <polygon points="30,8 44,14 42,18" fill="#3d1a00" stroke="#c45a00" stroke-width="0.5"/>
    <line x1="-20" y1="8" x2="-30" y2="16" stroke="#c45a00" stroke-width="1.2"/>
    <line x1="-10" y1="12" x2="-16" y2="22" stroke="#c45a00" stroke-width="1.2"/>
    <line x1="0" y1="14" x2="0" y2="24" stroke="#c45a00" stroke-width="1.2"/>
  </g>
  <!-- right dragon skull motif -->
  <g transform="translate(810,100) scale(-1,1)" filter="url(#banner-glow)">
    <ellipse cx="0" cy="0" rx="30" ry="20" fill="#1a0800" stroke="#c45a00" stroke-width="1"/>
    <ellipse cx="12" cy="-5" rx="8" ry="5" fill="#0d0500" stroke="#ff8c00" stroke-width="0.8"/>
    <circle cx="12" cy="-5" r="3" fill="#ff8c00" opacity="0.7" class="b-ember"/>
    <polygon points="30,0 46,-8 44,0 46,8" fill="#3d1a00" stroke="#c45a00" stroke-width="0.7"/>
    <polygon points="30,8 44,14 42,18" fill="#3d1a00" stroke="#c45a00" stroke-width="0.5"/>
    <line x1="-20" y1="8" x2="-30" y2="16" stroke="#c45a00" stroke-width="1.2"/>
    <line x1="-10" y1="12" x2="-16" y2="22" stroke="#c45a00" stroke-width="1.2"/>
    <line x1="0" y1="14" x2="0" y2="24" stroke="#c45a00" stroke-width="1.2"/>
  </g>
  <!-- title -->
  <text x="450" y="88" text-anchor="middle" font-family="monospace" font-size="58" font-weight="bold"
        fill="#0d0d0f" stroke="#3d1a00" stroke-width="3" letter-spacing="14">EMBERCLAW</text>
  <text x="450" y="88" text-anchor="middle" font-family="monospace" font-size="58" font-weight="bold"
        fill="#c45a00" letter-spacing="14" filter="url(#text-glow)">EMBERCLAW</text>
  <!-- subtitle -->
  <text x="450" y="115" text-anchor="middle" font-family="monospace" font-size="11"
        fill="#ff8c00" letter-spacing="6" opacity="0.8">VOLCANIC DRAGON FORGE COLLECTION</text>
  <!-- rarity badge -->
  
  
  <!-- ember sparks decorative -->
  <g filter="url(#banner-glow)" class="b-ember">
    <circle cx="160" cy="60" r="2" fill="#ff8c00" opacity="0.8"/>
    <circle cx="200" cy="130" r="1.5" fill="#c45a00" opacity="0.7"/>
    <circle cx="700" cy="70" r="2" fill="#ff8c00" opacity="0.8"/>
    <circle cx="740" cy="140" r="1.5" fill="#c45a00" opacity="0.7"/>
    <circle cx="450" cy="30" r="1.5" fill="#ff8c00" opacity="0.6"/>
  </g>
  <!-- magma drip border bottom -->
  <path d="M0,192 Q30,200 60,192 Q90,184 120,192 Q150,200 180,192 Q210,184 240,192 Q270,200 300,192 Q330,184 360,192 Q390,200 420,192 Q450,184 480,192 Q510,200 540,192 Q570,184 600,192 Q630,200 660,192 Q690,184 720,192 Q750,200 780,192 Q810,184 840,192 Q870,200 900,192 L900,200 L0,200 Z" fill="#c45a00" opacity="0.4"/>
  <path d="M0,196 Q45,200 90,196 Q135,192 180,196 Q225,200 270,196 Q315,192 360,196 Q405,200 450,196 Q495,192 540,196 Q585,200 630,196 Q675,192 720,196 Q765,200 810,196 Q855,192 900,196 L900,200 L0,200Z" fill="#ff8c00" opacity="0.25"/>
  <!-- top border -->
  <rect x="0" y="0" width="900" height="3" fill="url(#magma-crack)" opacity="0.8"/>
  <rect x="0" y="197" width="900" height="3" fill="url(#magma-crack)" opacity="0.8"/>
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
