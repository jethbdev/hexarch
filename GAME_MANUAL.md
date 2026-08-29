# Hex Naval Tactics (HexArch) — Game Overview, Mechanics & Rulebook

---

## 1. What is this Game?

**Hex Naval Tactics** (built on the *HexArch* engine) is a turn-based tactical hex-grid wargame. Two commanders—**Blue Fleet/Force** (Player 0) and **Red Fleet/Force** (Player 1)—face off on a procedurally generated, horizontally mirrored battlefield in either **Sea** (naval fleet warfare) or **Land** (armored division warfare) theaters.

Matches emphasize high-stakes positioning, vision control through **Fog of War**, specialized unit synergies, **Action Point (AP)** economy management, and tactical doctrine customization via **Command Protocols**.

### Core Win Conditions
A player wins immediately upon achieving either of the following:
1. **Total Elimination**: Destroying all opposing units on the board.
2. **Objective Capture**: Occupying the enemy's home **Control Point** for **2 consecutive rounds**.

---

## 2. Match Structure & Phases

Every match transitions sequentially through four distinct phases:

```mermaid
flowchart LR
    A["1. Protocol Pick"] --> B["2. Fleet Setup / Deploy"]
    B --> C["3. Battle Phase"]
    C --> D["4. Match Victory / Defeat"]
```

1. **Protocol Phase (`protocol`)**: Both commanders secretly select one of **10 Command Protocols** to augment their strategic doctrine for the entire match.
2. **Setup Phase (`setup`)**:
   - Commanders place up to **7 units** in their designated flank deployment zones.
   - **Blue Deployment**: Columns `0` through `4` (Left flank).
   - **Red Deployment**: Columns `15` through `19` (Right flank).
   - Base **Control Points** are anchored at Column `1` for Blue and Column `18` for Red.
3. **Battle Phase (`battle`)**: Tactical combat begins. Fog of War shrouds the battlefield, and players alternate taking turns.
4. **End Phase (`end`)**: Game state locks upon victory condition validation (Elimination or Capture).

---

## 3. Turn & Action Point (AP) Economy

Combat is governed by strict round cycles, turns, and an Action Point budget.

### Turn Cycle
- **Round (1-indexed)**: Composed of Player 0's turn followed by Player 1's turn.
- **Player Turn**: The active player receives **2 Action Points (AP)**.
- Unused AP does **not** carry over across turns.

### Unit Action Restrictions
During a single turn, each individual unit is constrained by two flags:
- `hasMoved`: A unit can execute at most **1 Move** action per turn.
- `hasActed`: A unit can execute at most **1 Major Action** per turn (Attack, Ability, Scan, or Defend).

### Available Commands & AP Costs

| Command | AP Cost | Requirements & Constraints | Effect |
| :--- | :---: | :--- | :--- |
| **Move** | **1 AP** | Target within movement range; terrain passable; not already moved this turn (`!hasMoved`). | Traverses shortest hex path. Movement points consumed vary by terrain type. |
| **Attack** | **1 AP** | Enemy unit within attack range; clear Line of Sight (LOS); `!hasActed`. | Deals base unit damage (modified by defensive stance, mark targets, protocols). |
| **Ability** | **1 AP** *(2 AP for Dreadnought)* | Ability off cooldown (`cooldown == 0`); unit not disabled by EMP; `!hasActed`. | Executes unique unit-specific tactical skill. Triggers cooldown timer. |
| **Scan** | **1 AP** | Unit must be a recon/scout type; `!hasActed`. | Uncovers all hexes within `vision + 2` radius through fog. May grant bonus move under *Logistics Protocol*. |
| **Defend** | **1 AP** | Unit alive; belongs to active player; `!hasActed`. | Enters defensive stance (`isDefending = true`). Reduces all incoming damage by **50%** (or **75%** under *Overwatch Protocol*) until the next round. |
| **End Turn** | **0 AP** | None. | Ends active turn, replenishes AP for the opponent or triggers End-of-Round resolution. |

---

## 4. End-of-Round Resolution

When the second player ends their turn, the engine executes round cleanup in this exact sequence:

