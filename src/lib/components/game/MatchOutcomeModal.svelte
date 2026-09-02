<script lang="ts">
	import { goto } from '$app/navigation';
	import { Trophy, AlertTriangle, Shield, Sparkles, ChevronRight } from 'lucide-svelte';
	import HudButton from '$lib/components/common/HudButton.svelte';

	interface Props {
		winnerId: number | null;
		reason?: string;
		onReturn?: () => void;
	}

	let { winnerId, reason = 'All enemy battleframes eliminated', onReturn }: Props = $props();

	const isVictory = $derived(winnerId === 0);

	function handleReturn() {
		if (onReturn) {
			onReturn();
		} else {
			goto('/client');
		}
	}
</script>

<div class="modal-backdrop" role="dialog" aria-modal="true">
	<div class="modal-card" class:defeat-card={!isVictory}>
		<!-- Icon Header -->
		<div class="outcome-icon-box" class:defeat-icon={!isVictory}>
			{#if isVictory}
				<Trophy class="w-8 h-8 text-white" />
			{:else}
				<AlertTriangle class="w-8 h-8 text-white" />
			{/if}
		</div>

		<!-- Title & Subtitle -->
		<h2 class="outcome-title" class:defeat-title={!isVictory}>
			{isVictory ? 'TACTICAL VICTORY' : 'MISSION FAILED'}
		</h2>
		<p class="outcome-sub">
			{isVictory ? 'HOSTILE CORPS OBLITERATED // SECTOR LIBERATED' : 'SQUAD DECOMMISSIONED // FALL BACK'}
		</p>
		<p class="outcome-reason">{reason}</p>

		<!-- Rewards Summary Card -->
		<div class="reward-box">
			<div class="reward-col">
				<span class="rw-label">TACTICAL REWARD</span>
				<span class="rw-val">{isVictory ? '+32 RR & 250 NANITES' : '+8 RR PARTICIPATION'}</span>
			</div>
			<div class="reward-col text-right">
				<span class="rw-label">BATTLE HONOR</span>
				<span class="rw-val" class:honor-victory={isVictory}>
					{isVictory ? 'MVP VALOR' : 'HONORABLE RETREAT'}
				</span>
			</div>
		</div>

		<!-- Action CTA -->
		<HudButton
			variant="cta"
			size="lg"
			glow
			skew
			class="w-full justify-center"
			onclick={handleReturn}
		>
			<span class="font-display font-black tracking-wider">RETURN TO HQ LOBBY</span>
			{#snippet rightIcon()}
				<ChevronRight class="w-4 h-4 text-[#4dd9ff]" />
			{/snippet}
		</HudButton>
	</div>
</div>

<style>
	.modal-backdrop {
		position: fixed;
		inset: 0;
		z-index: 100;
		background: rgba(4, 8, 15, 0.85);
		backdrop-filter: blur(12px);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 16px;
		animation: fadeIn 0.25s ease-out;
	}

	@keyframes fadeIn {
		from { opacity: 0; }
		to { opacity: 1; }
	}

	.modal-card {
		width: 100%;
		max-width: 440px;
		background: #0e1522;
		border: 2px solid #38bdf8;
		clip-path: polygon(18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 18px);
		box-shadow: 0 0 50px rgba(56, 189, 248, 0.45);
		padding: 28px;
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		animation: scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.defeat-card {
		border-color: #ef4444;
		box-shadow: 0 0 50px rgba(239, 68, 68, 0.45);
	}

	@keyframes scaleUp {
		from { transform: scale(0.9) translateY(20px); }
		to { transform: scale(1) translateY(0); }
	}

	.outcome-icon-box {
		width: 60px;
		height: 60px;
		border-radius: 50%;
		background: #10b981;
		box-shadow: 0 0 24px rgba(16, 185, 129, 0.7);
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 14px;
	}

	.defeat-icon {
		background: #ef4444;
		box-shadow: 0 0 24px rgba(239, 68, 68, 0.7);
	}

	.outcome-title {
		font-family: 'Chakra Petch', sans-serif;
		font-size: 26px;
		font-weight: 900;
		color: #ffffff;
		letter-spacing: 0.08em;
	}

	.defeat-title {
		color: #ef4444;
	}

	.outcome-sub {
		font-family: 'Rajdhani', sans-serif;
		font-size: 11px;
		font-weight: 800;
		color: #38bdf8;
		letter-spacing: 0.1em;
		margin-top: 4px;
	}

	.outcome-reason {
		font-family: 'Rajdhani', sans-serif;
		font-size: 12px;
		color: #94a3b8;
		margin-top: 6px;
	}

	.reward-box {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		background: #131c2a;
		border: 1px solid #1e2b3e;
		clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
		padding: 12px 16px;
		margin: 20px 0;
	}

	.rw-label {
		display: block;
		font-family: 'Rajdhani', sans-serif;
		font-size: 10px;
		font-weight: 700;
		color: #64748b;
		letter-spacing: 0.06em;
	}

	.rw-val {
		display: block;
		font-family: 'Chakra Petch', monospace;
		font-size: 14px;
		font-weight: 900;
		color: #38bdf8;
	}

	.honor-victory {
		color: #10b981;
	}
</style>
