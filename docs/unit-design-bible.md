# Unit Design Bible (v6 — Pure Vehicle & Weapon-Platform Architecture)
### 11 Unit Classes × 2 Factions (Aegis / Void) + Control Points

> **VISUAL DESIGN SPECIFICATION ONLY**: This document is dedicated solely to visual asset design, silhouette geometry, material styling, and art prompts. For all gameplay mechanics, stats, damage formulas, AP costs, and combat rules, refer to the authoritative [Game Manual (`docs/game-manual.md`)](./game-manual.md).

**Companion file to [`docs/commander-design-bible.md`](./commander-design-bible.md).**

Units are **pure mechanical vehicles, automated combat platforms, and tactical skimmers** — strictly non-humanoid, non-animal, and devoid of organic limbs. Every unit is engineered around rigid mechanical kinematics (turret yaw, barrel recoil, missile bay deployment, thruster vectoring, capacitor ring spin, and hydraulic anchor clamping) specifically to ensure **fluid, punchy, and straightforward combat animations** on tactical hex grids.

Each of the 11 classes features two distinct faction expressions: **Aegis** (player faction — high-tech, sleek geometric alloys, crystalline energy) and **Void** (enemy faction — brutalist, heavy industrial armor, exposed hydraulics, combustion/fission energy).

---

## 1. Design & Animation Philosophy

### Why Pure Vehicles & Weapon Platforms?
- **Animation Simplicity & Visual Clarity**: Humanoid mechas and quadruped/beast mechas require multi-joint skeletal deformation (shoulders, elbows, hips, knees, paws, spine, neck) which are notoriously difficult to animate cleanly without visual warping, stiff poses, or high asset overhead.
- **Punchy, Authentic Mechanical Kinematics**: Rigid vehicles animate with high impact using simple, powerful transforms:
  - **Recoil & Compression**: Linear backward barrel slide along the bore axis + subtle hull rocking + gas/exhaust vent.
  - **Turret / Gimbal Yaw**: Smooth or snap rotational tracking on a defined turret ring.
  - **Missile / Drone Bays**: Mechanical hatch sliding/flipping open $\rightarrow$ rocket exhaust flare $\rightarrow$ missile ejection $\rightarrow$ hatch snap shut.
  - **Energy Capacitors & Dishes**: Concentric ring spin-up, heat radiator vane flare, central core brightness ramp, electromagnetic beam discharge.
  - **Thrusters & Skimmers**: Forward micro-thrust dash, pitch/roll banking tilt, retro-thruster brake flares.
  - **Defensive & Overwatch Stances**: Hydraulic ground anchors clamping into terrain, physical ballistic trench plates shifting forward, or directional emitter grid projection.

### Strict Negative Vocabulary (Banned Terms in Prompts & Visuals)
To prevent artists or generative AI from introducing humanoid or animal anatomy:
- ❌ **Strictly Banned**: "legs", "limbs", "arms", "claws", "paws", "hands", "torso", "chest", "head", "neck", "spine", "tail", "scorpion", "spider", "insectoid", "biped", "quadruped", "walker", "struts arranged like legs".
- ✅ **Required Mechanical Terms**: "chassis", "hull", "superstructure", "turret ring", "gimbal mount", "prow", "sponson", "breech", "muzzle brake", "VLS silo", "exhaust cowl", "outrigger stabilizer", "heat sink radiator", "sensor mast", "aperture", "skimmer skirt", "tank tread housing".

---

## 2. Faction Design Languages

| Attribute | **Aegis** (Player Faction) | **Void** (Enemy Faction) |
|---|---|---|
| **Silhouette Logic** | Symmetrical, streamlined aerodynamic surfaces, clean chamfered polygons, low-drag profiles | Asymmetric, brutalist heavy armor, angular wedge silhouettes, notched ballistic plates |
| **Materials & Texture** | Polished white/silver composite armor, ceramic plating, smooth glass-crystal optical lenses | Dark gunmetal/matte-black iron, stamped heavy steel, rough welds, exposed cabling & hydraulics |
| **Glow & Energy** | Cyan-teal (~`#4dd9ff`) coherent energy beams, cool crystalline pulses | Red-orange (~`#ff5a3d`) high-heat combustion, unstable plasma arcing, glowing exhaust vents |
| **Propulsion** | Enclosed mag-lev hover skirts, streamlined vector thrusters, sleek enclosed tread housings | Heavy open-link caterpillar tracks, oversized twin rocket afterburners, combustion jet exhausts |
| **Audio-Visual Impact** | High-pitch rail hum, laser snap, clean particle shimmer, smooth hydraulic hiss | Heavy mechanical clank, diesel-turbine roar, explosive propellant blast, hot sparks |

---

## 3. Shared Art Style Prompt Boilerplate

Every prompt for units and control points in this bible uses the following foundational art directive:

> Stylized sci-fi vehicle/military platform illustration, premium polished anime game asset quality matching the commander character line's finish — sharp confident linework, sophisticated painterly rendering, controlled cel shading with soft painted transitions, dramatic studio-quality highlights, high-end collectible-game production value. Locomotion is strictly via heavy tank-treads, hover-skimmer thrusters, or a fixed bolted ground foundation — never legs, walker joints, struts arranged as limbs, or any multi-legged stance. Pure vehicle and mechanical weapon platform only — no humanoid anatomy, no animal likeness, no organic creature shapes. Three-quarter hero angle, fixed camera convention across the roster. Single unit only, no crew figures, no water/waves/splashes/ocean effects. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render, no turnaround sheet, no multiple views.

