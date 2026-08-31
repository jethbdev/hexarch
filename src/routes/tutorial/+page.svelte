<script lang="ts">
	import { goto } from '$app/navigation';
	import {
		GraduationCap,
		CheckCircle2,
		Play,
		Award,
		Sparkles,
		Zap,
		Target,
		ChevronRight,
		Shield
	} from 'lucide-svelte';
	import HudButton from '$lib/components/common/HudButton.svelte';
	import DiamondEmblem from '$lib/components/common/DiamondEmblem.svelte';
	import SpeedLinesBackground from '$lib/components/common/SpeedLinesBackground.svelte';

	let missions = $state([
		{
			id: 'tut-01',
			step: 1,
			title: 'HEX GRID TRAVERSAL & MOVEMENT',
			category: 'BASICS',
			duration: '3 MIN',
			isCompleted: true,
			description:
				'Calibrate battleframe thrusters across ocean and shallow waters. Learn terrain movement cost and positioning advantages.',
			objectives: [
				'Move Cruiser 3 tiles northeast toward navigation waypoint',
				'Inspect movement speed penalties on coastal reef hexes',
				'End turn to lock movement coordinates'
			],
			tacticalTip:
				'Destroyers have higher base mobility but suffer greater damage penalty when intercepted in shallow water.',
			reward: '100 NANITES + RECRUIT EMBLEM'
		},
		{
			id: 'tut-02',
			step: 2,
			title: 'ARMAMENT SALVOS & LINE OF FIRE',
			category: 'COMBAT',
			duration: '5 MIN',
			isCompleted: true,
			description:
				'Engage enemy target frames using direct and indirect ballistic trajectories. Calculate armor deflection angles.',
			objectives: [
				'Target enemy escort frigate within 4-HEX range',
				'Fire standard railgun salvo dealing critical breach damage',
				'Execute Overdrive finishing shot'
			],
			tacticalTip:
				'Elevated coastal terrain gives artillery units +1 firing range and ignores line-of-sight obstruction.',
			reward: '250 NANITES'
		},
		{
			id: 'tut-03',
			step: 3,
			title: 'STEALTH INFILTRATION & RECON',
			category: 'TACTICS',
			duration: '6 MIN',
			isCompleted: false,
			description:
				'Master acoustic cloaking and submerged submarine operations. Deploy radar pings to reveal cloaked threats.',
			objectives: [
				'Submerge Submarine to enter silent running mode',
				'Deploy sensor drone to scan uncharted sectors',
				'Launch ambush torpedo attack from stealth'
			],
			tacticalTip:
				'Submerged vessels remain invisible until firing or entering an adjacent hex of a radar-equipped destroyer.',
			reward: '500 NANITES + GHOST RECON BADGE'
		},
		{
			id: 'tut-04',
			step: 4,
			title: 'COMMANDER PROTOCOL SYNERGY',
			category: 'ADVANCED',
			duration: '8 MIN',
			isCompleted: false,
			description:
				'Synthesize Commander doctrines with tactical battleframe formations for devastating turn combos.',
			objectives: [
				'Activate Vale // Blitz protocol for +1 fleet movement',
				'Coordinate 3-vessel simultaneous strike',
				'Trigger final victory clearance'
			],
			tacticalTip:
				'Commander protocols turn the tide of battle when synchronized with fleet abilities in a single decisive round.',
			reward: '1,000 NANITES + APEX CERTIFICATION'
		}
	]);

	let activeMissionId = $state<string>('tut-01');
	const activeMission = $derived(
		missions.find((m) => m.id === activeMissionId) || missions[0]
	);
</script>

<svelte:head>
	<title>HEXARCH // TACTICAL ACADEMY</title>
</svelte:head>

<div
	class="relative w-full h-full min-h-screen flex flex-col select-none overflow-x-hidden p-3 sm:p-6 bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-200"
