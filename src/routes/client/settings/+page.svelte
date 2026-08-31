<script lang="ts">
	import {
		Volume2,
		VolumeX,
		Monitor,
		Gamepad2,
		Keyboard,
		Lock,
		User,
		LogOut,
		ChevronRight,
		Shield,
		Trophy,
		Swords,
		Flame,
		Zap,
		Clock,
		Check,
		Sparkles,
		Layers
	} from 'lucide-svelte';
	import DiamondEmblem from '$lib/components/common/DiamondEmblem.svelte';
	import RankIcon from '$lib/components/common/RankIcon.svelte';
	import SpeedLinesBackground from '$lib/components/common/SpeedLinesBackground.svelte';
	import { theme, setTheme } from '$lib/stores/theme';

	let { data }: { data: any } = $props();
	const profile = $derived(data?.profile);

	type SettingsTab = 'profile' | 'audio' | 'video' | 'gameplay' | 'controls' | 'privacy';
	let activeTab = $state<SettingsTab>('video');

	// Flagship showcase mechas
	const flagshipHulls = [
		{
			id: 'dreadnought',
			name: 'AEGIS-TITAN DREADNOUGHT',
			role: 'HEAVY SIEGE BATTLECRUISER',
			hp: 350,
			atk: 92
		},
		{
			id: 'battleship',
			name: 'ARCHON-X BATTLESHIP',
			role: 'CAPITAL BOMBARDMENT VESSEL',
			hp: 280,
			atk: 88
		},
		{
			id: 'carrier',
			name: 'AETHERIA DRONE CARRIER',
			role: 'FLEET LOGISTICS & DRONES',
			hp: 240,
			atk: 75
		},
		{
			id: 'submarine',
			name: 'SPECTER-EX SUBMARINE',
			role: 'COVERT STEALTH INTERCEPTOR',
			hp: 160,
			atk: 88
		},
		{
			id: 'tank',
			name: 'GOLIATH BATTLE TANK',
			role: 'HEAVY FRONTLINE ASSAULT',
			hp: 200,
			atk: 70
		}
	];
	let flagshipIdx = $state(0);
	const activeFlagship = $derived(flagshipHulls[flagshipIdx]);

	function cycleFlagship() {
		flagshipIdx = (flagshipIdx + 1) % flagshipHulls.length;
	}

	// Audio settings state
	let isMuted = $state(false);
	let masterVol = $state(85);
	let musicVol = $state(70);
	let sfxVol = $state(90);
	let outputDevice = $state('System Default');

	// Video settings state
	let fullscreen = $state(false);
	let qualityPreset = $state('Ultra');
	let fpsLimit = $state('144');

	// Gameplay settings state
	let confirmAbilities = $state(true);
	let showThreats = $state(true);
	let reduceShake = $state(false);

	const navGroups: Array<{
		title: string;
		items: Array<{ id: SettingsTab; label: string; icon: any }>;
	}> = [
		{
			title: 'ACCOUNT',
			items: [{ id: 'profile', label: 'Operative Profile', icon: User }]
		},
		{
			title: 'GAME',
			items: [
				{ id: 'video', label: 'Video & Display', icon: Monitor },
				{ id: 'audio', label: 'Audio & Comms', icon: Volume2 },
				{ id: 'gameplay', label: 'Tactical Gameplay', icon: Gamepad2 }
			]
		}
	];
</script>

<div
	class="relative w-full h-full min-h-[calc(100vh-68px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6 bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-200"
