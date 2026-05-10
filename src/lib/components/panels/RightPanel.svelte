<script lang="ts">
  import { getState } from '$lib/engine/state/gameState.svelte';
  import Panel from '$lib/components/layout/Panel.svelte';
  import SectionLabel from '$lib/components/ui/SectionLabel.svelte';
  import IntelCard from '$lib/components/ui/IntelCard.svelte';
  import LogCard from '$lib/components/ui/LogCard.svelte';

  const gs = getState();

  const enemyUnits = $derived(
    gs.units.filter(u => u.playerId !== gs.turn.currentPlayer)
  );

  const selectedHex = $derived(gs.ui.selectedHex ?? gs.ui.hoveredHex);
  const hexTile     = $derived(
    selectedHex ? gs.map.tiles.get(`${selectedHex.q},${selectedHex.r}`) : null
  );

  const combatLogs = [
    { turn: 'T04', text: '<span class="hl-primary">Cruiser</span> moved to <span class="hl-gold">F6</span>' },
    { turn: 'T03', text: '<span class="hl-red">Battleship</span> missed at <span class="hl-gold">E5</span>' },
    { turn: 'T03', text: '<span class="hl-primary">Destroyer</span> dealt <span class="hl-gold">3 dmg</span>' },
    { turn: 'T02', text: 'Storm clears <span class="hl-gold">sector H3</span>' },
    { turn: 'T01', text: 'Mission started' },
  ];
</script>

<Panel class="right-panel">
  <!-- Enemy faction header -->
  <header class="faction-header">
    <div class="faction-grid">
      <div class="faction-badge">
        <svg viewBox="0 0 24 24" fill="none" width="28" height="28">
          <path
            d="M12 2.4l6 3.6v6.6c0 5-3.1 8.2-6 9.6-2.9-1.4-6-4.6-6-9.6V6l6-3.6Z"
            stroke="rgba(255,51,85,0.9)" stroke-width="1.4"
          />
          <path
            d="M9 9l6 6M15 9l-6 6"
            stroke="rgba(232,244,255,0.9)" stroke-width="1.4"
            stroke-linecap="round" stroke-linejoin="round"
          />
        </svg>
      </div>
      <div>
        <div class="faction-name">IRON FLEET</div>
        <div class="faction-cmdr">Northern Command</div>
        <div class="faction-score">
          <span class="star">★</span>
          <span style="font-family: var(--font-mono); font-size: 12px;">1,800 XP</span>
        </div>
      </div>
    </div>
  </header>

  <div class="panel-scroll">
    <SectionLabel>Enemy Intel</SectionLabel>

    {#if enemyUnits.length > 0}
      {#each enemyUnits as unit (unit.id)}
        <IntelCard
          name={unit.type.replace(/_/g, ' ').toUpperCase()}
          pos="{unit.hex.q},{unit.hex.r}"
          sub="Player {unit.playerId + 1} · {unit.faction.toUpperCase()}"
        />
      {/each}
    {:else}
      <IntelCard name="BATTLESHIP"    pos="G4" sub="Last seen T03 · Heavy armor" />
      <IntelCard name="FRIGATE"       pos="H7" sub="Moving south · Lightly armed" />
      <IntelCard name="PATROL BOAT"   pos="??" sub="Unknown position" />
    {/if}

    <div class="divider"></div>

    <SectionLabel>Map Data</SectionLabel>
    <div class="kv-block">
      <div class="kv-row">
        <span class="kv-k">Type</span>
        <span class="kv-v">{gs.map.type.charAt(0).toUpperCase() + gs.map.type.slice(1)}</span>
      </div>
      <div class="kv-row">
        <span class="kv-k">Size</span>
        <span class="kv-v">{gs.map.cols} × {gs.map.rows}</span>
      </div>
      <div class="kv-row">
        <span class="kv-k">Round</span>
        <span class="kv-v">{gs.turn.round}</span>
      </div>
      <div class="kv-row">
        <span class="kv-k">Victory</span>
        <span class="kv-v" style:color="var(--gold)">12 pts</span>
      </div>
    </div>

    {#if hexTile}
      <div class="divider"></div>
      <SectionLabel>Hex Info</SectionLabel>
      <div class="kv-block">
        <div class="kv-row">
          <span class="kv-k">Coord</span>
          <span class="kv-v">{hexTile.q}, {hexTile.r}</span>
        </div>
        <div class="kv-row">
          <span class="kv-k">Terrain</span>
          <span class="kv-v">{hexTile.terrain.replace('_', ' ').toUpperCase()}</span>
        </div>
        {#if hexTile.isControlPoint}
          <div class="kv-row">
            <span class="kv-k">Control</span>
            <span class="kv-v" style:color="var(--gold)">CONTROL POINT</span>
          </div>
        {/if}
      </div>
    {/if}

    <div class="divider"></div>

    <SectionLabel>Combat Log</SectionLabel>
    {#each combatLogs as log}
      <LogCard turn={log.turn} text={log.text} />
    {/each}
  </div>
</Panel>

<style>
  :global(.right-panel) {
    height: 100%;
  }

  .panel-scroll {
    flex: 1;
    overflow-y: auto;
    padding: 12px;
    scrollbar-width: thin;
    scrollbar-color: rgba(59,130,246,0.2) transparent;
  }

  .divider {
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(59,130,246,0.15), transparent);
    margin: 10px 0;
  }

  .kv-block {
    background: rgba(0,0,0,0.2);
    border: 1px solid var(--border-dim);
    border-radius: 3px;
    padding: 10px;
    margin-top: 6px;
  }
  .kv-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 5px 0;
    border-bottom: 1px solid var(--border-dim);
  }
  .kv-row:last-child { border-bottom: none; }
  .kv-k {
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    color: var(--text-dim);
    text-transform: uppercase;
  }
  .kv-v {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--text);
  }

  /* Enemy faction header (red-themed) */
  .faction-header {
    padding: 14px 14px 12px;
    background: linear-gradient(180deg, rgba(255,51,85,0.06) 0%, transparent 100%);
    border-bottom: 1px solid var(--border-dim);
    position: relative;
    flex-shrink: 0;
  }
  .faction-header::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(255,51,85,0.3), transparent);
  }
  .faction-grid {
    display: grid;
    grid-template-columns: 40px 1fr;
    gap: 10px;
    align-items: center;
  }
  .faction-badge {
    width: 40px; height: 40px;
    background: linear-gradient(135deg, rgba(255,51,85,0.08), rgba(255,51,85,0.02));
    border: 1px solid rgba(255,51,85,0.35);
    border-radius: 3px;
    display: grid;
    place-items: center;
    box-shadow:
      0 0 16px rgba(255,51,85,0.15),
      inset 0 0 12px rgba(255,51,85,0.04);
  }
  .faction-name {
    font-family: var(--font-title);
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.12em;
    color: var(--red);
    text-shadow: 0 0 12px rgba(255,51,85,0.5);
    line-height: 1;
  }
  .faction-cmdr {
    font-size: 11px;
    color: var(--text-muted);
    margin-top: 3px;
    letter-spacing: 0.04em;
  }
  .faction-score {
    margin-top: 5px;
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 12px;
  }
  .star {
    color: var(--gold);
    text-shadow: 0 0 8px var(--gold);
  }
</style>
