<div class="unit-sprite" aria-label="New default recon enemy">
<svg xmlns="http://www.w3.org/2000/svg" width="120" height="90" viewBox="-60 -45 120 90"><defs>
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
    </defs><ellipse cx="0" cy="34" rx="44" ry="7" fill="#1a0808" opacity="0.4" /><g filter="url(#enemy-glow)" transform="scale(-1,1)">
						
						<rect
							x="-42"
							y="2"
							width="84"
							height="18"
							rx="2"
							fill="#153450"
							stroke="#0a1e30"
							stroke-width="0.7"
						/>
						<line
							x1="-42"
							y1="8"
							x2="42"
							y2="8"
							stroke="#050e1c"
							stroke-width="0.5"
							opacity="0.6"
						/>
						<line
							x1="-42"
							y1="14"
							x2="42"
							y2="14"
							stroke="#050e1c"
							stroke-width="0.4"
							opacity="0.4"
						/>
						<rect
							x="-26"
							y="-10"
							width="40"
							height="14"
							rx="2"
							fill="#183858"
							stroke="#102c44"
							stroke-width="0.5"
						/>
						<rect
							x="-24"
							y="-8"
							width="36"
							height="5"
							rx="1"
							fill="#0a1e30"
							stroke="#050e1c"
							stroke-width="0.3"
							opacity="0.6"
						/>
						<ellipse
							cx="4"
							cy="-22"
							rx="12"
							ry="9"
							fill="#153450"
							stroke="#0d2438"
							stroke-width="0.7"
						/>
						<circle cx="4" cy="-22" r="6" fill="#102c44" />
						<circle cx="4" cy="-22" r="2.5" fill="#081828" />
						<line
							x1="4"
							y1="-31"
							x2="4"
							y2="-40"
							stroke="#2a6a88"
							stroke-width="1.2"
							opacity="0.8"
						/>
						<line x1="4" y1="-40" x2="-6" y2="-36" stroke="#00e5ff" stroke-width="0.8" opacity="0.6" />
						<line x1="4" y1="-40" x2="14" y2="-36" stroke="#00e5ff" stroke-width="0.8" opacity="0.6" />
						<circle cx="4" cy="-40" r="1.5" fill="#00e5ff" opacity="0.85" />
						<ellipse
							cx="4"
							cy="-40"
							rx="10"
							ry="5"
							fill="none"
							stroke="#00e5ff"
							stroke-width="0.9"
							opacity="0.6"
						/>
						<ellipse
							cx="4"
							cy="-40"
							rx="6"
							ry="3"
							fill="none"
							stroke="#00e5ff"
							stroke-width="0.6"
							opacity="0.4"
						/>
						<circle cx="-36" cy="11" r="8" fill="#060f1e" stroke="#102c44" stroke-width="0.5" />
						<circle cx="-36" cy="11" r="5" fill="#040c1a" />
						<circle cx="-36" cy="11" r="2" fill="#020912" />
						<circle cx="4" cy="11" r="8" fill="#060f1e" stroke="#102c44" stroke-width="0.5" />
						<circle cx="4" cy="11" r="5" fill="#040c1a" />
						<circle cx="4" cy="11" r="2" fill="#020912" />
						<circle cx="38" cy="11" r="8" fill="#060f1e" stroke="#102c44" stroke-width="0.5" />
						<circle cx="38" cy="11" r="5" fill="#040c1a" />
						<circle cx="38" cy="11" r="2" fill="#020912" />
						<line x1="-42" y1="-6" x2="-42" y2="20" stroke="#0a1e30" stroke-width="2.5" />
						<line x1="42" y1="-4" x2="42" y2="20" stroke="#0a1e30" stroke-width="2.5" />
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
