<script lang="ts">
	import { Sparkles, Shield, Zap, ChevronRight, Crosshair, Award } from 'lucide-svelte';

	interface HeroModel {
		id: string;
		name: string;
		codename: string;
		role: string;
		skinName: string;
		skinSeries: string;
		tagline: string;
		combatRating: number;
		illustrationType: string;
		quote: string;
		abilities: Array<{ name: string; type: string; desc: string }>;
	}

	interface Props {
		heroes?: HeroModel[];
		activeHeroIndex?: number;
		onHeroChange?: (index: number) => void;
		className?: string;
	}

	let {
		heroes = [
			{
				id: 'hero-1',
				name: 'Kassandra',
				codename: 'AEGIS-PRIME',
				role: 'Fighter',
				skinName: 'Protocol: Aegis',
				skinSeries: 'THE ASPIRANTS // MECHA FORM',
				tagline: 'Defensive Barrier & Overdrive Nanite Cleave',
				combatRating: 98,
				illustrationType: 'aegis',
				quote: 'Target locks acquired. Nanite shields at maximum charge.',
				abilities: [
					{ name: 'Nanite Shielding', type: 'Passive', desc: 'Absorbs 450 dmg and converts 20% into kinetic blade energy.' },
					{ name: 'Aegis Thrust', type: 'Skill 1', desc: 'Dashes forward delivering an angled double thrust piercing armor.' },
					{ name: 'Kinetic Vortex', type: 'Skill 2', desc: 'Deploys a revolving silver barrier that deflects projectiles.' },
					{ name: 'Overdrive Protocol', type: 'Ultimate', desc: 'Unleashes cyan energy wings granting 40% speed and sweeping laser slashes.' }
				]
			},
			{
				id: 'hero-2',
				name: 'Ren',
				codename: 'STRIKER-09',
				role: 'Assassin',
				skinName: 'Chrono: Pulse',
				skinSeries: 'THE ASPIRANTS // VELOCITY',
				tagline: 'High Velocity Flash Steps & Dual Nanite Daggers',
				combatRating: 95,
				illustrationType: 'striker',
				quote: 'A flash in the storm. You won’t see the second cut.',
				abilities: [
					{ name: 'Chrono Step', type: 'Passive', desc: 'Grants +25% agility and leaves after-images upon dodging.' },
					{ name: 'Twin Laser Daggers', type: 'Skill 1', desc: 'Fires high-frequency energy daggers that shred armor.' },
					{ name: 'Phase Warp', type: 'Skill 2', desc: 'Teleports behind the farthest enemy dealing critical strike.' },
					{ name: 'Temporal Nova', type: 'Ultimate', desc: 'Slows surrounding time by 50% while executing 5 rapid slashes.' }
				]
			},
			{
				id: 'hero-3',
				name: 'Valkyrie',
				codename: 'SERAPH-01',
				role: 'Marksman',
				skinName: 'Solar: Singularity',
				skinSeries: 'THE ASPIRANTS // CELESTIAL',
				tagline: 'Long-Range Particle Railguns & Orbital Strikes',
				combatRating: 99,
				illustrationType: 'seraph',
				quote: 'Divine justice descends from the stratosphere.',
				abilities: [
					{ name: 'Solar Particle Charge', type: 'Passive', desc: 'Every 3rd attack explodes dealing 200 area radiation damage.' },
					{ name: 'Orbital Railgun Beam', type: 'Skill 1', desc: 'Charges a straight beam dealing 650 piercing damage.' },
					{ name: 'Tactical Drone Swarm', type: 'Skill 2', desc: 'Deploys 3 autonomous bits intercepting enemy projectiles.' },
					{ name: 'Singularity Burst', type: 'Ultimate', desc: 'Opens a gravitational rift pulling enemies into explosive impact.' }
				]
			}
		],
		activeHeroIndex = 0,
		onHeroChange,
		className = ''
	}: Props = $props();

	let inspectMode = $state(false);
	const hero = $derived(heroes[activeHeroIndex] || heroes[0]);

	function handleNextHero() {
		const next = (activeHeroIndex + 1) % heroes.length;
		if (onHeroChange) onHeroChange(next);
	}

	function handlePrevHero() {
		const prev = (activeHeroIndex - 1 + heroes.length) % heroes.length;
		if (onHeroChange) onHeroChange(prev);
	}
