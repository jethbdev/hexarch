# HEXARCH — Tactical Mecha Skirmish: Game Manual & Rulebook
### Version 6.0 — Aspirants Cyber-Seraph Anime Edition

---

## 1. Game Overview & Core Identity

**HEXARCH** is a fast-paced, turn-based tactical hex-grid mecha skirmish game set in the *Aspirants Mecha-Seraph* sci-fi anime universe. Two commanders—**Aegis Vanguard** (Player 1, Blue) and **Void Dominion** (Player 2, Red)—face off on a 224-tile floating arena in high-stakes tactical combat.

Combat combines **Action Point (AP) economy**, **Shield-Break and Stagger combos**, **Momentum AP refunds**, and cinematic **Commander Neural Awakening Ultimates**.

### Core Win Conditions
A player achieves instant victory upon satisfying either of the following conditions:
1. **Total Wipeout**: Destroying all 7 opposing enemy battleframes.
2. **Spire Overcharge (Objective Capture)**: Occupying the enemy's home **Control Spire** for **2 consecutive rounds** (or 1 round during *Prismatic Overdrive*).

---

## 2. Battlefield Geometry & Visual Map Diagram (224 Hexes)

The battlefield is a horizontally oriented flat-top hexagonal arena consisting of **18 columns (0–17) × 13 rows (0–12)**, totalling **224 playable hex tiles**.

Combat is oriented across a **Southwest-to-Northeast diagonal axis**:
- **Player 1 (Aegis / Blue)** deploys in the **Bottom-Left (SW)** across 5 diagonal depth bands (`❶` to `❺`).
- **Player 2 (Void / Red)** deploys in the **Top-Right (NE)** across 5 diagonal depth bands (`➊` to `➎`).
- **Contested Midfield** (154 neutral hexes) spans the center, featuring the neutral **Center Telemetry Spire `⟨◈⟩`**.

```
         Col:   0   1   2   3   4   5   6   7   8   9  10  11  12  13  14  15  16  17
──────────────────────────────────────────────────────────────────────────────────────────
Row  0 (Top) :      ⬡   ⬡   ⬡   ⬡   ⬡   ⬡   ⬡   ◆   ⬡   ⬡   ⬡   ➎   ➍   ➌  [◆]  ➊        [16 tiles] ◄── P2 Base Shard (Band ➋)
Row  1       :    ⬡   ⬡   ⬡   ⬡  [▲] [▲]  ⬡   ⬡   ⬡   ⬡   ⬡  [◆]  ➍   ➌   ➋   ➊        [17 tiles] ◄── P2 Base Shard (Band ➎)
Row  2       :  ❺   ⬡   ⬡   ⬡  [▲]  ⬡   ⬡   ⬡  🌀   ⬡   ⬡   ⬡   ➎   ➍   ➌   ➋   ➊    [18 tiles] (▲▲▲ = 3-Hex NW Bastion)
Row  3       :    ❺   ⬡   ⬡   ⬡   ⬡   ⬡   ⬡   ⬡   ⬡   ◆   ⬡   ⬡   ➎  [◆]  ➌   ➋        [17 tiles] ◄── P2 Base Shard (Band ➌)
Row  4       :  ❹   ❺   ⬡   ⬡   ◆   ⬡  [❚]  ⬡   ⬡   ⬡   ⬡   ⬡   ⬡   ➎   ➍   ➌   ➋    [18 tiles] (❚❚ = 2-Hex West Rampart)
Row  5       :    ❹  [◆]  ⬡  🌀   ⬡  [❚]  ⬡   ⬡   ⬡   ⬡   ⬡   ⬡   ⬡   ➎  [◆]  ➌        [17 tiles] ◄── P1/P2 Base Shards
Row  6 (Mid) :  ❸   ❹   ❺   ⬡   ⬡   ⬡   ⬡   ⬡  ⟨◈⟩ ⟨◈⟩  ⬡   ⬡   ⬡   ⬡   ⬡   ➎   ➍   ➌    [18 tiles] (Center Telemetry Spire)
Row  7       :   [◆]  ❹   ❺   ⬡   ⬡   ⬡   ⬡   ⬡  [❚]  ⬡  🌀   ⬡  [◆]  ⬡   ⬡   ➎   ➍        [17 tiles] ◄── P1/P2 Base Shards
Row  8       :  ❷   ❸   ❹   ❺   ⬡   ⬡   ⬡   ⬡  [❚]  ⬡   ◆   ⬡   ⬡   ⬡   ⬡   ⬡   ➎   ➍    [18 tiles] (❚❚ = 2-Hex East Rampart)
Row  9       :    ❷  [◆]  ❹   ❺   ⬡   ⬡   ◆   ⬡   ⬡   ⬡   ⬡   ⬡   ⬡   ⬡   ⬡   ⬡   ➎        [17 tiles] ◄── P1 Base Shard (Band ❸)
Row 10       :  ❶   ❷   ❸   ❹   ❺   ⬡   ⬡  🌀   ⬡   ⬡   ⬡  [▼]  ⬡   ⬡   ⬡   ⬡   ⬡   ➎    [18 tiles] (▼▼▼ = 3-Hex SE Bastion)
Row 11       :    ❶   ❷   ❸  [◆]  ⬡   ⬡   ⬡   ⬡   ⬡  [▼] [▼]  ⬡   ⬡   ⬡   ⬡   ⬡   ⬡        [17 tiles] ◄── P1 Base Shard (Band ❺)
Row 12 (Bot) :      ❶  [◆]  ❸   ❹   ❺   ⬡   ⬡   ⬡   ◆   ⬡   ⬡   ⬡   ⬡   ⬡   ⬡   ⬡        [16 tiles] ◄── P1 Base Shard (Band ❷)
──────────────────────────────────────────────────────────────────────────────────────────
                                                                          TOTAL = 224 TILES
```