---

## 4. Roster Overview

| # | Class | Tactical Function | Locomotion | Primary Armament | Kinematic Motion Profile |
|---|---|---|---|---|---|
| 1 | **Vanguard** | Frontline absorption tank | Heavy enclosed treads | Prow-mounted kinetic cannon + deployable bulwark | Heavy hull recoil, frontal shield plate push |
| 2 | **Breaker** | Heavy siege artillery | Tracked mobile chassis + rear spades | High-angle heavy ballistic rail-howitzer | Ground spade lock, massive barrel kickback, smoke ring |
| 3 | **Marksman** | Ranged precision DPS | Turret on fixed rotating hub | Elongated magnetic accelerator sniper cannon | Linear internal barrel recoil, heat radiator vent |
| 4 | **Scout** | Fast reconnaissance & targeting | High-speed hover-skimmer | Gimbal laser designator + light pulse carbine | Rapid strafe tilt, dorsal sensor dish rotation |
| 5 | **Phantom** | Stealth strike & assassin | Low-profile stealth skimmer | Internal bay micro-torpedo launch tubes | Shimmer decloak $\rightarrow$ bay doors slide open $\rightarrow$ dart volley |
| 6 | **Jammer** | Electronic warfare & disruptor | Disc-topped hover-platform | Concentric electromagnetic emitter array | Rotating emitter dishes, expanding electronic pulse ring |
| 7 | **Medic** | Repair & logistics support | Hover-tender craft | Twin forward nanite projector nozzles | Gimbal nozzle tracking, pulsed energy beam streams |
| 8 | **Sentinel** | Overwatch & area-denial | Fixed heavy bolted pedestal | 360° twin rapid-fire flak autocannons | Snap 360° turret pivot, rapid alternating barrel cycling |
| 9 | **Vindicator** | Counter-striking reactive tank | Armored tracked platform | Dual lateral multi-tube rocket pods | Side-pod hatch snap $\rightarrow$ instant rocket counter-barrage |
| 10 | **Skirmisher** | High-speed hit-and-run | Twin-jet attack skiff | Twin wingtip rotary pulse cannons | Jet afterburner flare, forward dash, banking strafe |
| 11 | **Swarm** | Autonomous drone swarm | Antigravity floating orb/shard | Concentric focal particle emitter | Hover bob, axial spin, precision needle beam |
| — | **Control Point** | Tactical capture objective | Fixed anchored foundation | Power crystal telemetry pylon / refinery monolith | Pulsing internal reactor, vertical energy beacon column |

---

## 5. Detailed Unit Specifications & Animation Breakdowns

```
Animation Lifecycle Standard for All Units:
• Anticipation (0–300ms): Weapon charge / turret tracking / hatch opening / stance bracing.
• Action / Discharge (300–700ms): Projectile release / barrel recoil / thruster burst / energy beam.
• Impact / Ejection (700–1200ms): Shell casing ejection / gas venting / target impact shockwave.
• Recovery (1200–1600ms): Spring return to neutral / hatch close / cooldown indicator reset.
```

---

### 1. Vanguard (Frontline Tank)

*Tactical Role: Absorbs high frontline damage, anchors choke points, and provides cover for vulnerable units.*

#### Kinematic & Animation Specification
- **Hardpoint**: Heavy kinetic cannon mounted centrally in the forward hull, flanked by dual hydraulic bulwark plates.
- **Attack Motion**: Chassis drops slightly into suspension $\rightarrow$ cannon barrel recoils 4px backwards into hull housing $\rightarrow$ muzzle flash + smoke cloud $\rightarrow$ hydraulic spring pushes barrel back into ready position.
- **Ability (Armor Push)**: Frontal bulwark plates slide forward 6px and lock together with a heavy metallic clank $\rightarrow$ thruster burst surges unit forward into adjacent hex with kinetic impact shockwave.
- **Defend Stance**: Bulwark plates lower to ground level, throwing up dirt/dust; glowing barrier emitter grid activates across the front prow.
- **Reaction Attack**: Quick chassis pivot $\rightarrow$ instant point-blank cannon blast at approaching enemy.

#### Aegis Vanguard Prompt
```
Stylized sci-fi vehicle illustration of Vanguard (Aegis faction), Frontline Tank class unit, in the same premium polished anime game asset style as the commander character line — sharp confident linework, sophisticated painterly rendering, controlled cel shading with soft painted transitions, dramatic studio-quality highlights. Clearly reads as a heavy combat vehicle, no animal likeness, no humanoid anatomy, no legs. A broad, low-slung armored tank chassis mounted on dual wide enclosed mag-tread housings. The front prow features a large, curved, aerodynamic ceramic shield-plate with integrated cyan emitter seams. A heavy snub-nose rail-cannon is recessed centrally in the forward hull. Material: polished white and silver composite armor with a glass-crystal power core visible in a protected recess above the treads. Glowing cyan-teal accent lines run along panel seams, the shield edge, and tread guards. Disciplined, immovable, heavy armored stance. Three-quarter hero angle. Single vehicle only, no crew, no other units in frame. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

#### Void Vanguard Prompt
```
Stylized sci-fi vehicle illustration of Vanguard (Void faction), Frontline Tank class unit, in the same premium polished anime game asset style as the commander character line — sharp confident linework, sophisticated painterly rendering, controlled cel shading with soft painted transitions, dramatic studio-quality highlights. Clearly reads as a heavy combat vehicle, no animal likeness, no humanoid anatomy, no legs. A massive, brutalist armored crawler chassis mounted on heavy exposed-caterpillar tank treads with notched track guards. The forward hull features a heavy sloped ramming prow with reinforced hydraulic shock-absorbers and jagged ballistic strike plates. A short-barrel heavy demolition cannon is built into the center hull. Material: dark gunmetal and matte-black stamped steel with rough weld seams and exposed hydraulic lines. Glowing red-orange exhaust vents and warning conduits run along the heavy armor plates. Aggressive, imposing, heavy industrial war machine posture. Three-quarter hero angle. Single vehicle only, no crew, no other units in frame. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

