# AGENTS.md — AI Agent Guidelines & Architecture Manual for Hexarch

> **Project**: HEXARCH (Tactical Hex-Grid Turn-Based Sci-Fi Mecha Combat Game)  
> **Framework**: SvelteKit 2 + Svelte 5 (Runes mode: `$state`, `$derived`, `$props`, `$effect`)  
> **Styling**: Tailwind CSS v4 + Custom Aspirants Cyber-Seraph Design Tokens  
> **3D Graphics Engine**: Three.js + WebGL (Isometric Tactical Hex Battlefield)  
> **Database & Auth**: SQLite / PostgreSQL via Prisma ORM + Better-Auth  

---

## 1. Core Mission & Design Identity

Hexarch is a high-tempo tactical turn-based battleframe simulation set in the *Aspirants Mecha-Seraph* universe. 
- **Aesthetic**: Futuristic high-tech anime, cyan laser energy blades, chamfered mecha panels, celestial seraph halos, speed lines, and holographic HUD telemetry.
- **Color Philosophy**:
  - **Cyber Dark Mecha** (Default theme): `#070B12` (deep space background), `#0E1522` / `#131C2A` (deck panels), `#4DD9FF` (neon cyan laser accents), `#FDE047` (Apex divine gold).
  - **Light Silver Slate**: `#CBD5E1` (slate silver background), `#E8ECF0` (light deck panels), `#FFFFFF` (cards), `#0284C7` (high-tech cyan).
- **Typography**:
  - Headings / Display: `'Chakra Petch'`, `'Rajdhani'`, `'Barlow Condensed'`, sans-serif
  - Telemetry / Subtitles: `'Rajdhani'`, sans-serif (`.font-tech`)
  - Body: `'Plus Jakarta Sans'`, sans-serif

---

## 2. Directory Structure & Key Paths

```
hexarch/
├── src/
│   ├── app.css                  # Tailwind v4 import, CSS variables, chamfer clip-paths, custom scrollbars
│   ├── app.html                 # Pre-hydration theme initialization, Google Fonts
│   ├── lib/
│   │   ├── animations/          # Tactical VFX, attack/defend scheduler, projectile arcs
│   │   ├── assets/              # Icons, badges, brand assets
│   │   ├── auth-client.ts       # Better-Auth client helpers
│   │   ├── components/
│   │   │   ├── admin/           # Mission Control analytics, user management, game moderation
│   │   │   ├── client/          # TopNav, modals (Matchmaking, ModeSelect, Purchase, Recharge)
│   │   │   ├── common/          # HeroSlot, RankIcon, DiamondEmblem, HudButton, FilterTabs, SpeedLines
│   │   │   ├── game/            # 3D Hex Canvas, tactical HUD, unit status bars, turn timer
│   │   │   └── layout/          # GameLayout, ViewportFrame
│   │   ├── data/                # Protocols, unit skins, mock profiles
│   │   ├── engine/              # Hex grid math, unit movement, fog of war, damage calculation
│   │   ├── server/              # Prisma DB queries, auth configuration, server load helpers
│   │   └── stores/              # Theme store (`theme.ts`), game state, audio settings
│   └── routes/
│       ├── +layout.svelte       # Root layout (CSS imports, font preconnect)
│       ├── +page.svelte         # Game launcher & direct battle deployment
│       ├── auth/                # Operative Neural Sync login/registration
│       ├── game/                # Active 3D Hex battlefield match
│       ├── tutorial/            # Tactical Academy training modules
│       ├── (admin)/admin/       # Mission Control operations dashboard
│       └── client/              # Main Pilot Interface
│           ├── +layout.svelte   # TopNav wrapper
│           ├── +page.svelte     # Main Lobby (HeroSlot anime stage, mode dossier, start battle)
│           ├── fleet/           # Mecha Armory (unit specs, 3D pedestal, weapon loadouts)
│           ├── commanders/      # Protocol doctrines & tactical dossiers
│           ├── shop/            # Commissary & limited-time supply drops
│           ├── leaderboard/     # Competitive Protocol (Top 3 Podium & 8-Tier Progression)
│           ├── profile/         # Operative identity, medals, match replays
│           ├── settings/        # Theme switcher, audio/video configurations
│           ├── inbox/           # High Command comms dispatch & reward claims
│           └── customize/       # Tactical Vault (battleframe skins, arenas, audio packs)
├── ui-v2/                       # Standalone reference design mockup (React/Tailwind prototype)
├── docs/                        # In-depth technical and architectural documentation
└── prisma/                      # Database schema & migrations
```