### Deployment & Feature Legend
- `❶` / `➊` **Tier 1 (Core Sanctuary)**: Deepest backline zone (6 hexes).
- `❷` / `➋` **Tier 2 (Rear Defense)**: Artillery & heavy support zone (6 hexes).
- `❸` / `➌` **Tier 3 (Reserve Line)**: Mid-base response zone (7 hexes).
- `❹` / `➍` **Tier 4 (Staging Line)**: Vanguard frontliner staging zone (7 hexes).
- `❺` / `➎` **Tier 5 (Perimeter Edge)**: Forward skirmish border zone (9 hexes).
- `[◆]` **Base Fortification Shards**: 5 fixed cover shards inside each player's base (leaving 30 free deployable tiles).
- `[▲▲▲]` / `[▼▼▼]` **3-Hex Mega-Shard Bastions**: Two 3-hex contiguous crystalline monoliths in the outer NW and SE lanes.
- `[❚❚]` **2-Hex Crystal Ridges**: Two 2-hex defensive ramparts flanking the Center Spire approach.
- `◆` **Midfield Single Shards**: 6 tactical single-tile cover pillars.
- `🌀` **Energy Vortices**: 4 gravity anomaly hazards (dealing 15 shield decay to adjacent units).
- `⟨◈⟩` **Center Telemetry Spire**: Neutral objective anchor at `Cols 8–9, Row 6`.
- `⬡` **Contested Open Deck**: Passable midfield battle terrain.


---

## 3. Match Lifecycle & Sequence

Every match transitions sequentially through four distinct phases:

```mermaid
flowchart LR
    A["1. Commander & Fleet Draft"] --> B["2. Spire & Squad Deployment"]
    B --> C["3. Tactical Battle Phase"]
    C --> D["4. Victory Resolution"]
```

