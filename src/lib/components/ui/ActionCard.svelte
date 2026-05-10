<script lang="ts">
  interface Props {
    id: string;
    name: string;
    cost: string;
    desc: string;
    color?: 'blue' | 'red';
    selected?: boolean;
    onclick?: () => void;
  }
  let { id, name, cost, desc, color = 'blue', selected = false, onclick }: Props = $props();
</script>

<div
  class="acard"
  class:atk={color === 'red'}
  class:selected
  role="button"
  tabindex="0"
  {onclick}
  onkeydown={(e) => e.key === 'Enter' && onclick?.()}
  data-action={id}
>
  <div class="acard-top">
    <div class="acard-name">{name}</div>
    <div class="acard-cost">{cost}</div>
  </div>
  <div class="acard-desc">{desc}</div>
</div>

<style>
  .acard {
    cursor: pointer;
    border: 1px solid rgba(59,130,246,0.12);
    background: linear-gradient(160deg, rgba(59,130,246,0.04), rgba(0,0,0,0.2));
    border-radius: 3px;
    padding: 10px;
    position: relative;
    overflow: hidden;
    transition: all 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    user-select: none;
    outline: none;
  }
  .acard::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(59,130,246,0.3), transparent);
  }
  .acard:hover, .acard:focus-visible {
    border-color: rgba(59,130,246,0.28);
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(59,130,246,0.08);
  }
  .acard.selected {
    border-color: var(--primary);
    transform: translateY(-1px);
    box-shadow:
      0 4px 8px rgba(0,0,0,0.5),
      0 12px 24px rgba(0,0,0,0.3),
      0 0 20px var(--primary-glow),
      0 0 0 1px var(--primary);
  }
  .acard.selected::before {
    background: linear-gradient(90deg, transparent, rgba(59,130,246,0.6), transparent);
  }

  /* Attack variant */
  .acard.atk {
    border-color: rgba(255,51,85,0.2);
    background: linear-gradient(160deg, rgba(255,51,85,0.04), rgba(0,0,0,0.2));
  }
  .acard.atk::before {
    background: linear-gradient(90deg, transparent, rgba(255,51,85,0.3), transparent);
  }
  .acard.atk:hover, .acard.atk.selected {
    border-color: var(--red);
    box-shadow: 0 0 16px rgba(255,51,85,0.15);
  }
  .acard.atk .acard-cost {
    border-color: rgba(255,51,85,0.2);
    background: rgba(255,51,85,0.06);
    color: var(--red);
  }

  .acard-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 6px;
  }
  .acard-name {
    font-family: var(--font-title);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--text);
  }
  .acard-cost {
    font-family: var(--font-mono);
    font-size: 10px;
    padding: 2px 6px;
    border-radius: 2px;
    border: 1px solid rgba(59,130,246,0.2);
    background: rgba(59,130,246,0.06);
    color: var(--primary);
  }
  .acard-desc {
    font-size: 10px;
    color: var(--text-muted);
    line-height: 1.4;
  }
</style>
