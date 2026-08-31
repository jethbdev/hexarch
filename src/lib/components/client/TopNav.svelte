<script lang="ts">
	import { goto } from '$app/navigation';
	import {
		Settings,
		Mail,
		Swords,
		Shield,
		Radio,
		ShoppingBag,
		Trophy,
		User,
		Copy,
		Check,
		Plus,
		Sun,
		Moon
	} from 'lucide-svelte';
	import DiamondEmblem from '$lib/components/common/DiamondEmblem.svelte';
	import RankIcon from '$lib/components/common/RankIcon.svelte';
	import { theme, toggleTheme } from '$lib/stores/theme';

	interface Props {
		playerName: string;
		playerUid?: string;
		playerLevel: number;
		playerRank: string;
		xpCurrent: number;
		xpMax: number;
		credits: number;
		inboxUnread?: number;
		activePath: string;
		onSignOut?: () => void;
	}

	let {
		playerName,
		playerUid = '100004135',
		playerLevel = 1,
		playerRank = 'apex',
		xpCurrent = 4200,
		xpMax = 8000,
		credits = 12450,
		inboxUnread = 0,
		activePath,
		onSignOut
	}: Props = $props();

	let copiedUid = $state(false);

	function handleCopyUid(e: MouseEvent) {
		e.stopPropagation();
		navigator.clipboard.writeText(playerUid);
		copiedUid = true;
		setTimeout(() => {
			copiedUid = false;
		}, 2000);
	}

	const navTabs = [
		{ path: '/client', label: 'PLAY', sub: 'SKIRMISH', icon: Swords },
		{ path: '/client/fleet', label: 'ARMORY', sub: 'EQUIPMENT', icon: Shield },
		{ path: '/client/commanders', label: 'COMMANDERS', sub: 'DOCTRINE', icon: Radio, badge: 'NEW' },
		{ path: '/client/shop', label: 'SHOP', sub: 'COMMISSARY', icon: ShoppingBag, badge: 'HOT' },
		{ path: '/client/leaderboard', label: 'LEADERBOARD', sub: 'ROADMAP', icon: Trophy },
		{ path: '/client/profile', label: 'PROFILE', sub: 'DOSSIER', icon: User }
	];

	const xpPct = $derived(Math.max(0, Math.min(100, (xpCurrent / Math.max(1, xpMax)) * 100)));
</script>

<header
	class="relative z-40 w-full h-[68px] px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4 select-none bg-gradient-to-r from-[#060A10] via-[#0B111A] to-[#060A10] border-b border-[#243348] box-border shadow-[0_4px_25px_rgba(0,0,0,0.8)] backdrop-blur-md"
