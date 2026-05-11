import { PrismaLibSql } from '@prisma/adapter-libsql';
import { PrismaClient, UnitCategory } from '../generated/prisma/client';

const adapter = new PrismaLibSql({ url: process.env.DATABASE_URL ?? '' });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding database...');

  // ── Units (+ Ability rows for fleet UI `include: { abilities: true }`) ──
  const unitData = [
    // ⚓ SEA
    {
      slug: 'destroyer',
      name: 'Destroyer',
      role: 'Scout / Anti-Stealth / Skirmisher',
      category: UnitCategory.SEA,
      icon: '🚢',
      hpStat: 90,
      movRange: 4,
      atkRange: 2,
      damage: 25,
      vision: 4,
      abilityName: 'Sonar Sweep',
      abilityType: 'Recon',
      abilityDescription: 'Reveal hidden units in a 3-tile radius',
      abilityCooldown: 3
    },
    {
      slug: 'battleship',
      name: 'Battleship',
      role: 'Heavy Artillery / Frontline',
      category: UnitCategory.SEA,
      icon: '🛳',
      hpStat: 180,
      movRange: 2,
      atkRange: 4,
      damage: 45,
      vision: 3,
      abilityName: 'Naval Barrage',
      abilityType: 'AoE',
      abilityDescription: 'Bombard target area',
      abilityCooldown: 3
    },
    {
      slug: 'submarine',
      name: 'Submarine',
      role: 'Stealth / Assassin',
      category: UnitCategory.SEA,
      icon: '🐟',
      hpStat: 70,
      movRange: 3,
      atkRange: 2,
      damage: 30,
      vision: 2,
      abilityName: 'Dive',
      abilityType: 'Stealth',
      abilityDescription: 'Become hidden for 2 rounds',
      abilityCooldown: 4
    },
    {
      slug: 'carrier',
      name: 'Carrier',
      role: 'Support / Vision Control',
      category: UnitCategory.SEA,
      icon: '🛫',
      hpStat: 140,
      movRange: 2,
      atkRange: 1,
      damage: 15,
      vision: 6,
      abilityName: 'Drone Recon / Airstrike',
      abilityType: 'Recon / Utility',
      abilityDescription: 'Choose reveal zone or light strike',
      abilityCooldown: 3
    },
    {
      slug: 'corvette',
      name: 'Corvette',
      role: 'Disruption / Utility',
      category: UnitCategory.SEA,
      icon: '⛵',
      hpStat: 100,
      movRange: 4,
      atkRange: 2,
      damage: 20,
      vision: 3,
      abilityName: 'EMP Pulse',
      abilityType: 'Disruption',
      abilityDescription: 'Disable enemy ability next turn',
      abilityCooldown: 3
    },
    {
      slug: 'hacker-ship',
      name: 'Hacker Ship',
      role: 'Intel / Utility',
      category: UnitCategory.SEA,
      icon: '💻',
      hpStat: 80,
      movRange: 3,
      atkRange: 2,
      damage: 15,
      vision: 5,
      abilityName: 'Intercept Signals',
      abilityType: 'Intel',
      abilityDescription: 'Reveal enemy cooldowns/tactical data',
      abilityCooldown: 4
    },
    {
      slug: 'dreadnought',
      name: 'Dreadnought',
      role: 'Siege / Late Game',
      category: UnitCategory.SEA,
      icon: '🛳',
      hpStat: 220,
      movRange: 1,
      atkRange: 5,
      damage: 60,
      vision: 4,
      abilityName: 'Apocalypse Cannon',
      abilityType: 'Siege',
      abilityDescription: 'Massive AoE strike',
      abilityCooldown: 5
    },
  
    // 🪖 LAND
    {
      slug: 'tank',
      name: 'Tank',
      role: 'Assault / Frontline',
      category: UnitCategory.LAND,
      icon: '🚓',
      hpStat: 160,
      movRange: 3,
      atkRange: 2,
      damage: 40,
      vision: 3,
      abilityName: 'Armor Push',
      abilityType: 'Assault',
      abilityDescription: 'Ignore reaction attacks this turn',
      abilityCooldown: 3
    },
    {
      slug: 'artillery',
      name: 'Artillery',
      role: 'Siege / AoE',
      category: UnitCategory.LAND,
      icon: '💥',
      hpStat: 80,
      movRange: 2,
      atkRange: 5,
      damage: 45,
      vision: 4,
      abilityName: 'Cluster Strike',
      abilityType: 'AoE',
      abilityDescription: 'Bombard target area',
      abilityCooldown: 3
    },
    {
      slug: 'recon',
      name: 'Recon',
      role: 'Scout / Spotter',
      category: UnitCategory.LAND,
      icon: '🔭',
      hpStat: 70,
      movRange: 5,
      atkRange: 2,
      damage: 20,
      vision: 6,
      abilityName: 'Mark Target',
      abilityType: 'Recon',
      abilityDescription: 'Increase next allied damage',
      abilityCooldown: 2
    },
    {
      slug: 'land-hacker',
      name: 'Land Hacker',
      role: 'Intel / Utility',
      category: UnitCategory.LAND,
      icon: '💻',
      hpStat: 75,
      movRange: 3,
      atkRange: 3,
      damage: 10,
      vision: 5,
      abilityName: 'Radar Breach',
      abilityType: 'Intel',
      abilityDescription: 'Reveal enemy movement/cooldowns',
      abilityCooldown: 4
    },
    {
      slug: 'anti-air',
      name: 'Anti-Air',
      role: 'Utility / Counter',
      category: UnitCategory.LAND,
      icon: '🎯',
      hpStat: 110,
      movRange: 2,
      atkRange: 4,
      damage: 25,
      vision: 4,
      abilityName: 'Drone Jam',
      abilityType: 'Counter',
      abilityDescription: 'Disrupt drones/recon scans',
      abilityCooldown: 3
    },
    {
      slug: 'flame-tank',
      name: 'Flame Tank',
      role: 'Brawler / AoE',
      category: UnitCategory.LAND,
      icon: '🔥',
      hpStat: 140,
      movRange: 3,
      atkRange: 1,
      damage: 50,
      vision: 3,
      abilityName: 'Napalm Burst',
      abilityType: 'AoE',
      abilityDescription: 'Burn nearby enemies',
      abilityCooldown: 3
    },
    {
      slug: 'combat-drone',
      name: 'Combat Drone',
      role: 'Harasser / Mobility',
      category: UnitCategory.LAND,
      icon: '🛸',
      hpStat: 60,
      movRange: 5,
      atkRange: 2,
      damage: 20,
      vision: 5,
      abilityName: 'Quick Strike',
      abilityType: 'Mobility',
      abilityDescription: 'Attack then move again',
      abilityCooldown: 2
    },
  
    // 🌊⚔️ AMPHIBIOUS (optional seed now or later)
    {
      slug: 'marine-squad',
      name: 'Marine Squad',
      role: 'Flexible Assault',
      category: UnitCategory.AMPHIBIOUS,
      icon: '🪖',
      hpStat: 100,
      movRange: 3,
      atkRange: 2,
      damage: 30,
      vision: 4,
      abilityName: 'Boarding Assault',
      abilityType: 'Anti-Ship',
      abilityDescription: 'Effective against sea units',
      abilityCooldown: 3
    },
    {
      slug: 'hovercraft',
      name: 'Hovercraft',
      role: 'Transport / Mobility',
      category: UnitCategory.AMPHIBIOUS,
      icon: '🚤',
      hpStat: 120,
      movRange: 5,
      atkRange: 1,
      damage: 20,
      vision: 4,
      abilityName: 'Rapid Deployment',
      abilityType: 'Mobility',
      abilityDescription: 'Fast repositioning',
      abilityCooldown: 3
    }
  ];

  const units: Record<string, string> = {};
  
  for (const u of unitData) {
    const { abilityType, abilityDescription, abilityName, abilityCooldown, ...row } = u;
  
    const unit = await prisma.unit.upsert({
      where: { slug: u.slug },
      update: { ...row },
      create: { ...row },
    });
  
    await prisma.ability.upsert({
      where: { unitId: unit.id },
      update: {
        name: abilityName,
        type: abilityType,
        description: abilityDescription,
        cooldown: abilityCooldown,
      },
      create: {
        unitId: unit.id,
        name: abilityName,
        type: abilityType,
        description: abilityDescription,
        cooldown: abilityCooldown,
      },
    });
  
    units[u.slug] = unit.id;
  }
  
  console.log(`  ✓ ${Object.keys(units).length} units (+ abilities)`);

  // ── Default Skins (one per unit) ───────────────────
  const defaultSkins: Record<string, string> = {};
  for (const [slug, unitId] of Object.entries(units)) {
    const skin = await prisma.skin.upsert({
      where: { id: `default-${slug}` },
      update: {},
      create: {
        id: `default-${slug}`,
        unitId,
        name: 'Default',
        rarity: 'COMMON',
        icon: '⬡',
      },
    });
    defaultSkins[slug] = skin.id;
  }
  console.log(`  ✓ ${Object.keys(defaultSkins).length} default skins`);

  // // ── Extra skins for bundles ────────────────────────
  // const extraSkins = [
  //   { id: 'skin-crimson-destroyer', unitSlug: 'destroyer', name: 'Crimson Tide', rarity: 'LEGENDARY' as const, icon: '🔴', colorHex: '#ff3355' },
  //   { id: 'skin-crimson-battleship', unitSlug: 'battleship', name: 'Crimson Titan', rarity: 'LEGENDARY' as const, icon: '🔴', colorHex: '#ff3355' },
  //   { id: 'skin-crimson-carrier', unitSlug: 'carrier', name: 'Crimson Wing', rarity: 'LEGENDARY' as const, icon: '🔴', colorHex: '#ff3355' },
  //   { id: 'skin-arctic-frigate', unitSlug: 'frigate', name: 'Arctic Gale', rarity: 'EPIC' as const, icon: '❄', colorHex: '#06b6d4' },
  //   { id: 'skin-arctic-destroyer', unitSlug: 'destroyer', name: 'Arctic Fang', rarity: 'EPIC' as const, icon: '❄', colorHex: '#06b6d4' },
  //   { id: 'skin-iron-cruiser', unitSlug: 'cruiser', name: 'Iron Plate', rarity: 'RARE' as const, icon: '⚙', colorHex: '#6b7280' },
  //   { id: 'skin-iron-frigate', unitSlug: 'frigate', name: 'Iron Hull', rarity: 'RARE' as const, icon: '⚙', colorHex: '#6b7280' },
  //   { id: 'skin-neon-submarine', unitSlug: 'submarine', name: 'Neon Depth', rarity: 'EPIC' as const, icon: '💜', colorHex: '#a855f7' },
  //   { id: 'skin-neon-destroyer', unitSlug: 'destroyer', name: 'Neon Edge', rarity: 'EPIC' as const, icon: '💜', colorHex: '#a855f7' },
  //   { id: 'skin-solar-carrier', unitSlug: 'carrier', name: 'Solar Blaze', rarity: 'LEGENDARY' as const, icon: '☀', colorHex: '#f97316' },
  //   { id: 'skin-solar-battleship', unitSlug: 'battleship', name: 'Solar Fury', rarity: 'LEGENDARY' as const, icon: '☀', colorHex: '#f97316' },
  //   { id: 'skin-solar-cruiser', unitSlug: 'cruiser', name: 'Solar Flare', rarity: 'LEGENDARY' as const, icon: '☀', colorHex: '#f97316' },
  //   { id: 'skin-solar-destroyer', unitSlug: 'destroyer', name: 'Solar Blade', rarity: 'LEGENDARY' as const, icon: '☀', colorHex: '#f97316' },
  //   { id: 'skin-void-submarine', unitSlug: 'submarine', name: 'Void Shadow', rarity: 'RARE' as const, icon: '🌀', colorHex: '#3b82f6' },
  //   { id: 'skin-golden-battleship', unitSlug: 'battleship', name: 'Golden Wake', rarity: 'LEGENDARY' as const, icon: '⭐', colorHex: '#ffcc44' },
  //   { id: 'skin-golden-carrier', unitSlug: 'carrier', name: 'Golden Crown', rarity: 'LEGENDARY' as const, icon: '⭐', colorHex: '#ffcc44' },
  //   { id: 'skin-camo-frigate', unitSlug: 'frigate', name: 'Camo Drift', rarity: 'COMMON' as const, icon: '🟢', colorHex: '#22c55e' },
  // ];

  // const skinIds: Record<string, string> = {};
  // for (const s of extraSkins) {
  //   const skin = await prisma.skin.upsert({
  //     where: { id: s.id },
  //     update: {},
  //     create: {
  //       id: s.id,
  //       unitId: units[s.unitSlug],
  //       name: s.name,
  //       rarity: s.rarity,
  //       icon: s.icon,
  //       colorHex: s.colorHex,
  //     },
  //   });
  //   skinIds[s.id] = skin.id;
  // }
  // console.log(`  ✓ ${extraSkins.length} extra skins`);

  // // ── Bundles ────────────────────────────────────────
  // const bundleData = [
  //   { id: 'bundle-crimson', name: 'Crimson Tide', description: 'Born in blood and salt', rarity: 'LEGENDARY' as const, basePrice: 2800, colorHex: '#ff3355', bgGradient: 'linear-gradient(135deg, #ff335518, #ff335505)', emoji: '🔴', skinIds: ['skin-crimson-destroyer', 'skin-crimson-battleship', 'skin-crimson-carrier'] },
  //   { id: 'bundle-arctic', name: 'Arctic Storm', description: 'Frozen fury from the north', rarity: 'EPIC' as const, basePrice: 1800, colorHex: '#06b6d4', bgGradient: 'linear-gradient(135deg, #06b6d418, #06b6d405)', emoji: '❄', skinIds: ['skin-arctic-frigate', 'skin-arctic-destroyer'] },
  //   { id: 'bundle-iron', name: 'Iron Fleet', description: 'Cold steel, colder resolve', rarity: 'RARE' as const, basePrice: 1200, colorHex: '#6b7280', bgGradient: 'linear-gradient(135deg, #6b728018, #6b728005)', emoji: '⚙', skinIds: ['skin-iron-cruiser', 'skin-iron-frigate'] },
  //   { id: 'bundle-neon', name: 'Neon Drift', description: 'Ultraviolet depths', rarity: 'EPIC' as const, basePrice: 1600, colorHex: '#a855f7', bgGradient: 'linear-gradient(135deg, #a855f718, #a855f705)', emoji: '💜', skinIds: ['skin-neon-submarine', 'skin-neon-destroyer'] },
  //   { id: 'bundle-solar', name: 'Solar Breach', description: 'The sun bleeds orange', rarity: 'LEGENDARY' as const, basePrice: 3200, colorHex: '#f97316', bgGradient: 'linear-gradient(135deg, #f9731618, #f9731605)', emoji: '☀', skinIds: ['skin-solar-carrier', 'skin-solar-battleship', 'skin-solar-cruiser', 'skin-solar-destroyer'] },
  //   { id: 'bundle-void', name: 'Void Protocol', description: 'Silent and unseen', rarity: 'RARE' as const, basePrice: 1000, colorHex: '#3b82f6', bgGradient: 'linear-gradient(135deg, #3b82f618, #3b82f605)', emoji: '🌀', skinIds: ['skin-void-submarine'] },
  //   { id: 'bundle-golden', name: 'Golden Wake', description: 'Prestige above all', rarity: 'LEGENDARY' as const, basePrice: 2400, colorHex: '#ffcc44', bgGradient: 'linear-gradient(135deg, #ffcc4418, #ffcc4405)', emoji: '⭐', skinIds: ['skin-golden-battleship', 'skin-golden-carrier'] },
  //   { id: 'bundle-camo', name: 'Camo Ops', description: 'Blend into the tide', rarity: 'COMMON' as const, basePrice: 600, colorHex: '#22c55e', bgGradient: 'linear-gradient(135deg, #22c55e18, #22c55e05)', emoji: '🟢', skinIds: ['skin-camo-frigate'] },
  // ];

  // for (const b of bundleData) {
  //   const { skinIds: bSkinIds, ...bundleFields } = b;
  //   await prisma.bundle.upsert({
  //     where: { id: b.id },
  //     update: {},
  //     create: bundleFields,
  //   });
  //   for (const sId of bSkinIds) {
  //     await prisma.bundleSkin.upsert({
  //       where: { bundleId_skinId: { bundleId: b.id, skinId: sId } },
  //       update: {},
  //       create: { bundleId: b.id, skinId: sId },
  //     });
  //   }
  // }
  // console.log(`  ✓ ${bundleData.length} bundles`);

  // // ── Shop Listings (some bundles active in shop) ────
  // const shopListings = [
  //   { bundleId: 'bundle-crimson', featured: true, limited: false, discount: 0 },
  //   { bundleId: 'bundle-arctic', featured: false, limited: true, discount: 0 },
  //   { bundleId: 'bundle-iron', featured: false, limited: false, discount: 0 },
  //   { bundleId: 'bundle-void', featured: false, limited: false, discount: 0 },
  //   { bundleId: 'bundle-camo', featured: false, limited: false, discount: 0 },
  // ];

  // for (const [i, sl] of shopListings.entries()) {
  //   await prisma.shopListing.upsert({
  //     where: { id: `listing-${i}` },
  //     update: {},
  //     create: {
  //       id: `listing-${i}`,
  //       bundleId: sl.bundleId,
  //       featured: sl.featured,
  //       limited: sl.limited,
  //       discount: sl.discount,
  //       active: true,
  //       sortOrder: i,
  //     },
  //   });
  // }
  // console.log(`  ✓ ${shopListings.length} shop listings`);

  // ── Season & Rank Tiers ────────────────────────────
  const season = await prisma.season.upsert({
    where: { number: 4 },
    update: {},
    create: {
      number: 4,
      name: 'Iron Depths',
      startDate: new Date('2025-03-01'),
      endDate: new Date('2025-05-28'),
      active: true,
    },
  });

  const rankTiers = [
    { name: 'Ensign', minRR: 0, maxRR: 299, colorHex: '#94a3b8', sortOrder: 0 },
    { name: 'Lieutenant', minRR: 300, maxRR: 699, colorHex: '#3b82f6', sortOrder: 1 },
    { name: 'Commander', minRR: 700, maxRR: 1099, colorHex: '#06b6d4', sortOrder: 2 },
    { name: 'Captain', minRR: 1100, maxRR: 1499, colorHex: '#22c55e', sortOrder: 3 },
    { name: 'Commodore', minRR: 1500, maxRR: 1899, colorHex: '#a855f7', sortOrder: 4 },
    { name: 'Admiral', minRR: 1900, maxRR: 2299, colorHex: '#eab308', sortOrder: 5 },
    { name: 'Fleet Admiral', minRR: 2300, maxRR: 2699, colorHex: '#ef4444', sortOrder: 6 },
    { name: 'Grand Admiral', minRR: 2700, maxRR: 9999, colorHex: '#ff9944', sortOrder: 7 },
  ];

  for (const t of rankTiers) {
    await prisma.rankTier.upsert({
      where: { seasonId_name: { seasonId: season.id, name: t.name } },
      update: {},
      create: { seasonId: season.id, ...t },
    });
  }
  console.log(`  ✓ Season 4 with ${rankTiers.length} rank tiers`);

  // ── AI Players ─────────────────────────────────────
  const aiPlayers = [
    {
      id: 'ai-iron-meridian',
      name: 'IRON MERIDIAN',
      emoji: '⚙',
      model: 'claude-sonnet-4-20250514',
      playstyle: 'aggressive',
      personality: 'You are a relentless naval commander who believes offense is the best defense. Always seek to close the distance and destroy enemy units before they can regroup.',
      temperature: 0.6,
      maxTokens: 512,
      traitAggression: 90, traitCreativity: 55, traitPatience: 20, traitRiskTolerance: 85, traitAdaptability: 60,
      rankName: 'Admiral', rr: 1940, matchesPlayed: 284, wins: 162, status: 'IN_MATCH' as const, enabled: true,
    },
    {
      id: 'ai-void-specter',
      name: 'VOID SPECTER',
      emoji: '👁',
      model: 'claude-opus-4-20250514',
      playstyle: 'flanker',
      personality: 'You are a patient, calculating commander who believes in information asymmetry. Use submarines and indirect fire. Never commit until the enemy is overextended.',
      temperature: 0.8,
      maxTokens: 1024,
      traitAggression: 30, traitCreativity: 90, traitPatience: 85, traitRiskTolerance: 40, traitAdaptability: 95,
      rankName: 'Fleet Admiral', rr: 2280, matchesPlayed: 201, wins: 141, status: 'IDLE' as const, enabled: true,
    },
    {
      id: 'ai-coral-bastion',
      name: 'CORAL BASTION',
      emoji: '🛡',
      model: 'claude-haiku-4-5-20251001',
      playstyle: 'defensive',
      personality: 'You are a fortress commander. Hold key hexes, maximize defensive bonuses, and punish overextension. Let the enemy come to you.',
      temperature: 0.4,
      maxTokens: 256,
      traitAggression: 15, traitCreativity: 30, traitPatience: 95, traitRiskTolerance: 20, traitAdaptability: 40,
      rankName: 'Commodore', rr: 1580, matchesPlayed: 448, wins: 230, status: 'IDLE' as const, enabled: true,
    },
    {
      id: 'ai-tide-breaker',
      name: 'TIDE BREAKER',
      emoji: '🌊',
      model: 'claude-sonnet-4-20250514',
      playstyle: 'balanced',
      personality: 'You are an adaptable commander. Read the board each turn and shift between aggression and defense as needed.',
      temperature: 0.7,
      maxTokens: 512,
      traitAggression: 55, traitCreativity: 65, traitPatience: 60, traitRiskTolerance: 55, traitAdaptability: 90,
      rankName: 'Captain', rr: 1380, matchesPlayed: 122, wins: 68, status: 'IDLE' as const, enabled: false,
    },
  ];

  for (const ai of aiPlayers) {
    await prisma.aIPlayer.upsert({
      where: { id: ai.id },
      update: {},
      create: ai,
    });
  }
  console.log(`  ✓ ${aiPlayers.length} AI players`);

  console.log('🌱 Seed complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
