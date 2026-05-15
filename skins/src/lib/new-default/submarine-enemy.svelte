<div class="unit-sprite" aria-label="New default submarine enemy">
<svg xmlns="http://www.w3.org/2000/svg" width="160" height="90" viewBox="-80 -45 160 90"><defs>
      <filter id="ally-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/>
        <feFlood flood-color="#2266ff" flood-opacity="0.85" result="color"/>
        <feComposite in="color" in2="blur" operator="in" result="glow"/>
        <feMerge>
          <feMergeNode in="glow"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      <filter id="enemy-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/>
        <feFlood flood-color="#ff3322" flood-opacity="0.85" result="color"/>
        <feComposite in="color" in2="blur" operator="in" result="glow"/>
        <feMerge>
          <feMergeNode in="glow"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs><ellipse cx="0" cy="28" rx="62" ry="7" fill="#1a0808" opacity="0.4" /><g filter="url(#enemy-glow)" transform="scale(-1,1)">
						
						<ellipse
							cx="0"
							cy="5"
							rx="60"
							ry="16"
							fill="#132030"
							stroke="#0e1828"
							stroke-width="0.8"
						/>
						<ellipse cx="0" cy="5" rx="58" ry="14" fill="#0f1c2c" />
						<ellipse
							cx="45"
							cy="5"
							rx="15"
							ry="14"
							fill="#0d1828"
							stroke="#0e1828"
							stroke-width="0.5"
						/>
						<ellipse
							cx="-45"
							cy="5"
							rx="15"
							ry="14"
							fill="#0a1420"
							stroke="#0e1828"
							stroke-width="0.5"
						/>
						<line
							x1="-58"
							y1="5"
							x2="58"
							y2="5"
							stroke="#0a1e30"
							stroke-width="0.5"
							opacity="0.6"
						/>
						<rect
							x="-12"
							y="-16"
							width="22"
							height="12"
							rx="2"
							fill="#1a2e44"
							stroke="#162c3e"
							stroke-width="0.6"
						/>
						<rect
							x="-10"
							y="-18"
							width="18"
							height="6"
							rx="1"
							fill="#162840"
							stroke="#060f1e"
							stroke-width="0.5"
						/>
						<line
							x1="0"
							y1="-18"
							x2="0"
							y2="-38"
							stroke="#2a6a88"
							stroke-width="1.2"
							opacity="0.9"
						/>
						<line
							x1="0"
							y1="-38"
							x2="-10"
							y2="-33"
							stroke="#00e5ff"
							stroke-width="0.8"
							opacity="0.6"
						/>
						<line x1="0" y1="-38" x2="8" y2="-33" stroke="#00e5ff" stroke-width="0.8" opacity="0.6" />
						<circle cx="0" cy="-38" r="1.5" fill="#00e5ff" opacity="0.8" />
						<line
							x1="-8"
							y1="-18"
							x2="-8"
							y2="-28"
							stroke="#00e5ff"
							stroke-width="0.8"
							opacity="0.5"
						/>
						<circle cx="-8" cy="-28" r="1.2" fill="#00e5ff" opacity="0.6" />
						<rect
							x="-48"
							y="0"
							width="10"
							height="5"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.4"
							opacity="0.7"
						/>
						<rect
							x="-38"
							y="0"
							width="10"
							height="5"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.4"
							opacity="0.7"
						/>
						<rect
							x="28"
							y="0"
							width="10"
							height="5"
							rx="0.5"
							fill="#040c1a"
							stroke="#00e5ff"
							stroke-width="0.4"
							opacity="0.7"
						/>
						<polygon points="-58,12 -50,8 -50,16 -58,18" fill="#0d1828" />
						<polygon points="50,8 58,5 58,14 50,16" fill="#0d1828" />
						<line x1="-20" y1="14" x2="-40" y2="22" stroke="#102c44" stroke-width="1.2" />
						<circle cx="-40" cy="22" r="2" fill="#1a3040" stroke="#00e5ff" stroke-width="0.5" />
					</g></svg>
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