>
	<SpeedLinesBackground intensity="light" withParticles={true} />

	<!-- Screen Header -->
	<div
		class="relative z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5"
	>
		<div>
			<div class="flex items-center gap-2">
				<DiamondEmblem size="sm" variant="cyan" />
				<h2
					class="text-xl sm:text-2xl font-black font-display uppercase tracking-wider text-[#1A2332] dark:text-white"
				>
					TACTICAL ACADEMY // COMBAT TRAINING LAB
				</h2>
			</div>
			<p
				class="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mt-0.5"
			>
				STEP-BY-STEP SIMULATION MODULES, MECHANICS DRILLS & CERTIFICATIONS
			</p>
		</div>

		<!-- Certification Level -->
		<div
			class="px-3.5 py-1.5 bg-[#131B27] text-white border border-[#2B3B52] clip-chamfer-sm flex items-center gap-2"
		>
			<GraduationCap class="w-4 h-4 text-[#4DD9FF]" />
			<span class="text-xs font-display font-bold uppercase text-[#4DD9FF]">
				CERTIFICATION // LEVEL 2 PILOT
			</span>
		</div>
	</div>

	<!-- Main Training Matrix -->
	<div class="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1">
		<!-- Left Column: Mission Modules List -->
		<div class="lg:col-span-5 flex flex-col gap-2.5 max-h-[750px] overflow-y-auto pr-1 custom-scrollbar">
			<div
				class="flex items-center justify-between text-xs font-tech font-bold text-slate-500 uppercase px-1"
			>
				<span>TRAINING MODULES ({missions.length})</span>
				<span>2/4 COMPLETED</span>
			</div>

			<div class="flex flex-col gap-2.5">
				{#each missions as mission (mission.id)}
					{@const isSelected = mission.id === activeMission.id}
					<div
						onclick={() => (activeMissionId = mission.id)}
						class="
							p-4 flex items-center justify-between cursor-pointer clip-diagonal-tr border-2 transition-all duration-150
							{isSelected
							? 'bg-[#131B27] text-white border-[#4DD9FF] shadow-[0_0_20px_rgba(77,217,255,0.35)]'
							: 'bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-[#4DD9FF]'}
						"
						role="button"
						tabindex="0"
						onkeydown={(e) => e.key === 'Enter' && (activeMissionId = mission.id)}
					>
						<div class="flex items-center gap-3">
							<div
								class="w-10 h-10 clip-chamfer-sm flex items-center justify-center font-display font-black text-sm {mission.isCompleted
									? 'bg-[#10b981]/20 text-[#10b981] border border-[#10b981]'
									: isSelected
										? 'bg-[#1A2332] text-[#4DD9FF] border border-[#4DD9FF]'
										: 'bg-[#CBD5E1] dark:bg-[#1E2B3E] text-[#1A2332] dark:text-white'}"
							>
								{#if mission.isCompleted}
									<CheckCircle2 class="w-5 h-5" />
								{:else}
									0{mission.step}
								{/if}
							</div>

							<div>
								<div class="flex items-center gap-2">
									<h4
										class="font-display font-extrabold text-sm uppercase tracking-wide leading-tight {isSelected
											? 'text-[#4DD9FF]'
											: 'text-[#1A2332] dark:text-white'}"
									>
										{mission.title}
									</h4>
								</div>
								<p class="text-[11px] font-tech font-bold text-slate-400 mt-0.5">
									CATEGORY: {mission.category} • {mission.duration}
								</p>
							</div>
						</div>

						<ChevronRight
							class="w-4 h-4 transition-transform {isSelected
								? 'text-[#4DD9FF] translate-x-1'
								: 'text-slate-400'}"
						/>
					</div>
				{/each}
			</div>
		</div>

		<!-- Right Column: Mission Detailed Briefing -->
		<div class="lg:col-span-7 flex flex-col gap-4">
			<div
				class="p-6 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-dual shadow-lg flex flex-col justify-between min-h-[460px]"
			>
				<div>
					<!-- Mission Header -->
					<div
						class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#CBD5E1] dark:border-[#1E2B3E] pb-4 mb-4"
					>
						<div>
							<div class="flex items-center gap-2 mb-1">
								<span
									class="px-2.5 py-0.5 bg-[#131B27] text-[#4DD9FF] text-xs font-display font-black uppercase clip-chamfer-sm"
								>
									MODULE 0{activeMission.step} // {activeMission.category}
								</span>
								<span class="text-xs font-tech font-bold text-slate-500 uppercase">
									ESTIMATED: {activeMission.duration}
								</span>
							</div>

							<h3
								class="text-2xl sm:text-3xl font-black font-display uppercase text-[#1A2332] dark:text-white"
							>
								{activeMission.title}
							</h3>
						</div>

						<HudButton
							variant="cta"
							size="md"
							glow
							onclick={() => goto('/game')}
						>
							{#snippet leftIcon()}
								<Play class="w-4 h-4 text-[#4DD9FF]" />
							{/snippet}
							START SIMULATION
						</HudButton>
					</div>

					<!-- Module Description -->
					<p
						class="text-xs font-tech text-slate-700 dark:text-slate-300 leading-relaxed mb-4"
					>
						{activeMission.description}
					</p>

					<!-- Mission Objectives Checklist -->
					<h4
						class="font-display font-bold text-sm uppercase tracking-wider text-[#1A2332] dark:text-white mb-2 flex items-center gap-1.5"
					>
						<Target class="w-4 h-4 text-[#0284C7] dark:text-[#4DD9FF]" />
						TACTICAL OBJECTIVES
					</h4>
					<div class="flex flex-col gap-2 mb-4">
						{#each activeMission.objectives as obj}
							<div
								class="p-2.5 bg-white dark:bg-[#131C2A] border border-[#CBD5E1] dark:border-[#1E2B3E] clip-chamfer-sm flex items-center gap-2.5 text-xs font-tech font-bold text-[#1A2332] dark:text-white"
							>
								<div class="w-2 h-2 rounded-full bg-[#0284C7] dark:bg-[#4DD9FF]"></div>
								<span>{obj}</span>
							</div>
						{/each}
					</div>

					<!-- Tactical Instructor Tip -->
					<div
						class="p-3.5 bg-[#131B27] text-white border-l-4 border-[#4DD9FF] clip-chamfer-sm flex items-start gap-2.5 mb-4"
					>
						<Zap class="w-4 h-4 text-[#4DD9FF] shrink-0 mt-0.5" />
						<div>
							<span
								class="text-[10px] font-tech font-bold text-[#4DD9FF] uppercase block"
							>
								INSTRUCTOR TACTICAL ADVICE
							</span>
							<p class="text-xs font-tech text-slate-300 mt-0.5 leading-relaxed">
								{activeMission.tacticalTip}
							</p>
						</div>
					</div>
				</div>

				<!-- Reward Banner -->
				<div
					class="pt-3 border-t border-[#CBD5E1] dark:border-[#1E2B3E] flex items-center justify-between"
				>
					<span class="text-xs font-tech font-bold text-slate-500 uppercase">
						COMPLETION REWARD: <strong class="text-[#0284C7] dark:text-[#4DD9FF]"
							>{activeMission.reward}</strong
						>
					</span>
					<span
						class="text-xs font-tech font-bold {activeMission.isCompleted
							? 'text-[#10b981]'
							: 'text-slate-400'} uppercase"
					>
						{activeMission.isCompleted ? 'CERTIFIED COMPLETE' : 'READY TO COMMENCE'}
					</span>
				</div>
			</div>
		</div>
	</div>
</div>
