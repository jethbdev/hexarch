<script lang="ts">
  import { goto } from '$app/navigation';
</script>

<svelte:head>
  <title>HEX NAVAL TACTICS // MARVEL RIVALS HUD</title>
</svelte:head>

<div class="rivals-launcher-root">
  <!-- Dynamic Split Canvas Background -->
  <div class="split-canvas-bg">
    <div class="canvas-left-mint"></div>
    <div class="canvas-right-emerald">
      <div class="emerald-halftone"></div>
      <div class="emerald-corner-shard"></div>
    </div>
    <div class="decal-speedline-1"></div>
    <div class="decal-speedline-2"></div>
    <div class="decal-speedline-3"></div>
  </div>

  <div class="launcher-center-stage">
    <!-- Brand Title Badge -->
    <div class="brand-title-box">
      <div class="rivals-logo-emblem">
        <svg viewBox="0 0 100 100" class="w-16 h-16 text-white" fill="none">
          <path
            d="M18 78L18 22L36 22L62 60L62 22L80 22L80 78L62 78L36 40L36 78L18 78Z"
            fill="#facc15"
          />
          <path d="M48 20L58 10L68 20L48 20Z" fill="#ffffff" opacity="0.9" />
          <path d="M32 80L42 90L52 80L32 80Z" fill="#ffffff" opacity="0.9" />
        </svg>
      </div>
      <div class="title-top">HEX NAVAL</div>
      <div class="title-bottom">TACTICS</div>
      <div class="title-sub">TACTICAL FLEET ENGAGEMENT PROTOCOL // SEASON 04 ACTIVE</div>
    </div>

    <!-- Main Navigation Menu Actions -->
    <div class="menu-actions-stack">
      <button class="rivals-menu-btn btn-career-primary" onclick={() => goto('/client')}>
        <span class="btn-text">CAREER & FLEET LOBBY</span>
        <span class="btn-arrow">›</span>
      </button>

      <button class="rivals-menu-btn btn-play" onclick={() => goto('/game')}>
        <span class="btn-text">DEPLOY TO COMBAT</span>
        <span class="btn-arrow">›</span>
      </button>

      <div class="menu-sub-row">
        <button class="rivals-sub-btn" onclick={() => goto('/tutorial')}>
          <span>TUTORIAL & DOCTRINES</span>
        </button>
        <button class="rivals-sub-btn" onclick={() => goto('/debug')}>
          <span>TACTICAL SANDBOX</span>
        </button>
        <button class="rivals-sub-btn" onclick={() => goto('/admin')}>
          <span>COMMAND ADMIN</span>
        </button>
      </div>
    </div>

    <!-- Bottom Telemetry Status -->
    <div class="launcher-footer-bar">
      <div class="live-dot"></div>
      <span>SYS // SERVERS OPERATIONAL · MATCHMAKING ONLINE · BUILD 2026.08</span>
    </div>
  </div>
</div>