>
	<!-- Background Cyber Tech Grid Watermark & Laser Guide -->
	<div
		class="absolute inset-0 bg-[radial-gradient(#4DD9FF_1px,transparent_1px)] [background-size:20px_20px] opacity-[0.04] pointer-events-none"
	></div>
	<div
		class="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#4DD9FF]/40 to-transparent"
	></div>

	<!-- ========================================================= -->
	<!-- LEFT SECTION: ASPIRANT PILOT DOSSIER BADGE                 -->
	<!-- ========================================================= -->
	<div class="flex items-center gap-3 relative z-10">
		<div class="flex items-center">
			<!-- Pilot Avatar Frame with Cyber Chamfer & Cyan Energy Ring -->
			<div
				onclick={() => goto('/client/profile')}
				class="relative cursor-pointer group"
				role="button"
				tabindex="0"
				onkeydown={(e) => e.key === 'Enter' && goto('/client/profile')}
			>
				<div
					class="w-12 h-12 bg-gradient-to-br from-[#131C2A] via-[#0E1522] to-[#080D16] border-2 border-[#4DD9FF] clip-chamfer-sm flex items-center justify-center p-0 shadow-[0_0_16px_rgba(77,217,255,0.35)] group-hover:shadow-[0_0_24px_rgba(77,217,255,0.6)] group-hover:scale-102 transition-all"
				>
					<span
						class="font-display font-black text-xl italic text-white group-hover:text-[#4DD9FF] transition-colors"
					>
						{playerName ? playerName.charAt(0).toUpperCase() : 'C'}
					</span>
				</div>

				<!-- Micro Rank Emblem Anchor -->
				<div class="absolute -bottom-1.5 -right-1.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
					<RankIcon rank={playerRank || 'apex'} size="xs" />
				</div>
			</div>

			<!-- Pilot Telemetry Slate Card -->
			<div
				class="hidden sm:flex flex-col justify-between pl-3 pr-4 py-1 bg-[#0F1622]/90 border-y border-r border-[#26354A] min-w-[210px] md:min-w-[240px] clip-diagonal-tr shadow-md ml-1.5"
			>
				<!-- Top row: Name, Pro Tag & UID -->
				<div class="flex items-center justify-between gap-2">
					<div class="flex items-center gap-1.5">
						<span
							onclick={() => goto('/client/profile')}
							class="font-display font-black text-sm uppercase italic tracking-wider text-white hover:text-[#4DD9FF] cursor-pointer transition-colors leading-none"
							role="button"
							tabindex="0"
							onkeydown={(e) => e.key === 'Enter' && goto('/client/profile')}
						>
							{playerName || 'Commander'}
						</span>

						<span
							class="px-1.5 py-0.2 bg-[#4DD9FF]/15 border border-[#4DD9FF]/50 text-[#4DD9FF] text-[8px] font-tech font-extrabold uppercase rounded"
						>
							PRO
						</span>
					</div>

					<!-- Copyable UID -->
					<button
						onclick={handleCopyUid}
						title="Click to copy UID"
						class="flex items-center gap-1 font-mono text-[9px] text-slate-400 hover:text-[#4DD9FF] bg-[#070B12] hover:border-[#4DD9FF]/60 border border-[#1E293B] px-1.5 py-0.5 rounded cursor-pointer transition-all"
					>
						<span>UID:{playerUid}</span>
						{#if copiedUid}
							<Check class="w-2.5 h-2.5 text-[#10b981]" />
						{:else}
							<Copy class="w-2.5 h-2.5 text-slate-500" />
						{/if}
					</button>
				</div>

				<!-- Bottom row: Level Badge, XP Energy Bar -->
				<div class="flex items-center gap-2 mt-1">
					<div
						class="flex items-center gap-1 px-1.5 py-0.2 bg-[#172233] border border-[#2E3F57] rounded-sm"
					>
						<span class="font-display font-black text-[10px] text-[#4DD9FF] tracking-wider">
							LV.{playerLevel}
						</span>
					</div>

					<div class="flex-1 flex items-center gap-1.5">
						<div
							class="flex-1 h-1.5 bg-[#070B12] border border-[#1E2B3D] rounded-full overflow-hidden"
						>
							<div
								class="h-full bg-gradient-to-r from-[#0284C7] via-[#4DD9FF] to-[#A5F3FC] rounded-full transition-all duration-300 shadow-[0_0_8px_rgba(77,217,255,0.7)]"
								style="width: {xpPct}%;"
							></div>
						</div>
						<span class="font-mono text-[8px] font-bold text-slate-400">
							{xpCurrent}/{xpMax}
						</span>
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- ========================================================= -->
	<!-- CENTER SECTION: MECHA COMMAND NAVIGATION DECK             -->
	<!-- ========================================================= -->
	<div class="hidden lg:flex items-center justify-center relative z-10">
		<div
			class="relative flex items-center bg-[#0B1019]/95 border border-[#223044] px-4 py-1.5 shadow-[0_6px_30px_rgba(0,0,0,0.7)] clip-diagonal-dual"
		>
			<!-- Top Cyan Laser Line -->
			<div
				class="absolute -top-[1.5px] left-4 right-4 h-[2px] bg-gradient-to-r from-transparent via-[#4DD9FF] to-transparent shadow-[0_0_8px_#4DD9FF]"
			></div>

			<!-- Navigation Buttons List -->
			<div class="flex items-center gap-3 xl:gap-5">
				{#each navTabs as tab (tab.path)}
					{@const isActive =
						tab.path === '/client'
							? activePath === '/client' || activePath === '/client/'
							: activePath.startsWith(tab.path)}
					{@const Icon = tab.icon}
					<button
						onclick={() => goto(tab.path)}
						class="
							group relative flex flex-col items-center justify-center transition-all duration-150 cursor-pointer
							px-3 xl:px-4 py-1.5
							{isActive
							? 'skew-x-[-12deg] border border-[#4DD9FF] bg-gradient-to-b from-[#4DD9FF]/20 to-[#0284C7]/10 text-white shadow-[0_0_18px_rgba(77,217,255,0.45)]'
							: 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'}
						"
					>
						<div class="flex items-center gap-2 {isActive ? 'skew-x-[12deg]' : ''}">
							<span
								class={isActive
									? 'text-[#4DD9FF]'
									: 'text-slate-400 group-hover:text-[#4DD9FF] transition-colors'}
							>
								<Icon class="w-3.5 h-3.5" />
							</span>

							<div class="flex flex-col items-start text-left">
								<span
									class="font-display font-black uppercase text-xs xl:text-sm tracking-wider leading-none {isActive
										? 'text-[#4DD9FF]'
										: 'text-slate-200'}"
								>
									{tab.label}
								</span>
							</div>

							{#if tab.badge}
								<span
									class="ml-1 px-1.5 py-0.2 text-[8px] font-tech font-black text-[#0B1019] bg-[#4DD9FF] border border-[#4DD9FF] rounded-full shadow-[0_0_8px_rgba(77,217,255,0.6)]"
								>
									{tab.badge}
								</span>
							{/if}
						</div>

						<!-- Active Bottom Glow Blade -->
						{#if isActive}
							<div
								class="absolute -bottom-[2px] left-2 right-2 h-[2px] bg-[#4DD9FF] shadow-[0_0_8px_#4DD9FF]"
							></div>
						{/if}
					</button>
				{/each}
			</div>
		</div>
	</div>

	<!-- ========================================================= -->
	<!-- RIGHT SECTION: HIGH-TECH REQUISITION & UTILITY CLUSTER    -->
	<!-- ========================================================= -->
	<div class="flex items-center gap-2 sm:gap-3 relative z-10">
		<!-- Nanite Currency Module (Angled Parallelogram Deck) -->
		<div
			onclick={() => goto('/client/shop')}
			class="group relative flex items-center h-9 px-3.5 bg-[#0B1019]/95 hover:bg-[#111A28] border border-[#223044] hover:border-[#4DD9FF] skew-x-[-12deg] cursor-pointer transition-all shadow-[0_4px_16px_rgba(0,0,0,0.5)]"
			role="button"
			tabindex="0"
			onkeydown={(e) => e.key === 'Enter' && goto('/client/shop')}
		>
			<div class="flex items-center gap-2.5 skew-x-[12deg]">
				<span class="text-[#4DD9FF] text-sm drop-shadow-[0_0_6px_rgba(77,217,255,0.8)] font-bold">
					◈
				</span>

				<div class="flex items-baseline gap-1">
					<span
						class="font-display font-black text-sm text-white tracking-wider leading-none group-hover:text-[#4DD9FF] transition-colors"
					>
						{credits.toLocaleString()}
					</span>
					<span
						class="font-tech text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none"
					>
						NANITES
					</span>
				</div>

				<!-- Integrated Sleek + Trigger -->
				<div
					class="ml-1 w-4 h-4 bg-[#4DD9FF]/15 group-hover:bg-[#4DD9FF] border border-[#4DD9FF]/50 text-[#4DD9FF] group-hover:text-[#060A10] rounded-sm flex items-center justify-center transition-all shadow-[0_0_6px_rgba(77,217,255,0.3)]"
				>
					<Plus class="w-3 h-3 stroke-[3]" />
				</div>
			</div>
		</div>

		<!-- Action Utility Buttons (Matching Angled Parallelogram Geometry) -->
		<div class="flex items-center gap-2">
			<!-- Comms / Inbox Button -->
			<button
				onclick={() => goto('/client/inbox')}
				title="High Command Comms"
				class="
					relative w-9 h-9 bg-[#0B1019]/95 border skew-x-[-12deg] flex items-center justify-center cursor-pointer transition-all group shadow-[0_4px_16px_rgba(0,0,0,0.5)]
					{activePath.startsWith('/client/inbox')
					? 'border-[#4DD9FF] bg-[#4DD9FF]/15 text-[#4DD9FF] shadow-[0_0_14px_rgba(77,217,255,0.4)]'
					: 'border-[#223044] hover:border-[#4DD9FF] hover:bg-[#111A28] text-slate-300 hover:text-[#4DD9FF]'}
				"
			>
				<div class="skew-x-[12deg] flex items-center justify-center">
					<Mail class="w-4 h-4 transition-transform group-hover:scale-110" />
				</div>
				{#if inboxUnread > 0}
					<span
						class="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#EF4444] border border-[#0B1019] text-white text-[8px] font-display font-black rounded-full flex items-center justify-center shadow-[0_0_8px_#EF4444] skew-x-[12deg]"
					>
						{inboxUnread}
					</span>
				{/if}
			</button>

			<!-- Theme Mode Toggle Button -->
			<button
				onclick={() => toggleTheme()}
				title="Toggle Theme"
				class="
					relative w-9 h-9 bg-[#0B1019]/95 border skew-x-[-12deg] flex items-center justify-center cursor-pointer transition-all group shadow-[0_4px_16px_rgba(0,0,0,0.5)]
					border-[#223044] hover:border-[#4DD9FF] hover:bg-[#111A28] text-slate-300 hover:text-[#4DD9FF]
				"
			>
				<div class="skew-x-[12deg] flex items-center justify-center">
					{#if $theme === 'dark'}
						<Sun class="w-4 h-4 text-[#F59E0B] group-hover:rotate-90 transition-transform" />
					{:else}
						<Moon class="w-4 h-4 text-[#38BDF8] group-hover:-rotate-12 transition-transform" />
					{/if}
				</div>
			</button>

			<!-- Settings Trigger Button -->
			<button
				onclick={() => goto('/client/settings')}
				title="System Settings"
				class="
					relative w-9 h-9 bg-[#0B1019]/95 border skew-x-[-12deg] flex items-center justify-center cursor-pointer transition-all group shadow-[0_4px_16px_rgba(0,0,0,0.5)]
					{activePath.startsWith('/client/settings')
					? 'border-[#4DD9FF] bg-[#4DD9FF]/15 text-[#4DD9FF] shadow-[0_0_14px_rgba(77,217,255,0.4)]'
					: 'border-[#223044] hover:border-[#4DD9FF] hover:bg-[#111A28] text-slate-300 hover:text-[#4DD9FF]'}
				"
			>
				<div class="skew-x-[12deg] flex items-center justify-center">
					<Settings class="w-4 h-4 transition-transform group-hover:rotate-45" />
				</div>
			</button>
		</div>
	</div>
</header>
