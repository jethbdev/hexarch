<div class="banner-wrap" aria-label="Prism Circuit banner">
<svg width="600" height="200" viewBox="0 0 600 200" style="display:block;border-radius:8px">
  <defs>
    <linearGradient id="bannerGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0d0820"/>
      <stop offset="40%" stop-color="#16102e"/>
      <stop offset="100%" stop-color="#0a0e1c"/>
    </linearGradient>
    <linearGradient id="prismLine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FF2D8A" stop-opacity="0"/>
      <stop offset="30%" stop-color="#FF2D8A"/>
      <stop offset="60%" stop-color="#00D4FF"/>
      <stop offset="100%" stop-color="#00D4FF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="titleGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#E8EDF5"/>
      <stop offset="50%" stop-color="#FF2D8A"/>
      <stop offset="100%" stop-color="#00D4FF"/>
    </linearGradient>
  </defs>
  <rect width="600" height="200" fill="url(#bannerGrad)" rx="8"/>
  <line x1="0" y1="50" x2="600" y2="50" stroke="#E8EDF5" stroke-width="0.3" opacity="0.08"/>
  <line x1="0" y1="100" x2="600" y2="100" stroke="#E8EDF5" stroke-width="0.3" opacity="0.08"/>
  <line x1="0" y1="150" x2="600" y2="150" stroke="#E8EDF5" stroke-width="0.3" opacity="0.08"/>
  <line x1="100" y1="0" x2="100" y2="200" stroke="#E8EDF5" stroke-width="0.3" opacity="0.06"/>
  <line x1="200" y1="0" x2="200" y2="200" stroke="#E8EDF5" stroke-width="0.3" opacity="0.06"/>
  <line x1="300" y1="0" x2="300" y2="200" stroke="#E8EDF5" stroke-width="0.3" opacity="0.06"/>
  <line x1="400" y1="0" x2="400" y2="200" stroke="#E8EDF5" stroke-width="0.3" opacity="0.06"/>
  <line x1="500" y1="0" x2="500" y2="200" stroke="#E8EDF5" stroke-width="0.3" opacity="0.06"/>
  <polygon points="0,0 80,0 40,200 0,200" fill="#FF2D8A" opacity="0.04"/>
  <polygon points="520,0 600,0 600,200 560,200" fill="#00D4FF" opacity="0.04"/>
  <g transform="translate(80,100)">
    <circle r="55" fill="none" stroke="#E8EDF5" stroke-width="0.8" opacity="0.15"/>
    <circle r="42" fill="none" stroke="#FF2D8A" stroke-width="1.2" opacity="0.4" style="animation:bannerPulse 2s ease-in-out infinite"/>
    <circle r="28" fill="none" stroke="#00D4FF" stroke-width="1.5" opacity="0.5" style="animation:bannerPulse 2s ease-in-out infinite 0.4s"/>
    <circle r="14" fill="none" stroke="#E8EDF5" stroke-width="2" opacity="0.3"/>
    <circle r="5" fill="#00D4FF" opacity="0.8"/>
    <circle cx="0" cy="-42" r="2.5" fill="#C0C8DC" opacity="0.6"/>
    <circle cx="42" cy="0" r="2.5" fill="#C0C8DC" opacity="0.6"/>
    <circle cx="0" cy="42" r="2.5" fill="#C0C8DC" opacity="0.6"/>
    <circle cx="-42" cy="0" r="2.5" fill="#C0C8DC" opacity="0.6"/>
    <line x1="-55" y1="0" x2="-5" y2="0" stroke="#E8EDF5" stroke-width="0.5" opacity="0.2"/>
    <line x1="5" y1="0" x2="55" y2="0" stroke="#E8EDF5" stroke-width="0.5" opacity="0.2"/>
  </g>
  <g transform="translate(520,100)">
    <circle r="45" fill="none" stroke="#E8EDF5" stroke-width="0.6" opacity="0.12"/>
    <circle r="32" fill="none" stroke="#00D4FF" stroke-width="1" opacity="0.35" style="animation:bannerPulse 2.4s ease-in-out infinite 0.6s"/>
    <circle r="18" fill="none" stroke="#FF2D8A" stroke-width="1.2" opacity="0.4"/>
    <circle r="7" fill="none" stroke="#00D4FF" stroke-width="1.5" opacity="0.6"/>
    <circle r="2.5" fill="#FF2D8A" opacity="0.9"/>
    <circle cx="0" cy="-32" r="2" fill="#C0C8DC" opacity="0.5"/>
    <circle cx="32" cy="0" r="2" fill="#C0C8DC" opacity="0.5"/>
    <circle cx="0" cy="32" r="2" fill="#C0C8DC" opacity="0.5"/>
    <circle cx="-32" cy="0" r="2" fill="#C0C8DC" opacity="0.5"/>
  </g>
  <rect x="0" y="95" width="600" height="3" fill="url(#prismLine)" opacity="0.9"/>
  <rect x="0" y="100" width="600" height="1" fill="url(#prismLine)" opacity="0.6"/>
  <text x="300" y="78" text-anchor="middle" font-family="monospace" font-size="38" font-weight="bold" letter-spacing="10" fill="url(#titleGrad)">PRISM CIRCUIT</text>
  <text x="300" y="130" text-anchor="middle" font-family="monospace" font-size="9" letter-spacing="5" fill="#C0C8DC" opacity="0.8">CHROMIUM-CERAMIC ACOUSTIC WARFARE DIVISION</text>
  <polygon points="10,10 30,10 22,190 10,190" fill="none" stroke="#FF2D8A" stroke-width="0.8" opacity="0.3"/>
  <polygon points="570,10 590,10 590,190 578,190" fill="none" stroke="#00D4FF" stroke-width="0.8" opacity="0.3"/>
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