</script>

<div class="relative h-full w-full flex items-center select-none overflow-visible {className}">
	<!-- Background Anime Speed Lines & Tech Burst Behind Character -->
	<div class="absolute inset-0 pointer-events-none overflow-hidden">
		<!-- Dynamic Angled Energy Wings in Navy/Silver/Cyan -->
		<svg
			class="absolute w-[140%] h-[120%] -left-[20%] -top-[10%] opacity-40"
			viewBox="0 0 1000 800"
			preserveAspectRatio="none"
		>
			<polygon points="200,800 500,800 700,0 400,0" fill="#CBD5E1" opacity="0.5" />
			<polygon points="350,800 650,800 850,0 550,0" fill="#1A2332" opacity="0.3" />
			<polygon points="500,800 550,800 750,0 700,0" fill="#4DD9FF" opacity="0.4" />
		</svg>

		<!-- Large Decorative Diamond Behind Character -->
		<div
			class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] border-2 border-[#1A2332]/20 rotate-45 pointer-events-none"
		>
			<div class="absolute inset-4 border border-[#4DD9FF]/30 rotate-0"></div>
		</div>
	</div>

	<!-- Main Character Graphic Stage -->
	<div
		class="relative w-full h-full flex flex-col justify-end items-center sm:items-start sm:pl-8 lg:pl-16 z-10"
	>
		<div
			class="relative w-full max-w-[580px] h-[380px] sm:h-[500px] lg:h-[600px] flex items-center justify-center sm:justify-start"
		>
			<!-- Dynamic Vector Sci-Fi Hero Illustration Placeholder (Aspirant Futuristic Series) -->
			<div class="relative w-full h-full flex items-center justify-center">
				<svg
					viewBox="0 0 600 700"
					class="w-full h-full max-h-full drop-shadow-[0_20px_40px_rgba(13,20,31,0.4)]"
				>
					<defs>
						<linearGradient id="heroGrad-{hero.id}" x1="0%" y1="0%" x2="100%" y2="100%">
							<stop offset="0%" stop-color="#E8ECF0" />
							<stop offset="40%" stop-color="#CBD5E1" />
							<stop offset="80%" stop-color="#1A2332" />
							<stop offset="100%" stop-color="#131B27" />
						</linearGradient>

						<linearGradient id="cyberBlade-{hero.id}" x1="0%" y1="0%" x2="100%" y2="0%">
							<stop offset="0%" stop-color="#4DD9FF" stop-opacity="0.9" />
							<stop offset="50%" stop-color="#FFFFFF" stop-opacity="1" />
							<stop offset="100%" stop-color="#4DD9FF" stop-opacity="0.4" />
						</linearGradient>
					</defs>

					<!-- Floating Energy Wings / Exo-Pack (Aspirant Style) -->
					<g class="animate-pulse">
						<polygon
							points="180,240 60,180 120,320 200,300"
							fill="#1A2332"
							stroke="#4DD9FF"
							stroke-width="2"
						/>
						<polygon
							points="120,320 40,300 90,420 180,380"
							fill="#131B27"
							stroke="#4DD9FF"
							stroke-width="1.5"
						/>
						<polygon
							points="420,240 540,180 480,320 400,300"
							fill="#1A2332"
							stroke="#4DD9FF"
							stroke-width="2"
						/>
						<polygon
							points="480,320 560,300 510,420 420,380"
							fill="#131B27"
							stroke="#4DD9FF"
							stroke-width="1.5"
						/>
					</g>

					<!-- Main Dynamic Character Silhouette (Silver Polymer + Navy Armor) -->
					<!-- Legs & Boots -->
					<polygon
						points="260,460 230,660 285,670 295,490"
						fill="#1A2332"
						stroke="#CBD5E1"
						stroke-width="2"
					/>
					<polygon
						points="340,460 370,660 315,670 305,490"
						fill="#131B27"
						stroke="#4DD9FF"
						stroke-width="2"
					/>
					<polygon points="230,590 220,660 280,660" fill="#E8ECF0" />
					<polygon points="370,590 380,660 320,660" fill="#E8ECF0" />

					<!-- Torso & Cybernetic Armor -->
					<polygon
						points="240,280 360,280 330,470 270,470"
						fill="url(#heroGrad-{hero.id})"
						stroke="#1A2332"
						stroke-width="3"
					/>
					<polygon points="270,300 330,300 310,430 290,430" fill="#131B27" />

					<!-- Cyan Glowing Chest Core -->
					<polygon
						points="300,320 315,340 300,360 285,340"
						fill="#4DD9FF"
						class="animate-pulse"
					/>
					<circle cx="300" cy="340" r="4" fill="#FFFFFF" />

					<!-- Dynamic Angled Arms & Shoulders -->
					<polygon
						points="210,270 245,260 225,380 180,330"
						fill="#E8ECF0"
						stroke="#1A2332"
						stroke-width="2"
					/>
					<polygon
						points="390,270 355,260 375,380 420,330"
						fill="#CBD5E1"
						stroke="#4DD9FF"
						stroke-width="2"
					/>

					<!-- Floating Katana / Nanite Weapon -->
					<g transform="rotate(-25 380 350)">
						<rect
							x="375"
							y="100"
							width="12"
							height="420"
							rx="3"
							fill="url(#cyberBlade-{hero.id})"
							stroke="#1A2332"
							stroke-width="2"
						/>
						<polygon points="381,60 395,100 367,100" fill="#4DD9FF" />
						<rect
							x="370"
							y="420"
							width="22"
							height="40"
							rx="2"
							fill="#131B27"
							stroke="#4DD9FF"
							stroke-width="1"
						/>
					</g>

					<!-- Head & Futuristic Visor / Anime Hair Silhouette -->
					<polygon
						points="300,160 340,210 260,210"
						fill="#E8ECF0"
						stroke="#CBD5E1"
						stroke-width="2"
					/>
					<polygon points="280,180 320,180 315,220 285,220" fill="#131B27" />
					<path
						d="M280,195 Q300,185 320,195"
						stroke="#4DD9FF"
						stroke-width="4"
						stroke-linecap="round"
					/>

					<!-- Hair Shards (Aspirant Anime Spike Silhouette) -->
					<polygon points="300,120 325,160 295,155" fill="#E8ECF0" />
					<polygon points="275,130 305,165 270,165" fill="#CBD5E1" />
					<polygon points="325,135 345,175 315,165" fill="#BAC9D6" />

					<!-- Floating Orbiting Diamond Drone Bit -->
					<g class="animate-bounce" style="animation-duration: 3s;">
						<polygon
							points="160,160 180,180 160,200 140,180"
							fill="#1A2332"
							stroke="#4DD9FF"
							stroke-width="2"
						/>
						<polygon points="160,168 172,180 160,192 148,180" fill="#4DD9FF" />
					</g>
				</svg>

				<!-- Floating Hero Info Callout Pill (Aspirant Overlay) -->
				<div class="absolute top-6 left-2 sm:left-4 z-20">
					<div class="flex flex-col gap-1">
						<div class="flex items-center gap-2">
							<span
								class="px-2.5 py-0.5 bg-[#131B27] text-[#4DD9FF] border border-[#4DD9FF] text-[10px] sm:text-xs font-display font-extrabold uppercase tracking-widest clip-chamfer-sm shadow-[0_0_12px_rgba(77,217,255,0.4)]"
							>
								{hero.skinSeries}
							</span>
							<span
								class="px-2.5 py-0.5 bg-[#E8ECF0] dark:bg-[#1A2332] text-[#1A2332] dark:text-white border border-[#CBD5E1] dark:border-[#2B3B52] text-[10px] font-tech font-bold uppercase rounded-sm"
							>
								{hero.role}
							</span>
						</div>

						<h2
							class="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display uppercase tracking-wider text-[#1A2332] dark:text-white leading-none drop-shadow-[0_2px_10px_rgba(255,255,255,0.8)] dark:drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
						>
							{hero.skinName}
						</h2>
						<p
							class="text-xs sm:text-sm font-tech font-bold text-slate-600 dark:text-slate-300 tracking-wider"
						>
							OPERATOR // {hero.name} [{hero.codename}]
						</p>
					</div>
				</div>

				<!-- Quick Hero Switcher Controls -->
				<div class="absolute bottom-8 left-2 sm:left-4 z-20 flex items-center gap-2">
					<button
						onclick={handlePrevHero}
						aria-label="Previous Hero"
						class="w-8 h-8 sm:w-9 sm:h-9 bg-[#1A2332] hover:bg-[#131B27] text-[#E8ECF0] hover:text-[#4DD9FF] border border-[#2B3B52] hover:border-[#4DD9FF] clip-chamfer-sm flex items-center justify-center transition-all cursor-pointer shadow-[0_4px_12px_rgba(13,20,31,0.2)]"
					>
						<ChevronRight class="w-4 h-4 rotate-180" />
					</button>

					<div
						class="flex items-center gap-1.5 px-3 py-1.5 bg-[#E8ECF0] dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#2B3B52] clip-chamfer-sm"
					>
						{#each heroes as h, i (h.id)}
							<div
								onclick={() => onHeroChange && onHeroChange(i)}
								class="w-2.5 h-2.5 rotate-45 transition-all cursor-pointer {i ===
								activeHeroIndex
									? 'bg-[#4DD9FF] scale-125 shadow-[0_0_8px_#4DD9FF]'
									: 'bg-[#CBD5E1] dark:bg-[#2B3B52] hover:bg-[#94A3B8]'}"
								role="button"
								tabindex="0"
								onkeydown={(e) => e.key === 'Enter' && onHeroChange && onHeroChange(i)}
							></div>
						{/each}
					</div>

					<button
						onclick={handleNextHero}
						aria-label="Next Hero"
						class="w-8 h-8 sm:w-9 sm:h-9 bg-[#1A2332] hover:bg-[#131B27] text-[#E8ECF0] hover:text-[#4DD9FF] border border-[#2B3B52] hover:border-[#4DD9FF] clip-chamfer-sm flex items-center justify-center transition-all cursor-pointer shadow-[0_4px_12px_rgba(13,20,31,0.2)]"
					>
						<ChevronRight class="w-4 h-4" />
					</button>

					<button
						onclick={() => (inspectMode = !inspectMode)}
						class="px-3 py-1.5 text-xs font-display font-bold uppercase tracking-wider clip-chamfer-sm border transition-all cursor-pointer {inspectMode
							? 'bg-[#4DD9FF] text-[#131B27] border-[#4DD9FF] shadow-[0_0_12px_rgba(77,217,255,0.6)]'
							: 'bg-[#E8ECF0] dark:bg-[#131C2A] text-[#1A2332] dark:text-white border-[#CBD5E1] dark:border-[#2B3B52] hover:border-[#4DD9FF]'}"
					>
						{inspectMode ? 'CLOSE INTEL' : 'VIEW INTEL'}
					</button>
				</div>
			</div>
		</div>

		<!-- Hero Intel Drawer (Toggled) -->
		{#if inspectMode}
			<div
				class="absolute bottom-20 left-4 sm:left-8 z-30 max-w-sm p-4 bg-[#131B27]/95 backdrop-blur-md text-white border-2 border-[#4DD9FF] clip-diagonal-tr shadow-[0_12px_32px_rgba(13,20,31,0.6)]"
			>
				<div class="flex items-center justify-between mb-2">
					<span
						class="text-xs font-bold font-display uppercase tracking-widest text-[#4DD9FF]"
					>
						COMBAT PROTOCOL // RATING: {hero.combatRating}
					</span>
					<Crosshair class="w-3.5 h-3.5 text-[#4DD9FF]" />
				</div>
				<p class="text-xs italic text-slate-300 mb-3 font-tech">"{hero.quote}"</p>

				<div class="space-y-2">
					{#each hero.abilities as ab, idx}
						<div
							class="p-1.5 bg-[#1A2332] rounded border border-[#2B3B52] flex flex-col"
						>
							<div class="flex items-center justify-between text-[11px] font-bold font-tech">
								<span class="text-[#4DD9FF]">{ab.type}: {ab.name}</span>
							</div>
							<p class="text-[10px] text-slate-300 mt-0.5">{ab.desc}</p>
						</div>
					{/each}
				</div>
			</div>
		{/if}
	</div>
</div>