### Phase 1: Commander & Fleet Draft
1. **Commander Selection**: Both players secretly lock in 1 of 10 anime Commanders.
2. **Fleet Draft**: Each player drafts **7 units from the 11 unit classes** into their battle fleet (max 1 of each class, except *Swarm* drones which may be taken up to 2).

### Phase 2: Spire & Squad Deployment
1. **Home Spire Placement**: Player 1 places their **Home Control Spire** on any valid hex in **Bands ❶ or ❷**. Player 2 places their Home Spire in **Bands ➊ or ➋**.
2. **Unit Deployment**: Players deploy their 7 battleframes onto any free hexes within their **5-band deployment zone (❶–❺ / ➊–➎)**.

### Phase 3: Tactical Battle Phase
- Round-based tactical combat begins with active **Fog of War**. Players alternate turns executing moves, attacks, and commander abilities.

### Phase 4: Match Resolution
- Match ends immediately upon eliminating all 7 enemy units or capturing the enemy Home Spire.

---

## 4. Action Point (AP) & Momentum Economy

```
• Base Turn AP: 2 AP
• Max Turn AP (with Momentum): 3 AP
• Momentum Surge Trigger: +1 AP immediately upon scoring a SHIELD BREAK or UNIT KILL (Max +1/turn)
```

Combat uses a crisp, deterministic AP economy designed for high tactical momentum:

### Turn Cycle
- **Round (1-indexed)**: Consists of Player 1's turn followed by Player 2's turn.
- **Active Turn**: The active player receives **2 Base AP**.
- Unused AP does not carry over to subsequent turns.

### Unit Action Restrictions
During a single player turn, each individual unit is subject to two limits:
- `hasMoved`: Max **1 Move** action per turn.
- `hasActed`: Max **1 Major Action** per turn (Attack, Ability, Scan, or Defend).

### Available Commands & AP Costs

| Command | AP Cost | Constraints & Prerequisites | Tactical Effect |
|---|:---:|---|---|
| **Move** | **1 AP** | Passable terrain; path within movement range; `!hasMoved`. | Traverses shortest hex path. Movement points consumed by terrain. |
| **Attack** | **1 AP** | Enemy within range; clear Line of Sight (LOS); `!hasActed`. | Fires primary weapon, dealing direct damage to target's Shield/Hull. |
| **Ability** | **1 AP** | Ability off cooldown (`cooldown == 0`); not EMP-disabled; `!hasActed`. | Executes unique class tactical ability; initiates cooldown timer. |
| **Defend** | **1 AP** | Unit active; `!hasActed`. | Enters defensive stance. Reduces all incoming damage by **50%** (or **75%** under *Kordan* doctrine) for 1 round. |
| **Scan** | **1 AP** | Unit has sensor capability (Scout); `!hasActed`. | Uncovers all hexes within `vision + 2` radius through fog for 1 turn. |
| **End Turn** | **0 AP** | None. | Ends active turn; passes initiative to opponent or triggers End-of-Round resolution. |

---

---

## 5. Vision, Fog of War & Line of Sight (LOS)

Information is a tactical weapon in HEXARCH. The battlefield is shrouded in three visibility states:

```mermaid
flowchart TD
    A["1. Black Fog (Unexplored)\n• Never surveyed\n• Map terrain and enemies hidden"] --> B["2. Gray Fog (Explored)\n• Arena geometry & shards visible\n• Enemy units hidden"]
    B --> C["3. Active Vision (Visible)\n• In LOS of living ally or Spire\n• Real-time enemy positions revealed"]
```

### 1. The Three Fog States
1. **Black Fog (Unexplored)**: Hexes never surveyed by any allied unit. Pitch black.
2. **Gray Fog (Explored)**: Hexes previously surveyed. Permanent arena geometry, **Energy Shards**, and **Energy Vortices** remain visible, but enemy units and real-time movements are completely hidden.
3. **Active Vision (Visible)**: Hexes currently within the active vision radius and unobstructed Line of Sight of at least one living allied battleframe or held Control Spire.

