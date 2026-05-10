<script lang="ts">
	import { getContext } from 'svelte';
	import AdminPageHeader from '$lib/components/admin/AdminPageHeader.svelte';
	import AdminPanel from '$lib/components/admin/AdminPanel.svelte';
	import AdminModal from '$lib/components/admin/AdminModal.svelte';
	import { Button, Badge, StatusDot } from '$lib/components/primitives';

	const showNotif = getContext<(msg: string, type?: 'success' | 'error') => void>('showNotif');

	// ── DATA ──────────────────────────────────────────
	const AI_MODELS = [
		{ id: 'claude-sonnet-4-20250514', label: 'Claude Sonnet 4' },
		{ id: 'claude-opus-4-20250514', label: 'Claude Opus 4' },
		{ id: 'claude-haiku-4-5-20251001', label: 'Claude Haiku 4.5' }
	];

	const PLAYSTYLE_PRESETS: Record<
		string,
		{
			aggression: number;
			creativity: number;
			patience: number;
			riskTolerance: number;
			adaptability: number;
			personality: string;
		}
	> = {
		aggressive: {
			aggression: 90,
			creativity: 55,
			patience: 20,
			riskTolerance: 85,
			adaptability: 60,
			personality:
				'You are a relentless naval commander who believes offense is the best defense. Always seek to close the distance and destroy enemy units before they can regroup.'
		},
		defensive: {
			aggression: 15,
			creativity: 30,
			patience: 95,
			riskTolerance: 20,
			adaptability: 40,
			personality:
				'You are a fortress commander. Hold key hexes, maximize defensive bonuses, and punish overextension. Let the enemy come to you.'
		},
		balanced: {
			aggression: 55,
			creativity: 65,
			patience: 60,
			riskTolerance: 55,
			adaptability: 90,
			personality:
				'You are an adaptable commander. Read the board each turn and shift between aggression and defense as needed.'
		},
		flanker: {
			aggression: 30,
			creativity: 90,
			patience: 85,
			riskTolerance: 40,
			adaptability: 95,
			personality:
				'You are a patient, calculating commander who believes in information asymmetry. Use submarines and indirect fire. Never commit until the enemy is overextended.'
		},
		economic: {
			aggression: 40,
			creativity: 50,
			patience: 80,
			riskTolerance: 30,
			adaptability: 70,
			personality:
				'You are a resource commander. Accumulate credits, build superior forces, then overwhelm with quantity. Avoid costly engagements early.'
		}
	};

	const PLAYSTYLE_DESC: Record<string, string> = {
		aggressive: 'Prioritizes attacking, takes risks, pushes objectives hard',
		defensive: 'Turtles, waits for mistakes, protects assets',
		balanced: 'Adapts to the board state, versatile',
		flanker: 'Avoids direct confrontation, encircles and harasses',
		economic: 'Hoards credits, overwhelms late-game'
	};

	const PLAYSTYLE_LABELS: Record<string, string> = {
		aggressive: 'Aggressive',
		defensive: 'Defensive',
		balanced: 'Balanced',
		flanker: 'Flanker',
		economic: 'Economic'
	};

	interface AIPlayer {
		id: string;
		name: string;
		emoji: string;
		model: string;
		playstyle: string;
		personality: string;
		temp: number;
		maxTokens: number;
		traits: {
			aggression: number;
			creativity: number;
			patience: number;
			riskTolerance: number;
			adaptability: number;
		};
		rank: string;
		rr: number;
		matchesPlayed: number;
		wins: number;
		status: string;
		enabled: boolean;
	}

	let aiPlayers = $state<AIPlayer[]>([
		{
			id: 'AIP-001',
			name: 'IRON MERIDIAN',
			emoji: '⚙',
			model: 'claude-sonnet-4-20250514',
			playstyle: 'aggressive',
			personality:
				'You are a relentless naval commander who believes offense is the best defense. Always seek to close the distance and destroy enemy units before they can regroup.',
			temp: 0.6,
			maxTokens: 512,
			traits: { aggression: 90, creativity: 55, patience: 20, riskTolerance: 85, adaptability: 60 },
			rank: 'Admiral',
			rr: 1940,
			matchesPlayed: 284,
			wins: 162,
			status: 'in-match',
			enabled: true
		},
		{
			id: 'AIP-002',
			name: 'VOID SPECTER',
			emoji: '👁',
			model: 'claude-opus-4-20250514',
			playstyle: 'flanker',
			personality:
				'You are a patient, calculating commander who believes in information asymmetry. Use submarines and indirect fire. Never commit until the enemy is overextended.',
			temp: 0.8,
			maxTokens: 1024,
			traits: { aggression: 30, creativity: 90, patience: 85, riskTolerance: 40, adaptability: 95 },
			rank: 'Fleet Admiral',
			rr: 2280,
			matchesPlayed: 201,
			wins: 141,
			status: 'idle',
			enabled: true
		},
		{
			id: 'AIP-003',
			name: 'CORAL BASTION',
			emoji: '🛡',
			model: 'claude-haiku-4-5-20251001',
			playstyle: 'defensive',
			personality:
				'You are a fortress commander. Hold key hexes, maximize defensive bonuses, and punish overextension. Let the enemy come to you.',
			temp: 0.4,
			maxTokens: 256,
			traits: { aggression: 15, creativity: 30, patience: 95, riskTolerance: 20, adaptability: 40 },
			rank: 'Commodore',
			rr: 1580,
			matchesPlayed: 448,
			wins: 230,
			status: 'idle',
			enabled: true
		},
		{
			id: 'AIP-004',
			name: 'TIDE BREAKER',
			emoji: '🌊',
			model: 'claude-sonnet-4-20250514',
			playstyle: 'balanced',
			personality:
				'You are an adaptable commander. Read the board each turn and shift between aggression and defense as needed. Mid-range units are your specialty.',
			temp: 0.7,
			maxTokens: 512,
			traits: { aggression: 55, creativity: 65, patience: 60, riskTolerance: 55, adaptability: 90 },
			rank: 'Captain',
			rr: 1380,
			matchesPlayed: 122,
			wins: 68,
			status: 'idle',
			enabled: false
		}
	]);

	// ── GLOBAL CONFIG STATE ────────────────────────────
	let globalApiKey = $state('');
	let globalApiKeyVisible = $state(false);
	let globalModel = $state('claude-sonnet-4-20250514');
	let globalTemp = $state(0.7);
	let globalMaxTokens = $state('512');
	let globalThinkTime = $state('5');

	const apiKeyStatus = $derived(
		!globalApiKey
			? { text: 'NO KEY SET', variant: 'dim' as const }
			: globalApiKey.startsWith('sk-ant-')
				? { text: 'KEY SET', variant: 'green' as const }
				: { text: 'INVALID FORMAT', variant: 'red' as const }
	);

	function saveGlobalConfig() {
		showNotif('Global LLM config saved');
	}

	// ── MODAL STATE ─────────────────────────────────────
	let showModal = $state(false);
	let editingAiId = $state<string | null>(null);

	let modalName = $state('');
	let modalEmoji = $state('🤖');
	let modalModel = $state('claude-sonnet-4-20250514');
	let modalPlaystyle = $state('balanced');
	let modalPersonality = $state('');
	let modalTemp = $state(0.7);
	let modalMaxTokens = $state(512);
	let modalTraits = $state({
		aggression: 50,
		creativity: 50,
		patience: 50,
		riskTolerance: 50,
		adaptability: 50
	});

	function openModal(mode: 'new' | 'edit', id?: string) {
		if (mode === 'edit' && id) {
			const ai = aiPlayers.find((a) => a.id === id);
			if (!ai) return;
			editingAiId = id;
			modalName = ai.name;
			modalEmoji = ai.emoji;
			modalModel = ai.model;
			modalPlaystyle = ai.playstyle;
			modalPersonality = ai.personality;
			modalTemp = ai.temp;
			modalMaxTokens = ai.maxTokens;
			modalTraits = { ...ai.traits };
		} else {
			editingAiId = null;
			modalName = '';
			modalEmoji = '🤖';
			modalModel = 'claude-sonnet-4-20250514';
			modalPlaystyle = 'balanced';
			modalPersonality =
				'You are a naval commander playing Hex Naval Tactics. Analyze the game state and make the optimal move.';
			modalTemp = 0.7;
			modalMaxTokens = 512;
			modalTraits = {
				aggression: 50,
				creativity: 50,
				patience: 50,
				riskTolerance: 50,
				adaptability: 50
			};
		}
		showModal = true;
	}

	function applyPlaystylePreset(playstyle: string) {
		const preset = PLAYSTYLE_PRESETS[playstyle];
		if (!preset) return;
		modalPersonality = preset.personality;
		modalTraits = {
			aggression: preset.aggression,
			creativity: preset.creativity,
			patience: preset.patience,
			riskTolerance: preset.riskTolerance,
			adaptability: preset.adaptability
		};
	}

	function saveModal() {
		if (editingAiId) {
			const ai = aiPlayers.find((a) => a.id === editingAiId);
			if (ai) {
				ai.name = modalName || ai.name;
				ai.emoji = modalEmoji || ai.emoji;
				ai.model = modalModel;
				ai.playstyle = modalPlaystyle;
				ai.personality = modalPersonality;
				ai.temp = modalTemp;
				ai.maxTokens = modalMaxTokens;
				ai.traits = { ...modalTraits };
				showNotif(`${ai.name} updated`);
			}
		} else {
			const newId = 'AIP-' + String(aiPlayers.length + 1).padStart(3, '0');
			aiPlayers.push({
				id: newId,
				name: modalName || 'NEW AI',
				emoji: modalEmoji || '🤖',
				model: modalModel,
				playstyle: modalPlaystyle,
				personality: modalPersonality,
				temp: modalTemp,
				maxTokens: modalMaxTokens,
				traits: { ...modalTraits },
				rank: 'Ensign',
				rr: 0,
				matchesPlayed: 0,
				wins: 0,
				status: 'idle',
				enabled: true
			});
			showNotif(`${modalName || 'NEW AI'} created`);
		}
		showModal = false;
	}

	function toggleAiEnabled(id: string) {
		const ai = aiPlayers.find((a) => a.id === id);
		if (ai) {
			ai.enabled = !ai.enabled;
			showNotif(ai.enabled ? `${ai.name} enabled` : `${ai.name} disabled`);
		}
	}

	// ── TRAIT HELPERS ───────────────────────────────────
	function traitBarColor(key: string, val: number): string {
		if (key === 'aggression') {
			if (val > 75) return 'var(--red)';
			if (val > 50) return 'var(--gold)';
			return 'var(--primary)';
		}
		const colorMap: Record<string, string> = {
			creativity: 'var(--purple)',
			patience: 'var(--cyan)',
			riskTolerance: 'var(--orange)',
			adaptability: 'var(--green)'
		};
		return colorMap[key] || 'var(--primary)';
	}

	function traitLabel(key: string): string {
		const labels: Record<string, string> = {
			aggression: 'AGGRESSION',
			creativity: 'CREATIVITY',
			patience: 'PATIENCE',
			riskTolerance: 'RISK TOL.',
			adaptability: 'ADAPTABILITY'
		};
		return labels[key] || key;
	}

	// ── LIVE TEST STATE ─────────────────────────────────
	let selectedAiId = $state('AIP-001');
	let gameStateText = $state(
		JSON.stringify(
			{
				turn: 4,
				board_size: '9x9',
				my_units: [
					{ type: 'Destroyer', pos: 'E5', hp: 3, ap: 2 },
					{ type: 'Frigate', pos: 'C3', hp: 2, ap: 1 }
				],
				enemy_units: [
					{ type: 'Cruiser', pos: 'G7', hp: 4, ap: 3, visible: true },
					{ type: 'Submarine', pos: '??', hp: '?', visible: false }
				],
				objectives: ['Control hex F6'],
				credits_remaining: 2,
				weather: 'Storm (-1 range all units)'
			},
			null,
			2
		)
	);
	let testOutput = $state('');
	let testMeta = $state('');
	let testRunning = $state(false);

	function loadSampleState() {
		gameStateText = JSON.stringify(
			{
				turn: 8,
				board_size: '9x9',
				my_units: [
					{ type: 'Battleship', pos: 'D4', hp: 5, ap: 3, range: 3 },
					{ type: 'Submarine', pos: 'B7', hp: 2, ap: 2, range: 2, stealthed: true },
					{ type: 'Frigate', pos: 'F6', hp: 1, ap: 1, range: 1 }
				],
				enemy_units: [
					{ type: 'Carrier', pos: 'H5', hp: 6, ap: 1, range: 1, visible: true },
					{ type: 'Cruiser', pos: 'G4', hp: 3, ap: 3, range: 2, visible: true },
					{ type: 'Destroyer', pos: '??', visible: false }
				],
				objectives: ['Control F5 (currently neutral)', 'Destroy enemy Carrier'],
				credits_remaining: 3,
				weather: 'Clear',
				my_rr_at_stake: '+22 / -18'
			},
			null,
			2
		);
	}

	async function runAITest() {
		const apiKey = globalApiKey.trim();
		if (!apiKey.startsWith('sk-ant-')) {
			testOutput = `<span style="color:var(--red);">✕ No valid API key set. Enter your Anthropic API key in the Global Configuration section above.</span>`;
			return;
		}

		const ai = aiPlayers.find((a) => a.id === selectedAiId);
		if (!ai) {
			testOutput = '<span style="color:var(--red);">No AI player selected.</span>';
			return;
		}

		let gameState: unknown;
		try {
			gameState = JSON.parse(gameStateText);
		} catch (e: unknown) {
			const msg = e instanceof Error ? e.message : String(e);
			testOutput = `<span style="color:var(--red);">✕ Invalid JSON in game state: ${msg}</span>`;
			return;
		}

		testRunning = true;
		testOutput = `<span style="color:var(--purple);"><span class="thinking-dot">◆</span><span class="thinking-dot">◆</span><span class="thinking-dot">◆</span> ${ai.emoji} ${ai.name} is thinking…</span>`;
		testMeta = '';

		const systemPrompt = `${ai.personality}

You are playing Hex Naval Tactics, a turn-based hex-grid naval strategy game.

PLAYSTYLE: ${PLAYSTYLE_LABELS[ai.playstyle] || ai.playstyle} — ${PLAYSTYLE_DESC[ai.playstyle] || ''}

TRAIT PROFILE (0-100):
- Aggression: ${ai.traits.aggression}
- Creativity: ${ai.traits.creativity}
- Patience: ${ai.traits.patience}
- Risk Tolerance: ${ai.traits.riskTolerance}
- Adaptability: ${ai.traits.adaptability}

Given the JSON game state, decide your next move. Respond in this exact JSON format:
{
  "reasoning": "1-2 sentence internal reasoning",
  "action": "MOVE | ATTACK | ABILITY | END_TURN",
  "unit": "unit type + current position",
  "target": "destination hex or enemy unit",
  "confidence": 0-100,
  "secondary_plan": "brief fallback if primary fails",
  "taunts": "optional in-character message to opponent (max 15 words)"
}`;

		const t0 = Date.now();
		try {
			const resp = await fetch('https://api.anthropic.com/v1/messages', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'x-api-key': apiKey,
					'anthropic-version': '2023-06-01'
				},
				body: JSON.stringify({
					model: ai.model,
					max_tokens: ai.maxTokens,
					temperature: ai.temp,
					system: systemPrompt,
					messages: [
						{
							role: 'user',
							content: `Current game state:\n\`\`\`json\n${JSON.stringify(gameState, null, 2)}\n\`\`\`\n\nWhat is your move?`
						}
					]
				})
			});
			const data = await resp.json();
			const elapsed = ((Date.now() - t0) / 1000).toFixed(2);

			if (data.error) {
				testOutput = `<span style="color:var(--red);">✕ API Error: ${data.error.message || JSON.stringify(data.error)}</span>`;
				testRunning = false;
				return;
			}

			const raw = data.content
				?.filter((b: { type: string }) => b.type === 'text')
				.map((b: { text: string }) => b.text)
				.join('');

			let parsed: Record<string, unknown> | null = null;
			try {
				const match = raw.match(/\{[\s\S]*\}/);
				if (match) parsed = JSON.parse(match[0]);
			} catch {
				/* use raw */
			}

			if (parsed) {
				const p = parsed as Record<string, unknown>;
				const confidence = Number(p.confidence) || 0;
				const confColor =
					confidence >= 70 ? 'var(--green)' : confidence >= 40 ? 'var(--gold)' : 'var(--red)';
				const action = String(p.action || '');
				const actionColor =
					(
						{
							MOVE: 'var(--primary)',
							ATTACK: 'var(--red)',
							ABILITY: 'var(--purple)',
							END_TURN: 'var(--text-muted)'
						} as Record<string, string>
					)[action] || 'var(--text)';

				testOutput = `
<div class="test-reasoning">
  <div class="test-reasoning-label">💭 REASONING</div>
  <div class="test-reasoning-text">${p.reasoning || ''}</div>
</div>
<div class="test-grid">
  <div class="test-grid-cell">
    <div class="test-cell-label">ACTION</div>
    <div class="test-cell-value" style="color:${actionColor};">${action}</div>
  </div>
  <div class="test-grid-cell">
    <div class="test-cell-label">CONFIDENCE</div>
    <div class="test-cell-value" style="color:${confColor};">${confidence}%</div>
  </div>
  <div class="test-grid-cell">
    <div class="test-cell-label">UNIT</div>
    <div class="test-cell-value">${p.unit || ''}</div>
  </div>
  <div class="test-grid-cell">
    <div class="test-cell-label">TARGET</div>
    <div class="test-cell-value">${p.target || ''}</div>
  </div>
</div>
${p.secondary_plan ? `<div class="test-section"><div class="test-cell-label">FALLBACK PLAN</div><div style="color:var(--text-muted);">${p.secondary_plan}</div></div>` : ''}
${p.taunts ? `<div class="test-taunt">"${p.taunts}"</div>` : ''}`;
			} else {
				testOutput = `<pre class="test-raw">${raw || 'No response'}</pre>`;
			}

			const modelLabel = AI_MODELS.find((m) => m.id === ai.model)?.label || ai.model;
			testMeta = `<span>⏱ ${elapsed}s</span> <span>·</span> <span style="color:var(--purple);">${modelLabel}</span> <span>·</span> <span>IN ${data.usage?.input_tokens || '?'}T</span> <span>·</span> <span>OUT ${data.usage?.output_tokens || '?'}T</span>`;
		} catch (err: unknown) {
			const msg = err instanceof Error ? err.message : String(err);
			testOutput = `<span style="color:var(--red);">✕ Network error: ${msg}</span>`;
		}

		testRunning = false;
	}