---

### 2. Breaker (Heavy Siege Artillery)

*Tactical Role: Long-range siege bombardier capable of pulverizing enemy fortifications and clusters over obstacles.*

#### Kinematic & Animation Specification
- **Hardpoint**: Massive high-caliber rifled rail-howitzer mounted on an elevated dorsal trunnion, supported by rear deployable recoil spade anchors.
- **Attack Motion**: Rear ground spades dig down $\rightarrow$ howitzer barrel elevates slightly $\rightarrow$ massive muzzle flash and expanding shockwave ring $\rightarrow$ barrel kicks back violently 8px along recoil cylinders $\rightarrow$ puff of exhaust gas vents from breech.
- **Ability (Cluster Strike / Siege Barrage)**: Cannon fires high-angle parabolic shell $\rightarrow$ projectile splits mid-air into 3 cluster sub-munitions $\rightarrow$ simultaneous staggered impacts over 2-hex radius.
- **Defend Stance**: Turret locks forward; lateral armor blast shields slide upward around the breech assembly.
- **Reaction Attack**: Heavy emergency air-burst canister shell fired directly at approaching flanker.

#### Aegis Breaker Prompt
```
Stylized sci-fi vehicle illustration of Breaker (Aegis faction), Heavy Siege Artillery class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure mechanized artillery vehicle, no animal likeness, no humanoid limbs, no legs. A heavy, low-profile tracked chassis on wide smooth tread-housings, equipped with two rear hydraulic recoil spade stabilizers resting behind the tracks. A long, elegant, linear magnetic rail-howitzer barrel is mounted on an enclosed dorsal elevation trunnion, pointing forward and slightly upward. Material: polished white and brushed silver alloy with a luminous cyan-teal capacitor core at the trunnion base. Clean cyan illuminated conduits trace the full length of the railgun barrel and chassis flank. Precise, stable, industrial-aerospace aesthetic. Three-quarter hero angle. Single vehicle only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

#### Void Breaker Prompt
```
Stylized sci-fi vehicle illustration of Breaker (Void faction), Heavy Siege Artillery class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure mechanized artillery vehicle, no animal likeness, no humanoid limbs, no legs. A brutalist, heavy-duty tracked siege carrier with wide jagged caterpillar treads and heavy rear steel anchor spades. An oversized, thick-walled ballistic howitzer cannon is mounted on a heavy-duty mechanical swivel base, reinforced with external recoil pistons and perforated muzzle brake. Material: dark industrial gunmetal and cast iron with rough heat-stained steel around the barrel. Glowing red-orange thermal venting fissures along the breech and exhaust manifold. Menacing, heavy siege-bunker vehicle posture. Three-quarter hero angle. Single vehicle only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

---

### 3. Marksman (Ranged DPS / Railgun Platform)

*Tactical Role: High-precision direct line-of-sight sniper providing sustained single-target damage across vast distances.*

#### Kinematic & Animation Specification
- **Hardpoint**: Extended magnetic accelerator sniper cannon mounted on a 360° rotating turret turntable atop a stabilized tread hub.
- **Attack Motion**: Turret ring rotates precisely to target angle $\rightarrow$ optical scope lens flashes bright $\rightarrow$ ultra-fast linear slug fired with instantaneous tracer line $\rightarrow$ internal barrel sleeve recoils 5px and resets.
- **Ability (Precision Overcharge)**: Rail coils along the barrel illuminate in sequence from breech to tip $\rightarrow$ hyper-velocity penetrating beam fired through target hex.
- **Defend Stance**: Turret lowers profile, barrel aligns flush with hull, side ceramic mantlet shields angle outward.
- **Reaction Attack**: Instantaneous optical glint $\rightarrow$ lightning-fast reaction snapshot at target crossing Line-of-Sight.

#### Aegis Marksman Prompt
```
Stylized sci-fi vehicle illustration of Marksman (Aegis faction), Ranged Precision DPS class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure weapon platform, no animal likeness, no humanoid limbs, no legs. A sleek, stabilized rotating turret platform mounted on an anchored circular tread-base ring. The turret houses an elongated, razor-sharp linear rail-accelerator barrel with a prismatic glass-crystal targeting aperture mounted atop the scope housing. Material: polished white composite armor and lightweight titanium framework. Glowing electric-cyan accelerator coils wrap the barrel and trace the circular base ring. Slender, highly precise, high-tech sniper platform. Three-quarter hero angle. Single vehicle only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

#### Void Marksman Prompt
```
Stylized sci-fi vehicle illustration of Marksman (Void faction), Ranged Precision DPS class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure weapon platform, no animal likeness, no humanoid limbs, no legs. A low-profile tank-destroyer gun carriage mounted on a rugged, offset caterpillar track base. The superstructure features an elongated high-velocity sabot cannon with a slotted muzzle compensator and an armored optical rangefinder box with cracked red lenses. Material: dark matte-black metal, rough armor plating with exposed sensor cables. Glowing red-orange targeting laser lines and internal heating conduits visible along the gun shroud. Predatory, angular anti-armor platform. Three-quarter hero angle. Single vehicle only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

