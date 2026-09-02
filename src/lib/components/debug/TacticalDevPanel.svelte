<script lang="ts">
	import { getState, setState } from '$lib/engine/state/gameState.svelte';
	import { dispatch } from '$lib/engine/core/CommandDispatcher';
	import { PROTOCOLS } from '$lib/data/protocols';
	import { createUnit } from '$lib/engine/units/UnitFactory';
	import type { ProtocolId, UnitType, GamePhase } from '$lib/engine/state/types';
	import {
		Wrench,
		X,
		Play,
		Pause,
		Clock,
		RotateCcw,
		Users,
		Shield,
		Zap,
		Crosshair,
		Sparkles,
		Eye,
		EyeOff,
		Trophy,
		Flame,
		Plus,
		Trash2,
		ChevronRight,
		Sliders,
		Terminal,
		Tag
	} from 'lucide-svelte';



	const gs = getState();

	let isOpen = $state(true);
	let activeTab = $state<'commanders' | 'units' | 'phase' | 'arena' | 'state'>('commanders');
	let spawnPlayerId = $state<0 | 1>(0);
	let selectedUnitType = $state<UnitType>('tank');

	const p1Protocol = $derived(gs.players[0]?.protocol ?? 'blitz');
	const p2Protocol = $derived(gs.players[1]?.protocol ?? 'rapid_response');
	const curPhase = $derived(gs.turn.phase);
	const curPlayer = $derived(gs.turn.currentPlayer);
	const curAp = $derived(gs.turn.ap);
	const selectedHex = $derived(gs.ui.selectedHex);
	const hoveredHex = $derived(gs.ui.hoveredHex);

	// 11 Official Mecha Battleframe Classes as defined in game-manual.md
	const allUnitClasses: Array<{ type: UnitType; label: string; role: string }> = [
		{ type: 'tank', label: '01. VANGUARD', role: 'Frontline Anchor' },
		{ type: 'artillery', label: '02. BREAKER', role: 'Heavy Siege' },
		{ type: 'anti_air', label: '03. MARKSMAN', role: 'Precision Sniper' },
		{ type: 'recon', label: '04. SCOUT', role: 'Recon & Paint' },
		{ type: 'submarine', label: '05. PHANTOM', role: 'Stealth Assassin' },
		{ type: 'land_hacker', label: '06. JAMMER', role: 'EW Disruptor' },
		{ type: 'hovercraft', label: '07. MEDIC', role: 'Repair Tender' },
		{ type: 'mine_layer', label: '08. SENTINEL', role: 'Stationary Flak' },
		{ type: 'flame_tank', label: '09. VINDICATOR', role: 'Counter-Tank' },
		{ type: 'destroyer', label: '10. SKIRMISHER', role: 'Hit-and-Run Jet' },
		{ type: 'combat_drone', label: '11. SWARM', role: 'Screener Drone' }
	];

	// -------------------------------------------------------------
	// Commander Handlers
	// -------------------------------------------------------------
	function setCommander(playerId: 0 | 1, protocolId: ProtocolId) {
		setState((s) => {
			if (s.players[playerId]) {
				s.players[playerId].protocol = protocolId;
			}
		});
	}

	// -------------------------------------------------------------
	// Unit Spawner Handlers
	// -------------------------------------------------------------
	function spawnUnitAt(hex: { q: number; r: number } | null, type: UnitType, pid: 0 | 1) {
		if (!hex) return;
		const existing = gs.units.find((u) => u.hex.q === hex.q && u.hex.r === hex.r);
		const faction = gs.players[pid]?.faction ?? (pid === 0 ? 'blue' : 'red');
		const unit = createUnit(type, pid, faction, hex);
		setState((s) => {
			if (existing) {
				s.units = s.units.filter((u) => u.id !== existing.id);
			}
			s.units.push(unit);
		});
	}

	function spawnOfficialMatchSquads() {
		const p1Squad: Array<{ type: UnitType; hex: { q: number; r: number } }> = [
			{ type: 'tank', hex: { q: 3, r: 4 } },        // Vanguard (Band 4)
			{ type: 'artillery', hex: { q: 1, r: 9 } },   // Breaker (Band 2)
			{ type: 'anti_air', hex: { q: 2, r: 8 } },    // Marksman (Band 3)
			{ type: 'recon', hex: { q: 4, r: 3 } },       // Scout (Band 5)
			{ type: 'submarine', hex: { q: 3, r: 6 } },   // Phantom (Band 4)
			{ type: 'destroyer', hex: { q: 4, r: 5 } },   // Skirmisher (Band 5)
			{ type: 'mine_layer', hex: { q: 1, r: 10 } }  // Sentinel (Band 1)
		];

		const p2Squad: Array<{ type: UnitType; hex: { q: number; r: number } }> = [
			{ type: 'tank', hex: { q: 14, r: 8 } },       // Vanguard (Band 4)
			{ type: 'artillery', hex: { q: 16, r: 3 } },  // Breaker (Band 2)
			{ type: 'anti_air', hex: { q: 15, r: 4 } },   // Marksman (Band 3)
			{ type: 'recon', hex: { q: 13, r: 9 } },      // Scout (Band 5)
			{ type: 'submarine', hex: { q: 14, r: 6 } },  // Phantom (Band 4)
			{ type: 'destroyer', hex: { q: 13, r: 7 } },  // Skirmisher (Band 5)
			{ type: 'mine_layer', hex: { q: 16, r: 2 } }  // Sentinel (Band 1)
		];

		setState((s) => {
			s.units = [];
			const p1Faction = s.players[0]?.faction ?? 'blue';
			const p2Faction = s.players[1]?.faction ?? 'red';
			p1Squad.forEach((f) => s.units.push(createUnit(f.type, 0, p1Faction, f.hex)));
			p2Squad.forEach((f) => s.units.push(createUnit(f.type, 1, p2Faction, f.hex)));
		});
	}

	function spawnVanguardDuel() {
		setState((s) => {
			s.units = [];
			const p1Faction = s.players[0]?.faction ?? 'blue';
			const p2Faction = s.players[1]?.faction ?? 'red';
			s.units.push(createUnit('tank', 0, p1Faction, { q: 6, r: 5 }));
			s.units.push(createUnit('tank', 1, p2Faction, { q: 11, r: 7 }));
		});
	}

	function clearAllUnits() {
		setState((s) => {
			s.units = [];
			s.ui.selectedUnit = null;
		});
	}

	function healAllUnits() {
		setState((s) => {
			s.units.forEach((u) => {
				u.hp = u.maxHp;
				u.hasActed = false;
				u.hasMoved = false;
				u.isDefending = false;
				u.isDisabled = false;
				u.currentCooldown = 0;
			});
		});
	}

	function damageSelectedUnit() {
		if (!gs.ui.selectedUnit) return;
		setState((s) => {
			const u = s.units.find((unit) => unit.id === s.ui.selectedUnit);
			if (u) {
				u.hp = Math.max(1, u.hp - 35);
			}
		});
	}

	function triggerShieldBreak() {
		if (!gs.ui.selectedUnit) return;
		setState((s) => {
			const u = s.units.find((unit) => unit.id === s.ui.selectedUnit);
			if (u) {
				u.hp = Math.max(1, Math.min(u.hp, u.maxHp - 40));
			}
		});
	}

	function killSelectedUnit() {
		if (!gs.ui.selectedUnit) return;
		setState((s) => {
			s.units = s.units.filter((unit) => unit.id !== s.ui.selectedUnit);
			s.ui.selectedUnit = null;
		});
	}

	// -------------------------------------------------------------
	// Phase & Match Handlers
	// -------------------------------------------------------------
	function setPhase(phase: GamePhase) {
		setState((s) => {
			s.turn.phase = phase;
		});
	}

	function switchPlayer() {
		setState((s) => {
			const nextPlayer = s.turn.currentPlayer === 0 ? 1 : 0;
			s.turn.currentPlayer = nextPlayer;
			s.ui.perspectivePlayer = nextPlayer;
			s.turn.ap = 2;
		});
	}

	function refillAp() {
		setState((s) => {
			s.turn.ap = 2;
		});
	}

	function triggerMomentumSurge() {
		setState((s) => {
			s.turn.ap = Math.min(3, s.turn.ap + 1);
		});
	}

	function resetActions() {
		setState((s) => {
			s.units.forEach((u) => {
				u.hasMoved = false;
				u.hasActed = false;
				u.currentCooldown = 0;
			});
		});
	}

	function triggerVictory(winnerId: 0 | 1) {
		setState((s) => {
			s.matchResult = { winnerId, condition: 'elimination' };
		});
	}

	function clearOutcome() {
		setState((s) => {
			s.matchResult = null;
		});
	}

	function toggleFog() {
		setState((s) => {
			s.debug.showFog = !s.debug.showFog;
		});
	}

	function toggleTimerPause() {
		setState((s) => {
			s.debug.timerPaused = !s.debug.timerPaused;
		});
	}

	function highlightBase(target: 'p1' | 'p2' | 'both' | null) {
		setState((s) => {
			s.debug.highlightedBase = s.debug.highlightedBase === target ? null : target;
		});
	}


	function handleKey(e: KeyboardEvent) {
		if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
		if (e.key === 'F1' || e.key === '`') {
			e.preventDefault();
			isOpen = !isOpen;
		}
	}
