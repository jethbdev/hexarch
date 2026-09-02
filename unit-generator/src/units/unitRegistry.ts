import * as THREE from 'three';
import { buildAegisVanguardVehicle } from './aegis/vanguardVehicle';
import { buildAegisBreakerVehicle } from './aegis/breakerVehicle';
import { buildAegisMarksmanVehicle } from './aegis/marksmanVehicle';
import { buildAegisScoutVehicle } from './aegis/scoutVehicle';
import { buildAegisPhantomStealth } from './aegis/phantomStealth';
import { buildAegisJammerPlatform } from './aegis/jammerPlatform';
import { buildAegisMedicSupport } from './aegis/medicSupport';
import { buildAegisSentinelPylon } from './aegis/sentinelPylon';
import { buildAegisVindicatorAssault } from './aegis/vindicatorAssault';
import { buildAegisSkirmisherJet } from './aegis/skirmisherJet';
import { buildAegisSwarmDrone } from './aegis/swarmDrone';
import { buildAegisSanctumSpire } from './aegis/sanctumSpire';
import { buildAegisAspirantsPlatform } from './aegis/aspirantsPlatform';

import { buildVoidVanguardCrawler } from './void/vanguardCrawler';
import { buildVoidBreakerDestroyer } from './void/breakerDestroyer';
import { buildVoidMarksmanHover } from './void/marksmanHover';
import { buildVoidScoutSkimmer } from './void/scoutSkimmer';
import { buildVoidPhantomAssassin } from './void/phantomAssassin';
import { buildVoidJammerDisruptor } from './void/jammerDisruptor';
import { buildVoidMedicSalvager } from './void/medicSalvager';
import { buildVoidSentinelFortress } from './void/sentinelFortress';
import { buildVoidVindicatorBattering } from './void/vindicatorBattering';
import { buildVoidSkirmisherInterceptor } from './void/skirmisherInterceptor';
import { buildVoidSwarmSkimmer } from './void/swarmSkimmer';
import { buildVoidAbyssalSpire } from './void/abyssalSpire';

export type Faction = 'aegis' | 'void';

export interface UnitDefinition {
  id: string;
  name: string;
  faction: Faction;
  tier: string;
  role: string;
  classType: string;
  description: string;
  lore: string;
  accentColor: string;
  glowColor: string;
  build: () => {
    root: THREE.Group;
    materials: THREE.Material[];
    update: (time: number, delta: number) => void;
    setEnergyFlux: (flux: number) => void;
  };
}