### 2. Line of Sight (LOS) & Raycasting
Attacks, targetable abilities, and real-time vision require an unobstructed Line of Sight (LOS) traced between hex centers:
- **Energy Shards (`energy_shard`)**: Dense crystalline formations that **completely block Line of Sight**. Units hiding behind shards cannot be targeted by direct-fire attacks (Marksman, Skirmisher, Vanguard).
- **Hardlight Barricades (`hardlight_wall`)**: **Block Line of Sight** until destroyed.
- **Energy Vortices (`energy_vortex`)**: Translucent energy spirals that **DO NOT block Line of Sight**—lasers, railgun slugs, and missile arcs can pass directly through a vortex (though entering or standing adjacent causes shield decay).
- **High-Angle Siege Exception**: The **Breaker** (Howitzer) fires high-angle ballistic parabolic shells that can arc over Energy Shards and obstacles to hit targets without direct LOS.

### 3. Stealth & Sensor Detection (True Sight)
- **Phase Cloak (Phantom)**: When active, the Phantom becomes completely invisible in both Gray Fog and Active Vision.
  - Stealthed units cannot be targeted by direct attacks.
  - Stealthed units **do not trigger enemy Reaction Attacks** when moving through adjacent hexes.
  - Attacking or sustaining AoE splash damage instantly breaks cloak and reveals the unit.
- **Sensor Suite & Detection (Scout / Vantis)**:
  - **Scouts** possess high-frequency sensor arrays that passively detect and reveal any stealthed Phantom within their **6-tile vision radius**.
  - **Laser Paint**: Scouts can paint a target, removing its stealth and marking it for **+50% bonus critical damage** on the next friendly strike.

---

## 6. Combat Actions: Attack, Defend & Reaction Attacks

Combat actions are governed by the AP economy and tactical threat zones:

### 1. Attack Command (1 AP)
- **Execution**: Unit fires its primary weapon at an enemy within range and unobstructed Line of Sight.
- **Damage Sequence**:
  1. Attacks damage the target's **Shield first**.
  2. If the hit reduces Shield to 0 $\rightarrow$ triggers **SHIELD BREAK & STAGGER** (see Section 7).
  3. If Shield is already depleted $\rightarrow$ damages Hull directly with **+50% Stagger Crit multiplier**.

### 2. Defend Command (1 AP)
- **Execution**: Unit enters a fortified defensive stance (`isDefending = true`) until the start of its next turn.
- **Tactical Effects**:
  - Reduces all incoming damage by **50%** (or **75%** under Commander *Kordan* doctrine).
  - **Shield Preservation**: Makes it twice as difficult for enemy focus-fire to trigger a Shield Break.
  - Recommended for frontline anchors (Vanguard) holding choke points or defending the Home Spire.

### 3. Reaction Attacks (Opportunity Fire / Threat Zones)
Every combat battleframe projects a **Reaction Threat Zone** into all 6 immediately adjacent hexes (`range = 1`).

```
         ⬡       ⬡
           \   /
        ⬡ ──[UNIT]── ⬡   ◄── Reaction Threat Zone (Range = 1)
           /   \
         ⬡       ⬡
```

- **Trigger**: When an active enemy unit moves into, through, or out of an adjacent hex during its turn.
- **Limit**: Each unit may execute at most **1 Reaction Attack per round** (`hasReacted = true`).
- **Resolution**: Defending unit immediately fires a free opportunity counter-attack against the moving enemy before further actions take place.

### 4. Specialized Reaction & Overwatch Archetypes
- **Sentinel (Overwatch Battery)**: Projects a massive **Range 3 Overwatch Zone** (`Zone Lockdown`), firing free reaction flak bursts at any enemy stepping within 3 hexes.
- **Vindicator (Counter-Striker)**: Features *Retribution Pods* that automatically fire a free 25-damage retaliatory rocket volley back at the attacker whenever hit by enemy fire.