</script>

<svelte:head>
	<title>AI Players — HNT Admin</title>
</svelte:head>

<AdminPageHeader
	eyebrow="LLM Opponents"
	title="AI Players"
	sub="Configure LLM-powered opponents · Real decision-making, not scripted bots"
>
	<Button variant="ghost" size="sm" onclick={() => openModal('new')}>+ CREATE AI PLAYER</Button>
</AdminPageHeader>

<!-- ═══ GLOBAL LLM CONFIG ═══════════════════════════════ -->
<AdminPanel
	accent="purple"
	title="Global LLM Configuration"
	sub="Shared API settings applied to all AI players unless overridden"
>
	{#snippet headerExtra()}
		<div style="display:flex;gap:8px;align-items:center;">
			<Badge variant={apiKeyStatus.variant}>{apiKeyStatus.text}</Badge>
			<Button variant="primary" size="sm" onclick={saveGlobalConfig}>SAVE CONFIG</Button>
		</div>
	{/snippet}

	<div class="grid-3">
		<div class="field" style="grid-column: span 2;">
			<label class="field-label">Anthropic API Key</label>
			<div style="position:relative;">
				<input
					class="finput"
					type={globalApiKeyVisible ? 'text' : 'password'}
					placeholder="sk-ant-api03-..."
					bind:value={globalApiKey}
					style="padding-right:80px;"
				/>
				<button class="key-toggle" onclick={() => (globalApiKeyVisible = !globalApiKeyVisible)}>
					{globalApiKeyVisible ? 'HIDE' : 'SHOW'}
				</button>
			</div>
		</div>
		<div class="field">
			<label class="field-label">Default Model</label>
			<select class="fselect" bind:value={globalModel}>
				<option value="claude-sonnet-4-20250514">Claude Sonnet 4 (Recommended)</option>
				<option value="claude-opus-4-20250514">Claude Opus 4 (Strongest)</option>
				<option value="claude-haiku-4-5-20251001">Claude Haiku 4.5 (Fastest)</option>
			</select>
		</div>
	</div>
	<div class="grid-3">
		<div class="field">
			<label class="field-label"
				>Temperature <span style="color:var(--purple);">{globalTemp.toFixed(2)}</span></label
			>
			<input type="range" class="rng-inp" min="0" max="1" step="0.05" bind:value={globalTemp} />
			<div class="range-labels">
				<span>DETERMINISTIC</span><span>CREATIVE</span>
			</div>
		</div>
		<div class="field">
			<label class="field-label">Max Tokens per Move</label>
			<select class="fselect" bind:value={globalMaxTokens}>
				<option value="256">256 — Fast</option>
				<option value="512">512 — Balanced</option>
				<option value="1024">1024 — Verbose</option>
			</select>
		</div>
		<div class="field">
			<label class="field-label">Think-time Limit</label>
			<select class="fselect" bind:value={globalThinkTime}>
				<option value="2">2 seconds</option>
				<option value="5">5 seconds</option>
				<option value="10">10 seconds</option>
				<option value="unlimited">Unlimited</option>
			</select>
		</div>
	</div>
	<div class="info-box">
		🤖 Each AI player receives a <span style="color:var(--purple);">system prompt</span> describing the
		game state in JSON, then outputs a structured move decision. Temperature and personality together
		shape how predictable or creative the AI plays. Opus 4 is the strongest but slowest; Haiku 4.5 is
		ideal for fill-queue use.
	</div>
</AdminPanel>

<!-- ═══ AI PLAYER CARDS ══════════════════════════════════ -->
<div class="section-label">Configured AI Players</div>
<div class="ai-grid">
	{#each aiPlayers as ai (ai.id)}
		<div class="ai-card" style:opacity={ai.enabled ? '1' : '0.5'}>
			<div class="ai-card-header">
				<div class="ai-avatar">{ai.emoji}</div>
				<div style="flex:1;">
					<div style="display:flex;align-items:center;gap:6px;">
						<div class="ai-name">{ai.name}</div>
						{#if !ai.enabled}
							<Badge variant="dim">DISABLED</Badge>
						{/if}
					</div>
					<div class="ai-model-tag">
						{AI_MODELS.find((m) => m.id === ai.model)?.label || ai.model}
					</div>
				</div>
				<div style="display:flex;gap:5px;align-items:center;">
					<Button variant="ghost" size="sm" onclick={() => openModal('edit', ai.id)}>EDIT</Button>
					<button
						class="tog-sw"
						class:on={ai.enabled}
						onclick={() => toggleAiEnabled(ai.id)}
						style="--knob-color:var(--purple);"
					>
						<div class="tog-knob"></div>
					</button>
				</div>
			</div>
			<div class="ai-card-body">
				<div class="ai-tags">
					<Badge variant="purple">{PLAYSTYLE_LABELS[ai.playstyle] || ai.playstyle}</Badge>
					<Badge variant="dim">TEMP {ai.temp.toFixed(1)}</Badge>
					<Badge variant="dim">{ai.maxTokens}T MAX</Badge>
				</div>
				{#each Object.entries(ai.traits) as [key, val] (key)}
					<div class="ai-trait-row">
						<div class="ai-trait-label">{traitLabel(key)}</div>
						<div class="ai-trait-bar">
							<div
								class="ai-trait-fill"
								style:width={val + '%'}
								style:background={traitBarColor(key, val)}
								style:opacity="0.7"
							></div>
						</div>
						<div class="ai-trait-val">{val}</div>
					</div>
				{/each}
				<div class="ai-stats">
					<div>
						<div class="ai-stat-val">{ai.wins}/{ai.matchesPlayed}</div>
						<div class="ai-stat-label">W/MATCHES</div>
					</div>
					<div>
						<div class="ai-stat-val" style="color:var(--gold);">
							{Math.round((ai.wins / ai.matchesPlayed) * 100)}%
						</div>
						<div class="ai-stat-label">WIN RATE</div>
					</div>
					<div>
						<div class="ai-stat-val" style="color:var(--purple);">{ai.rr}</div>
						<div class="ai-stat-label">RR</div>
					</div>
				</div>
			</div>
			<div class="ai-card-footer">
				{#if ai.status === 'in-match'}
					<StatusDot status="busy" pulse />
				{:else if ai.enabled}
					<StatusDot status="offline" />
				{:else}
					<StatusDot status="offline" />
				{/if}
				<div class="ai-status-text">
					{ai.status === 'in-match'
						? 'IN MATCH'
						: ai.enabled
							? 'IDLE — READY TO QUEUE'
							: 'DISABLED'}
				</div>
				<button class="btn-test" onclick={() => (selectedAiId = ai.id)}>TEST ▶</button>
			</div>
		</div>
	{/each}
</div>

<!-- ═══ LIVE TEST CONSOLE ════════════════════════════════ -->
<AdminPanel
	accent="purple"
	title="🧪 Live Test Console"
	sub="Send a mock game state and observe the AI's real decision"
>
	{#snippet headerExtra()}
		<div style="display:flex;gap:8px;align-items:center;">
			<label class="test-select-label">TEST WITH</label>
			<select class="fselect test-select" bind:value={selectedAiId}>
				{#each aiPlayers as ai (ai.id)}
					<option value={ai.id}>{ai.emoji} {ai.name}</option>
				{/each}
			</select>
		</div>
	{/snippet}

	<div class="grid-2">
		<div>
			<div class="section-label">Game State Input (JSON)</div>
			<textarea class="finput test-textarea" rows="12" bind:value={gameStateText}></textarea>
			<div style="margin-top:8px;display:flex;gap:6px;">
				<Button variant="primary" size="sm" onclick={runAITest} disabled={testRunning}>
					{#if testRunning}THINKING...{:else}▶ RUN TEST{/if}
				</Button>
				<Button variant="ghost" size="sm" onclick={loadSampleState}>SAMPLE STATE</Button>
			</div>
		</div>
		<div>
			<div class="section-label">AI Response</div>
			<div class="test-output">
				{#if testOutput}
					{@html testOutput}
				{:else}
					<span style="color:var(--text-dim);"
						>// Output will appear here after running a test...</span
					>
				{/if}
			</div>
			{#if testMeta}
				<div class="test-meta">{@html testMeta}</div>
			{/if}
		</div>
	</div>
</AdminPanel>

<!-- ═══ CREATE/EDIT MODAL ════════════════════════════════ -->
<AdminModal
	open={showModal}
	title={editingAiId ? 'Edit AI Player' : 'Create AI Player'}
	width="520px"
	onclose={() => (showModal = false)}
>
	{#snippet footer()}
		<Button variant="ghost" size="sm" onclick={() => (showModal = false)}>CANCEL</Button>
		<Button variant="primary" size="sm" onclick={saveModal}
			>{editingAiId ? 'SAVE CHANGES' : 'CREATE AI PLAYER'}</Button
		>
	{/snippet}

	<div class="grid-2" style="margin-bottom:0;">
		<div class="field">
			<label class="field-label">Display Name</label>
			<input class="finput" bind:value={modalName} placeholder="e.g. IRON MERIDIAN" />
		</div>
		<div class="field">
			<label class="field-label">Avatar Emoji</label>
			<input class="finput" bind:value={modalEmoji} placeholder="🤖" />
		</div>
	</div>
	<div class="grid-2">
		<div class="field">
			<label class="field-label">Model</label>
			<select class="fselect" bind:value={modalModel}>
				{#each AI_MODELS as m (m.id)}
					<option value={m.id}>{m.label}</option>
				{/each}
			</select>
		</div>
		<div class="field">
			<label class="field-label">Playstyle Preset</label>
			<select
				class="fselect"
				value={modalPlaystyle}
				onchange={(e: Event) => {
					const val = (e.target as HTMLSelectElement).value;
					modalPlaystyle = val;
					applyPlaystylePreset(val);
				}}
			>
				{#each Object.entries(PLAYSTYLE_PRESETS) as [id] (id)}
					<option value={id}>{id.charAt(0).toUpperCase() + id.slice(1)}</option>
				{/each}
			</select>
		</div>
	</div>
	<div class="field">
		<label class="field-label">Personality / System Prompt</label>
		<textarea class="finput" rows="3" style="resize:vertical;" bind:value={modalPersonality}
		></textarea>
	</div>
	<div class="grid-2">
		<div class="field">
			<label class="field-label"
				>Temperature <span style="color:var(--purple);">{modalTemp.toFixed(2)}</span></label
			>
			<input type="range" class="rng-inp" min="0" max="1" step="0.05" bind:value={modalTemp} />
			<div class="range-labels">
				<span>DETERMINISTIC</span><span>CREATIVE</span>
			</div>
		</div>
		<div class="field">
			<label class="field-label">Max Tokens</label>
			<select class="fselect" bind:value={modalMaxTokens}>
				<option value={256}>256 — Fast</option>
				<option value={512}>512 — Balanced</option>
				<option value={1024}>1024 — Verbose</option>
			</select>
		</div>
	</div>
	<div class="section-label" style="margin-top:4px;">
		Trait Sliders (influence system prompt weighting)
	</div>
	{#each Object.entries(modalTraits) as [key, val] (key)}
		<div class="ai-trait-row" style="margin-bottom:6px;">
			<div class="ai-trait-label">{traitLabel(key)}</div>
			<input
				type="range"
				class="rng-inp"
				min="0"
				max="100"
				value={val}
				oninput={(e: Event) => {
					const k = key as keyof typeof modalTraits;
					modalTraits[k] = Number((e.target as HTMLInputElement).value);
				}}
				style="flex:1;"
			/>
			<div class="ai-trait-val">{modalTraits[key as keyof typeof modalTraits]}</div>
		</div>
	{/each}
</AdminModal>

<style>
	/* ── GRIDS ────────────────────────────── */
	.grid-3 {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 10px;
	}

	.grid-2 {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 12px;
	}

	/* ── SECTION LABEL ────────────────────── */
	.section-label {
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.22em;
		color: var(--text-dim);
		text-transform: uppercase;
		display: flex;
		align-items: center;
		gap: 8px;
		margin-bottom: 10px;
	}

	.section-label::after {
		content: '';
		flex: 1;
		height: 1px;
		background: linear-gradient(90deg, var(--border-dim), transparent);
	}

	/* ── FORM ELEMENTS ───────────────────── */
	.field {
		margin-bottom: 14px;
	}

	.field-label {
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.18em;
		color: var(--text-dim);
		text-transform: uppercase;
		margin-bottom: 5px;
		display: block;
	}

	.finput {
		width: 100%;
		background: rgba(59, 130, 246, 0.04);
		border: 1px solid rgba(59, 130, 246, 0.15);
		border-radius: 3px;
		padding: 7px 10px;
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 11px;
		transition: border 0.13s;
		outline: none;
	}

	.finput:focus {
		border-color: rgba(59, 130, 246, 0.4);
		background: rgba(59, 130, 246, 0.07);
	}

	.fselect {
		width: 100%;
		background: rgba(59, 130, 246, 0.04);
		border: 1px solid rgba(59, 130, 246, 0.15);
		border-radius: 3px;
		padding: 7px 10px;
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 11px;
		outline: none;
		cursor: pointer;
		appearance: none;
	}

	.fselect:focus {
		border-color: rgba(59, 130, 246, 0.4);
	}

	.rng-inp {
		width: 100%;
		accent-color: var(--purple);
	}

	.range-labels {
		display: flex;
		justify-content: space-between;
		font-family: var(--font-mono);
		font-size: 7px;
		color: var(--text-dim);
		margin-top: 3px;
	}

	.key-toggle {
		position: absolute;
		right: 8px;
		top: 50%;
		transform: translateY(-50%);
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		letter-spacing: 0.1em;
		cursor: pointer;
		background: none;
		border: none;
	}

	.key-toggle:hover {
		color: var(--text-muted);
	}

	/* ── INFO BOX ──────────────────────────── */
	.info-box {
		padding: 10px 12px;
		background: rgba(168, 85, 247, 0.04);
		border: 1px solid rgba(168, 85, 247, 0.12);
		border-radius: 3px;
		font-family: var(--font-mono);
		font-size: 9px;
		color: var(--text-dim);
		line-height: 1.7;
	}

	/* ── AI PLAYER CARDS ───────────────────── */
	.ai-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
		gap: 12px;
		margin-bottom: 20px;
	}

	.ai-card {
		background: linear-gradient(160deg, rgba(168, 85, 247, 0.06), rgba(0, 0, 0, 0.4));
		border: 1px solid rgba(168, 85, 247, 0.18);
		border-radius: 4px;
		overflow: hidden;
		position: relative;
		transition: opacity 0.2s;
	}

	.ai-card::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.5), transparent);
		pointer-events: none;
	}

	.ai-card-header {
		padding: 12px 14px;
		border-bottom: 1px solid rgba(168, 85, 247, 0.08);
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.ai-avatar {
		width: 38px;
		height: 38px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		font-size: 18px;
		flex-shrink: 0;
		border: 1.5px solid rgba(168, 85, 247, 0.4);
		background: rgba(168, 85, 247, 0.08);
	}

	.ai-name {
		font-family: var(--font-title);
		font-size: 14px;
		font-weight: 700;
		letter-spacing: 0.1em;
	}

	.ai-model-tag {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--purple);
		margin-top: 2px;
		letter-spacing: 0.08em;
	}

	.ai-card-body {
		padding: 12px 14px;
	}

	.ai-tags {
		display: flex;
		gap: 6px;
		margin-bottom: 10px;
		flex-wrap: wrap;
	}

	.ai-trait-row {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-bottom: 8px;
	}

	.ai-trait-label {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		letter-spacing: 0.1em;
		width: 90px;
		flex-shrink: 0;
	}

	.ai-trait-bar {
		flex: 1;
		height: 4px;
		background: rgba(168, 85, 247, 0.08);
		border-radius: 2px;
		overflow: hidden;
	}

	.ai-trait-fill {
		height: 100%;
		border-radius: 2px;
		transition: width 0.3s ease;
	}

	.ai-trait-val {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		width: 24px;
		text-align: right;
	}

	.ai-stats {
		margin-top: 10px;
		padding-top: 8px;
		border-top: 1px solid rgba(168, 85, 247, 0.08);
		display: flex;
		gap: 16px;
	}

	.ai-stat-val {
		font-family: var(--font-title);
		font-size: 14px;
		font-weight: 700;
	}

	.ai-stat-label {
		font-family: var(--font-mono);
		font-size: 7px;
		color: var(--text-dim);
	}

	.ai-card-footer {
		padding: 8px 14px;
		border-top: 1px solid rgba(168, 85, 247, 0.08);
		display: flex;
		gap: 6px;
		align-items: center;
	}

	.ai-status-text {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		flex: 1;
		letter-spacing: 0.08em;
	}

	.btn-test {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		padding: 2px 8px;
		font-family: var(--font-title);
		font-size: 8px;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		background: rgba(168, 85, 247, 0.08);
		border: 1px solid rgba(168, 85, 247, 0.2);
		color: var(--purple);
		border-radius: 2px;
		cursor: pointer;
		transition: all 0.12s;
	}

	.btn-test:hover {
		background: rgba(168, 85, 247, 0.16);
		border-color: rgba(168, 85, 247, 0.4);
	}

	/* ── TOGGLE SWITCH ───────────────────── */
	.tog-sw {
		width: 32px;
		height: 17px;
		border-radius: 9px;
		background: rgba(255, 255, 255, 0.07);
		border: 1px solid rgba(255, 255, 255, 0.1);
		position: relative;
		cursor: pointer;
		transition: all 0.2s;
		flex-shrink: 0;
	}

	.tog-sw.on {
		background: rgba(168, 85, 247, 0.25);
		border-color: rgba(168, 85, 247, 0.5);
	}

	.tog-knob {
		width: 11px;
		height: 11px;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.3);
		position: absolute;
		top: 2px;
		left: 2px;
		transition: all 0.2s;
	}

	.tog-sw.on .tog-knob {
		background: var(--purple);
		left: 17px;
		box-shadow: 0 0 6px rgba(168, 85, 247, 0.5);
	}

	/* ── TEST CONSOLE ─────────────────────── */
	.test-select-label {
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
		white-space: nowrap;
	}

	.test-select {
		min-width: 160px;
	}

	.test-textarea {
		resize: vertical;
		font-size: 10px;
		line-height: 1.6;
	}

	.test-output {
		height: 232px;
		background: rgba(0, 0, 0, 0.3);
		border: 1px solid rgba(168, 85, 247, 0.12);
		border-radius: 3px;
		padding: 12px;
		overflow-y: auto;
		font-family: var(--font-mono);
		font-size: 10px;
		line-height: 1.7;
		color: var(--text-muted);
	}

	.test-meta {
		margin-top: 6px;
		display: flex;
		gap: 12px;
		font-family: var(--font-mono);
		font-size: 8px;
		color: var(--text-dim);
	}

	/* ── TEST OUTPUT STRUCTURED ─────────── */
	.test-reasoning {
		border-bottom: 1px solid rgba(168, 85, 247, 0.15);
		padding-bottom: 8px;
		margin-bottom: 10px;
	}

	.test-reasoning-label {
		color: var(--text-dim);
		margin-bottom: 4px;
	}

	.test-reasoning-text {
		color: var(--text);
	}

	.test-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 8px;
		margin-bottom: 10px;
	}

	.test-grid-cell {
		background: rgba(0, 0, 0, 0.3);
		border: 1px solid rgba(168, 85, 247, 0.15);
		border-radius: 3px;
		padding: 8px;
	}

	.test-cell-label {
		color: var(--text-dim);
		font-size: 7px;
		letter-spacing: 0.18em;
		margin-bottom: 3px;
	}

	.test-cell-value {
		font-size: 14px;
		font-family: var(--font-title);
		font-weight: 700;
		letter-spacing: 0.1em;
	}

	.test-section {
		margin-bottom: 8px;
	}

	.test-taunt {
		padding: 6px 10px;
		background: rgba(168, 85, 247, 0.06);
		border: 1px solid rgba(168, 85, 247, 0.15);
		border-radius: 3px;
		color: var(--purple);
		font-style: italic;
	}

	.test-raw {
		white-space: pre-wrap;
		color: var(--text-muted);
	}

	/* ── THINKING ANIMATION ──────────────── */
	.thinking-dot {
		display: inline-block;
		animation: thinking 1.2s infinite;
	}

	.thinking-dot:nth-child(2) {
		animation-delay: 0.2s;
	}

	.thinking-dot:nth-child(3) {
		animation-delay: 0.4s;
	}

	@keyframes thinking {
		0% {
			opacity: 0.3;
		}
		50% {
			opacity: 1;
		}
		100% {
			opacity: 0.3;
		}
	}

	/* ── MODAL FIELD OVERRIDES ────────────── */
	:global(.modal-body .field-label) {
		font-family: var(--font-mono);
		font-size: 8px;
		letter-spacing: 0.18em;
		color: var(--text-dim);
		text-transform: uppercase;
		margin-bottom: 5px;
		display: block;
	}

	:global(.modal-body .finput),
	:global(.modal-body .fselect) {
		width: 100%;
		background: rgba(59, 130, 246, 0.04);
		border: 1px solid rgba(59, 130, 246, 0.15);
		border-radius: 3px;
		padding: 7px 10px;
		color: var(--text);
		font-family: var(--font-mono);
		font-size: 11px;
		transition: border 0.13s;
		outline: none;
	}

	:global(.modal-body .finput:focus),
	:global(.modal-body .fselect:focus) {
		border-color: rgba(59, 130, 246, 0.4);
	}

	:global(.modal-body .rng-inp) {
		width: 100%;
		accent-color: var(--purple);
	}
</style>
