<script lang="ts">
  import { goto } from '$app/navigation';
</script>

<svelte:head>
  <title>Hex Naval Tactics</title>
</svelte:head>

<div class="launcher">
  <div class="radar-bg">
    <div class="radar-sweep"></div>
    {#each [200, 350, 500] as r}
      <div class="radar-ring" style:width="{r*2}px" style:height="{r*2}px"></div>
    {/each}
  </div>

  <div class="launcher-content">
    <div class="game-title">
      <div class="title-top">HEX NAVAL</div>
      <div class="title-bottom">TACTICS</div>
      <div class="title-sub">TACTICAL FLEET ENGAGEMENT SYSTEM — v0.1.0</div>
    </div>

    <div class="menu-buttons">
      <button class="menu-btn primary" onclick={() => goto('/game')}>
        <span class="menu-btn-icon">⚓</span> START MATCH
      </button>
      <button class="menu-btn secondary" onclick={() => goto('/debug')}>
        <span class="menu-btn-icon">⚙</span> DEBUG SANDBOX
      </button>
      <button class="menu-btn secondary" onclick={() => goto('/tutorial')}>
        <span class="menu-btn-icon">📡</span> TUTORIAL
      </button>
    </div>

    <div class="build-info">BUILD 2025.01 — SEA MATCH ONLY</div>
  </div>
</div>

<style>
  .launcher {
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--bg-deep);
    position: relative;
    overflow: hidden;
  }

  .radar-bg {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
  }

  .radar-sweep {
    position: absolute;
    width: 1000px;
    height: 1000px;
    border-radius: 50%;
    background: conic-gradient(
      from 0deg,
      transparent 0deg,
      transparent 340deg,
      rgba(59, 130, 246, 0.08) 350deg,
      rgba(59, 130, 246, 0.15) 358deg,
      transparent 360deg
    );
    animation: radar-sweep 6s linear infinite;
  }

  .radar-ring {
    position: absolute;
    border-radius: 50%;
    border: 1px solid rgba(59, 130, 246, 0.08);
  }

  .launcher-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 48px;
  }

  .game-title {
    text-align: center;
  }

  .title-top {
    font-family: var(--font-title);
    font-size: 72px;
    font-weight: 700;
    letter-spacing: 0.3em;
    color: var(--text);
    line-height: 1;
    text-shadow: 0 0 40px rgba(59, 130, 246, 0.3);
  }

  .title-bottom {
    font-family: var(--font-title);
    font-size: 96px;
    font-weight: 700;
    letter-spacing: 0.5em;
    color: var(--primary);
    line-height: 1;
    text-shadow: 0 0 60px rgba(59, 130, 246, 0.4);
    margin-top: -8px;
  }

  .title-sub {
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.3em;
    color: var(--text-dim);
    margin-top: 16px;
  }

  .menu-buttons {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 280px;
  }

  .menu-btn {
    font-family: var(--font-title);
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    padding: 14px 28px;
    border-radius: 3px;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .menu-btn.primary {
    background: rgba(59, 130, 246, 0.12);
    border: 1px solid var(--primary);
    color: var(--primary-light);
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.15), inset 0 0 20px rgba(59, 130, 246, 0.05);
  }

  .menu-btn.primary:hover {
    background: rgba(59, 130, 246, 0.2);
    box-shadow: var(--glow-primary);
    transform: translateY(-2px);
  }

  .menu-btn.secondary {
    background: rgba(59, 130, 246, 0.04);
    border: 1px solid rgba(59, 130, 246, 0.15);
    color: var(--text-muted);
  }

  .menu-btn.secondary:hover {
    border-color: var(--primary);
    color: var(--primary-light);
    background: rgba(59, 130, 246, 0.08);
    transform: translateY(-1px);
  }

  .menu-btn-icon {
    font-size: 18px;
  }

  .build-info {
    font-family: var(--font-mono);
    font-size: 9px;
    letter-spacing: 0.2em;
    color: var(--text-dim);
    opacity: 0.6;
  }
</style>
