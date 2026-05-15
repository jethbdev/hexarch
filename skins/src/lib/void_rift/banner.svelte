<div class="banner-wrap" aria-label="Void Rift banner">
<svg width="600" height="200" viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg" style="display:block;border-radius:8px;overflow:hidden">
  <defs>
    <linearGradient id="bg-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%"   stop-color="#04020c"/>
      <stop offset="45%"  stop-color="#0f0520"/>
      <stop offset="100%" stop-color="#020108"/>
    </linearGradient>
    <radialGradient id="rift-center" cx="50%" cy="50%" r="55%">
      <stop offset="0%"   stop-color="#7020d0" stop-opacity="0.35"/>
      <stop offset="60%"  stop-color="#3a0880" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="title-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%"   stop-color="#8040e0"/>
      <stop offset="40%"  stop-color="#e080ff"/>
      <stop offset="70%"  stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#a060ff"/>
    </linearGradient>
    <filter id="glow-soft">
      <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="crack-glow">
      <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <style>
      @keyframes banner-pulse {
        0%,100% { opacity: 0.5; }
        50%      { opacity: 1.0; }
      }
      @keyframes shard-spin {
        0%   { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      @keyframes banner-badge {
        0%   { fill: #ff4488; }
        40%  { fill: #ffaa00; }
        70%  { fill: #ffffff; }
        100% { fill: #ff4488; }
      }
      .bpulse { animation: banner-pulse 2s ease-in-out infinite; }
      .badge-anim { animation: banner-badge 2.4s ease-in-out infinite; }
    </style>
  </defs>

  <!-- Background -->
  <rect width="600" height="200" fill="url(#bg-grad)"/>
  <rect width="600" height="200" fill="url(#rift-center)"/>

  <!-- Decorative crystal shards — left cluster -->
  <polygon points="30,160 55,80 68,155" fill="#1a0840" stroke="#6020c0" stroke-width="0.8" opacity="0.7"/>
  <polygon points="18,140 48,60 60,130" fill="#120630" stroke="#8040e0" stroke-width="0.5" opacity="0.5"/>
  <polygon points="10,180 42,90 52,170" fill="#0a0420" stroke="#5010a0" stroke-width="0.4" opacity="0.35"/>
  <line x1="55" y1="80" x2="68" y2="100" stroke="#c060ff" stroke-width="1" opacity="0.8" filter="url(#crack-glow)" class="bpulse"/>
  <line x1="48" y1="60" x2="60" y2="90" stroke="#e080ff" stroke-width="0.7" opacity="0.6" filter="url(#crack-glow)"/>

  <!-- Decorative crystal shards — right cluster -->
  <polygon points="570,160 545,75 530,150" fill="#1a0840" stroke="#6020c0" stroke-width="0.8" opacity="0.7"/>
  <polygon points="582,140 552,55 540,125" fill="#120630" stroke="#8040e0" stroke-width="0.5" opacity="0.5"/>
  <polygon points="590,180 558,85 548,165" fill="#0a0420" stroke="#5010a0" stroke-width="0.4" opacity="0.35"/>
  <line x1="545" y1="75" x2="530" y2="100" stroke="#c060ff" stroke-width="1" opacity="0.8" filter="url(#crack-glow)" class="bpulse"/>

  <!-- Central rift crack web -->
  <g filter="url(#crack-glow)" class="bpulse">
    <line x1="300" y1="100" x2="230" y2="50"  stroke="#9030e0" stroke-width="1.2" opacity="0.7"/>
    <line x1="300" y1="100" x2="370" y2="48"  stroke="#a040f0" stroke-width="1.2" opacity="0.7"/>
    <line x1="300" y1="100" x2="195" y2="110" stroke="#8020d0" stroke-width="0.8" opacity="0.5"/>
    <line x1="300" y1="100" x2="405" y2="115" stroke="#9030e0" stroke-width="0.8" opacity="0.5"/>
    <line x1="300" y1="100" x2="260" y2="170" stroke="#7010c0" stroke-width="0.7" opacity="0.4"/>
    <line x1="300" y1="100" x2="340" y2="172" stroke="#8020d0" stroke-width="0.7" opacity="0.4"/>
  </g>
  <circle cx="300" cy="100" r="5" fill="#d070ff" opacity="0.9" filter="url(#glow-soft)"/>
  <circle cx="300" cy="100" r="2" fill="#ffffff" opacity="1.0"/>

  <!-- Horizontal accent lines -->
  <line x1="80" y1="75"  x2="220" y2="75"  stroke="#5010a0" stroke-width="0.5" opacity="0.4"/>
  <line x1="80" y1="128" x2="220" y2="128" stroke="#5010a0" stroke-width="0.5" opacity="0.4"/>
  <line x1="380" y1="75"  x2="520" y2="75"  stroke="#5010a0" stroke-width="0.5" opacity="0.4"/>
  <line x1="380" y1="128" x2="520" y2="128" stroke="#5010a0" stroke-width="0.5" opacity="0.4"/>

  <!-- Title -->
  <text x="300" y="92" text-anchor="middle" font-family="monospace" font-size="42" font-weight="900"
        letter-spacing="12" fill="url(#title-grad)" filter="url(#glow-soft)" opacity="0.95">VOID</text>
  <text x="300" y="132" text-anchor="middle" font-family="monospace" font-size="26" font-weight="700"
        letter-spacing="18" fill="url(#title-grad)" filter="url(#glow-soft)" opacity="0.8">RIFT</text>

  <!-- Corner rune marks -->
  <text x="20" y="22"  font-family="monospace" font-size="11" fill="#4010a0" opacity="0.4">⬡</text>
  <text x="571" y="22" font-family="monospace" font-size="11" fill="#4010a0" opacity="0.4">⬡</text>
  <text x="20" y="192"  font-family="monospace" font-size="11" fill="#4010a0" opacity="0.4">⬡</text>
  <text x="571" y="192" font-family="monospace" font-size="11" fill="#4010a0" opacity="0.4">⬡</text>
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