</script>

<svelte:window onkeydown={handleKey} />

<!-- FLOATING DEV TRIGGER BUTTON -->
<div class="dev-trigger-dock">
	<button
		type="button"
		class="dev-pill-btn"
		class:active={isOpen}
		onclick={() => (isOpen = !isOpen)}
		title="Toggle Tactical Dev Studio [F1]"
	>
		<Wrench class="w-3.5 h-3.5 text-[#facc15]" />
		<span class="font-display font-black text-xs text-white tracking-wider">DEV STUDIO</span>
		<div class="pill-badge">{curPhase.toUpperCase()}</div>
		<div class="pill-badge pill-player" class:p2={curPlayer === 1}>P{curPlayer + 1}</div>
		<div class="pill-badge pill-ap">{curAp} AP</div>
		{#if gs.debug.timerPaused}
			<div class="pill-badge pill-paused">⏸️ TIMER PAUSED</div>
		{/if}
	</button>
</div>

<!-- DEV STUDIO FLOATING DRAWER PANEL -->

{#if isOpen}
	<aside class="dev-studio-panel" role="region" aria-label="Tactical Dev Studio">
		<!-- Panel Header -->
		<header class="dev-header">
			<div class="header-title-box">
				<Terminal class="w-4 h-4 text-[#facc15]" />
				<span class="header-title">TACTICAL DEV STUDIO</span>
				<span class="header-sub">V2.4 MECHA SIM</span>
			</div>
			<button type="button" class="close-btn" onclick={() => (isOpen = false)} title="Close Panel">
				<X class="w-4 h-4 text-slate-400" />
			</button>
		</header>

		<!-- Navigation Tabs -->
		<nav class="dev-nav">
			<button
				type="button"
				class="nav-tab"
				class:active={activeTab === 'commanders'}
				onclick={() => (activeTab = 'commanders')}
			>
				<Users class="w-3.5 h-3.5" />
				<span>COMMANDERS</span>
			</button>
			<button
				type="button"
				class="nav-tab"
				class:active={activeTab === 'units'}
				onclick={() => (activeTab = 'units')}
			>
				<Crosshair class="w-3.5 h-3.5" />
				<span>SPAWNER</span>
			</button>
			<button
				type="button"
				class="nav-tab"
				class:active={activeTab === 'phase'}
				onclick={() => (activeTab = 'phase')}
			>
				<Play class="w-3.5 h-3.5" />
				<span>PHASES</span>
			</button>
			<button
				type="button"
				class="nav-tab"
				class:active={activeTab === 'arena'}
				onclick={() => (activeTab = 'arena')}
			>
				<Sparkles class="w-3.5 h-3.5" />
				<span>ARENA</span>
			</button>
			<button
				type="button"
				class="nav-tab"
				class:active={activeTab === 'state'}
				onclick={() => (activeTab = 'state')}
			>
				<Sliders class="w-3.5 h-3.5" />
				<span>STATE</span>
			</button>
		</nav>

		<!-- Panel Body -->
		<div class="dev-body">
			<!-- TAB 1: COMMANDERS -->
			{#if activeTab === 'commanders'}
				<div class="tab-pane">
					<div class="section-title">PLAYER 1 COMMANDER (AEGIS VANGUARD — SW POD)</div>
					<div class="commander-grid">
						{#each PROTOCOLS as proto (proto.id)}
							<button
								type="button"
								class="commander-card"
								class:selected={p1Protocol === proto.id}
								onclick={() => setCommander(0, proto.id)}
							>
								{#if proto.portraitUrl}
									<img src={proto.portraitUrl} alt={proto.commanderName} class="cdr-avatar" />
								{:else}
									<div class="cdr-avatar-placeholder">{proto.commanderName[0]}</div>
								{/if}
								<div class="cdr-meta">
									<span class="cdr-name">{proto.commanderName}</span>
									<span class="cdr-mod">{proto.heroModifier}</span>
								</div>
							</button>
						{/each}
					</div>

					<div class="section-title mt-4">PLAYER 2 COMMANDER (VOID DOMINION — NE POD)</div>
					<div class="commander-grid">
						{#each PROTOCOLS as proto (proto.id)}
							<button
								type="button"
								class="commander-card p2-card"
								class:selected={p2Protocol === proto.id}
								onclick={() => setCommander(1, proto.id)}
							>
								{#if proto.portraitUrl}
									<img src={proto.portraitUrl} alt={proto.commanderName} class="cdr-avatar" />
								{:else}
									<div class="cdr-avatar-placeholder p2">{proto.commanderName[0]}</div>
								{/if}
								<div class="cdr-meta">
									<span class="cdr-name">{proto.commanderName}</span>
									<span class="cdr-mod">{proto.heroModifier}</span>
								</div>
							</button>
						{/each}
					</div>
				</div>

			<!-- TAB 2: UNIT SPAWNER -->
			{:else if activeTab === 'units'}
				<div class="tab-pane">
					<div class="tile-status-card">
						<div class="tile-coord-col">
							<span class="coord-label">TARGET HEX:</span>
							<span class="coord-val">
								{selectedHex ? `Col: ${selectedHex.q}, Row: ${selectedHex.r}` : hoveredHex ? `Col: ${hoveredHex.q}, Row: ${hoveredHex.r} (Hovered)` : 'NONE (Click arena tile)'}
							</span>
						</div>
						<div class="player-toggle-group">
							<button
								type="button"
								class="ptog-btn"
								class:active={spawnPlayerId === 0}
								onclick={() => {
									spawnPlayerId = 0;
									setState((s) => {
										s.ui.perspectivePlayer = 0;
									});
								}}
							>
								P1 AEGIS
							</button>
							<button
								type="button"
								class="ptog-btn p2"
								class:active={spawnPlayerId === 1}
								onclick={() => {
									spawnPlayerId = 1;
									setState((s) => {
										s.ui.perspectivePlayer = 1;
									});
								}}
							>
								P2 VOID
							</button>
						</div>
					</div>

					<div class="section-title">SELECT BATTLEFRAME TYPE (11 CLASSES)</div>
					<div class="unit-type-grid">
						{#each allUnitClasses as uc}
							<button
								type="button"
								class="unit-type-btn"
								class:active={selectedUnitType === uc.type}
								onclick={() => (selectedUnitType = uc.type)}
								title={uc.role}
							>
								{uc.label}
							</button>
						{/each}
					</div>

					<div class="quick-action-grid mt-3">
						<button
							type="button"
							class="act-btn act-primary"
							onclick={() => spawnUnitAt(selectedHex || hoveredHex, selectedUnitType, spawnPlayerId)}
						>
							<Plus class="w-3.5 h-3.5" />
							<span>SPAWN AT HEX</span>
						</button>
						<button
							type="button"
							class="act-btn"
							onclick={spawnOfficialMatchSquads}
						>
							<Zap class="w-3.5 h-3.5 text-[#38bdf8]" />
							<span>7v7 OFFICIAL SQUAD DRAFT</span>
						</button>
						<button
							type="button"
							class="act-btn"
							onclick={spawnVanguardDuel}
						>
							<Flame class="w-3.5 h-3.5 text-[#f43f5e]" />
							<span>1v1 VANGUARD DUEL</span>
						</button>
						<button
							type="button"
							class="act-btn"
							onclick={healAllUnits}
						>
							<Shield class="w-3.5 h-3.5 text-[#22c55e]" />
							<span>RESTORE SHIELDS & HULLS</span>
						</button>
						<button
							type="button"
							class="act-btn act-danger"
							onclick={damageSelectedUnit}
						>
							<Crosshair class="w-3.5 h-3.5" />
							<span>DAMAGE SELECTED (-35 HP)</span>
						</button>
						<button
							type="button"
							class="act-btn act-danger"
							onclick={triggerShieldBreak}
						>
							<Zap class="w-3.5 h-3.5 text-amber-400" />
							<span>SHIELD BREAK & STAGGER</span>
						</button>
						<button
							type="button"
							class="act-btn act-danger"
							onclick={clearAllUnits}
						>
							<Trash2 class="w-3.5 h-3.5" />
							<span>CLEAR ALL UNITS</span>
						</button>
					</div>
				</div>

			<!-- TAB 3: PHASES & MATCH -->
			{:else if activeTab === 'phase'}
				<div class="tab-pane">
					<div class="section-title">FORCE PHASE TRANSITION</div>
					<div class="phase-btn-grid">
						<button
							type="button"
							class="phase-btn"
							class:active={curPhase === 'setup'}
							onclick={() => setPhase('setup')}
						>
							1. SQUAD DEPLOYMENT
						</button>
						<button
							type="button"
							class="phase-btn"
							class:active={curPhase === 'battle'}
							onclick={() => setPhase('battle')}
						>
							2. TACTICAL ENGAGEMENT
						</button>
					</div>

					<div class="section-title mt-4">ACTION POINTS & MOMENTUM ECONOMY</div>
					<div class="quick-action-grid">
						<button type="button" class="act-btn" onclick={switchPlayer}>
							<RotateCcw class="w-3.5 h-3.5 text-[#38bdf8]" />
							<span>SWITCH INITIATIVE (P1 ⇄ P2)</span>
						</button>
						<button type="button" class="act-btn" onclick={refillAp}>
							<Zap class="w-3.5 h-3.5 text-[#facc15]" />
							<span>REFILL BASE AP (2 AP)</span>
						</button>
						<button type="button" class="act-btn" onclick={triggerMomentumSurge}>
							<Flame class="w-3.5 h-3.5 text-amber-400" />
							<span>MOMENTUM SURGE (+1 AP)</span>
						</button>
						<button type="button" class="act-btn" onclick={resetActions}>
							<Shield class="w-3.5 h-3.5 text-[#22c55e]" />
							<span>RESET hasMoved / hasActed</span>
						</button>
						<button type="button" class="act-btn" onclick={toggleFog}>
							{#if gs.debug.showFog}
								<Eye class="w-3.5 h-3.5 text-[#38bdf8]" />
								<span>HIDE FOG OF WAR</span>
							{:else}
								<EyeOff class="w-3.5 h-3.5 text-slate-400" />
								<span>SHOW FOG OF WAR</span>
							{/if}
						</button>
					</div>

					<div class="section-title mt-4">COUNTDOWN TURN TIMER CONTROLS</div>
					<div class="quick-action-grid">
						<button
							type="button"
							class="act-btn"
							class:act-primary={gs.debug.timerPaused}
							onclick={toggleTimerPause}
						>
							{#if gs.debug.timerPaused}
								<Play class="w-3.5 h-3.5 text-[#22c55e]" />
								<span>RESUME TIMER (PLAY)</span>
							{:else}
								<Pause class="w-3.5 h-3.5 text-[#facc15]" />
								<span>STOP / PAUSE TIMER</span>
							{/if}
						</button>
						<button
							type="button"
							class="act-btn"
							onclick={() => {
								dispatch({ type: 'END_TURN' });
							}}
						>
							<RotateCcw class="w-3.5 h-3.5 text-[#38bdf8]" />
							<span>CYCLE TURN (END TURN)</span>
						</button>
					</div>


					<div class="section-title mt-4">MATCH OUTCOME SIMULATION</div>
					<div class="quick-action-grid">
						<button type="button" class="act-btn act-primary" onclick={() => triggerVictory(0)}>
							<Trophy class="w-3.5 h-3.5" />
							<span>TRIGGER P1 VICTORY (WIPEOUT / SPIRE)</span>
						</button>
						<button type="button" class="act-btn act-danger" onclick={() => triggerVictory(1)}>
							<Trophy class="w-3.5 h-3.5" />
							<span>TRIGGER P2 VICTORY (WIPEOUT / SPIRE)</span>
						</button>
						<button type="button" class="act-btn" onclick={clearOutcome}>
							<X class="w-3.5 h-3.5 text-slate-400" />
							<span>CLEAR OUTCOME MODAL</span>
						</button>
					</div>
				</div>

			<!-- TAB 4: ARENA ENVIRONMENT -->
			{:else if activeTab === 'arena'}
				<div class="tab-pane">
					<div class="section-title">THE ASPIRANTS BATTLE ARENA (224 HEXES)</div>
					<p class="text-xs text-slate-400 mb-2 leading-relaxed">
						18 cols × 13 rows flat-top hex arena with Energy Shards, Energy Vortices, and Telemetry Spires.
					</p>

					<div class="quick-action-grid">
						<button
							type="button"
							class="act-btn"
							onclick={() => {
								dispatch({ type: 'DEPLOY_UNIT', unitType: 'destroyer', hex: { q: 8, r: 6 }, playerId: 0 });
							}}
						>
							<Sparkles class="w-3.5 h-3.5 text-[#facc15]" />
							<span>SPAWN AT CENTER SPIRE ⟨◈⟩</span>
						</button>
						<button type="button" class="act-btn" onclick={toggleFog}>
							<Eye class="w-3.5 h-3.5 text-[#38bdf8]" />
							<span>TOGGLE RADAR / FOG SWEEP</span>
						</button>
						<button
							type="button"
							class="act-btn"
							class:act-primary={gs.debug.showCoords}
							onclick={() => {
								gs.debug.showCoords = !gs.debug.showCoords;
							}}
						>
							<Tag class="w-3.5 h-3.5 text-[#38bdf8]" />
							<span>TOGGLE TILE LABELS (COL, ROW)</span>
						</button>
					</div>


					<div class="section-title mt-4">BASE DEPLOYMENT BANDS (❶–❺ & ➊–➎)</div>
					<div class="quick-action-grid">
						<button
							type="button"
							class="act-btn"
							class:act-primary={gs.debug.highlightedBase === 'p1'}
							onclick={() => highlightBase('p1')}
						>
							<Shield class="w-3.5 h-3.5 text-[#38bdf8]" />
							<span>HIGHLIGHT AEGIS BASE (SW BANDS ❶–❺)</span>
						</button>
						<button
							type="button"
							class="act-btn"
							class:act-danger={gs.debug.highlightedBase === 'p2'}
							onclick={() => highlightBase('p2')}
						>
							<Shield class="w-3.5 h-3.5 text-[#f43f5e]" />
							<span>HIGHLIGHT VOID BASE (NE BANDS ➊–➎)</span>
						</button>
						<button
							type="button"
							class="act-btn"
							class:act-primary={gs.debug.highlightedBase === 'both'}
							onclick={() => highlightBase('both')}
						>
							<Zap class="w-3.5 h-3.5 text-[#facc15]" />
							<span>HIGHLIGHT BOTH SECTORS</span>
						</button>
						<button
							type="button"
							class="act-btn"
							onclick={() => highlightBase(null)}
						>
							<X class="w-3.5 h-3.5 text-slate-400" />
							<span>CLEAR BASE HIGHLIGHT</span>
						</button>
					</div>
				</div>


			<!-- TAB 5: STATE INSPECTOR -->
			{:else if activeTab === 'state'}
				<div class="tab-pane">
					<div class="section-title">LIVE GAME TELEMETRY</div>
					<pre class="telemetry-box">
{JSON.stringify(
	{
		phase: gs.turn.phase,
		round: gs.turn.round,
		currentPlayer: gs.turn.currentPlayer,
		ap: gs.turn.ap,
		unitsCount: gs.units.length,
		selectedUnit: gs.ui.selectedUnit,
		selectedHex: gs.ui.selectedHex,
		matchResult: gs.matchResult,
		players: gs.players.map((p, i) => ({
			id: i,
			faction: p.faction,
			protocol: p.protocol
		}))
	},
	null,
	2
)}
					</pre>
				</div>
			{/if}
		</div>
	</aside>
{/if}

<style>
	/* Floating Trigger Dock */
	.dev-trigger-dock {
		position: absolute;
		top: 14px;
		left: 16px;
		z-index: 50;
		pointer-events: auto;
		user-select: none;
	}

	.dev-pill-btn {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 6px 12px;
		background: rgba(10, 16, 26, 0.92);
		border: 1px solid rgba(250, 204, 21, 0.5);
		clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
		backdrop-filter: blur(12px);
		box-shadow: 0 4px 18px rgba(0, 0, 0, 0.6), 0 0 12px rgba(250, 204, 21, 0.2);
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.dev-pill-btn:hover {
		background: rgba(20, 30, 48, 0.95);
		border-color: #facc15;
		box-shadow: 0 0 18px rgba(250, 204, 21, 0.45);
		transform: translateY(-1px);
	}

	.dev-pill-btn.active {
		background: #141f30;
		border-color: #facc15;
	}

	.pill-badge {
		padding: 2px 6px;
		font-family: 'Rajdhani', sans-serif;
		font-size: 10px;
		font-weight: 800;
		background: rgba(56, 189, 248, 0.15);
		border: 1px solid rgba(56, 189, 248, 0.35);
		color: #38bdf8;
		border-radius: 2px;
	}

	.pill-player {
		background: rgba(56, 189, 248, 0.2);
		border-color: #38bdf8;
	}

	.pill-player.p2 {
		background: rgba(244, 63, 94, 0.2);
		border-color: #f43f5e;
		color: #f43f5e;
	}

	.pill-ap {
		background: rgba(250, 204, 21, 0.2);
		border-color: #facc15;
		color: #facc15;
	}

	.pill-paused {
		background: rgba(250, 204, 21, 0.25);
		border-color: #facc15;
		color: #facc15;
	}


	/* Drawer Panel */
	.dev-studio-panel {
		position: absolute;
		top: 60px;
		left: 16px;
		width: 380px;
		max-height: calc(100vh - 140px);
		background: rgba(10, 16, 26, 0.94);
		border: 1px solid rgba(250, 204, 21, 0.4);
		clip-path: polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px);
		backdrop-filter: blur(18px);
		box-shadow: 0 16px 40px rgba(0, 0, 0, 0.8), 0 0 24px rgba(250, 204, 21, 0.15);
		display: flex;
		flex-direction: column;
		z-index: 45;
		pointer-events: auto;
		animation: slideDown 0.2s ease-out;
		user-select: none;
	}

	@keyframes slideDown {
		from { opacity: 0; transform: translateY(-10px); }
		to { opacity: 1; transform: translateY(0); }
	}

	.dev-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 10px 14px;
		background: #111a28;
		border-bottom: 1px solid rgba(250, 204, 21, 0.25);
	}

	.header-title-box {
		display: flex;
		align-items: baseline;
		gap: 6px;
	}

	.header-title {
		font-family: 'Chakra Petch', sans-serif;
		font-size: 13px;
		font-weight: 900;
		color: #facc15;
		letter-spacing: 0.08em;
	}

	.header-sub {
		font-family: 'Rajdhani', sans-serif;
		font-size: 10px;
		font-weight: 700;
		color: #64748b;
	}

	.close-btn {
		background: transparent;
		border: none;
		cursor: pointer;
		padding: 2px;
	}

	.close-btn:hover {
		color: #ffffff;
	}

	/* Tabs */
	.dev-nav {
		display: flex;
		align-items: center;
		background: #0d1420;
		border-bottom: 1px solid #1e2b3e;
		overflow-x: auto;
	}

	.nav-tab {
		display: flex;
		align-items: center;
		gap: 5px;
		padding: 8px 10px;
		background: transparent;
		border: none;
		border-bottom: 2px solid transparent;
		color: #94a3b8;
		font-family: 'Rajdhani', sans-serif;
		font-size: 11px;
		font-weight: 800;
		letter-spacing: 0.05em;
		cursor: pointer;
		white-space: nowrap;
		transition: all 0.12s ease;
	}

	.nav-tab:hover {
		color: #ffffff;
		background: rgba(255, 255, 255, 0.03);
	}

	.nav-tab.active {
		color: #facc15;
		border-bottom-color: #facc15;
		background: rgba(250, 204, 21, 0.08);
	}

	/* Body & Panes */
	.dev-body {
		padding: 12px 14px;
		overflow-y: auto;
		max-height: calc(100vh - 230px);
	}

	.section-title {
		font-family: 'Rajdhani', sans-serif;
		font-size: 10px;
		font-weight: 900;
		color: #94a3b8;
		letter-spacing: 0.08em;
		margin-bottom: 6px;
	}

	/* Commander Cards */
	.commander-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 6px;
	}

	.commander-card {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 6px;
		background: #111a28;
		border: 1px solid #1e2b3e;
		clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);
		cursor: pointer;
		text-align: left;
		transition: all 0.12s ease;
	}

	.commander-card:hover {
		background: #1a273b;
		border-color: #38bdf8;
	}

	.commander-card.selected {
		background: rgba(56, 189, 248, 0.18);
		border-color: #38bdf8;
		box-shadow: 0 0 10px rgba(56, 189, 248, 0.35);
	}

	.commander-card.p2-card:hover {
		border-color: #f43f5e;
	}

	.commander-card.p2-card.selected {
		background: rgba(244, 63, 94, 0.18);
		border-color: #f43f5e;
		box-shadow: 0 0 10px rgba(244, 63, 94, 0.35);
	}

	.cdr-avatar {
		width: 28px;
		height: 28px;
		object-fit: cover;
		border: 1px solid #38bdf8;
		border-radius: 2px;
	}

	.cdr-avatar-placeholder {
		width: 28px;
		height: 28px;
		background: #38bdf8;
		color: #070b12;
		font-family: 'Chakra Petch', monospace;
		font-weight: 900;
		font-size: 14px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 2px;
	}

	.cdr-avatar-placeholder.p2 {
		background: #f43f5e;
		color: #ffffff;
	}

	.cdr-meta {
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}

	.cdr-name {
		font-family: 'Chakra Petch', sans-serif;
		font-size: 11px;
		font-weight: 800;
		color: #ffffff;
	}

	.cdr-mod {
		font-family: 'Rajdhani', sans-serif;
		font-size: 9px;
		font-weight: 700;
		color: #94a3b8;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	/* Unit Spawner */
	.tile-status-card {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 8px 10px;
		background: #111a28;
		border: 1px solid #1e2b3e;
		margin-bottom: 10px;
	}

	.tile-coord-col {
		display: flex;
		flex-direction: column;
	}

	.coord-label {
		font-family: 'Rajdhani', sans-serif;
		font-size: 9px;
		font-weight: 800;
		color: #64748b;
	}

	.coord-val {
		font-family: 'Chakra Petch', monospace;
		font-size: 11px;
		font-weight: 800;
		color: #facc15;
	}

	.player-toggle-group {
		display: flex;
		gap: 4px;
	}

	.ptog-btn {
		padding: 4px 8px;
		font-family: 'Rajdhani', sans-serif;
		font-size: 10px;
		font-weight: 800;
		background: #162234;
		border: 1px solid #28364a;
		color: #94a3b8;
		cursor: pointer;
	}

	.ptog-btn.active {
		background: #38bdf8;
		border-color: #38bdf8;
		color: #070b12;
	}

	.ptog-btn.p2.active {
		background: #f43f5e;
		border-color: #f43f5e;
		color: #ffffff;
	}

	.unit-type-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 4px;
	}

	.unit-type-btn {
		padding: 6px 4px;
		font-family: 'Rajdhani', sans-serif;
		font-size: 10px;
		font-weight: 800;
		background: #111a28;
		border: 1px solid #1e2b3e;
		color: #cbd5e1;
		cursor: pointer;
		text-align: center;
		transition: all 0.12s ease;
	}

	.unit-type-btn:hover {
		background: #1a273b;
		border-color: #38bdf8;
	}

	.unit-type-btn.active {
		background: rgba(56, 189, 248, 0.2);
		border-color: #38bdf8;
		color: #38bdf8;
		font-weight: 900;
	}

	.quick-action-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 6px;
	}

	.act-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 6px;
		padding: 7px 8px;
		background: #111a28;
		border: 1px solid #28364a;
		color: #ffffff;
		font-family: 'Rajdhani', sans-serif;
		font-size: 10px;
		font-weight: 800;
		cursor: pointer;
		transition: all 0.12s ease;
	}

	.act-btn:hover {
		background: #1a273b;
		border-color: #38bdf8;
	}

	.act-primary {
		background: rgba(250, 204, 21, 0.15);
		border-color: #facc15;
		color: #facc15;
		grid-column: span 2;
	}

	.act-primary:hover {
		background: rgba(250, 204, 21, 0.3);
		border-color: #facc15;
	}

	.act-danger {
		background: rgba(244, 63, 94, 0.12);
		border-color: rgba(244, 63, 94, 0.4);
		color: #f43f5e;
	}

	.act-danger:hover {
		background: rgba(244, 63, 94, 0.25);
		border-color: #f43f5e;
	}

	/* Phase Buttons */
	.phase-btn-grid {
		display: flex;
		flex-direction: column;
		gap: 5px;
	}

	.phase-btn {
		padding: 8px 12px;
		font-family: 'Chakra Petch', sans-serif;
		font-size: 11px;
		font-weight: 800;
		background: #111a28;
		border: 1px solid #1e2b3e;
		color: #94a3b8;
		text-align: left;
		cursor: pointer;
		transition: all 0.12s ease;
	}

	.phase-btn:hover {
		background: #1a273b;
		color: #ffffff;
	}

	.phase-btn.active {
		background: rgba(250, 204, 21, 0.18);
		border-color: #facc15;
		color: #facc15;
		font-weight: 900;
	}

	/* Telemetry Box */
	.telemetry-box {
		padding: 8px;
		background: #080c14;
		border: 1px solid #1e2b3e;
		font-family: monospace;
		font-size: 10px;
		color: #38bdf8;
		max-height: 240px;
		overflow-y: auto;
	}
</style>