export const UNIT_REGISTRY: UnitDefinition[] = [
  // ==========================================
  // AEGIS FACTION (11 UNITS + MONUMENT SPIRE)
  // ==========================================
  {
    id: 'aegis-vanguard',
    name: '01. Vanguard',
    faction: 'aegis',
    tier: 'Tier 1',
    role: 'Frontline Shield Battleframe',
    classType: 'Heavy Combat Hover Battleframe',
    description: 'Dual Mag-Lev repulsor skids hovering 0.4m on cyan plasma cushions, convex composite bulwark shield prow, and glowing diamond crystal core (#4DD9FF).',
    lore: 'The vanguard of Aegis aerial-ground warfare, hovering smoothly on high-output Mag-Lev plasma repulsors while absorbing heavy ordnance across its composite convex prow.',
    accentColor: '#00F0FF',
    glowColor: '#4DD9FF',
    build: buildAegisVanguardVehicle,
  },
  {
    id: 'aegis-breaker',
    name: '02. Breaker',
    faction: 'aegis',
    tier: 'Tier 2',
    role: 'Long-Range Siege Artillery',
    classType: 'Heavy Siege Artillery Hover War-Vehicle',
    description: 'Elongated Mag-Lev repulsor skids with cyan plasma levitation, rear hydraulic gantry pivot, overhead curved rail-mortar armature, and diamond crystal core (#4DD9FF).',
    lore: 'Designed for orbital fortress sieges, the Breaker floats smoothly on dual Mag-Lev repulsor skids while unleashing hyper-accelerated magnetic rail projectiles along its overhead gantry armature.',
    accentColor: '#00F0FF',
    glowColor: '#4DD9FF',
    build: buildAegisBreakerVehicle,
  },
  {
    id: 'aegis-marksman',
    name: '03. Marksman',
    faction: 'aegis',
    tier: 'Tier 2',
    role: 'Precision Sniper Hovercraft',
    classType: 'Precision Sniper Combat Hover Vehicle',
    description: 'Circular gyroscopic Mag-Lev repulsor base with 3 lateral stabilizer thruster pods in laser cyan (#4DD9FF), tall multi-stage sensor mast, and diamond crystal core.',
    lore: 'A high-precision designated marksman hover platform. Its gyroscopic Mag-Lev thrusters provide rock-solid firing stability while its telescoping sensor mast aligns needle-rail shots across horizon lines.',
    accentColor: '#00F0FF',
    glowColor: '#4DD9FF',
    build: buildAegisMarksmanVehicle,
  },
  {
    id: 'aegis-scout',
    name: '04. Scout',
    faction: 'aegis',
    tier: 'Tier 1',
    role: 'Tactical Recon Skimmer',
    classType: 'Manta-Wing Tactical Recon Skimmer',
    description: 'Flowing manta-ray aerodynamic hull, forward-swept canard winglets with micro-thrusters, twin canted rudders, 360° optical sensor blister on spine, and solid cyan diamond core (#4DD9FF).',
    lore: 'An ultra-sleek, flowing manta-ray recon skimmer designed to vector orbital strikes and paint high-threat targets before radar nets can respond.',
    accentColor: '#00F0FF',
    glowColor: '#4DD9FF',
    build: buildAegisScoutVehicle,
  },
  {
    id: 'aegis-phantom',
    name: '05. Phantom',
    faction: 'aegis',
    tier: 'Tier 3',
    role: 'Stealth Assassin Skimmer',
    classType: 'Quantum Polyhedral Stealth Skimmer',
    description: 'Ultra-low-profile polyhedral stealth diamond hull with knife-edge chamfers, internal concealed weapon bay doors with sawtooth seams, quantum refractive phase envelope, and cold cyan diamond core (#4DD9FF).',
    lore: 'A ghostly combat infiltrator designed for precision decapitation strikes. Its non-reflective polyhedral composite panels and silent quantum phase-shimmer envelope grant near-total sensor invisibility.',
    accentColor: '#38BDF8',
    glowColor: '#0284C7',
    build: buildAegisPhantomStealth,
  },
  {
    id: 'aegis-jammer',
    name: '06. Jammer',
    faction: 'aegis',
    tier: 'Tier 2',
    role: 'Electronic Warfare Platform',
    classType: 'High-Power Phased-Array EW Platform',
    description: 'Symmetrical boxy EW chassis, 4 outrigger hover thruster pods, central heavy gimbal ring supporting a large circular parabolic phased-array emitter dish with 3 cyan focus rings and 4 signal horns.',
    lore: 'The electronic spearhead of Aegis battle groups, flooding battlefield frequencies with high-energy phased-array pulses to disrupt guided munitions and radar targeting networks.',
    accentColor: '#00F0FF',
    glowColor: '#4DD9FF',
    build: buildAegisJammerPlatform,
  },
  {
    id: 'aegis-medic',
    name: '07. Medic',
    faction: 'aegis',
    tier: 'Tier 2',
    role: 'Combat Triage & Recovery',
    classType: 'Hover Nanite-Cruiser',
    description: 'Catamaran-style armored hull with curved ballistic bevels, flared lateral sponsons, upper holographic projection emitter ring, and dual articulated crane booms with laser-welder / nanite injectors (#2DD4BF).',
    lore: 'A high-tech mobile field hospital. Its catamaran hull houses twin articulated nanite repair crane booms and pressurized fluid canisters to restore battleframes under active hostile fire.',
    accentColor: '#2DD4BF',
    glowColor: '#14B8A6',
    build: buildAegisMedicSupport,
  },
  {
    id: 'aegis-sentinel',
    name: '08. Sentinel',
    faction: 'aegis',
    tier: 'Tier 3',
    role: 'Sky-Guard Citadel Fortress',
    classType: 'Fixed Heavy Defensive Citadel Fortress',
    description: 'Hexagonal armored baseplate anchored with 3 hydraulic ground-spades, 360° rotating Sky-Guard Turret with Twin Enclosed Magnetic Pulse Cannons (z = +3.6m), Dual Tri-Laser CIWS pods, Hex-Cell VLS missile silo, and Phased-Array Tracking Radome (#00F0FF).',
    lore: 'The supreme bastion of Aegis airspace defense. Anchored deep into bedrock by 3 hydraulic ground-spades, its rotating Sky-Guard Turret unleashes dual magnetic pulse fire, CIWS laser point-defense, and guided micro-missiles to deny enemy encroachment.',
    accentColor: '#00F0FF',
    glowColor: '#4DD9FF',
    build: buildAegisSentinelPylon,
  },
  {
    id: 'aegis-vindicator',
    name: '09. Vindicator',
    faction: 'aegis',
    tier: 'Tier 2',
    role: 'Kinetic Hydraulic Assault',
    classType: 'Kinetic Hydraulic Piston Juggernaut',
    description: 'Low-slung heavily armored chassis with interlocking chevron wedge prow, two massive titanium sponsons with exposed hydraulic ram cylinders and steel compression pistons, and solid diamond crystal core (#4DD9FF).',
    lore: 'A spring-loaded counter-assault juggernaut. Its massive hydraulic suspension pistons absorb incoming ballistic shock before releasing explosive kinetic thrust into enemy lines.',
    accentColor: '#00F0FF',
    glowColor: '#4DD9FF',
    build: buildAegisVindicatorAssault,
  },
  {
    id: 'aegis-skirmisher',
    name: '10. Skirmisher',
    faction: 'aegis',
    tier: 'Tier 1',
    role: 'Vector-Jet Interceptor',
    classType: 'Supersonic Needle-Wing Interceptor',
    description: 'Sculpted supersonic fighter fuselage with sharp needle-nosed cockpit glacis, forward-swept canard winglets with micro-lasers, two jet turbine nacelles with articulated vectoring petals, and cyan fan blades (#4DD9FF).',
    lore: 'A supersonic interceptor engineered for blistering hit-and-run strafes. Articulated titanium vectoring petals and high-output turbine fan blades allow extreme directional vector maneuvers.',
    accentColor: '#00F0FF',
    glowColor: '#4DD9FF',
    build: buildAegisSkirmisherJet,
  },
  {
    id: 'aegis-swarm',
    name: '11. Swarm',
    faction: 'aegis',
    tier: 'Tier 1',
    role: 'Aerodyne Hive-Prism Carrier',
    classType: 'Autonomous Aerodyne Drone Carrier Mothership',
    description: 'Hexagonal aerodyne carrier mothership with 4 magnetic drone launch bays, central diamond singularity reactor (#4DD9FF), and 4 autonomous miniature delta-wing escort fighter drones actively orbiting in 3D combat flight paths.',
    lore: 'An advanced airborne command hub coordinating autonomous micro-drone escorts. The carrier projects power across tactical sectors through 4 active orbiting interceptor drones that screen allies and strike enemy weakpoints.',
    accentColor: '#00F0FF',
    glowColor: '#4DD9FF',
    build: buildAegisSwarmDrone,
  },
  {
    id: 'aegis-sanctum-spire',
    name: '★ Sanctum Spire',
    faction: 'aegis',
    tier: 'Monument',
    role: 'Orbital Needle Tower',
    classType: 'Soaring Orbital Needle Tower Monument',
    description: 'Soaring monolithic hexagonal needle tower, 3 curved fleur-de-lis radiator fins, hollow magnetic aperture with giant floating diamond cyan crystal monolith, 3 concentric halo rings, and vertical laser beam (#4DD9FF).',
    lore: 'The supreme military command bastion of Aegis territory. Soaring high into the atmosphere, its hollow magnetic aperture suspends a monolithic crystal core with 3 concentric hardlight halo rings projecting a solid laser beam into orbit.',
    accentColor: '#00F0FF',
    glowColor: '#4DD9FF',
    build: buildAegisSanctumSpire,
  },
  {
    id: 'aegis-aspirants-platform',
    name: '★ The Aspirants Battle Arena',
    faction: 'aegis',
    tier: 'Grand Arena',
    role: 'Space Hub Battle Arena Platform',
    classType: 'Grand Hexagonal Tactical Mecha Arena Platform',
    description: 'Grand Anime Cel-Shaded Space Hub Battle Arena featuring ceramic white & titanium silver armor hull, 224 interactive honeycomb hex matrix tiles (#3a4a63), glowing laser-cyan rails, vibrant magenta inner bezels, crystal shard obstacles, gravity vortex hazards, and dual commander satellite pods.',
    lore: 'The supreme tournament battleground of the Aegis Alliance. Floating high above the stratosphere, its 224-cell interactive hexagonal matrix conducts immense tactical battles, framed by glowing cyan ionization rails and orbital commander pods.',
    accentColor: '#00F0FF',
    glowColor: '#E879F9',
    build: buildAegisAspirantsPlatform,
  },

  // ==========================================
  // VOID FACTION (11 UNITS + MONUMENT SPIRE)
  // ==========================================
  {
    id: 'void-vanguard',
    name: '01. Vanguard',
    faction: 'void',
    tier: 'Tier 1',
    role: 'Stag-Beetle Heavy Ram Tank',
    classType: 'Lucanid Armored Siege Beetle',
    description: 'Colossal curved forward-reaching pincer mandibles with inner crushing serrations (z = +4.2m), armored beetle pronotum with compound eyes, split dorsal elytra shell cases in Royal Violet & Dark Slate, 6 heavy crawler legs, and solid amethyst core (#C084FC).',
    lore: 'The apex frontline siege battleframe of the Void Dominion, inspired by the predatory anatomy of the Lucanid stag beetle. Its massive hydraulic pincer mandibles snap shut with immense hydraulic force to shear apart enemy fortifications.',
    accentColor: '#8B5CF6',
    glowColor: '#C084FC',
    build: buildVoidVanguardCrawler,
  },
  {
    id: 'void-breaker',
    name: '02. Breaker',
    faction: 'void',
    tier: 'Tier 2',
    role: 'Imperial Scorpion Siege Mortar',
    classType: 'Overarching Arachnid Heavy Artillery Destroyer',
    description: 'Overarching 5-segment articulated scorpion tail rail-mortar (z = +4.5m) with exposed ammo chute, dual heavy forward scorpion pincers (pedipalps) with chrome crushing teeth, 6 articulated walking legs, and amethyst core (#C084FC).',
    lore: 'An imposing arachnid siege predator of the Void Dominion. Floating menacingly on 6 articulated legs, its overarching 5-segment scorpion tail delivers devastating dark-matter orbital mortar shells over enemy fortification walls.',
    accentColor: '#8B5CF6',
    glowColor: '#C084FC',
    build: buildVoidBreakerDestroyer,
  },
  {
    id: 'void-marksman',
    name: '03. Marksman',
    faction: 'void',
    tier: 'Tier 2',
    role: 'Praying-Mantis Sniper Stalker',
    classType: 'Long-Range Mantis Rail-Lance Bio-Stalker',
    description: 'Colossal 4.8m dual-bore magnetic accelerator rail-lance with 4 floating induction rings, elevated praying mantis skull with dual compound eyes, dual folding raptor bipod stabilizer arms, 4 stalker legs, and amethyst core (#C084FC).',
    lore: 'A silent, lethal praying-mantis sniper stalker. Perched high on 4 slender articulated stalker limbs with folding raptor bipods, it channels hyper-velocity dark matter beams through its 4.8-meter dual-bore rail lance to eliminate targets from extreme range.',
    accentColor: '#8B5CF6',
    glowColor: '#C084FC',
    build: buildVoidMarksmanHover,
  },
  {
    id: 'void-scout',
    name: '04. Scout',
    faction: 'void',
    tier: 'Tier 1',
    role: 'Dread-Dragonfly Recon Skimmer',
    classType: 'Insectoid Dragonfly Aerial Recon Skimmer',
    description: 'Faceted compound-eye cockpit dome with 6 glowing magenta ocular facets (#E879F9), 4 swept razor-wing aerofoils fluttering in high-frequency flight, slender segmented needle-tail abdomen (z = -3.2m), and solid amethyst core (#C084FC).',
    lore: 'An agile, hyper-speed aerial scout skimmer inspired by the predatory anatomy of a dragonfly. Its 4 fluttering razor wings and faceted compound-eye dome dart unpredictably across frontlines to relay telemetry and vector void rifts.',
    accentColor: '#8B5CF6',
    glowColor: '#C084FC',
    build: buildVoidScoutSkimmer,
  },
  {
    id: 'void-phantom',
    name: '05. Phantom',
    faction: 'void',
    tier: 'Tier 3',
    role: 'Dimensional Assassin Skimmer',
    classType: 'Shadow-Blade Dimensional Assassin Skimmer',
    description: 'Low-slung razor-edged stealth wedge chassis, jagged trailing knife fins, asymmetric radar-deflection facets, light-bending phase-shimmer envelope, and solid amethyst core (#C084FC).',
    lore: 'A sinister cloaked assassin lurking in radar shadow. Its razor-edged wedge hull bends light and scanner waves until it strikes point-blank with dark-matter charges.',
    accentColor: '#8B5CF6',
    glowColor: '#C084FC',
    build: buildVoidPhantomAssassin,
  },
  {
    id: 'void-jammer',
    name: '06. Jammer',
    faction: 'void',
    tier: 'Tier 2',
    role: 'Horseshoe Crab EMP Disruptor',
    classType: 'Dread-Carapace Crustacean Bio-Disruptor',
    description: 'Broad curved horseshoe carapace dome, dual lateral compound eye blisters, 3-tier segmented abdomen with serrated spines, long articulated rear EMP Telson spine antenna, 6 armored crustacean walking legs, and solid amethyst core (#C084FC).',
    lore: 'A bio-mecha crustacean heavy disruptor inspired by the ancient horseshoe crab. Its curved armored dome deflects incoming fire while its sweeping rear Telson antenna and ventral EMP book-gills flood the battlefield with blinding electronic static.',
    accentColor: '#8B5CF6',
    glowColor: '#C084FC',
    build: buildVoidJammerDisruptor,
  },
  {
    id: 'void-medic',
    name: '07. Medic',
    faction: 'void',
    tier: 'Tier 2',
    role: 'Dread-Weaver Orb-Spider',
    classType: 'Bio-Suture Arachnid Reanimation Walker',
    description: 'Armored cephalothorax with 8 glowing electric magenta spider eyes, dual articulated chelicerae nano-suture fangs, bulbous segmented egg-abdomen with 3 spinneret nozzles, 8 multi-jointed creeping spider legs, and solid amethyst core (#C084FC).',
    lore: 'A terrifying bio-mechanical orb-weaver spider that stalks contested battlefields. Its dual chelicerae fangs and rear spinneret nozzles weave glowing nanite bio-sutures into ruptured armor plates to reanimate disabled swarm mechas.',
    accentColor: '#8B5CF6',
    glowColor: '#C084FC',
    build: buildVoidMedicSalvager,
  },
  {
    id: 'void-sentinel',
    name: '08. Sentinel',
    faction: 'void',
    tier: 'Tier 3',
    role: 'Trapdoor-Tarantula Bastion',
    classType: 'Burrowing Arachnid Defense Ground Citadel',
    description: 'Low-slung heavy tarantula carapace base anchored by 8 massive hydraulic burrowing spider legs with barbed ground-spikes, 360° rotating spider-head turret with 8 glowing magenta compound eyes, twin heavy flak autocannons, rear 8-cell VLS swarm missile silo, and amethyst core (#C084FC).',
    lore: 'An immovable arachnid fortress anchored into the earth with 8 barbed hydraulic pilings. Its rotating 8-eye spider turret provides 360-degree air defense with twin heavy flak autocannons and vertical-launch swarm missiles.',
    accentColor: '#8B5CF6',
    glowColor: '#C084FC',
    build: buildVoidSentinelFortress,
  },
  {
    id: 'void-vindicator',
    name: '09. Vindicator',
    faction: 'void',
    tier: 'Tier 2',
    role: 'Hercules Beetle Pneumatic Ram',
    classType: 'Dynastes Heavy Kinetic Punch Juggernaut',
    description: 'Colossal dual Hercules beetle horns (upper arched thoracic horn + lower cephalic horn, z = +4.5m) enclosing a high-impact pneumatic punch ram with coiled shock springs, domed split elytra carapace, 6 heavy crawler legs, and amethyst core (#C084FC).',
    lore: 'A massive armored juggernaut modeled after the Dynastes Hercules rhinoceros beetle. Locking targets between its dual curved horns, its central pneumatic hydraulic ram strikes with devastating pile-driver impact to pulverize defensive fortifications.',
    accentColor: '#8B5CF6',
    glowColor: '#C084FC',
    build: buildVoidVindicatorBattering,
  },
  {
    id: 'void-skirmisher',
    name: '10. Skirmisher',
    faction: 'void',
    tier: 'Tier 1',
    role: 'Twin-Boom Predator Interceptor',
    classType: 'Twin-Boom Heavy Predator Interceptor',
    description: 'Aggressive twin-boom fighter chassis, two dagger-like outrigger engine fuselages flanking central command pod, forward serrated ram-canards, massive exposed afterburning jet nozzles with vector vanes, and solid amethyst core (#C084FC).',
    lore: 'A hyper-aggressive twin-boom interceptor propelled by screaming dark-matter afterburners, striking in erratic hit-and-run strafing runs.',
    accentColor: '#8B5CF6',
    glowColor: '#C084FC',
    build: buildVoidSkirmisherInterceptor,
  },
  {
    id: 'void-swarm',
    name: '11. Swarm',
    faction: 'void',
    tier: 'Tier 1',
    role: 'Brood-Scarab Hive Host',
    classType: 'Brood-Scarab Hive Host Carrier Skimmer',
    description: 'Segmented scarab beetle carapace with split elytra wings, central incubator crucible with solid amethyst singularity crystal core (#C084FC), and 4 autonomous 3D orbiting micro-scarab bio-drones in active combat swarm formation.',
    lore: 'A formidable scarab brood host hovering above the battlefield. Its split elytra carapace incubates and directs a swarm of 4 autonomous micro-scarabs that circle the mothership in continuous 3D combat flight paths.',
    accentColor: '#8B5CF6',
    glowColor: '#C084FC',
    build: buildVoidSwarmSkimmer,
  },
  {
    id: 'void-abyssal-spire',
    name: '★ Abyssal Spire',
    faction: 'void',
    tier: 'Monument',
    role: 'Crucible Collider',
    classType: 'Dark-Matter Crucible Collider Structure',
    description: 'Heavy octagonal bunker crucible baseplate with spiked clamps, four curved hydraulic magnetic caliper claws pulsing horizontally, giant fractured diamond amethyst singularity core, 45° gyroscopic accelerator rings, and ultraviolet arc lightning (#C084FC).',
    lore: 'An imposing dark-matter collider crucible. Four massive hydraulic caliper claws contract and pulse horizontally around a sunken reactor well, generating a violent magnetic containment field for a fractured amethyst singularity core.',
    accentColor: '#8B5CF6',
    glowColor: '#C084FC',
    build: buildVoidAbyssalSpire,
  },
];

export function getUnitById(id: string): UnitDefinition | undefined {
  return UNIT_REGISTRY.find((u) => u.id === id);
}

export function getUnitsByFaction(faction: Faction): UnitDefinition[] {
  return UNIT_REGISTRY.filter((u) => u.faction === faction);
}
