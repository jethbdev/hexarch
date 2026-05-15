<div class="unit-sprite" aria-label="New default tank enemy">
<svg xmlns="http://www.w3.org/2000/svg" width="130" height="95" viewBox="-65 -47 130 95"><defs>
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
    </defs><ellipse cx="0" cy="34" rx="60" ry="8" fill="#1a0808" opacity="0.4" /><g filter="url(#enemy-glow)" transform="scale(-1,1)">
						
						<rect
							x="-50"
							y="2"
							width="100"
							height="26"
							rx="2"
							fill="#153450"
							stroke="#0a1e30"
							stroke-width="0.8"
						/>
						<line
							x1="-46"
							y1="8"
							x2="46"
							y2="8"
							stroke="#050e1c"
							stroke-width="0.5"
							opacity="0.6"
						/>
						<line
							x1="-46"
							y1="14"
							x2="46"
							y2="14"
							stroke="#050e1c"
							stroke-width="0.5"
							opacity="0.6"
						/>
						<line
							x1="-46"
							y1="20"
							x2="46"
							y2="20"
							stroke="#050e1c"
							stroke-width="0.4"
							opacity="0.5"
						/>
						<rect
							x="-36"
							y="-12"
							width="52"
							height="18"
							rx="2"
							fill="#183858"
							stroke="#102c44"
							stroke-width="0.6"
						/>
						<ellipse
							cx="-4"
							cy="-16"
							rx="16"
							ry="12"
							fill="#153450"
							stroke="#0d2438"
							stroke-width="0.7"
						/>
						<circle cx="-4" cy="-16" r="8" fill="#102c44" stroke="#081828" stroke-width="0.5" />
						<circle cx="-4" cy="-16" r="3" fill="#050e1c" />
						<line
							x1="4"
							y1="-18"
							x2="62"
							y2="-22"
							stroke="#071525"
							stroke-width="8"
							stroke-linecap="round"
						/>
						<line
							x1="4"
							y1="-18"
							x2="62"
							y2="-22"
							stroke="#183858"
							stroke-width="5"
							stroke-linecap="round"
						/>
						<line
							x1="4"
							y1="-18"
							x2="60"
							y2="-22"
							stroke="#0d2438"
							stroke-width="3"
							stroke-linecap="round"
						/>
						<line
							x1="6"
							y1="-13"
							x2="58"
							y2="-17"
							stroke="#102c44"
							stroke-width="1.5"
							stroke-linecap="round"
						/>
						<circle cx="-44" cy="15" r="10" fill="#060f1e" stroke="#102c44" stroke-width="0.6" />
						<circle cx="-44" cy="15" r="6" fill="#040c1a" />
						<circle cx="-44" cy="15" r="2" fill="#00e5ff" opacity="0.7" />
						<circle cx="0" cy="15" r="10" fill="#060f1e" stroke="#102c44" stroke-width="0.6" />
						<circle cx="0" cy="15" r="6" fill="#040c1a" />
						<circle cx="0" cy="15" r="2" fill="#020912" />
						<circle cx="44" cy="15" r="10" fill="#060f1e" stroke="#102c44" stroke-width="0.6" />
						<circle cx="44" cy="15" r="6" fill="#040c1a" />
						<circle cx="44" cy="15" r="2" fill="#020912" />
						<line x1="-50" y1="-8" x2="-50" y2="28" stroke="#0a1e30" stroke-width="3" />
						<line x1="50" y1="-8" x2="50" y2="28" stroke="#0a1e30" stroke-width="3" />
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