### 5. Countering Reaction Attacks
Players can bypass or disable enemy reaction threat zones using specific tactical counters:
- 💥 **Shield Break / Stagger**: Breaking an enemy's shield disables its reaction zone until its next turn.
- ⚡ **EMP / Jamming**: Disabling an enemy with the **Jammer's EMP** or **Voltessa's Ultimate** silences all reaction fire.
- 👻 **Phase Stealth**: The **Phantom** moves invisibly through enemy reaction zones without triggering opportunity fire.
- 🛡️ **Armor Push**: The **Vanguard's** *Armor Push* grants complete immunity to all reaction attacks for 1 round.


---

## 7. Health, Shield & Stagger Combat Pipeline

Units possess two distinct health pools: **Shield (Barrier HP)** and **Hull (Armor HP)**.

```mermaid
flowchart LR
    A["1. Max Shield (Blue)"] -->|"Attacks / Abilities"| B["2. SHIELD BREAK!"]
    B --> C["3. STAGGER STATE\n• Reactions Disabled\n• +50% Crit Damage Taken"]
    C -->|"Direct Hull Strikes"| D["4. Unit Destroyed\n(Momentum AP Refund)"]
```

### 1. Shield Absorption
- Incoming damage damages **Shields first**. No damage leaks into Hull HP while Shields are greater than 0.
- **Shield Regeneration**: If a unit takes **no damage for 1 full round**, its shield automatically regenerates by **+50% of maximum capacity** at round start.

### 2. Shield Break & Stagger State
- When an attack reduces a unit's Shield to exactly 0, the unit enters **STAGGER** until the start of its next turn:
  - **Reaction Zone Disabled**: Staggered units cannot perform opportunity/reaction attacks.
  - **Prismatic Vulnerability**: All subsequent attacks directly hitting Hull HP deal **+50% Critical Damage**.
  - **Momentum Surge**: The attacking player immediately gains **+1 Bonus AP** (raising their turn AP to 3).

### 3. Damage Calculation Formula
$$\text{Final Damage} = \lfloor (\text{Base Damage} \times \text{Stagger Mod} \times \text{Mark Mod} \times \text{Defend Mod}) + \text{Doctrine Bonus} \rfloor$$

- **Base Damage**: Attacker's weapon stat.
- **Stagger Mod**: `1.50` (+50%) if target is in Stagger state; otherwise `1.0`.
- **Mark Mod**: `1.50` (+50%) if target is painted by Scout *Mark Target*; otherwise `1.0` (consumed on hit).
- **Defend Mod**: `0.50` (50% reduction in Defend stance) or `0.25` (75% with Kordan doctrine).

---

## 8. The 10 Commanders: Doctrine & Neural Awakening

Commanders provide a permanent **Passive Doctrine** and charge a **Neural Resonance Gauge (0–100%)** through battle actions to unleash game-changing **Awakening Ultimates (0 AP cost)**.

```
Resonance Gauge Charge Rates:
• Dealing Attack Damage: +10%
• Absorbing Hits on Shield: +5%
• Scoring a Shield Break: +15%
• Eliminating an Enemy Unit: +20%
• Holding the Center Telemetry Spire: +15% per round
```