1. **Cooldown Tick**: All unit ability cooldowns tick down by `1` (or accelerated by *Electronic Warfare Protocol*).
2. **Flag Reset**: `hasMoved`, `hasActed`, `hasReacted`, and `isDefending` flags are reset for all units.
3. **Stealth Timers**: Submarine stealth counters decrement by `1`. If remaining duration is `0`, the submarine automatically surfaces and is revealed.
4. **Capture Progress**: Units standing on enemy Control Points increment capture progress by `+1`. If progress reaches `2`, the Control Point flips ownership and triggers victory.
5. **Protocol Reset**: Once-per-round protocol usage flags reset to ready state.
6. **Round Increment**: Round counter increments (`Round + 1`), turn resets to Player 0 with **2 AP**.

---

## 5. Map Grid & Terrain Systems

The battlefield is an axial coordinate flat-top hex grid consisting of **20 columns × 14 rows** (`GRID_COLS = 20`, `GRID_ROWS = 14`).

### Symmetrical Generation & Zones
Maps are procedurally generated using deterministic PRNG seeds, mirrored symmetrically across the vertical midline (`col` mirrors with `GRID_COLS - 1 - col`).

The map is divided into three tactical horizontal zones:
- **Base (Flanks)**: Columns 0–4 (Blue) and 15–19 (Red) — mostly open with occasional cover.
- **Mid (Flank Buffer)**: Moderate mix of open terrain and defensive obstacles.
- **Center (Conflict Zone)**: Dense clusters of choke points, islands, currents, and storms.

### Terrain Types & Rules

| Terrain | Move Cost | Blocks Movement? | Blocks LOS? | Blocks Placement? | Special Attributes |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Open (`open`)** | 1 | No | No | No | Standard open water / plains. Default terrain. |
| **Island (`island`)** | Impassable | **Yes** | **Yes** | **Yes** | Natural barrier / mountain peak. Completely obstructs vision and attacks. |
| **Storm (`storm`)** | Impassable | **Yes** | No | **Yes** | Volatile sea weather. Blocks units from stopping or starting inside, but LOS passes through. |
| **Current (`current`)** | 1 | No | No | No | Ocean drift. Any unit ending its turn on a current tile is pushed **+1 hex east** (`dq: +1, dr: 0`) if destination is passable. |
| **High Terrain (`high_terrain`)** | 3 (Impassable) | **Yes** | **Yes** | No | Elevated cliffs / ridges on land maps that form natural bottlenecks and block line of sight. |

---

## 6. Vision, Fog of War & Line of Sight (LOS)

Information is a weapon. The map is veiled in three visibility states:

1. **Black Fog (Unexplored)**: Hexes never seen by any allied unit.
2. **Gray Fog (Explored)**: Hexes previously surveyed. Terrain features are visible, but enemy units remain completely hidden.
3. **Visible**: Hexes currently within the active vision range and unobstructed line of sight of at least one living allied unit.

### Line of Sight (LOS)
Attacks, targetable abilities, and active vision require a direct line of sight between the origin and destination hex. The engine traces a Bresenham hex ray: if any intermediate tile is vision-blocking (`island`, `high_terrain`), LOS is obstructed.

### Stealth & Sub-Surface Warfare
- **Submarines** can activate **Dive**, gaining `isStealthed = true` for **2 rounds**.
- While stealthed:
  - Stealthed units cannot be targeted by direct attacks.
  - Stealthed units do **not** trigger enemy Reaction Attacks.
  - Opponents cannot see them unless they are within detection range of a designated detector.
- **Detection**: **Destroyer** units possess active sonar suites (`STEALTH_DETECTOR_TYPES`). Any stealthed submarine within a Destroyer's base vision range (4 tiles) is automatically detected and made visible.
- Attacking while stealthed or reaching the end of the 2-round dive counter will reveal the submarine.

---

## 7. Combat Mechanics, Damage & Reactions

Combat is deterministic and calculation-driven (no random dice rolls).

### Damage Calculation Pipeline
When unit $A$ attacks unit $B$:

$$\text{Final Damage} = \lfloor (\text{Base Damage} \times \text{Mark Mod} \times \text{Defend Mod}) + \text{Protocol Flat Mod} \rfloor$$

