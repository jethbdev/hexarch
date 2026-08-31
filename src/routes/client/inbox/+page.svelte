<script lang="ts">
	import {
		Mail,
		Gift,
		CheckCheck,
		Trash2,
		Sparkles,
		Zap,
		Clock,
		ChevronRight,
		ShieldAlert,
		Inbox,
		Check
	} from 'lucide-svelte';
	import HudButton from '$lib/components/common/HudButton.svelte';
	import DiamondEmblem from '$lib/components/common/DiamondEmblem.svelte';
	import SpeedLinesBackground from '$lib/components/common/SpeedLinesBackground.svelte';

	let { data }: { data: any } = $props();

	let messages = $state([
		{
			id: 'msg_01',
			title: 'SEASON 04 CALIBRATION AIRDROP',
			sender: 'HIGH COMMAND // DISPATCH',
			date: 'TODAY 12:00',
			body: 'Welcome to Season 04: Transcendent Singularity. High Command has approved a tactical munitions grant for your battleframe armada. Equip your frames and prepare for competitive deployment.',
			category: 'system',
			isRead: false,
			isClaimed: false,
			reward: {
				type: 'nanite',
				amount: 500,
				label: '500 NANITES'
			}
		},
		{
			id: 'msg_02',
			title: 'RANK ADVANCEMENT BONUS: SOVEREIGN',
			sender: 'FLEET ADMIRALTY',
			date: 'YESTERDAY',
			body: 'Congratulations on reaching the Sovereign rank tier (3,000+ RR). Your neural synchronization metrics exceed 99% of registered sector pilots. Claim your rank reward bonus.',
			category: 'rewards',
			isRead: true,
			isClaimed: false,
			reward: {
				type: 'nanite',
				amount: 1000,
				label: '1,000 NANITES'
			}
		},
		{
			id: 'msg_03',
			title: 'PATCH NOTICE // V2.0.4 MECHA BALANCE',
			sender: 'SYS // BALANCING BOARD',
			date: '3 DAYS AGO',
			body: 'Submarine stealth duration adjusted to 2 turns. Destroyer railgun velocity increased by 15%. All pilots are advised to review updated combat doctrine guides.',
			category: 'system',
			isRead: true,
			isClaimed: true
		}
	]);

	let selectedId = $state<string>('msg_01');
	let filterCategory = $state<string>('all');

	const selectedMessage = $derived(
		messages.find((m) => m.id === selectedId) || messages[0]
	);

	const filteredMessages = $derived(
		messages.filter((m) => (filterCategory === 'all' ? true : m.category === filterCategory))
	);

	function handleSelectMessage(msg: any) {
		selectedId = msg.id;
		messages = messages.map((m) => (m.id === msg.id ? { ...m, isRead: true } : m));
	}

	function handleClaimSingle(msg: any) {
		if (msg.isClaimed || !msg.reward) return;
		messages = messages.map((m) =>
			m.id === msg.id ? { ...m, isClaimed: true, isRead: true } : m
		);
	}

	function handleClaimAll() {
		messages = messages.map((m) => ({ ...m, isClaimed: true, isRead: true }));
	}
</script>

<div
	class="relative w-full h-full min-h-[calc(100vh-68px)] flex flex-col select-none overflow-x-hidden p-3 sm:p-6 bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-200"