---

## 3. Svelte 5 Runes & Scripting Conventions

Always write **Svelte 5 Runes**; do not use legacy Svelte 3/4 reactivity (`let count = 0`, `$:`):

```svelte
<script lang="ts">
  // 1. Props with TypeScript interfaces
  interface Props {
    title: string;
    level?: number;
    onSelect?: (id: string) => void;
  }
  let { title, level = 1, onSelect }: Props = $props();

  // 2. Reactive State
  let activeTab = $state<'overview' | 'specs'>('overview');
  let isInspectOpen = $state(false);

  // 3. Derived State
  const progressPct = $derived(Math.min(100, level * 10));
  const isMaxLevel = $derived.by(() => level >= 50);

  // 4. Effects (lifecycle / side effects)
  $effect(() => {
    // runs when reactive dependencies change
  });
</script>
```

---

## 4. Design System & UI Components Rules

1. **Buttons**: Use `$lib/components/common/HudButton.svelte` for all primary, secondary, danger, and CTA actions. It provides skewed mecha chamfers, hover sound triggers, and cyan glowing states.
2. **Rank Crests**: Use `$lib/components/common/RankIcon.svelte` with 8 tiers:
   - `initiate` (Tier 1, Mint `#2DD4BF`)
   - `vanguard` (Tier 2, Sky `#38BDF8`)
   - `striker` (Tier 3, Indigo `#6366F1`)
   - `sentinel` (Tier 4, Purple `#A855F7`)
   - `archon` (Tier 5, Crimson `#F43F5E`)
   - `ascendant` (Tier 6, Solar Gold `#FACC15`)
   - `sovereign` (Tier 7, Crimson Nova `#EF4444`)
   - `apex` (Tier 8, Divine Gold + Platinum + Amethyst `#FDE047`)
3. **Chamfered Panel Geometry**:
   - `.clip-chamfer-sm`, `.clip-chamfer-md`, `.clip-chamfer-lg` (Angled corners)
   - `.clip-diagonal-tr`, `.clip-diagonal-bl`, `.clip-diagonal-dual` (Tactical cards)
   - `.clip-skew-cta` (Angled call-to-action buttons)
4. **Theme Support (Dark/Light)**:
   - Tailwind v4 classes must use selector-based dark variants: `dark:bg-[#0E1522]`, `dark:text-white`, `dark:border-[#1E2B3E]`.
   - Never rely on media queries for theme styling. Always respect the `$theme` store and `data-theme="dark"` / `data-theme="light"` attributes.
5. **Scrollbars**:
   - For horizontal carousels: Use `scrollbar-none scroll-smooth`.
   - For scrollable lists: Use `custom-scrollbar`.

---

## 5. Development & Verification Commands

```bash
# Install dependencies
bun install

# Start local development server
bun run dev

# Run TypeScript & SvelteKit type checks (PRIMARY VERIFICATION COMMAND)
bun run check

# Preview production build locally (if needed)
bun run preview
```

---

## 6. Golden Rules for AI Agents

1. **Strictly Verify via Typecheck, DO NOT Run Build**: AI agents must **STRICTLY NOT** run `bun run build` / `npm run build` to verify tasks. Instead, always run `bun run check` (`svelte-check`) to verify TypeScript and Svelte template syntax quickly without triggering full bundler builds.
2. **Never Break Runes Syntax**: Always use `$state`, `$derived`, `$props`, `$effect`. Never use `$:` or export let.
3. **Maintain 1:1 Design Parity with `ui-v2`**: When adjusting any screen or component in `src/routes/client/*`, cross-reference `ui-v2/src/components/screens/*` to preserve visual hierarchy, padding, typography, chamfers, and badges.
4. **Preserve Documentation Integrity**: Update `docs/` and `AGENTS.md` whenever adding new architecture modules, unit types, or commander doctrines.