1. **Base Damage**: Attacker's intrinsic damage stat.
2. **Mark Target (+50%)**: If the target has been tagged by a Recon unit's *Mark Target*, it takes **+50%** damage. (The mark is consumed upon taking damage).
3. **Defensive Stance**:
   - Standard Defend: Multiplies damage by **0.50** (50% reduction).
   - Defend with Overwatch Protocol: Multiplies damage by **0.25** (75% total reduction).
4. **Protocol Bonuses**:
   - **Vanguard**: +15% damage on the player's first offensive action each round.
   - **Silent**: +10 flat damage on the Submarine's first stealth attack each round.
   - **Rapid Response**: +15% damage on the first reaction attack each round.
5. **Area of Effect (AoE) Splash**: Secondary targets in an ability's splash radius take **50%** of base damage.

### Reaction Attacks (Opportunity Fire)
All non-stealthed combat units project a **Reaction Threat Zone** into all 6 immediately adjacent hexes (`range = 1`).
- **Limit**: Each unit may perform **1 reaction attack per round** (`hasReacted`).
- **Trigger**: When an active enemy unit moves into or out of an adjacent hex.
- **Resolution**: The defending unit immediately fires a free opportunity attack against the moving enemy before further actions take place.
- **Countermeasure**: The Tank's *Armor Push* ability grants complete immunity to reaction attacks for 1 round.

---

## 8. The 10 Command Protocols

During Phase 1, players choose 1 Command Protocol to establish their tactical doctrine:

| Protocol | Category | In-Game Description | Engine Mechanics & Numerical Impact |
| :--- | :--- | :--- | :--- |
| **Blitz** | Mobility | *First move each turn +1 tile (rounds 1–2)* | Grants `+1` movement range to the player's first unit move in rounds 1 and 2. |
| **Fortress** | Defense | *First successful enemy capture round ignored* | Nullifies the first capture progress increment attempted by the enemy on your Control Point. |
| **Recon** | Intel | *All units +1 vision* | Grants a permanent `+1` vision radius bonus across all allied units on the board. |
| **Siege** | Offense | *Battleship/Artillery/Flame Tank/Dreadnought AoE +1 radius* | Expands the blast radius of heavy barrage abilities by `+1` hex. Unit remains revealed for the round. |
| **Silent** | Stealth | *Submarine first stealth attack per round +10 damage* | Adds `+10` flat bonus damage to the first attack launched from stealth each round. |
| **Electronic Warfare** | Disruption | *Hacker Ship/Land Hacker ability cooldown −1* | Permanently reduces Hacker class unit ability cooldowns by `1` turn. |
| **Rapid Response** | Counter | *First reaction attack each round +15% damage* | Amplifies the damage of the player's first reaction attack each round by `+15%`. |
| **Logistics** | Utility | *After Scan, unit may move 1 tile* | Allows Destroyer, Recon, Carrier, and Hacker units to reset `hasMoved = false` after performing a Scan. |
| **Overwatch** | Defense | *Defend action grants increased damage reduction* | Increases damage reduction in Defend stance from **50%** up to **75%** total reduction. |
| **Vanguard** | Offense | *First offensive action each round +15% damage* | Boosts damage by `+15%` on the first attack or offensive strike launched each round. |

---

## 9. Unit Rosters & Abilities

### Naval Fleet (Sea Theater)

| Unit | HP | Move | Range | Damage | Vision | Ability (AP / Cooldown) | Ability Effect |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| **Destroyer** | 90 | 4 | 2 | 25 | 4 | **Sonar Sweep** *(1 AP / CD: 3)* | Reveals all stealthed and hidden enemy units within a **3-tile** radius. Passively detects subs in vision. |
| **Battleship** | 180 | 2 | 4 | 45 | 3 | **Naval Barrage** *(1 AP / CD: 3)* | Long-range artillery shell dealing full damage at target hex and **50% splash** across a **2-tile** AoE radius. |
| **Submarine** | 70 | 3 | 2 | 50 | 2 | **Dive** *(1 AP / CD: 4)* | Submerges into stealth for **2 rounds**. Immune to direct targeting and bypasses reaction fire. |
| **Carrier** | 140 | 2 | 1 | 15 | 6 | **Drone Recon / Airstrike** *(1 AP / CD: 3)* | Dual mode: Cast without target for **4-tile** wide area vision reveal, or target a hex for a **30 damage** precision air raid. |
| **Corvette** | 100 | 4 | 2 | 20 | 3 | **EMP Pulse** *(1 AP / CD: 3)* | Disables an enemy unit's ability and electronic systems for **1 round**. |
| **Hacker Ship** | 80 | 3 | 2 | 15 | 5 | **Intercept Signals** *(1 AP / CD: 4)* | Infiltrates enemy comms, revealing all opponent ability cooldowns and movement statuses. |
| **Dreadnought** | 220 | 1 | 5 | 60 | 4 | **Apocalypse Cannon** *(2 AP / CD: 5)* | Devastating orbital barrage impacting a massive **3-tile** AoE radius with catastrophic damage. |