>
	<SpeedLinesBackground intensity="light" withParticles={true} />

	<!-- Screen Header & Batch Actions -->
	<div
		class="relative z-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5"
	>
		<div>
			<div class="flex items-center gap-2">
				<DiamondEmblem size="sm" variant="cyan" />
				<h2
					class="text-xl sm:text-2xl font-black font-display uppercase tracking-wider text-[#1A2332] dark:text-white"
				>
					HIGH COMMAND // COMMS & DISPATCH
				</h2>
			</div>
			<p
				class="text-xs font-tech font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mt-0.5"
			>
				TACTICAL DISPATCHES, SEASONAL AIRDROPS & COMBAT LOG NOTICES
			</p>
		</div>

		<!-- Claim All CTA -->
		<HudButton
			variant="cta"
			size="md"
			glow
			onclick={handleClaimAll}
		>
			{#snippet leftIcon()}
				<Gift class="w-4 h-4 text-[#4DD9FF]" />
			{/snippet}
			CLAIM ALL REWARDS
		</HudButton>
	</div>

	<!-- Main 2-Column Split: Message List + Reader -->
	<div class="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
		<!-- Left: Messages List -->
		<div class="lg:col-span-5 flex flex-col gap-3">
			<div
				class="flex items-center justify-between pb-2 border-b border-[#CBD5E1] dark:border-[#1E2B3E]"
			>
				<span
					class="font-display font-black text-sm uppercase italic text-[#1A2332] dark:text-white"
				>
					// INCOMING DISPATCHES ({filteredMessages.length})
				</span>
			</div>

			<div class="space-y-2.5 max-h-[600px] overflow-y-auto custom-scrollbar pr-1">
				{#each filteredMessages as msg (msg.id)}
					{@const isSelected = selectedId === msg.id}
					<div
						onclick={() => handleSelectMessage(msg)}
						class="
							p-4 bg-[#E8ECF0] dark:bg-[#0E1522] border-2 clip-diagonal-tr cursor-pointer transition-all flex flex-col justify-between gap-2 shadow-sm
							{isSelected
							? 'border-[#0284C7] dark:border-[#4DD9FF] bg-white dark:bg-[#131C2A] shadow-[0_0_15px_rgba(77,217,255,0.3)] scale-[1.01]'
							: 'border-[#CBD5E1] dark:border-[#1E2B3E] hover:border-slate-400'}
						"
						role="button"
						tabindex="0"
						onkeydown={(e) => e.key === 'Enter' && handleSelectMessage(msg)}
					>
						<div class="flex items-center justify-between">
							<div class="flex items-center gap-2">
								{#if !msg.isRead}
									<span
										class="w-2 h-2 rounded-full bg-[#0284C7] dark:bg-[#4DD9FF] shadow-[0_0_6px_#4DD9FF]"
									></span>
								{/if}
								<span
									class="text-[10px] font-tech font-bold text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-wider"
								>
									{msg.sender}
								</span>
							</div>
							<span class="text-[10px] font-tech text-slate-500 font-bold">
								{msg.date}
							</span>
						</div>

						<h4
							class="font-display font-black text-base uppercase italic text-[#1A2332] dark:text-white leading-tight"
						>
							{msg.title}
						</h4>

						<div class="flex items-center justify-between pt-1 text-xs font-tech">
							{#if msg.reward}
								<span class="text-[#F59E0B] font-bold">
									◈ {msg.reward.label} {msg.isClaimed ? '(CLAIMED)' : ''}
								</span>
							{:else}
								<span class="text-slate-500">SYSTEM NOTICE</span>
							{/if}

							<span class="text-[#0284C7] dark:text-[#4DD9FF] font-bold">READ ›</span>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<!-- Right: Full Message Reader -->
		<div class="lg:col-span-7 flex flex-col">
			{#if selectedMessage}
				<div
					class="p-6 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#CBD5E1] dark:border-[#1E2B3E] clip-diagonal-dual shadow-lg flex flex-col justify-between flex-1"
				>
					<div>
						<!-- Header Details -->
						<div
							class="border-b border-[#CBD5E1] dark:border-[#1E2B3E] pb-4 mb-4 flex items-start justify-between"
						>
							<div>
								<span
									class="text-[10px] font-tech font-extrabold text-[#0284C7] dark:text-[#4DD9FF] tracking-widest uppercase block mb-1"
								>
									// {selectedMessage.sender}
								</span>
								<h3
									class="text-2xl font-black font-display uppercase italic text-[#1A2332] dark:text-white"
								>
									{selectedMessage.title}
								</h3>
								<p class="text-xs font-tech text-slate-500 mt-1">
									TIMESTAMP: {selectedMessage.date} • SECTOR 07 AUTHENTICATED
								</p>
							</div>
						</div>

						<!-- Body -->
						<div class="py-2 text-sm font-tech text-slate-700 dark:text-slate-300 leading-relaxed space-y-4">
							<p>{selectedMessage.body}</p>
						</div>

						<!-- Reward Box -->
						{#if selectedMessage.reward}
							<div
								class="mt-6 p-4 bg-white dark:bg-[#131C2A] border-2 border-[#0284C7] dark:border-[#4DD9FF] clip-chamfer-sm flex items-center justify-between shadow-sm"
							>
								<div class="flex items-center gap-3">
									<div
										class="w-10 h-10 bg-[#131B27] border border-[#4DD9FF] rounded-lg flex items-center justify-center text-[#4DD9FF]"
									>
										<Gift class="w-5 h-5" />
									</div>
									<div>
										<span
											class="text-[10px] font-tech font-bold text-slate-500 uppercase block"
										>
											ATTACHED PROTOCOL GRANT
										</span>
										<span
											class="font-display font-black text-lg text-[#0284C7] dark:text-[#4DD9FF]"
										>
											◈ {selectedMessage.reward.label}
										</span>
									</div>
								</div>

								<HudButton
									variant="cta"
									size="md"
									glow
									disabled={selectedMessage.isClaimed}
									onclick={() => handleClaimSingle(selectedMessage)}
								>
									{selectedMessage.isClaimed ? 'CLAIMED ✓' : 'CLAIM GRANT'}
								</HudButton>
							</div>
						{/if}
					</div>

					<div
						class="mt-6 pt-3 border-t border-[#CBD5E1] dark:border-[#1E2B3E] flex items-center justify-between text-xs font-tech text-slate-500"
					>
						<span>END OF DISPATCH TRANSMISSION</span>
						<span>ID: {selectedMessage.id}</span>
					</div>
				</div>
			{/if}
		</div>
	</div>
</div>