---

### 4. Scout (Fast Recon / Sensor Skimmer)

*Tactical Role: Swift reconnaissance hovercraft that uncovers Fog of War, reveals stealthed units, and marks targets for fire support.*

#### Kinematic & Animation Specification
- **Hardpoint**: Dorsal 360° rotating radar/sensor dome, twin ventral vector-thrusters, and a forward-mounted laser designator aperture.
- **Attack Motion**: Unit tilts forward 5° on hover cushion $\rightarrow$ dual twin-pulse laser bolts fired from ventral pods $\rightarrow$ rapid recovery.
- **Ability (Mark Target / Scan)**: Sensor dome spins at high speed $\rightarrow$ holographic grid sweep expands outward in a 3-tile radius $\rightarrow$ concentrated targeting reticle paints enemy hex.
- **Defend Stance**: Hover height drops to ground skim; smoke/chaff canister discharges around hull perimeter.
- **Reaction Attack**: Quick banking spin + single suppressive laser burst as unit drifts.

#### Aegis Scout Prompt
```
Stylized sci-fi vehicle illustration of Scout (Aegis faction), Fast Reconnaissance class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure aerodynamic hovercraft, no animal likeness, no humanoid anatomy, no legs. A lightweight, ultra-smooth teardrop hover-skimmer hull featuring an enclosed vector-thruster skirt beneath. A slender aerodynamic sensor mast and rotating dish dome rise cleanly from the rear deck, with a small forward laser-designator lens in the nose. Material: polished white ceramic body with crystalline glass sensor dome. Glowing cyan-teal scanning rings emanate softly around the dome, accompanied by a clean cyan hover-glow beneath the hull. Agile, clean, high-speed reconnaissance skimmer. Three-quarter hero angle. Single vehicle only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

#### Void Scout Prompt
```
Stylized sci-fi vehicle illustration of Scout (Void faction), Fast Reconnaissance class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure aerodynamic hovercraft, no animal likeness, no humanoid anatomy, no legs. A faceted, angular stealth hover-skiff with exposed side-thruster nozzles and a jagged whip-antenna array mounted on an offset sensor pod. The nose houses a multi-lens infrared sensor cluster. Material: dark gunmetal and radar-absorbent matte-black composite with scratched armor edges. Glowing red-orange sensor slits and a flickering jet-exhaust hover plume underneath. Fast, aggressive, jagged recon skiff. Three-quarter hero angle. Single vehicle only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

---

### 5. Phantom (Stealth Strike Skimmer)

*Tactical Role: Infiltrates enemy lines under cloaking fields, ambushing high-value artillery and logistics units with burst torpedoes.*

#### Kinematic & Animation Specification
- **Hardpoint**: Ventral concealed weapons bay with dual micro-torpedo / missile tubes; low-observable faceted hull.
- **Attack Motion**: Optical cloaking field shimmers off $\rightarrow$ ventral bay doors slide open $\rightarrow$ twin dart projectiles launch with silent particle trails $\rightarrow$ bay snaps shut $\rightarrow$ cloaking field re-engages.
- **Ability (Cloak / Dive)**: Hull fades to 20% opacity with hexagonal distortion mesh $\rightarrow$ silent ripple effect expands across hex.
- **Defend Stance**: Hull emits holographic decoy clones while shifting 2px laterally.
- **Reaction Attack**: Instantaneous decloak flash $\rightarrow$ point-blank flechette burst $\rightarrow$ re-stealth.

#### Aegis Phantom Prompt
```
Stylized sci-fi vehicle illustration of Phantom (Aegis faction), Stealth Assassin class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure stealth vehicle, no animal likeness, no humanoid anatomy, no legs. An ultra-low profile, needle-nosed delta hover-skimmer with knife-edge chine lines and completely flush surface panels. Weapon launch bays are seamlessly concealed within the lower hull. Material: matte pearl-white and non-reflective silver composites with a translucent optical-refraction core. Faint, subtle cyan-teal seam glows that pulse only at minimal brightness, with a faint heat-distortion phase shimmer beneath the hull instead of a bright thruster. Poised, lethal, silent stealth craft. Three-quarter hero angle. Single vehicle only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

#### Void Phantom Prompt
```
Stylized sci-fi vehicle illustration of Phantom (Void faction), Stealth Assassin class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure stealth vehicle, no animal likeness, no humanoid anatomy, no legs. A faceted, angular carbon-black stealth craft with sharp wedge geometry and recessed intake cowlings. Ventral weapon ports feature jagged, flush-fitting trapdoors. Material: matte carbon-black and radar-deflecting dark titanium with razor-sharp panel edges. Faint glowing red-orange fissure lines that dim to near-invisibility, with a subtle dark thermal distortion field beneath the craft. Menacing, predatory, invisible strike skimmer. Three-quarter hero angle. Single vehicle only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

---

### 6. Jammer (Electronic Warfare / Disruptor)

*Tactical Role: Disrupts enemy battle networks, disables active abilities, and scrambles radar/sensor sweeps in an Area of Effect.*