---

### Armored Division (Land Theater)

| Unit | HP | Move | Range | Damage | Vision | Ability (AP / Cooldown) | Ability Effect |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| **Tank** | 160 | 3 | 2 | 40 | 3 | **Armor Push** *(1 AP / CD: 3)* | Fortifies armor plating, granting complete **immunity to reaction attacks** for 1 round. |
| **Artillery** | 80 | 2 | 5 | 45 | 4 | **Cluster Strike** *(1 AP / CD: 3)* | Fires high-angle cluster munitions over obstacles into a **2-tile** AoE blast area. |
| **Recon** | 70 | 5 | 2 | 20 | 6 | **Mark Target** *(1 AP / CD: 2)* | Designates an enemy unit within range 2; the target takes **+50% bonus damage** from the next friendly attack. |
| **Land Hacker** | 75 | 3 | 3 | 10 | 5 | **Radar Breach** *(1 AP / CD: 4)* | Scrambles enemy sensors, revealing all enemy cooldowns and readiness statuses. |
| **Anti-Air** | 110 | 2 | 4 | 25 | 4 | **Drone Jam** *(1 AP / CD: 3)* | Emits an omnidirectional frequency jamming field disabling all scan and drone units in a **2-tile** radius. |
| **Flame Tank** | 140 | 3 | 1 | 50 | 3 | **Napalm Burst** *(1 AP / CD: 3)* | Ignites an adjacent hex and surrounding radius 1 tiles, dealing direct AoE damage and applying burning napalm. |
| **Combat Drone**| 60 | 5 | 2 | 20 | 5 | **Quick Strike** *(1 AP / CD: 2)* | Executes a rapid strike on an enemy unit and immediately allows a **1-tile bonus repositioning move**. |
| **Mine Layer** | 80 | 3 | 2 | 20 | 3 | **Deploy Mine** *(1 AP / CD: 2)* | Plants high-explosive proximity ordnance on a target hex. |

---

### Amphibious & Expeditionary Units *(Roster Preview)*

| Unit | HP | Move | Range | Damage | Vision | Ability | Role / Profile |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| **Marine Squad** | 100 | 3 | 2 | 30 | 4 | **Boarding Assault** *(1 AP / CD: 3)* | Amphibious infantry capable of breaching coastal fortresses and naval vessels. |
| **Hovercraft** | 120 | 5 | 1 | 20 | 4 | **Rapid Deployment** *(1 AP / CD: 3)* | All-terrain combat transport ignoring shallow water penalties for high-speed flanking maneuvers. |

---

## 10. Summary Cheat Sheet for Players

```
┌────────────────────────────────────────────────────────────────────────────┐
│                             HEX NAVAL TACTICS                              │
│                            QUICK COMBAT RULES                              │
├────────────────────────────────────────────────────────────────────────────┤
│ • 2 Action Points (AP) per turn.                                          │
│ • Each unit: Max 1 Move + Max 1 Major Action (Attack/Ability/Scan/Defend).│
│ • Moving adjacent to an enemy triggers a Reaction Attack (1 per round).    │
│ • Defend stance cuts incoming damage by 50% (75% with Overwatch).          │
│ • Submarines dive for 2 rounds of stealth; Destroyers detect them in range.│
│ • Islands & Mountains block both movement and line-of-sight attacks.      │
│ • Currents push units +1 tile East at the end of their turn.               │
│ • Win by destroying all enemy units OR capturing the enemy base for 2 rds. │
└────────────────────────────────────────────────────────────────────────────┘
```
