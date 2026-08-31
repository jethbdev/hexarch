<script lang="ts">
	import { enhance } from '$app/forms';
	import {
		LogIn,
		Shield,
		KeyRound,
		UserPlus,
		Terminal,
		Zap,
		Check,
		ChevronRight,
		Lock,
		Radio,
		Globe
	} from 'lucide-svelte';
	import HudButton from '$lib/components/common/HudButton.svelte';
	import DiamondEmblem from '$lib/components/common/DiamondEmblem.svelte';
	import SpeedLinesBackground from '$lib/components/common/SpeedLinesBackground.svelte';

	interface Props {
		data: { redirectParam: string | null };
		form?: any;
	}
	let { data, form }: Props = $props();

	let mode = $state<'signin' | 'signup' | 'guest'>('signin');
	let email = $state('');
	let callsign = $state('');
	let passcode = $state('');
	let isConnectingWallet = $state(false);
	let errorMsg = $state('');

	$effect(() => {
		if (form?.error) errorMsg = form.error;
	});

	function handleWalletConnect() {
		isConnectingWallet = true;
		setTimeout(() => {
			isConnectingWallet = false;
			window.location.href = data.redirectParam || '/client';
		}, 1200);
	}
</script>

<svelte:head>
	<title>HEXARCH // OPERATIVE AUTHENTICATION</title>
</svelte:head>

<div
	class="relative w-full h-full min-h-screen flex items-center justify-center select-none overflow-x-hidden p-3 sm:p-6 bg-[var(--app-bg)] text-[var(--text-primary)] transition-colors duration-200"