<style>
  .rivals-launcher-root {
    position: relative;
    height: 100vh;
    width: 100vw;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #0c1017;
    overflow: hidden;
  }

  .split-canvas-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 0;
  }

  .canvas-left-mint {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, #d4e4f0 0%, #e2edf5 50%, #c8dceb 100%);
    background-image: radial-gradient(rgba(0, 0, 0, 0.15) 1.2px, transparent 1.2px);
    background-size: 8px 8px;
    clip-path: polygon(0 0, 68% 0, 56% 100%, 0 100%);
  }

  .canvas-right-emerald {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, #38a169 0%, #2f855a 50%, #1e5a3c 100%);
    clip-path: polygon(68% 0, 100% 0, 100% 100%, 56% 100%);
  }

  .emerald-halftone {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(0, 0, 0, 0.18) 1.5px, transparent 1.5px);
    background-size: 8px 8px;
    opacity: 0.25;
  }

  .emerald-corner-shard {
    position: absolute;
    top: 0;
    right: 0;
    width: 180px;
    height: 180px;
    background: rgba(20, 35, 27, 0.85);
    clip-path: polygon(100% 0, 0 0, 100% 100%);
  }

  .decal-speedline-1 {
    position: absolute;
    top: 80px;
    left: 60px;
    width: 24px;
    height: 48px;
    background: rgba(15, 23, 42, 0.12);
    clip-path: polygon(0 0, 100% 50%, 0 100%);
  }

  .decal-speedline-2 {
    position: absolute;
    bottom: 90px;
    left: 40px;
    width: 28px;
    height: 56px;
    background: rgba(56, 189, 248, 0.8);
    clip-path: polygon(0 100%, 100% 0, 0 0);
  }

  .decal-speedline-3 {
    position: absolute;
    top: 40%;
    left: 20%;
    width: 16px;
    height: 80px;
    background: rgba(255, 255, 255, 0.6);
    transform: skewX(-20deg);
  }

  .launcher-center-stage {
    position: relative;
    z-index: 10;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 36px;
    padding: 30px 40px;
    background: rgba(18, 24, 36, 0.94);
    border: 1px solid #28364a;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(56, 189, 248, 0.15);
    clip-path: polygon(18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 18px);
    max-width: 600px;
    width: 90%;
  }

  .brand-title-box {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .rivals-logo-emblem {
    margin-bottom: 8px;
    filter: drop-shadow(0 0 16px rgba(245, 197, 24, 0.6));
  }

  .title-top {
    font-family: var(--f-hud);
    font-size: 52px;
    font-weight: 900;
    font-style: italic;
    letter-spacing: 0.08em;
    color: #ffffff;
    line-height: 1;
    transform: skewX(-6deg);
    text-shadow: 0 4px 16px rgba(0, 0, 0, 0.6);
  }

  .title-bottom {
    font-family: var(--f-hud);
    font-size: 68px;
    font-weight: 900;
    font-style: italic;
    letter-spacing: 0.12em;
    color: var(--rivals-gold);
    line-height: 0.9;
    transform: skewX(-6deg);
    text-shadow: 0 0 24px rgba(245, 197, 24, 0.5);
    margin-top: 4px;
  }

  .title-sub {
    font-family: var(--f-hud);
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 0.1em;
    color: #38bdf8;
    margin-top: 14px;
    text-transform: uppercase;
  }

  .menu-actions-stack {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
  }

  .rivals-menu-btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 24px;
    font-family: var(--f-hud);
    font-size: 18px;
    font-weight: 900;
    font-style: italic;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    border: none;
    transition: all 0.16s ease;
    transform: skewX(-10deg);
  }

  .rivals-menu-btn .btn-text {
    transform: skewX(10deg);
  }

  .rivals-menu-btn .btn-arrow {
    font-size: 20px;
    transform: skewX(10deg);
  }

  .btn-career-primary {
    background: linear-gradient(90deg, #facc15, #ca8a04);
    color: #000000;
    box-shadow: 0 4px 20px rgba(245, 197, 24, 0.4);
  }

  .btn-career-primary:hover {
    filter: brightness(1.1);
    transform: skewX(-10deg) translateY(-2px);
    box-shadow: 0 8px 28px rgba(245, 197, 24, 0.6);
  }

  .btn-play {
    background: linear-gradient(90deg, #38bdf8, #0284c7);
    color: #ffffff;
    box-shadow: 0 4px 20px rgba(56, 189, 248, 0.35);
  }

  .btn-play:hover {
    filter: brightness(1.1);
    transform: skewX(-10deg) translateY(-2px);
    box-shadow: 0 8px 28px rgba(56, 189, 248, 0.55);
  }

  .menu-sub-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin-top: 4px;
  }

  .rivals-sub-btn {
    padding: 10px 8px;
    font-family: var(--f-hud);
    font-size: 12px;
    font-weight: 900;
    font-style: italic;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: #cbd5e1;
    background: #141c28;
    border: 1px solid #28364a;
    cursor: pointer;
    transform: skewX(-8deg);
    transition: all 0.14s ease;
    text-align: center;
  }

  .rivals-sub-btn span {
    display: block;
    transform: skewX(8deg);
  }

  .rivals-sub-btn:hover {
    border-color: #38bdf8;
    background: #1d273a;
    color: #ffffff;
  }

  .launcher-footer-bar {
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: var(--f-hud);
    font-size: 11px;
    font-weight: 800;
    color: #94a3b8;
    letter-spacing: 0.06em;
    padding-top: 8px;
    border-top: 1px solid #28364a;
    width: 100%;
    justify-content: center;
  }

  .live-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #10b981;
    box-shadow: 0 0 8px #10b981;
  }
</style>