#### Kinematic & Animation Specification
- **Hardpoint**: Oversized dorsal electronic warfare dish / rotating antenna array with dual perimeter EMP induction coils.
- **Attack Motion**: Dish tilts toward target $\rightarrow$ high-frequency energy arc discharges from dish center $\rightarrow$ static burst on target hex.
- **Ability (EMP Jamming Field)**: Dorsal emitter dish spins up to maximum RPM $\rightarrow$ concentric electrostatic rings pulse outward $\rightarrow$ expanding 2-tile distortion shockwave disables enemy ability systems.
- **Defend Stance**: Induction coils generate a localized Faraday energy shell around the vehicle hull.
- **Reaction Attack**: Counter-frequency pulse disrupts incoming targeting lock, degrading enemy accuracy.

#### Aegis Jammer Prompt
```
Stylized sci-fi vehicle illustration of Jammer (Aegis faction), Disruptor class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure electronic warfare vehicle, no animal likeness, no humanoid anatomy, no legs. A broad, symmetrical hexagonal hover-chassis topped with a large, beautifully sculpted circular emitter dish dome. Concentric tuning rings and glass-crystal signal prisms are set into the emitter head. Material: polished white alloy and silver framework with a glowing crystal core inside the emitter housing. Glowing cyan-teal electromagnetic circuit patterns pulse across the dish surface, with a smooth hover cushion below. Calm, high-tech electronic warfare platform. Three-quarter hero angle. Single vehicle only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

#### Void Jammer Prompt
```
Stylized sci-fi vehicle illustration of Jammer (Void faction), Disruptor class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure electronic warfare vehicle, no animal likeness, no humanoid anatomy, no legs. A heavy, armored hover-rig with an asymmetric array of high-voltage Tesla-style conductor coils, spike antennas, and a rugged, cage-shielded dish emitter. Exposed high-voltage cabling wraps around the superstructure. Material: dark industrial gunmetal and oxidized iron with visible weld brackets. Glowing red-orange electrical arcing and unstable spark-glitch conduits pulse across the antenna array. Aggressive, crackling frequency-disruptor platform. Three-quarter hero angle. Single vehicle only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

---

### 7. Medic (Repair & Support Tender)

*Tactical Role: Mobile logistics and repair platform that restores hull integrity and cleanses status debuffs on allied units.*

#### Kinematic & Animation Specification
- **Hardpoint**: Twin articulated mechanical projector nozzles mounted on front sponsons; dorsal nanite fluid reservoir tanks.
- **Attack Motion / Pulse**: Projector nozzle emits a focused kinetic suppression burst at close range.
- **Ability (Nanite Field Repair)**: Projector nozzles swivel toward allied target $\rightarrow$ continuous green/cyan nanite laser stream bathes ally $\rightarrow$ hexagonal repair particles seal hull breaches on target.
- **Defend Stance**: Deployable lateral armor aprons lower to protect suspension and nanite tanks.
- **Reaction Attack**: Automated defensive arc flare creates a blinding flash to deter close-range flankers.

#### Aegis Medic Prompt
```
Stylized sci-fi vehicle illustration of Medic (Aegis faction), Support class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure utility support vehicle, no animal likeness, no humanoid anatomy, no legs. A rounded, clean-lined hover-tender chassis with twin forward-facing articulated nanite projector nozzles mounted on clean gimbal sponsons. Two cylindrical glass-crystal repair-fluid canisters are recessed into the dorsal deck. Material: polished white ceramic plating with soft-green and silver secondary accents. Glowing cyan-teal and luminous emerald-green light radiates softly from the canisters and nozzle emitters, with a gentle hover cushion beneath. Reassuring, sleek, high-tech field medical platform. Three-quarter hero angle. Single vehicle only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

#### Void Medic Prompt
```
Stylized sci-fi vehicle illustration of Medic (Void faction), Support class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure utility support vehicle, no animal likeness, no humanoid anatomy, no legs. A rugged, boxy armored repair tender mounted on a heavy-duty hover skirt, featuring twin heavy-duty industrial welder arms and torch projector nozzles with external gas feed lines. Heavy armored recovery winches and chemical tanks are strapped to the rear deck. Material: dark gunmetal and scarred matte-steel with hazard-striped caution plates. Glowing red-orange torch pilot lights and internal green-orange chemical glow along the feeder conduits. Utilitarian, heavy-duty industrial recovery vehicle. Three-quarter hero angle. Single vehicle only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

---

### 8. Sentinel (Overwatch Battery Tower)

*Tactical Role: Immovable defensive bastion that controls zones and unleashes punishing opportunity fire on any unit entering its perimeter.*

#### Kinematic & Animation Specification
- **Hardpoint**: 360° high-speed rotating dual-autocannon turret mounted atop a heavy bolted octagonal base pylon.
- **Attack / Overwatch Motion**: Turret snaps instantly to target bearing (0ms delay) $\rightarrow$ twin heavy barrels alternate cycling in rapid succession $\rightarrow$ bright muzzle strobe + shower of spent brass casings $\rightarrow$ barrels vent heat steam.
- **Ability (Zone Lockdown)**: Turret sweeps 180° in a continuous search pattern; red/cyan targeting grid illuminates all adjacent hexes.
- **Defend Stance**: Turret roof mantlet plates lock down; base foundation deploys secondary ground spikes.
- **Reaction Attack**: Triggered the moment an enemy steps into adjacent hex — instant, explosive point-defense volley with zero anticipation delay.