>
	<SpeedLinesBackground intensity="normal" withParticles={true} />

	<div class="relative z-20 w-full max-w-xl">
		<!-- Main Neural Uplink Card -->
		<div
			class="p-6 sm:p-8 bg-[#E8ECF0] dark:bg-[#0E1522] text-[#1A2332] dark:text-white border-2 border-[#4DD9FF] clip-diagonal-dual shadow-[0_20px_50px_rgba(13,20,31,0.3),0_0_30px_rgba(77,217,255,0.4)]"
		>
			<!-- Top Holographic Emblem Header -->
			<div class="flex flex-col items-center text-center mb-6">
				<div
					class="w-14 h-14 bg-[#131B27] border-2 border-[#4DD9FF] clip-chamfer-md flex items-center justify-center text-[#4DD9FF] shadow-[0_0_18px_rgba(77,217,255,0.5)] mb-3"
				>
					<Zap class="w-7 h-7 animate-pulse" />
				</div>

				<span
					class="text-[10px] font-tech font-extrabold text-[#0284C7] dark:text-[#4DD9FF] uppercase tracking-widest"
				>
					SECURE NEURAL SYNC // PROTOCOL 4.2
				</span>
				<h2
					class="text-2xl sm:text-3xl font-black font-display uppercase tracking-wider text-[#1A2332] dark:text-white mt-1"
				>
					OPERATIVE AUTHENTICATION
				</h2>
				<p
					class="text-xs font-tech text-slate-500 dark:text-slate-400 uppercase tracking-wide mt-0.5"
				>
					ESTABLISH DIRECT COMMAND LINK TO SECTOR-07 COMBAT MECHA NETWORK
				</p>
			</div>

			<!-- Mode Switcher Tabs -->
			<div
				class="flex items-center justify-center gap-1.5 p-1 bg-[#131B27] rounded-full border border-[#2B3B52] mb-6"
			>
				{#each [{ id: 'signin', label: 'COMMAND SIGN IN' }, { id: 'signup', label: 'NEW OPERATIVE' }, { id: 'guest', label: 'GUEST ACCESS' }] as tab}
					<button
						type="button"
						onclick={() => {
							mode = tab.id as any;
							errorMsg = '';
						}}
						class="px-3.5 py-1 rounded-full text-[11px] font-bold font-display uppercase tracking-wider transition-all cursor-pointer {mode ===
						tab.id
							? 'bg-[#1A2332] text-[#4DD9FF] border border-[#4DD9FF] shadow-[0_0_10px_rgba(77,217,255,0.4)]'
							: 'text-slate-400 hover:text-white'}"
					>
						{tab.label}
					</button>
				{/each}
			</div>

			<!-- Error Alert -->
			{#if errorMsg}
				<div
					class="p-3 mb-4 bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 border border-red-300 dark:border-red-800 text-xs font-tech font-bold rounded"
				>
					{errorMsg}
				</div>
			{/if}

			<!-- Form -->
			{#if mode === 'guest'}
				<div class="flex flex-col gap-4 text-center">
					<p class="text-xs font-tech text-slate-600 dark:text-slate-300">
						Guest mode launches a temporary sandbox profile. Statistics and battleframe requisition
						will not persist across browser sessions.
					</p>

					<HudButton
						variant="cta"
						size="lg"
						glow
						onclick={() => (window.location.href = data.redirectParam || '/client')}
						class="w-full text-base font-black py-3.5"
					>
						{#snippet leftIcon()}
							<LogIn class="w-5 h-5 text-[#4DD9FF]" />
						{/snippet}
						ENTER AS SIMULATION GUEST
					</HudButton>
				</div>
			{:else}
				<form
					method="POST"
					action="?/{mode}"
					use:enhance
					class="flex flex-col gap-4"
				>
					<input type="hidden" name="redirect" value={data.redirectParam || ''} />

					{#if mode === 'signup'}
						<div>
							<label
								for="callsign"
								class="text-[10px] font-tech font-extrabold text-slate-600 dark:text-slate-400 uppercase block mb-1"
							>
								OPERATIVE CALLSIGN
							</label>
							<input
								id="callsign"
								type="text"
								name="callsign"
								bind:value={callsign}
								placeholder="ENTER CALLSIGN (e.g. KIRIN_07)..."
								required
								class="w-full py-2.5 px-3 text-xs font-tech font-bold uppercase tracking-wider bg-white dark:bg-[#131C2A] text-[#1A2332] dark:text-white border-2 border-[#CBD5E1] dark:border-[#26374F] focus:border-[#4DD9FF] focus:outline-none clip-chamfer-sm shadow-inner"
							/>
						</div>
					{/if}

					<div>
						<label
							for="email"
							class="text-[10px] font-tech font-extrabold text-slate-600 dark:text-slate-400 uppercase block mb-1"
						>
							COMMUNICATION EMAIL / PILOT ID
						</label>
						<input
							id="email"
							type="email"
							name="email"
							bind:value={email}
							placeholder="PILOT@SECTOR07.IO..."
							required
							class="w-full py-2.5 px-3 text-xs font-tech font-bold uppercase tracking-wider bg-white dark:bg-[#131C2A] text-[#1A2332] dark:text-white border-2 border-[#CBD5E1] dark:border-[#26374F] focus:border-[#4DD9FF] focus:outline-none clip-chamfer-sm shadow-inner"
						/>
					</div>

					<div>
						<label
							for="password"
							class="text-[10px] font-tech font-extrabold text-slate-600 dark:text-slate-400 uppercase block mb-1"
						>
							SECURITY CYPHER PASSKEY
						</label>
						<input
							id="password"
							type="password"
							name="password"
							bind:value={passcode}
							placeholder="ENTER CYPHER..."
							required
							class="w-full py-2.5 px-3 text-xs font-tech font-bold uppercase tracking-wider bg-white dark:bg-[#131C2A] text-[#1A2332] dark:text-white border-2 border-[#CBD5E1] dark:border-[#26374F] focus:border-[#4DD9FF] focus:outline-none clip-chamfer-sm shadow-inner"
						/>
					</div>

					<!-- Primary Action Button -->
					<HudButton
						variant="cta"
						size="lg"
						glow
						type="submit"
						class="w-full mt-2 text-base font-black py-3.5"
					>
						{#snippet leftIcon()}
							<LogIn class="w-5 h-5 text-[#4DD9FF]" />
						{/snippet}
						{mode === 'signin' ? 'INITIALIZE NEURAL LINK' : 'ENROLL NEW OPERATIVE'}
					</HudButton>

					<!-- Web3 / Hardware Key Alternative -->
					<div class="relative flex py-1 items-center">
						<div class="flex-grow border-t border-slate-300 dark:border-slate-700"></div>
						<span
							class="flex-shrink mx-3 text-[10px] font-tech font-bold text-slate-400 uppercase"
						>
							OR CONNECT HARDWARE WALLET
						</span>
						<div class="flex-grow border-t border-slate-300 dark:border-slate-700"></div>
					</div>

					<button
						type="button"
						onclick={handleWalletConnect}
						disabled={isConnectingWallet}
						class="w-full py-2.5 px-4 bg-[#131B27] hover:bg-[#1A2332] text-white border-2 border-[#2B3B52] hover:border-[#4DD9FF] clip-chamfer-sm text-xs font-display font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all duration-150"
					>
						<KeyRound class="w-4 h-4 text-[#4DD9FF]" />
						<span
							>{isConnectingWallet
								? 'SYNCHRONIZING WALLET...'
								: 'CONNECT WEB3 NEURAL WALLET'}</span
						>
					</button>
				</form>
			{/if}

			<!-- Security Terminal Status Tag -->
			<div
				class="mt-5 pt-3 border-t border-[#1A2332]/10 dark:border-white/10 flex items-center justify-between text-[10px] font-tech text-slate-500"
			>
				<span class="flex items-center gap-1">
					<span class="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
					SECTOR-07 ONLINE • 24MS LATENCY
				</span>
				<span>ENCRYPTION // AES-GCM 256</span>
			</div>
		</div>
	</div>
</div>