| # | Commander | Role | Passive Doctrine Aura | Neural Awakening Ultimate (0 AP / 100% Charge) |
|---|---|---|---|---|
| 1 | **Zephyra** | Mobility / Recon | All allies +1 Move on Rounds 1–2; +10% evasion. | **Slipstream Mirage**: All allies gain +2 Move, ignore terrain costs, and pass through enemy units for 1 round. |
| 2 | **Kordan** | Heavy Defense | Defend stance grants 75% damage reduction; +20% Shield capacity. | **Aegis Bastion**: Deploys an invulnerable 150 HP hardlight barrier on all frontline allies for 1 round. |
| 3 | **Vantis** | Intelligence / Tech | All units +1 Vision; reveals stealthed units at +1 range. | **Omni-Grid Surveillance**: Reveals the entire map for 2 rounds and paints all enemies with *Mark Target* (+50% damage). |
| 4 | **Nyxara** | Stealth / Infiltration | Stealth units gain +15 bonus damage on initial strike from cloak. | **Void Eclipse**: Instantly cloaks all allied units for 1 round and resets their ability cooldowns by 1. |
| 5 | **Voltessa** | Disruption / EW | Reduces all Hacker & Jammer ability cooldowns by 1. | **Null-Cascade EMP**: Globally discharges an EMP pulse, stripping 50% shields and disabling all enemy abilities for 1 round. |
| 6 | **Solenne** | Support / Repair | Healing and repair effects boosted by +30%; nanites cleanse status debuffs. | **Prismatic Restoration**: Globally restores 60 Shield and 40 Hull to all living allies and resets Stagger states. |
| 7 | **Ragnok** | Siege / Devastation | Breaker and Artillery blast radius increased by +1 hex. | **Orbital Calamity**: Calls down a 3-hex devastating orbital rail strike dealing 80 damage and heavy collision displacement. |
| 8 | **Icarielle** | Precision Overwatch | Reaction attacks gain +25% damage and ignore 50% target defense. | **Hyper-Velocity Stride**: Marksman and Sentinel units gain infinite Line of Sight and guaranteed critical hits for 1 round. |
| 9 | **Kestrix** | Counter-Striker | First counter-attack each round deals +35% bonus retaliation damage. | **Vengeance Protocol**: For 1 round, any ally taking damage immediately fires a free 100% power retaliation shot at the attacker. |
| 10 | **Seraphine** | Vanguard Leader | First offensive attack each round deals +20% damage; frontliners gain +10 Shield. | **Seraph Divine Judgment**: Smites target 2-hex radius for 60 direct damage and grants all allies +1 AP on their next turn. |

---

## 9. Unit Rosters & Combat Specifications (11 Classes)

Players draft **7 units** from these 11 classes:

| # | Unit Class | Shield | Hull | Move | Range | Damage | Vision | Tactical Role | Ability (Cooldown / Effect) |
|---|---|:---:|:---:|:---:|:---:|:---:|:---:|---|---|
| 1 | **Vanguard** | 60 | 120 | 3 | 1 | 35 | 3 | Frontline Anchor | **Armor Push** *(CD: 3)*: Rams adjacent enemy 1 hex back; grants reaction immunity for 1 round. |
| 2 | **Breaker** | 30 | 70 | 2 | 5 | 50 | 4 | Heavy Siege | **Cluster Shell** *(CD: 3)*: High-angle artillery shell dealing full damage at target hex and 50% AoE splash across 1 radius. |
| 3 | **Marksman** | 40 | 50 | 3 | 4 | 45 | 4 | Precision Sniper | **Rail Overcharge** *(CD: 3)*: Fires high-velocity magnetic slug dealing +20 bonus damage and piercing through barriers. |
| 4 | **Scout** | 30 | 40 | 5 | 2 | 20 | 6 | Recon & Paint | **Laser Paint** *(CD: 2)*: Paints enemy within Range 3; target takes +50% bonus damage on next friendly attack. |
| 5 | **Phantom** | 30 | 40 | 4 | 2 | 45 | 3 | Stealth Assassin | **Phase Cloak** *(CD: 4)*: Enters stealth for 2 rounds; immune to direct targeting and reaction fire until attacking. |
| 6 | **Jammer** | 40 | 50 | 3 | 3 | 15 | 5 | EW Disruptor | **Frequency Jam** *(CD: 3)*: Emits omnidirectional EMP field disabling enemy abilities in a 2-hex radius for 1 round. |
| 7 | **Medic** | 40 | 60 | 4 | 2 | 15 | 4 | Repair Tender | **Nanite Surge** *(CD: 2)*: Restores 40 Shield and 25 Hull to adjacent ally; removes Stagger state. |
| 8 | **Sentinel** | 50 | 90 | 0 | 3 | 30 | 4 | Stationary Flak | **Zone Lockdown** *(CD: 3)*: Projects 360° threat zone; fires free reaction attacks against any unit entering range 3. |
| 9 | **Vindicator** | 50 | 100 | 3 | 2 | 30 | 3 | Counter-Tank | **Retribution Pods** *(Passive)*: Automatically retaliates with a 25-damage rocket volley whenever hit by enemy fire. |
| 10 | **Skirmisher**| 40 | 50 | 5 | 2 | 25 | 4 | Hit-and-Run | **Strafing Dash** *(CD: 2)*: Strikes target enemy and gains an immediate free 1-tile bonus reposition move. |
| 11 | **Swarm** | 20 | 30 | 4 | 2 | 15 | 4 | Screener Drone | **Network Link** *(Passive)*: Damage increases by +10 for each additional allied Swarm drone adjacent to the target. |