#### Aegis Sentinel Prompt
```
Stylized sci-fi structure/platform illustration of Sentinel (Aegis faction), Overwatch class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure automated turret platform, no animal likeness, no humanoid limbs, no legs. A tall, clean, perfectly vertical cylindrical pylon rising from a heavy circular foundation ring bolted flush to the ground. The top houses a 360-degree rotating dual-barrel rail-autocannon turret capped with a panoramic crystal radar sensor dome. Material: polished white alloy, brushed silver trim, and glass-crystal optics. Glowing cyan-teal conduits run vertically down the pylon into the base anchor ring. Imposing, vigilant, pristine automated defense battery. Three-quarter hero angle. Single platform only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

#### Void Sentinel Prompt
```
Stylized sci-fi structure/platform illustration of Sentinel (Void faction), Overwatch class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure automated turret platform, no animal likeness, no humanoid limbs, no legs. A heavy, brutalist armored pillar anchored to a thick octagonal steel foundation bolted into the terrain with heavy industrial rivets. The top features a heavy-duty twin-rotary autocannon turret enclosed in a sloped cast-armor bunker box with an armored sensor slit. Material: dark industrial gunmetal and pitted cast iron with exterior ammunition feeder chutes. Glowing red-orange sensor optics and thermal heat-dissipation slots along the turret casing. Brutal, menacing, impregnable defense bastion. Three-quarter hero angle. Single platform only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

---

### 9. Vindicator (Reactive Counter-Striker)

*Tactical Role: Punishes attackers by automatically retaliating with high-damage missile salvos whenever it sustains damage.*

#### Kinematic & Animation Specification
- **Hardpoint**: Twin spring-loaded multi-tube rocket launcher pods mounted on the lateral hull sponsons of a heavy tracked platform.
- **Attack Motion**: Pods elevate 20° $\rightarrow$ ripple launch of 4 rockets with smoky booster trails $\rightarrow$ pods vent back-blast smoke $\rightarrow$ return to horizontal.
- **Ability / Passive (Vengeance Salvo)**: When hit by enemy fire $\rightarrow$ hull flashes reactive armor spark $\rightarrow$ side missile pod hatches instantly snap open $\rightarrow$ automated counter-missile barrage strikes attacker.
- **Defend Stance**: Reactive armor plates energize along the chassis sides, emitting a crackling defensive aura.
- **Reaction Attack**: Instantaneous pod snap-fire at moving flanker with explosive rocket detonation.

#### Aegis Vindicator Prompt
```
Stylized sci-fi vehicle illustration of Vindicator (Aegis faction), Counter-Striker class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure mechanized combat vehicle, no animal likeness, no humanoid anatomy, no legs. A compact, low-profile tracked chassis on wide enclosed mag-treads, equipped with twin streamlined multi-cell rocket pods mounted flush to the upper hull sides. Integrated mechanical spring-loaded hinge assemblies connect the pods to the main chassis. Material: polished white and silver composite armor with a glass-crystal capacitor core at the center hull. Glowing cyan-teal conduits trace the missile cell openings and tread covers. Tensed, spring-loaded, highly responsive combat tank. Three-quarter hero angle. Single vehicle only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

#### Void Vindicator Prompt
```
Stylized sci-fi vehicle illustration of Vindicator (Void faction), Counter-Striker class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure mechanized combat vehicle, no animal likeness, no humanoid anatomy, no legs. An aggressive, jagged tank chassis mounted on rugged caterpillar treads, featuring twin heavy-duty external rocket racks loaded with exposed kinetic missiles and barbed warheads. The hull sides are reinforced with heavy explosive-reactive armor tiles. Material: dark matte-black metal, scarred steel plating with exposed ignition wiring. Glowing red-orange warning lines run along the missile launch tubes and exhaust deflectors. Hostile, volatile, heavily armed retaliation tank. Three-quarter hero angle. Single vehicle only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

---

### 10. Skirmisher (Fast Hit-and-Run Skiff)

*Tactical Role: High-mobility interceptor that dashes into attack range, unleashes rapid strafing fire, and repositions before counter-attacks can land.*

#### Kinematic & Animation Specification
- **Hardpoint**: Twin high-output vector thruster pods at the rear; twin wingtip pulse cannons on a swept hover-hull.
- **Attack Motion**: Twin rear thrusters flare bright $\rightarrow$ vehicle lunges forward 4px $\rightarrow$ dual alternating pulse streams fire at target $\rightarrow$ vehicle banks into an evasive retreat arc.
- **Ability (Rapid Reposition)**: Instant 1-tile bonus dash after attacking, leaving a trail of ion particles in its wake.
- **Defend Stance**: Lateral vector thrusters fire in short bursts, executing micro-dodges that deflect incoming fire.
- **Reaction Attack**: High-speed strafing snapshot as an enemy crosses its flank.

#### Aegis Skirmisher Prompt
```
Stylized sci-fi vehicle illustration of Skirmisher (Aegis faction), Fast Hit-and-Run class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure high-speed aerospace skimmer, no animal likeness, no humanoid anatomy, no legs. A small, ultra-sleek delta hover-skimmer featuring two prominent, perfectly sculpted cylindrical vector-thruster pods at the rear. Twin slender pulse cannon barrels are integrated cleanly into the wingtips. Material: polished white ceramic and lightweight titanium with a central glass-crystal core. Glowing cyan-teal energy lines accent the thruster nozzles and wing edges, with bright cyan thruster plumes. Darting, dynamic, high-speed interceptor craft. Three-quarter hero angle. Single vehicle only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

#### Void Skirmisher Prompt
```
Stylized sci-fi vehicle illustration of Skirmisher (Void faction), Fast Hit-and-Run class unit, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure high-speed aerospace skimmer, no animal likeness, no humanoid anatomy, no legs. A compact, barbed hover-raider skiff with oversized exposed rocket afterburners at the rear and twin jagged rotary guns mounted under the forward wing chines. Material: dark industrial gunmetal and heat-scorched steel plating with sharp angular wingtips. Glowing red-orange afterburner flames and flickering weapon conduits along the gun breeches. Aggressive, restless, high-speed raider skiff. Three-quarter hero angle. Single vehicle only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

