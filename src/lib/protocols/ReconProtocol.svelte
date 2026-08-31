<script lang="ts">
	import ProtocolCard from './ProtocolCard.svelte';

	const stats = [
		{ val: '+1', lbl: 'Vision' },
		{ val: 'ALL', lbl: 'Units' },
		{ val: '∞', lbl: 'Duration' },
		{ val: '★☆☆', lbl: 'Tier' }
	];

	const effects = [
		{
			label: 'Passive',
			value: 'Permanent buff active from the first turn'
		},
		{
			label: 'Effect',
			value: 'All allied units gain <span class="hi">+1 Vision</span> range for the entire match'
		}
	];
</script>

<ProtocolCard
	theme="t-cyan"
	protocolId="PROT-03"
	cardId="HNT-PROT-03"
	typePill="Intel"
	rarity={1}
	authDots={1}
	commanderName="Isolde"
	commanderTitle="Sensory Array Director"
	name="Recon Protocol"
	role="Intel / Vision"
	flavor="See everything. Be seen by none."
	{stats}
	{effects}
	intensityLabel="Low"
	intensityPct={30}
	footerLeft="Passive · Permanent"
	scopeBadge="Global"
>
	<!-- Icon slot -->
	{#snippet icon()}
		<svg viewBox="0 0 30 30" fill="none">
			<ellipse cx="15" cy="15" rx="11" ry="7" stroke="var(--c)" stroke-width="1.2" fill="none" />
			<circle cx="15" cy="15" r="4" fill="var(--c)" opacity="0.85" />
			<circle cx="15" cy="15" r="1.8" fill="#020912" />
			<line x1="15" y1="4" x2="15" y2="8" stroke="var(--c)" stroke-width="1.2" opacity="0.5" />
			<line x1="15" y1="22" x2="15" y2="26" stroke="var(--c)" stroke-width="1.2" opacity="0.5" />
			<line x1="4" y1="15" x2="8" y2="15" stroke="var(--c)" stroke-width="1.2" opacity="0.5" />
			<line x1="22" y1="15" x2="26" y2="15" stroke="var(--c)" stroke-width="1.2" opacity="0.5" />
			<circle
				cx="15"
				cy="15"
				r="8"
				stroke="var(--c)"
				stroke-width="0.5"
				fill="none"
				stroke-dasharray="3 2"
				opacity="0.3"
			/>
		</svg>
	{/snippet}

	<!-- Silhouette slot: Spy Plane -->
	{#snippet silhouette()}
		<svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
			<g fill="var(--c)">
				<path d="M60 4 L66 28 L62 54 L60 56 L58 54 L54 28 Z" />
				<path d="M62 22 L110 42 L106 46 L60 30 L14 46 L10 42 L58 22 Z" />
				<path d="M57 48 L48 58 L52 58 L60 50 L68 58 L72 58 L63 48 Z" />
				<ellipse cx="88" cy="36" rx="8" ry="3" transform="rotate(-15 88 36)" />
				<ellipse cx="32" cy="36" rx="8" ry="3" transform="rotate(15 32 36)" />
			</g>
		</svg>
	{/snippet}
</ProtocolCard>
