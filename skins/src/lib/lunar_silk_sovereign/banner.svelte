<div class="banner-wrap" aria-label="Lunar Silk Sovereign banner">
<svg width="600" height="200" viewBox="0 0 600 200">
<defs>
  <linearGradient id="bannerBg" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#060d18"/>
    <stop offset="40%" stop-color="#0c1a2f"/>
    <stop offset="100%" stop-color="#060d18"/>
  </linearGradient>
  <linearGradient id="bannerWing" x1="0%" y1="0%" x2="0%" y2="100%">
    <stop offset="0%" stop-color="#F0E6D2" stop-opacity="0.18"/>
    <stop offset="100%" stop-color="#F0E6D2" stop-opacity="0"/>
  </linearGradient>
  <filter id="bannerGlow" x="-5%" y="-5%" width="110%" height="110%">
    <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="b"/>
    <feFlood flood-color="#C9A227" flood-opacity="0.35" result="c"/>
    <feComposite in="c" in2="b" operator="in" result="g"/>
    <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <linearGradient id="auroraSweep" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#7FDFFF" stop-opacity="0"/>
    <stop offset="45%" stop-color="#C9A227" stop-opacity="0.35"/>
    <stop offset="55%" stop-color="#F0E6D2" stop-opacity="0.55"/>
    <stop offset="100%" stop-color="#7FDFFF" stop-opacity="0"/>
  </linearGradient>
</defs>
<rect x="0" y="0" width="620" height="210" fill="url(#bannerBg)" rx="8"/>
<g class="aurora-layer">
  <rect x="-240" y="0" width="240" height="210" fill="url(#auroraSweep)" opacity="0.6">
    <animate attributeName="x" values="-240;620" dur="6s" repeatCount="indefinite" />
  </rect>
</g>
<!-- outer ring of dust dots -->
<circle cx="30" cy="30" r="1.2" fill="#C9A227" opacity="0.5"><animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite"/></circle>
<circle cx="590" cy="180" r="1" fill="#7FDFFF" opacity="0.5"><animate attributeName="opacity" values="0.3;0.9;0.3" dur="4s" repeatCount="indefinite"/></circle>
<circle cx="60" cy="185" r="0.8" fill="#F0E6D2" opacity="0.4"><animate attributeName="opacity" values="0.4;0.8;0.4" dur="5s" repeatCount="indefinite"/></circle>
<!-- moth wing flourishes -->
<path d="M0,0 C55,18 100,55 120,100 C75,65 42,38 0,50 Z" fill="url(#bannerWing)" stroke="#C9A227" stroke-width="0.8" opacity="0.65"/>
<path d="M620,210 C565,192 520,155 500,110 C545,145 578,172 620,160 Z" fill="url(#bannerWing)" stroke="#C9A227" stroke-width="0.8" opacity="0.65"/>
<!-- second wing pair -->
<path d="M0,210 C55,192 100,155 120,110 C75,145 42,172 0,160 Z" fill="url(#bannerWing)" stroke="#C9A227" stroke-width="0.6" opacity="0.4"/>
<path d="M620,0 C565,18 520,55 500,100 C545,65 578,38 620,50 Z" fill="url(#bannerWing)" stroke="#C9A227" stroke-width="0.6" opacity="0.4"/>
<!-- central moth emblem -->
<g filter="url(#bannerGlow)">
  <ellipse cx="310" cy="102" rx="54" ry="70" fill="none" stroke="#C9A227" stroke-width="0.9" opacity="0.22">
    <animate attributeName="rx" values="50;57;50" dur="3.2s" repeatCount="indefinite"/>
    <animate attributeName="ry" values="66;74;66" dur="3.2s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.14;0.35;0.14" dur="3.2s" repeatCount="indefinite"/>
  </ellipse>
  <ellipse cx="310" cy="102" rx="38" ry="50" fill="#0B1A2F" stroke="#C9A227" stroke-width="1.8"/>
  <ellipse cx="310" cy="102" rx="26" ry="36" fill="#122540"/>
  <!-- upper wings -->
  <path d="M272,102 C248,52 215,28 190,40 C224,64 252,86 272,102" fill="#F0E6D2" opacity="0.7" stroke="#C9A227" stroke-width="0.6"/>
  <path d="M348,102 C372,52 405,28 430,40 C396,64 368,86 348,102" fill="#F0E6D2" opacity="0.7" stroke="#C9A227" stroke-width="0.6"/>
  <!-- lower wings -->
  <path d="M272,102 C248,152 215,176 190,164 C224,140 252,118 272,102" fill="#F0E6D2" opacity="0.7" stroke="#C9A227" stroke-width="0.6"/>
  <path d="M348,102 C372,152 405,176 430,164 C396,140 368,118 348,102" fill="#F0E6D2" opacity="0.7" stroke="#C9A227" stroke-width="0.6"/>
  <!-- wing vein lines -->
  <path d="M272,102 C248,52 215,28 190,40" fill="none" stroke="#7FDFFF" stroke-width="0.7" opacity="0.6"/>
  <path d="M348,102 C372,52 405,28 430,40" fill="none" stroke="#7FDFFF" stroke-width="0.7" opacity="0.6"/>
  <path d="M272,102 C248,152 215,176 190,164" fill="none" stroke="#7FDFFF" stroke-width="0.7" opacity="0.6"/>
  <path d="M348,102 C372,152 405,176 430,164" fill="none" stroke="#7FDFFF" stroke-width="0.7" opacity="0.6"/>
  <line x1="310" y1="58" x2="310" y2="146" stroke="#7FDFFF" stroke-width="1.4" opacity="0.5"/>
  <line x1="276" y1="102" x2="344" y2="102" stroke="#7FDFFF" stroke-width="1.4" opacity="0.5"/>
  <!-- body markings -->
  <ellipse cx="310" cy="90" rx="4" ry="6" fill="#C9A227" opacity="0.4"/>
  <circle cx="310" cy="82" r="2.5" fill="#7FDFFF" opacity="0.6"><animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite"/></circle>
</g>
<!-- title text -->
<text x="310" y="174" font-family="monospace" font-size="21" fill="#F0E6D2" text-anchor="middle" letter-spacing="7" font-weight="bold" filter="url(#bannerGlow)">LUNAR SILK SOVEREIGN</text>

<!-- rarity badge -->

<!-- silk borders -->
<path d="M22,22 Q310,40 598,22" fill="none" stroke="#C9A227" stroke-width="0.7" opacity="0.5"/>
<path d="M22,188 Q310,170 598,188" fill="none" stroke="#C9A227" stroke-width="0.7" opacity="0.5"/>
<!-- animated sparkle dots along border -->
<circle cx="120" cy="24" r="1.2" fill="#C9A227" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="3s" begin="0.5s" repeatCount="indefinite"/></circle>
<circle cx="310" cy="40" r="1.5" fill="#7FDFFF" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="2.5s" begin="1s" repeatCount="indefinite"/></circle>
<circle cx="500" cy="24" r="1.2" fill="#F0E6D2" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="4s" begin="2s" repeatCount="indefinite"/></circle>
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
		filter: drop-shadow(0 0 8px rgba(201, 162, 39, 0.2));
	}

	.banner-wrap :global(.aurora-layer) {
		mix-blend-mode: screen;
	}
</style>