---

### 11. Swarm (Autonomous Drone Platform)

*Tactical Role: Low-cost autonomous drone deployed in packs for map presence, board control, and screening high-value platforms.*

#### Kinematic & Animation Specification
- **Hardpoint**: Central integrated particle focal aperture inside an antigravity floating chassis.
- **Attack Motion**: Drone tilts 15° toward target $\rightarrow$ equatorial ring spins $\rightarrow$ concentrated needle-point laser beam pulses from center lens $\rightarrow$ brief recoil bob.
- **Ability (Swarm Coordination)**: Emits synchronizing ping to adjacent drones, increasing critical damage.
- **Defend Stance**: Drone body rotates at high speed, generating a miniature kinetic deflector envelope.
- **Reaction Attack**: Instant micro-pulse dart triggered by proximity sensors.

#### Aegis Swarm Prompt
```
Stylized sci-fi drone illustration of a Swarm unit (Aegis faction), Autonomous Econ/Board-Control class, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure autonomous drone, no animal likeness, no humanoid limbs, no legs. A small, flawless floating orb drone with an equatorial glowing track ring and a central crystalline optical aperture. Smooth, seamless aerodynamic shell with zero visible fasteners. Material: polished white and silver ceramic metal with a glowing glass-crystal core at its center. A vibrant cyan-teal light ring circles the orb's equator with a gentle antigravity hover field beneath. Minimalist, elegant, high-tech autonomous drone. Three-quarter hero angle. Single drone only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

#### Void Swarm Prompt
```
Stylized sci-fi drone illustration of a Swarm unit (Void faction), Autonomous Econ/Board-Control class, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. Pure autonomous drone, no animal likeness, no humanoid limbs, no legs. A small, faceted floating diamond-shard drone with sharp geometric facets and an exposed central weapon aperture. Material: dark gunmetal and fractured carbon-composite plating with sharp jagged edges. Glowing red-orange power fissures pulse through the faceted surface, with an unstable antigravity energy distortion underneath. Unstable, sharp, autonomous attack shard. Three-quarter hero angle. Single drone only, no crew, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-unit render.
```

---

## 6. Control Points (Objective Spire Structures)

### Aegis Control Point (Crystalline Telemetry Spire)
```
Stylized sci-fi structure illustration of a control point / objective tower, Aegis faction, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. A tall, slender, architectural crystalline telemetry spire — clean symmetrical vertical lines, faceted glass-crystal power core running through its center, anchored to a solid circular base foundation plate bolted to the ground (no legs). Material: polished white and silver metal structural framework holding the luminous crystal core. Glowing cyan-teal light pulses rhythmically from within the crystal, radiating up through the spire's vertical conduits. Precise, orderly, majestic objective monolith. Three-quarter hero angle. Single structure only, no units, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-asset render.
```

### Void Control Point (Industrial Extraction Monolith)
```
Stylized sci-fi structure illustration of a control point / objective tower, Void faction, matching the commander character line's premium polished anime asset style — sharp linework, painterly cel shading, dramatic highlights. A massive, brutalist refinery monolith — asymmetric angular blast plates rising like an industrial fortress tower around an exposed dark geothermal core, anchored to a heavy octagonal steel foundation (no legs). Material: dark industrial gunmetal and reinforced cast-iron framework with external venting conduits. Glowing red-orange geothermal light pulses erratically from within the cracked reactor core, venting hot embers through exhaust grates. Aggressive, imposing, hostile territory objective. Three-quarter hero angle. Single structure only, no units, no scenery. Plain solid white background (#FFFFFF), isolated asset only. Centered composition, ultra-polished single-asset render.
```

### Neutral (Uncaptured) Objective State
```
Using the [Aegis/Void] control point design as a strict structural reference, regenerate the exact same spire in a powered-down neutral state: same geometry, same materials, but with the crystal/geothermal core dim, dark grey, and unlit — no cyan-teal or red-orange glow anywhere, just a faint neutral white-grey internal glimmer indicating an idle, uncaptured status. Everything else (silhouette, framework, perspective, framing) stays identical to the reference. Plain solid white background (#FFFFFF), isolated asset only, three-quarter hero angle matching the reference exactly.
```

---

## 7. Environmental & Hazard Terrain Assets

### 1. Energy Shard (Crystal / Energy-Shard Debris Cluster)
*Tactical Function: Dense terrain obstacle. Blocks movement and Line of Sight (LOS). Provides hard surface for collision kinetic damage.*

```
A single terrain obstacle asset for a futuristic tactical hex-grid game, rendered in the same painterly digital illustration style as the rest of this game's art — Honkai Impact 3rd gacha-art polish combined with the dramatic painted rendering quality of Marvel Rivals hero-profile art — bold confident linework, moody atmospheric lighting, glowing energy lines, ultra-polished production quality.

The obstacle is a cluster of jagged, angular crystal/energy-shard formations of varying heights, clustered together to occupy roughly one hex tile's footprint. The shards are dark navy-grey crystalline material with sharp faceted surfaces, veined with thin glowing cyan-teal energy cracks running through the crystal, pulsing faintly at the core of the largest shard. A few small floating debris fragments hover just above the ground near the base of the cluster, held aloft by the same glowing energy. This obstacle blocks movement and line of sight, and should read as a hard, dense, technological/mineral formation — not organic, not natural rock, not an island or landmass, no vegetation, no water.

Three-quarter isometric hero angle matching the hex grid's camera perspective. Single obstacle cluster only, no other obstacles, no units, no hex tile visible beneath it (obstacle only). Plain solid white background (#FFFFFF) or transparent (PNG with alpha channel), isolated asset only. Centered composition, ultra-polished single-asset render. No water, waves, splashes, or ocean surface effects anywhere in the image.
```

### 2. Energy Vortex (Gravity Anomaly / Energy Vortex Hazard)
*Tactical Function: Area hazard. Blocks movement, but allows Line of Sight (LOS). Inflicts 15 Shield Decay to units ending their turn adjacent.*

```
A single area-hazard terrain asset for a futuristic tactical hex-grid game, rendered in the same painterly digital illustration style as the rest of this game's art — Honkai Impact 3rd gacha-art polish combined with the dramatic painted rendering quality of Marvel Rivals hero-profile art — bold confident linework, moody atmospheric lighting, glowing energy lines, ultra-polished production quality.

The hazard is a swirling gravity-anomaly/energy vortex, a vertical spiraling column of glowing cyan-teal energy ribbons twisting upward from a central point, with small angular debris fragments and glowing diamond-shaped particles caught in orbit around the spiral at different heights. The base of the vortex touches down with a faint circular distortion-glow ring on the ground, indicating its area of effect roughly matching one hex tile's footprint. The effect should read as an unstable, damaging, technological/dimensional disturbance — not a natural weather tornado, no clouds, no wind-swept debris like leaves or dust, no water or storm imagery of any kind.

Three-quarter isometric hero angle matching the hex grid's camera perspective. Single hazard effect only, no other obstacles, no units, no hex tile visible beneath it (effect only). Plain solid white background (#FFFFFF) or transparent (PNG with alpha channel), isolated asset only. Centered composition, ultra-polished single-asset render. No water, waves, splashes, or ocean surface effects anywhere in the image.
```

---

## 8. Roster Summary Reference Table

| # | Class | Archetype | Locomotion | Aegis Visual Identity | Void Visual Identity |
|---|---|---|---|---|---|
| 1 | **Vanguard** | Heavy Shield Tank | Enclosed Mag-Treads | White/Silver + Cyan Shield Plate | Gunmetal/Black + Ramming Prow |
| 2 | **Breaker** | Siege Rail-Howitzer | Heavy Tracked Chassis | White/Silver + Linear Rail Cannon | Gunmetal/Black + Heavy Ballistic Mortar |
| 3 | **Marksman** | Precision Turret | Rotating Base Ring | White/Silver + Accelerator Scope | Gunmetal/Black + Sabot Tank Destroyer |
| 4 | **Scout** | Sensor Skimmer | Teardrop Hovercraft | White/Silver + Rotating Crystal Dome | Gunmetal/Black + Asymmetric Whip Mast |
| 5 | **Phantom** | Stealth Skimmer | Delta Low-Profile Craft | Matte White/Silver + Refraction Core | Matte Black + Faceted Stealth Chine |
| 6 | **Jammer** | EW Disruptor | Hexagonal Hover-Rig | White/Silver + Circular Emitter Dish | Gunmetal/Black + Tesla Conductor Coils |
| 7 | **Medic** | Repair Tender | Utility Hovercraft | White/Silver + Emerald Nanite Tubes | Gunmetal/Black + Industrial Welders |
| 8 | **Sentinel** | Overwatch Battery | Bolted Pylon Base | White/Silver + 360° Rail Autocannon | Gunmetal/Black + Bunker Twin-Guns |
| 9 | **Vindicator** | Counter Rocket Tank | Armored Track Platform | White/Silver + Flush Spring Pods | Gunmetal/Black + Exposed Rocket Racks |
| 10 | **Skirmisher** | Hit-and-Run Skiff | Twin-Jet Skimmer | White/Silver + Rear Jet Cylinders | Gunmetal/Black + Afterburner Exhausts |
| 11 | **Swarm** | Autonomous Drone | Floating Orb / Shard | White/Silver + Equatorial Cyan Ring | Gunmetal/Black + Faceted Attack Shard |
| — | **Control Point** | Objective Spire | Bolted Anchor Foundation | Crystalline Spire + Cyan Beacon | Brutalist Monolith + Red Reactor |
| — | **Energy Shard** | Crystal Obstacle | Mineral Ground Cluster | Faceted Navy-Grey Crystal + Cyan Veins | Impassable Cover + LOS Blocker |
| — | **Energy Vortex** | Gravity Anomaly | Ground Distortion Core | Spiraling Cyan Energy Ribbons | Area Hazard + Shield Decay |

---

## 9. Summary Notes & Companion Links
- **Zero Animal / Humanoid Drift**: All 11 classes are verified pure vehicles and stationary platforms.
- **Easy SVG / CSS / WebGL Animation**: All combat actions are built from 1D/2D translations, rotations, scale pulses, and particle emissions.
- **Strict Visual Design Purpose**: This document governs visual unit, terrain obstacle, and control point asset generation only.
- **Companion Files**:
  - **[`docs/commander-design-bible.md`](./commander-design-bible.md)**: 10 Original Sci-Fi Anime Commander Character Sheets (v4).
  - **[`docs/game-manual.md`](./game-manual.md)**: Complete Tactical Gameplay Rules, Damage Math, AP Economy & Class Stat Tables.


