import { db } from '$lib/server/db';

export async function getUnits() {
  return db.unit.findMany({
    orderBy: { name: 'asc' }, include: {
      ability: true
  } });
}

export async function getSkinsForUnit(unitId: string) {
  return db.skin.findMany({ where: { unitId }, orderBy: { rarity: 'asc' } });
}

export async function getAllSkins() {
  return db.skin.findMany({ include: { unit: true }, orderBy: { name: 'asc' } });
}

export async function getBundles() {
  return db.bundle.findMany({
    include: {
      bundleSkins: { include: { skin: { include: { unit: true } } } },
    },
    orderBy: { name: 'asc' },
  });
}

export async function getBundleById(id: string) {
  return db.bundle.findUnique({
    where: { id },
    include: {
      bundleSkins: { include: { skin: { include: { unit: true } } } },
      listings: { where: { active: true } },
    },
  });
}

export async function getActiveShopListings() {
  return db.shopListing.findMany({
    where: { active: true },
    include: {
      bundle: {
        include: {
          bundleSkins: { include: { skin: { include: { unit: true } } } },
        },
      },
    },
    orderBy: { sortOrder: 'asc' },
  });
}

export async function getOwnedSkins(userId: string) {
  return db.ownedSkin.findMany({
    where: { userId },
    include: { skin: { include: { unit: true } } },
  });
}

export async function getEquippedSkins(userId: string) {
  return db.equippedSkin.findMany({
    where: { userId },
    include: { skin: true, unit: true },
  });
}

export async function purchaseBundle(userId: string, bundleId: string) {
  const bundle = await db.bundle.findUnique({
    where: { id: bundleId },
    include: { bundleSkins: true },
  });
  if (!bundle) throw new Error('Bundle not found');

  const profile = await db.playerProfile.findUnique({ where: { userId } });
  if (!profile) throw new Error('Profile not found');

  const listing = await db.shopListing.findFirst({
    where: { bundleId, active: true },
  });
  const discount = listing?.discount ?? 0;
  const finalPrice = Math.round(bundle.basePrice * (1 - discount / 100));

  if (profile.credits < finalPrice) throw new Error('Insufficient credits');

  await db.$transaction([
    db.playerProfile.update({
      where: { userId },
      data: { credits: { decrement: finalPrice } },
    }),
    ...bundle.bundleSkins.map((bs: { skinId: string }) =>
      db.ownedSkin.upsert({
        where: { userId_skinId: { userId, skinId: bs.skinId } },
        update: {},
        create: { userId, skinId: bs.skinId },
      })
    ),
  ]);

  return { success: true, spent: finalPrice };
}

export async function equipSkin(userId: string, unitId: string, skinId: string) {
  return db.equippedSkin.upsert({
    where: { userId_unitId: { userId, unitId } },
    update: { skinId },
    create: { userId, unitId, skinId },
  });
}
