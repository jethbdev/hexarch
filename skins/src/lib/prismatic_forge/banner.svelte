<div class="banner-wrap" aria-label="Prismatic Forge banner">
<svg width="600" height="200" viewBox="0 0 700 200" preserveAspectRatio="none" style="display:block;border-radius:8px;overflow:hidden">
  <defs>
    <linearGradient id="bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0d1828"/>
      <stop offset="50%" stop-color="#132038"/>
      <stop offset="100%" stop-color="#0a1420"/>
    </linearGradient>
    <linearGradient id="title-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#a8d8ff"><animate attributeName="stop-color" values="#a8d8ff;#ffffff;#a8d8ff" dur="4s" repeatCount="indefinite"/></stop>
      <stop offset="50%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#5ab4ff"><animate attributeName="stop-color" values="#5ab4ff;#c8e8ff;#5ab4ff" dur="4s" repeatCount="indefinite"/></stop>
    </linearGradient>
    <linearGradient id="plate-grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#d8eeff" stop-opacity=".15"/>
      <stop offset="100%" stop-color="#3080cc" stop-opacity=".05"/>
    </linearGradient>
    <clipPath id="banner-clip"><rect width="700" height="200"/></clipPath>
  </defs>
  <rect width="700" height="200" fill="url(#bg-grad)"/>
  <!-- geometric plate panels -->
  <polygon points="0,0 280,0 220,200 0,200" fill="url(#plate-grad)" opacity=".6"/>
  <polygon points="420,0 700,0 700,200 480,200" fill="url(#plate-grad)" opacity=".4"/>
  <!-- cutline accents -->
  <line x1="0" y1="60" x2="700" y2="60" stroke="#2266ff" stroke-width=".5" opacity=".25"/>
  <line x1="0" y1="140" x2="700" y2="140" stroke="#2266ff" stroke-width=".5" opacity=".25"/>
  <line x1="220" y1="0" x2="220" y2="200" stroke="#5ab4ff" stroke-width=".4" opacity=".2"/>
  <line x1="480" y1="0" x2="480" y2="200" stroke="#5ab4ff" stroke-width=".4" opacity=".2"/>
  <!-- ION conduit lines animated -->
  <line x1="0" y1="100" x2="700" y2="100" stroke="#2af" stroke-width="1" stroke-dasharray="8 6" opacity=".35">
    <animateTransform attributeName="transform" type="translate" from="-14 0" to="0 0" dur="1.2s" repeatCount="indefinite"/>
  </line>
  <!-- corner diamond motifs -->
  <polygon points="30,20 50,30 30,40 10,30" fill="none" stroke="#5ab4ff" stroke-width=".8" opacity=".6"/>
  <polygon points="30,20 50,30 30,40 10,30" fill="#2266ff" opacity=".08"/>
  <polygon points="670,160 690,170 670,180 650,170" fill="none" stroke="#5ab4ff" stroke-width=".8" opacity=".6"/>
  <polygon points="670,160 690,170 670,180 650,170" fill="#2266ff" opacity=".08"/>
  <!-- main title -->
  <text x="350" y="88" font-family="monospace" font-size="42" font-weight="900" fill="url(#title-grad)" text-anchor="middle" letter-spacing="10">PRISMATIC FORGE</text>
  <!-- subtitle rule lines -->
  <line x1="80" y1="108" x2="272" y2="108" stroke="#5ab4ff" stroke-width=".6" opacity=".5"/>
  <line x1="428" y1="108" x2="620" y2="108" stroke="#5ab4ff" stroke-width=".6" opacity=".5"/>
  <text x="350" y="115" font-family="monospace" font-size="9" fill="#7aaabb" text-anchor="middle" letter-spacing="4">ION-FORGED CERAMIC HULL SERIES</text>
  <!-- bottom flavor -->
  <text x="350" y="185" font-family="monospace" font-size="8" fill="#4a6a8a" text-anchor="middle" letter-spacing="2">PRISMATIC FORGE SERIES — v2.0 — CERTIFIED COMBAT READY</text>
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
