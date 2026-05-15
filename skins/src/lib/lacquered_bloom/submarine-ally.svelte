<div class="unit-sprite" aria-label="Mystbloom submarine ally">
<svg width="160" height="90" viewBox="-80 -45 160 90" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="sub-hull-a" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#c84f9f" /><stop offset="100%" stop-color="#4a0c18" />
              </linearGradient>
            </defs>
            <ellipse cx="0" cy="28" rx="62" ry="6" fill="#2a1f45" opacity="0.4" />
            <g filter="url(#ally-glow)">
              <!-- hexagonal-ish hull body — flat-topped -->
              <polygon points="-58,0 -50,-12 40,-12 56,0 40,12 -50,12" fill="url(#sub-hull-a)" stroke="#5a3a52" stroke-width="0.7" />
              <!-- upper facet highlight -->
              <polygon points="-50,-12 40,-12 56,0 40,-6 -50,-6" fill="#9a1c2a" opacity="0.5" />
              <!-- fore lotus-seal end plate -->
              <ellipse cx="56" cy="0" rx="8" ry="12" fill="#e5a4c8" stroke="#f3b8da" stroke-width="0.7" />
              <ellipse cx="56" cy="0" rx="5" ry="9" fill="#c84f9f" />
              <ellipse cx="56" cy="0" rx="2.5" ry="4.5" fill="#e5a4c8" opacity="0.6" />
              <!-- aft lotus-seal end plate -->
              <ellipse cx="-58" cy="0" rx="7" ry="11" fill="#e5a4c8" stroke="#f3b8da" stroke-width="0.6" />
              <ellipse cx="-58" cy="0" rx="4.5" ry="8" fill="#c84f9f" />

              <!-- dragon-fin dorsal blade — asymmetric curve, NOT a box -->
              <path d="M-10,-12 C0,-28 20,-34 30,-30 C36,-28 34,-20 28,-14 L-10,-12 Z" fill="#c84f9f" stroke="#e5a4c8" stroke-width="0.8" />
              <!-- fin inner detail -->
              <path d="M-6,-12 C4,-22 18,-28 26,-26 C30,-24 28,-18 24,-14" fill="none" stroke="#f3b8da" stroke-width="0.5" opacity="0.7" />

              <!-- petal-flanges folded down along hull -->
              <polygon points="-20,12 -4,12 0,20 -16,20" fill="#ffd8ef" stroke="#e5a4c8" stroke-width="0.4" opacity="0.8" />
              <polygon points="8,12 24,12 28,22 12,21" fill="#f3b8da" stroke="#e5a4c8" stroke-width="0.4" opacity="0.75" />

              <!-- hull band rings — lacquer panel rings -->
              <ellipse cx="-20" cy="0" rx="2" ry="12" fill="none" stroke="#e5a4c8" stroke-width="0.6" opacity="0.5" />
              <ellipse cx="10" cy="0" rx="2" ry="12" fill="none" stroke="#e5a4c8" stroke-width="0.6" opacity="0.5" />
              <ellipse cx="36" cy="0" rx="2" ry="12" fill="none" stroke="#e5a4c8" stroke-width="0.5" opacity="0.4" />

              <!-- torpedo tubes — fore, angular instead of round -->
              <polygon points="48,-8 60,-8 60,-4 48,-4" fill="#5d2f4f" stroke="#e5a4c8" stroke-width="0.4" />
              <polygon points="48,4 60,4 60,8 48,8" fill="#5d2f4f" stroke="#e5a4c8" stroke-width="0.4" />

              <!-- bronze accent dots -->
              <circle cx="50" cy="0" r="1.5" fill="#ffd8ef" opacity="0.8" />
              <circle cx="-55" cy="0" r="1.5" fill="#ffd8ef" opacity="0.7" />
              <!-- mystbloom flower ornaments -->
              <g opacity="0.78">
                <g class="bloom-float-a" transform="translate(-50 -30)">
                  <ellipse cx="0" cy="-2.4" rx="1.8" ry="0.95" fill="#ffdff3" transform="rotate(0)" />
                  <ellipse cx="0" cy="-2.4" rx="1.8" ry="0.95" fill="#ffdff3" transform="rotate(72)" />
                  <ellipse cx="0" cy="-2.4" rx="1.8" ry="0.95" fill="#ffdff3" transform="rotate(144)" />
                  <ellipse cx="0" cy="-2.4" rx="1.8" ry="0.95" fill="#ffdff3" transform="rotate(216)" />
                  <ellipse cx="0" cy="-2.4" rx="1.8" ry="0.95" fill="#ffdff3" transform="rotate(288)" />
                  <circle cx="0" cy="0" r="0.92" fill="#e89ac8" />
                </g>
                <g class="bloom-float-b" transform="translate(38 -24) scale(0.88)">
                  <ellipse cx="0" cy="-2.2" rx="1.7" ry="0.9" fill="#ffe9f7" transform="rotate(0)" />
                  <ellipse cx="0" cy="-2.2" rx="1.7" ry="0.9" fill="#ffe9f7" transform="rotate(72)" />
                  <ellipse cx="0" cy="-2.2" rx="1.7" ry="0.9" fill="#ffe9f7" transform="rotate(144)" />
                  <ellipse cx="0" cy="-2.2" rx="1.7" ry="0.9" fill="#ffe9f7" transform="rotate(216)" />
                  <ellipse cx="0" cy="-2.2" rx="1.7" ry="0.9" fill="#ffe9f7" transform="rotate(288)" />
                  <circle cx="0" cy="0" r="0.84" fill="#d975b0" />
                </g>
              </g>
            </g>
          </svg>
</div>

<style>
	.unit-sprite {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		position: relative;
	}

	.unit-sprite::before {
		content: '';
		position: absolute;
		inset: 12% 10%;
		background: radial-gradient(circle, rgba(255, 199, 235, 0.26) 0%, rgba(255, 199, 235, 0.08) 45%, rgba(255, 199, 235, 0) 75%);
		filter: blur(7px);
		animation: bloomPulse 3.4s ease-in-out infinite;
		pointer-events: none;
	}

	.unit-sprite :global(svg) {
		display: block;
		max-width: 100%;
		height: auto;
		filter: drop-shadow(0 0 4px rgba(255, 174, 226, 0.35));
		animation: bloomSheen 4.8s ease-in-out infinite;
	}

	@keyframes bloomPulse {
		0%, 100% { opacity: 0.45; transform: scale(0.96); }
		50% { opacity: 0.85; transform: scale(1.02); }
	}

	@keyframes bloomSheen {
		0%, 100% { filter: drop-shadow(0 0 4px rgba(255, 174, 226, 0.25)); }
		50% { filter: drop-shadow(0 0 7px rgba(255, 201, 236, 0.5)); }
	}

	.unit-sprite :global(.bloom-float-a) {
		transform-origin: -50px -30px;
		animation: bloomDriftA 4.6s ease-in-out infinite;
	}

	.unit-sprite :global(.bloom-float-b) {
		transform-origin: 38px -24px;
		animation: bloomDriftB 5.2s ease-in-out infinite 0.5s;
	}

	@keyframes bloomDriftA {
		0%, 100% { transform: translate(-50px, -30px) rotate(0deg); opacity: 0.78; }
		50% { transform: translate(-47px, -33px) rotate(9deg); opacity: 1; }
	}

	@keyframes bloomDriftB {
		0%, 100% { transform: translate(38px, -24px) scale(0.88) rotate(0deg); opacity: 0.74; }
		50% { transform: translate(35px, -27px) scale(0.92) rotate(-10deg); opacity: 0.98; }
	}
</style>