---

## 10. Terrain, Prismatic Features & Cover

| Terrain / Feature | Move Cost | Blocks Movement? | Blocks LOS? | Tactical Property & Interaction |
|---|:---:|:---:|:---:|---|
| **Open Deck (`open`)** | 1 | No | No | Standard arena deck. Normal movement. |
| **Energy Shard (`energy_shard`)** | Impassable | **Yes** | **Yes** | Dense faceted crystal shard cluster. Completely blocks ground movement and line of sight. Provides solid surface for kinetic collision damage. |
| **Energy Vortex (`energy_vortex`)** | Impassable | **Yes** | **No** | Twisting gravity anomaly / energy vortex. Blocks movement, but allows line of sight (lasers & railguns pass through). Units ending turn adjacent suffer **15 Shield Decay**. |
| **Prismatic Flux Vent (`flux_vent`)** | 1 | No | No | Interactive power tile. Ending turn on a vent grants **+1 Bonus AP** on next turn or **+15% Ultimate charge**. |
| **Hardlight Barricade (`hardlight_wall`)** | Impassable | **Yes** | **Yes** | Destructible cover (40 HP). Absorbs direct fire until pulverized by heavy ordnance. |
| **Grav-Catapult Pad (`grav_pad`)** | 1 | No | No | Kinetic vector tile. Stepping on pad instantly propels the unit **+2 hexes forward** in the pad's arrow direction. |

---

## 11. Control Spires & Sudden Death (Prismatic Overdrive)

### Spire Capture Rules
1. **Home Control Spire**:
   - Anchored in Band ❶/❷ (Blue) or Band ➊/➋ (Red).
   - Occupying the enemy's Home Spire increments Capture Progress (+1).
   - Reaching **2 Progress** triggers an instant **Objective Capture Victory**.
2. **Neutral Center Spire `⟨◈⟩`**:
   - Located at `Cols 8–9, Row 6`.
   - Occupying grants permanent **+15% Commander Resonance per round** and clears midfield Fog of War.

### Prismatic Overdrive (Round 6+ Sudden Death)
If a match reaches **Round 6**, the arena enters **Prismatic Overdrive**:
- **Instant Capture**: Home Spire capture requirement drops from 2 rounds to **1 round**.
- **Hyper-Mobility**: All battleframes gain **+1 Movement Range**.
- **Lethality Surge**: All attack damage increases by **+25%**.
- **Guarantees decisive, thrilling match conclusions within 8–12 minutes.**

---

## 12. Companion Design Documents
- **[`docs/unit-design-bible.md`](./unit-design-bible.md)**: Visual asset styling, prompts, palettes, and kinematic transforms for all 11 unit classes and control points.
- **[`docs/commander-design-bible.md`](./commander-design-bible.md)**: Visual character design sheets, prompts, palettes, and A-pose orthographic specs for all 10 anime commanders.

