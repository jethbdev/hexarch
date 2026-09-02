# HEXARCH // Tactical Hex-Grid Mecha Skirmish

**HEXARCH** is a turn-based tactical sci-fi battleframe strategy game built with **SvelteKit 2**, **Svelte 5 (Runes)**, **Three.js**, and **Tailwind CSS v4**, rendered with an **Aspirants Cyber-Seraph Anime** visual aesthetic.

---

## ⚡ Key Features

- **Isometric 3D Hex Battlefield**: Real-time WebGL isometric combat rendering with elevation, line of fire, fog of war, and tactical weapon salvos.
- **Aspirants Anime Visual Identity**: Cyber-seraph anime characters, chamfered mecha geometry, neon laser blades, and speedlines.
- **8-Tier Competitive Rank Matrix**: Neural wing progression roadmap spanning *Initiate*, *Vanguard*, *Striker*, *Sentinel*, *Archon*, *Ascendant*, *Sovereign*, and *Apex*.
- **Commander Protocols & Armory**: 10+ strategic commander doctrines with unique passive traits, active protocols, and fleet synergies.
- **Dual-Theme Engine**: Seamless switching between **Cyber Dark Mecha** (`#070B12`) and **Light Silver Slate** (`#CBD5E1`).
- **Mission Control Admin**: Real-time server telemetry, bot difficulty tuning, economy balance, and match moderation.

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18.x or Bun >= 1.1.x

### Installation
```bash
# Install dependencies
npm install

# Setup Prisma database
npx prisma generate
bun x prisma db push

# Start development server
bun run dev
```

### Verification
```bash
# Type check Svelte & TypeScript (fast verification)
bun run check

# Preview production build (optional)
bun run preview
```

---

## 📚 Documentation & Design Bibles

- **[`docs/game-manual.md`](./docs/game-manual.md)**: Game Overview, Tactical Mechanics, Protocols & Turn Structure.
- **[`docs/unit-design-bible.md`](./docs/unit-design-bible.md)**: 11 Unit Classes × 2 Factions (Aegis / Void) Pure Vehicle & Combat Kinematics Spec (v6).
- **[`docs/commander-design-bible.md`](./docs/commander-design-bible.md)**: 10 Original Sci-Fi Commander Character Designs (v4).

---

## 🤖 AI Development Guidelines

For AI agents, LLM assistants, and contributors, detailed conventions and architectural guidelines are documented in **[`AGENTS.md`](./AGENTS.md)**.

