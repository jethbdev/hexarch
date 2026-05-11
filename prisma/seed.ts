import { PrismaLibSql } from '@prisma/adapter-libsql';
import { PrismaClient } from '../generated/prisma/client';

const adapter = new PrismaLibSql({ url: process.env.DATABASE_URL ?? '' });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding database...');

  // ── Units ──────────────────────────────────────────
  const unitData = [
    { slug: 'destroyer', name: 'Destroyer', role: 'Strike', category: 'SEA' as const, icon: '🚢', atkStat: 7, defStat: 4, spdStat: 6, movRange: 3, atkRange: 2, damage: 3, abilityCooldown: 3, abilityName: 'Torpedo Salvo' },
    { slug: 'frigate', name: 'Frigate', role: 'Patrol', category: 'SEA' as const, icon: '🛥', atkStat: 5, defStat: 5, spdStat: 7, movRange: 4, atkRange: 2, damage: 2, abilityCooldown: 2, abilityName: 'Depth Charge' },
    { slug: 'cruiser', name: 'Cruiser', role: 'Assault', category: 'SEA' as const, icon: '⚓', atkStat: 6, defStat: 6, spdStat: 5, movRange: 3, atkRange: 3, damage: 3, abilityCooldown: 3, abilityName: 'Broadside' },
    { slug: 'battleship', name: 'Battleship', role: 'Heavy', category: 'SEA' as const, icon: '🛳', atkStat: 9, defStat: 8, spdStat: 2, movRange: 2, atkRange: 4, damage: 5, abilityCooldown: 4, abilityName: 'Main Battery' },
    { slug: 'carrier', name: 'Carrier', role: 'Support', category: 'SEA' as const, icon: '🛫', atkStat: 3, defStat: 7, spdStat: 3, movRange: 2, atkRange: 5, damage: 2, abilityCooldown: 3, abilityName: 'Air Strike' },
    { slug: 'submarine', name: 'Submarine', role: 'Stealth', category: 'SEA' as const, icon: '🐟', atkStat: 8, defStat: 3, spdStat: 5, movRange: 3, atkRange: 2, damage: 4, abilityCooldown: 3, abilityName: 'Silent Strike' },
    { slug: 'corvette', name: 'Corvette', role: 'Scout', category: 'SEA' as const, icon: '⛵', atkStat: 4, defStat: 3, spdStat: 9, movRange: 5, atkRange: 1, damage: 2, abilityCooldown: 2, abilityName: 'Flare' },
    { slug: 'anti-air', name: 'Anti-Air', role: 'Defense', category: 'SEA' as const, icon: '🎯', atkStat: 6, defStat: 5, spdStat: 4, movRange: 3, atkRange: 3, damage: 3, abilityCooldown: 2, abilityName: 'AA Barrage' },
    { slug: 'artillery', name: 'Artillery', role: 'Siege', category: 'LAND' as const, icon: '💥', atkStat: 8, defStat: 2, spdStat: 2, movRange: 1, atkRange: 5, damage: 5, abilityCooldown: 4, abilityName: 'Bombardment' },
    { slug: 'minesweeper', name: 'Minesweeper', role: 'Utility', category: 'SEA' as const, icon: '🧹', atkStat: 3, defStat: 5, spdStat: 6, movRange: 4, atkRange: 1, damage: 1, abilityCooldown: 2, abilityName: 'Sweep' },
    { slug: 'hovercraft', name: 'Hovercraft', role: 'Amphibious', category: 'AMPHIBIOUS' as const, icon: '🚁', atkStat: 5, defStat: 4, spdStat: 8, movRange: 5, atkRange: 1, damage: 2, abilityCooldown: 2, abilityName: 'Beach Rush' },
    { slug: 'patrol-boat', name: 'Patrol Boat', role: 'Recon', category: 'SEA' as const, icon: '🔭', atkStat: 4, defStat: 3, spdStat: 8, movRange: 5, atkRange: 2, damage: 2, abilityCooldown: 2, abilityName: 'Spotlight' },
    { slug: 'missile-cruiser', name: 'Missile Cruiser', role: 'Ranged', category: 'SEA' as const, icon: '🚀', atkStat: 8, defStat: 5, spdStat: 4, movRange: 3, atkRange: 4, damage: 4, abilityCooldown: 4, abilityName: 'Cruise Missile' },
    { slug: 'supply-ship', name: 'Supply Ship', role: 'Logistics', category: 'SEA' as const, icon: '📦', atkStat: 1, defStat: 6, spdStat: 4, movRange: 3, atkRange: 0, damage: 0, abilityCooldown: 2, abilityName: 'Resupply' },
    { slug: 'landing-craft', name: 'Landing Craft', role: 'Transport', category: 'AMPHIBIOUS' as const, icon: '🚤', atkStat: 2, defStat: 4, spdStat: 6, movRange: 4, atkRange: 1, damage: 1, abilityCooldown: 3, abilityName: 'Deploy' },
    { slug: 'flagship', name: 'Flagship', role: 'Command', category: 'SEA' as const, icon: '👑', atkStat: 7, defStat: 9, spdStat: 3, movRange: 2, atkRange: 3, damage: 4, abilityCooldown: 5, abilityName: 'Rally' },
    { slug: 'icebreaker', name: 'Icebreaker', role: 'Heavy Utility', category: 'SEA' as const, icon: '🧊', atkStat: 5, defStat: 8, spdStat: 3, movRange: 3, atkRange: 1, damage: 3, abilityCooldown: 3, abilityName: 'Ram' },
  ];

  const units: Record<string, string> = {};
  for (const u of unitData) {
    const unit = await prisma.unit.upsert({
      where: { slug: u.slug },
      update: {},
      create: u,
    });
    units[u.slug] = unit.id;
  }
  console.log(`  ✓ ${Object.keys(units).length} units`);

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

  // ── Extra skins for bundles ────────────────────────
  const extraSkins = [
    { id: 'skin-crimson-destroyer', unitSlug: 'destroyer', name: 'Crimson Tide', rarity: 'LEGENDARY' as const, icon: '🔴', colorHex: '#ff3355' },
    { id: 'skin-crimson-battleship', unitSlug: 'battleship', name: 'Crimson Titan', rarity: 'LEGENDARY' as const, icon: '🔴', colorHex: '#ff3355' },
    { id: 'skin-crimson-carrier', unitSlug: 'carrier', name: 'Crimson Wing', rarity: 'LEGENDARY' as const, icon: '🔴', colorHex: '#ff3355' },
    { id: 'skin-arctic-frigate', unitSlug: 'frigate', name: 'Arctic Gale', rarity: 'EPIC' as const, icon: '❄', colorHex: '#06b6d4' },
    { id: 'skin-arctic-destroyer', unitSlug: 'destroyer', name: 'Arctic Fang', rarity: 'EPIC' as const, icon: '❄', colorHex: '#06b6d4' },
    { id: 'skin-iron-cruiser', unitSlug: 'cruiser', name: 'Iron Plate', rarity: 'RARE' as const, icon: '⚙', colorHex: '#6b7280' },
    { id: 'skin-iron-frigate', unitSlug: 'frigate', name: 'Iron Hull', rarity: 'RARE' as const, icon: '⚙', colorHex: '#6b7280' },
    { id: 'skin-neon-submarine', unitSlug: 'submarine', name: 'Neon Depth', rarity: 'EPIC' as const, icon: '💜', colorHex: '#a855f7' },
    { id: 'skin-neon-destroyer', unitSlug: 'destroyer', name: 'Neon Edge', rarity: 'EPIC' as const, icon: '💜', colorHex: '#a855f7' },
    { id: 'skin-solar-carrier', unitSlug: 'carrier', name: 'Solar Blaze', rarity: 'LEGENDARY' as const, icon: '☀', colorHex: '#f97316' },
    { id: 'skin-solar-battleship', unitSlug: 'battleship', name: 'Solar Fury', rarity: 'LEGENDARY' as const, icon: '☀', colorHex: '#f97316' },
    { id: 'skin-solar-cruiser', unitSlug: 'cruiser', name: 'Solar Flare', rarity: 'LEGENDARY' as const, icon: '☀', colorHex: '#f97316' },
    { id: 'skin-solar-destroyer', unitSlug: 'destroyer', name: 'Solar Blade', rarity: 'LEGENDARY' as const, icon: '☀', colorHex: '#f97316' },
    { id: 'skin-void-submarine', unitSlug: 'submarine', name: 'Void Shadow', rarity: 'RARE' as const, icon: '🌀', colorHex: '#3b82f6' },
    { id: 'skin-golden-battleship', unitSlug: 'battleship', name: 'Golden Wake', rarity: 'LEGENDARY' as const, icon: '⭐', colorHex: '#ffcc44' },
    { id: 'skin-golden-carrier', unitSlug: 'carrier', name: 'Golden Crown', rarity: 'LEGENDARY' as const, icon: '⭐', colorHex: '#ffcc44' },
    { id: 'skin-camo-frigate', unitSlug: 'frigate', name: 'Camo Drift', rarity: 'COMMON' as const, icon: '🟢', colorHex: '#22c55e' },
  ];

  const skinIds: Record<string, string> = {};
  for (const s of extraSkins) {
    const skin = await prisma.skin.upsert({
      where: { id: s.id },
      update: {},
      create: {
        id: s.id,
        unitId: units[s.unitSlug],
        name: s.name,
        rarity: s.rarity,
        icon: s.icon,
        colorHex: s.colorHex,
      },
    });
    skinIds[s.id] = skin.id;
  }
  console.log(`  ✓ ${extraSkins.length} extra skins`);

  // ── Bundles ────────────────────────────────────────
  const bundleData = [
    { id: 'bundle-crimson', name: 'Crimson Tide', description: 'Born in blood and salt', rarity: 'LEGENDARY' as const, basePrice: 2800, colorHex: '#ff3355', bgGradient: 'linear-gradient(135deg, #ff335518, #ff335505)', emoji: '🔴', skinIds: ['skin-crimson-destroyer', 'skin-crimson-battleship', 'skin-crimson-carrier'] },
    { id: 'bundle-arctic', name: 'Arctic Storm', description: 'Frozen fury from the north', rarity: 'EPIC' as const, basePrice: 1800, colorHex: '#06b6d4', bgGradient: 'linear-gradient(135deg, #06b6d418, #06b6d405)', emoji: '❄', skinIds: ['skin-arctic-frigate', 'skin-arctic-destroyer'] },
    { id: 'bundle-iron', name: 'Iron Fleet', description: 'Cold steel, colder resolve', rarity: 'RARE' as const, basePrice: 1200, colorHex: '#6b7280', bgGradient: 'linear-gradient(135deg, #6b728018, #6b728005)', emoji: '⚙', skinIds: ['skin-iron-cruiser', 'skin-iron-frigate'] },
    { id: 'bundle-neon', name: 'Neon Drift', description: 'Ultraviolet depths', rarity: 'EPIC' as const, basePrice: 1600, colorHex: '#a855f7', bgGradient: 'linear-gradient(135deg, #a855f718, #a855f705)', emoji: '💜', skinIds: ['skin-neon-submarine', 'skin-neon-destroyer'] },
    { id: 'bundle-solar', name: 'Solar Breach', description: 'The sun bleeds orange', rarity: 'LEGENDARY' as const, basePrice: 3200, colorHex: '#f97316', bgGradient: 'linear-gradient(135deg, #f9731618, #f9731605)', emoji: '☀', skinIds: ['skin-solar-carrier', 'skin-solar-battleship', 'skin-solar-cruiser', 'skin-solar-destroyer'] },
    { id: 'bundle-void', name: 'Void Protocol', description: 'Silent and unseen', rarity: 'RARE' as const, basePrice: 1000, colorHex: '#3b82f6', bgGradient: 'linear-gradient(135deg, #3b82f618, #3b82f605)', emoji: '🌀', skinIds: ['skin-void-submarine'] },
    { id: 'bundle-golden', name: 'Golden Wake', description: 'Prestige above all', rarity: 'LEGENDARY' as const, basePrice: 2400, colorHex: '#ffcc44', bgGradient: 'linear-gradient(135deg, #ffcc4418, #ffcc4405)', emoji: '⭐', skinIds: ['skin-golden-battleship', 'skin-golden-carrier'] },
    { id: 'bundle-camo', name: 'Camo Ops', description: 'Blend into the tide', rarity: 'COMMON' as const, basePrice: 600, colorHex: '#22c55e', bgGradient: 'linear-gradient(135deg, #22c55e18, #22c55e05)', emoji: '🟢', skinIds: ['skin-camo-frigate'] },
  ];

  for (const b of bundleData) {
    const { skinIds: bSkinIds, ...bundleFields } = b;
    await prisma.bundle.upsert({
      where: { id: b.id },
      update: {},
      create: bundleFields,
    });
    for (const sId of bSkinIds) {
      await prisma.bundleSkin.upsert({
        where: { bundleId_skinId: { bundleId: b.id, skinId: sId } },
        update: {},
        create: { bundleId: b.id, skinId: sId },
      });
    }
  }
  console.log(`  ✓ ${bundleData.length} bundles`);

  // ── Shop Listings (some bundles active in shop) ────
  const shopListings = [
    { bundleId: 'bundle-crimson', featured: true, limited: false, discount: 0 },
    { bundleId: 'bundle-arctic', featured: false, limited: true, discount: 0 },
    { bundleId: 'bundle-iron', featured: false, limited: false, discount: 0 },
    { bundleId: 'bundle-void', featured: false, limited: false, discount: 0 },
    { bundleId: 'bundle-camo', featured: false, limited: false, discount: 0 },
  ];

  for (const [i, sl] of shopListings.entries()) {
    await prisma.shopListing.upsert({
      where: { id: `listing-${i}` },
      update: {},
      create: {
        id: `listing-${i}`,
        bundleId: sl.bundleId,
        featured: sl.featured,
        limited: sl.limited,
        discount: sl.discount,
        active: true,
        sortOrder: i,
      },
    });
  }
  console.log(`  ✓ ${shopListings.length} shop listings`);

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