>
	<SpeedLinesBackground intensity="light" withParticles={true} />

	<!-- Screen Header -->
	<div
		class="relative z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6"
	>
		<div>
			<div class="flex items-center gap-2">
				<DiamondEmblem size="sm" variant="cyan" />
				<h2
					class="text-xl sm:text-2xl font-black font-display uppercase italic tracking-wider text-[#1A2332] dark:text-white"
				>
					SYSTEM CONFIGURATION // SETTINGS
				</h2>
			</div>
			<p
				class="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mt-0.5"
			>
				CALIBRATE AUDIO, DISPLAY THEME, GRAPHICS & TACTICAL PREFERENCES
			</p>
		</div>
	</div>

	<!-- Main Settings Container (2-Column Navigation + Content) -->
	<div
		class="relative z-20 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-dual p-4 sm:p-6 shadow-xl"
	>
		<!-- Left Sidebar Nav -->
		<div
			class="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[#CBD5E1] dark:border-[#1E2B3E] pr-0 lg:pr-4 pb-4 lg:pb-0 space-y-5"
		>
			{#each navGroups as group}
				<div>
					<span
						class="font-tech text-[10px] font-extrabold text-[#0284C7] dark:text-[#4DD9FF] tracking-widest uppercase block mb-2"
					>
						// {group.title}
					</span>

					<div class="space-y-1.5">
						{#each group.items as item}
							{@const Icon = item.icon}
							{@const isActive = activeTab === item.id}
							<button
								onclick={() => (activeTab = item.id)}
								class="
									w-full flex items-center justify-between px-3.5 py-2.5 rounded text-xs font-display font-black uppercase tracking-wider transition-all cursor-pointer text-left
									{isActive
									? 'bg-white dark:bg-[#131C2A] text-[#0284C7] dark:text-[#4DD9FF] border-2 border-[#0284C7] dark:border-[#4DD9FF] shadow-sm font-black'
									: 'text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-white/5 hover:text-[#1A2332] dark:hover:text-white border-2 border-transparent'}
								"
							>
								<div class="flex items-center gap-2.5">
									<Icon class="w-4 h-4" />
									<span>{item.label}</span>
								</div>
								{#if isActive}
									<ChevronRight class="w-3.5 h-3.5 text-[#0284C7] dark:text-[#4DD9FF]" />
								{/if}
							</button>
						{/each}
					</div>
				</div>
			{/each}
		</div>

		<!-- Right Settings Content Panel -->
		<div class="lg:col-span-9 pl-0 lg:pl-4 space-y-6">
			{#if activeTab === 'video'}
				<!-- TAB: Video / Display / Theme -->
				<div class="max-w-3xl space-y-4">
					<div class="border-b border-[#CBD5E1] dark:border-[#1E2B3E] pb-2 mb-3">
						<h4
							class="font-display font-black text-lg uppercase text-[#1A2332] dark:text-white"
						>
							DISPLAY, VISUAL THEME & GRAPHICAL FIDELITY
						</h4>
						<p class="font-tech text-xs text-slate-500">
							THEME PALETTE, RESOLUTION SCALING, REFRESH LIMITS & SHADER PERFORMANCE
						</p>
					</div>

					<!-- Theme Palette Mode Selector -->
					<div
						class="p-4 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded space-y-2.5 shadow-sm"
					>
						<div class="flex items-center justify-between">
							<div>
								<span
									class="font-display font-bold text-sm uppercase text-[#1A2332] dark:text-white block"
								>
									Visual HUD Theme Palette
								</span>
								<span class="font-tech text-xs text-slate-500">
									Switch between Cyber Dark Mecha and Light Silver Slate visual modes.
								</span>
							</div>
							<span
								class="px-2 py-0.5 bg-[#131B27] text-[#4DD9FF] text-[10px] font-tech font-extrabold uppercase clip-chamfer-sm border border-[#4DD9FF]"
							>
								{$theme === 'dark' ? 'CYBER DARK MECHA' : 'LIGHT SILVER SLATE'}
							</span>
						</div>

						<div class="grid grid-cols-2 gap-3 pt-1">
							<button
								onclick={() => setTheme('dark')}
								class="p-3 rounded border-2 flex items-center gap-3 cursor-pointer transition-all {$theme ===
								'dark'
									? 'bg-[#0B1019] border-[#4DD9FF] text-white shadow-[0_0_15px_rgba(77,217,255,0.4)]'
									: 'bg-[#141B28] border-[#222E40] text-slate-400 hover:border-slate-500'}"
							>
								<div
									class="w-8 h-8 rounded bg-[#060910] border border-[#4DD9FF] flex items-center justify-center text-[#4DD9FF]"
								>
									🌙
								</div>
								<div class="text-left">
									<span
										class="font-display font-black text-xs uppercase block text-white"
									>
										CYBER DARK MECHA
									</span>
									<span class="font-tech text-[9px] text-slate-400 uppercase">
										Default Aspirant HUD
									</span>
								</div>
							</button>

							<button
								onclick={() => setTheme('light')}
								class="p-3 rounded border-2 flex items-center gap-3 cursor-pointer transition-all {$theme ===
								'light'
									? 'bg-[#E8ECF0] border-[#0284C7] text-[#1A2332] shadow-[0_0_15px_rgba(2,132,199,0.3)]'
									: 'bg-[#DFE5EC] border-[#CBD5E1] text-slate-500 hover:border-slate-400'}"
							>
								<div
									class="w-8 h-8 rounded bg-white border border-[#0284C7] flex items-center justify-center text-[#0284C7]"
								>
									☀️
								</div>
								<div class="text-left">
									<span
										class="font-display font-black text-xs uppercase block text-[#1A2332]"
									>
										LIGHT SILVER SLATE
									</span>
									<span class="font-tech text-[9px] text-slate-500 uppercase">
										High Contrast Slate
									</span>
								</div>
							</button>
						</div>
					</div>

					<!-- Quality Preset -->
					<div
						class="p-4 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded flex items-center justify-between shadow-sm"
					>
						<div>
							<span
								class="font-display font-bold text-sm uppercase text-[#1A2332] dark:text-white block"
							>
								Graphics Quality Preset
							</span>
							<span class="font-tech text-xs text-slate-500">
								Adjust overall rendering detail and shadows.
							</span>
						</div>

						<div class="flex items-center gap-1.5">
							{#each ['Low', 'Medium', 'High', 'Ultra'] as preset}
								<button
									onclick={() => (qualityPreset = preset)}
									class="px-3 py-1.5 text-xs font-display font-bold uppercase rounded border transition-all {qualityPreset ===
									preset
										? 'bg-[#0284C7] dark:bg-[#4DD9FF] text-white dark:text-black border-[#0284C7] dark:border-[#4DD9FF]'
										: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700'}"
								>
									{preset}
								</button>
							{/each}
						</div>
					</div>
				</div>
			{:else if activeTab === 'audio'}
				<!-- TAB: Audio -->
				<div class="max-w-3xl space-y-4">
					<div class="border-b border-[#CBD5E1] dark:border-[#1E2B3E] pb-2 mb-3">
						<h4
							class="font-display font-black text-lg uppercase text-[#1A2332] dark:text-white"
						>
							AUDIO TELEMETRY CONFIGURATION
						</h4>
						<p class="font-tech text-xs text-slate-500">
							MANAGE MASTER AUDIO, MUSIC CHANNELS & REAL-TIME WEAPON SOUND EFFECTS
						</p>
					</div>

					<!-- Mute All Toggle -->
					<div
						class="p-4 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded flex items-center justify-between shadow-sm"
					>
						<div>
							<span
								class="font-display font-bold text-sm uppercase text-[#1A2332] dark:text-white block"
							>
								Mute All Audio
							</span>
							<span class="font-tech text-xs text-slate-500">
								Silence entire game audio without changing individual volume levels.
							</span>
						</div>
						<button
							onclick={() => (isMuted = !isMuted)}
							aria-label="Toggle Mute All Audio"
							class="w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer {isMuted
								? 'bg-[#0284C7] dark:bg-[#4DD9FF]'
								: 'bg-slate-300 dark:bg-slate-700'}"
						>
							<div
								class="w-5 h-5 rounded-full bg-white shadow transition-transform {isMuted
									? 'translate-x-6'
									: 'translate-x-0'}"
							></div>
						</button>
					</div>

					<!-- Master Volume -->
					<div
						class="p-4 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded space-y-1.5 shadow-sm"
					>
						<div class="flex items-center justify-between text-xs font-tech font-bold">
							<span class="text-[#1A2332] dark:text-white">Master Volume</span>
							<span class="text-[#0284C7] dark:text-[#4DD9FF]"
								>{isMuted ? '0%' : `${masterVol}%`}</span
							>
						</div>
						<input
							type="range"
							min="0"
							max="100"
							value={isMuted ? 0 : masterVol}
							oninput={(e: any) => (masterVol = Number(e.target.value))}
							class="w-full h-2 bg-[#CBD5E1] dark:bg-[#1A2536] rounded-lg appearance-none cursor-pointer accent-[#0284C7] dark:accent-[#4DD9FF]"
						/>
					</div>

					<!-- Music Volume -->
					<div
						class="p-4 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded space-y-1.5 shadow-sm"
					>
						<div class="flex items-center justify-between text-xs font-tech font-bold">
							<span class="text-[#1A2332] dark:text-white">Music Channels</span>
							<span class="text-[#0284C7] dark:text-[#4DD9FF]"
								>{isMuted ? '0%' : `${musicVol}%`}</span
							>
						</div>
						<input
							type="range"
							min="0"
							max="100"
							value={isMuted ? 0 : musicVol}
							oninput={(e: any) => (musicVol = Number(e.target.value))}
							class="w-full h-2 bg-[#CBD5E1] dark:bg-[#1A2536] rounded-lg appearance-none cursor-pointer accent-[#0284C7] dark:accent-[#4DD9FF]"
						/>
					</div>
				</div>
			{:else}
				<!-- TAB: Profile / General -->
				<div class="max-w-3xl space-y-4">
					<div class="border-b border-[#CBD5E1] dark:border-[#1E2B3E] pb-2 mb-3">
						<h4
							class="font-display font-black text-lg uppercase text-[#1A2332] dark:text-white"
						>
							OPERATIVE CREDENTIALS
						</h4>
						<p class="font-tech text-xs text-slate-500">
							MANAGE PILOT CALLSIGN & SYSTEM LOGINS
						</p>
					</div>

					<div
						class="p-4 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] rounded flex items-center justify-between shadow-sm"
					>
						<div>
							<span
								class="font-display font-bold text-sm uppercase text-[#1A2332] dark:text-white block"
							>
								Operative Callsign
							</span>
							<span class="font-tech text-xs text-slate-500">
								{profile?.callsign || 'NEXUS_COMMANDER'}
							</span>
						</div>
						<button
							class="px-3 py-1.5 bg-[#131B27] text-white hover:text-[#4DD9FF] text-xs font-display font-black uppercase clip-chamfer-sm border border-[#2B3B52]"
						>
							EDIT CALLSIGN
						</button>
					</div>
				</div>
			{/if}
		</div>
	</div>
</div>
