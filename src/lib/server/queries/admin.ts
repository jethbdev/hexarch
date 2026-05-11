import { db } from '$lib/server/db';

// ── Users ────────────────────────────────────
export async function getAllUsers() {
  return db.user.findMany({
    include: {
      profile: { include: { rankTier: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function banUser(userId: string, reason: string, expiresAt?: Date) {
  return db.user.update({
    where: { id: userId },
    data: { banned: true, banReason: reason, banExpires: expiresAt ?? null },
  });
}

export async function unbanUser(userId: string) {
  return db.user.update({
    where: { id: userId },
    data: { banned: false, banReason: null, banExpires: null },
  });
}

// ── Reports ──────────────────────────────────
export async function getPendingReports() {
  return db.report.findMany({
    where: { status: 'PENDING' },
    include: {
      reportedBy: { select: { name: true } },
      reportedUser: { select: { name: true } },
      match: { select: { id: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getResolvedReports(limit = 20) {
  return db.report.findMany({
    where: { status: { in: ['RESOLVED', 'DISMISSED'] } },
    include: {
      reportedBy: { select: { name: true } },
      reportedUser: { select: { name: true } },
      match: { select: { id: true } },
    },
    orderBy: { resolvedAt: 'desc' },
    take: limit,
  });
}

export async function resolveReport(reportId: string, resolvedById: string, status: 'RESOLVED' | 'DISMISSED') {
  return db.report.update({
    where: { id: reportId },
    data: { status, resolvedById, resolvedAt: new Date() },
  });
}

// ── Seasons ──────────────────────────────────
export async function getSeasons() {
  return db.season.findMany({
    include: { rankTiers: { orderBy: { sortOrder: 'asc' } } },
    orderBy: { number: 'desc' },
  });
}

export async function getActiveSeason() {
  return db.season.findFirst({
    where: { active: true },
    include: { rankTiers: { orderBy: { sortOrder: 'asc' } } },
  });
}

export async function updateSeason(seasonId: string, data: { name?: string; startDate?: Date; endDate?: Date }) {
  return db.season.update({ where: { id: seasonId }, data });
}

// ── Shop Listings ────────────────────────────
export async function getAllShopListings() {
  return db.shopListing.findMany({
    where: { active: true },
    include: {
      bundle: {
        include: { bundleSkins: { include: { skin: { include: { unit: true } } } } },
      },
    },
    orderBy: { sortOrder: 'asc' },
  });
}

export async function upsertShopListing(data: {
  id?: string;
  bundleId: string;
  discount: number;
  featured: boolean;
  limited: boolean;
  active: boolean;
  sortOrder: number;
}) {
  if (data.id) {
    return db.shopListing.update({
      where: { id: data.id },
      data: {
        discount: data.discount,
        featured: data.featured,
        limited: data.limited,
        active: data.active,
        sortOrder: data.sortOrder,
      },
    });
  }
  return db.shopListing.create({ data });
}

export async function removeShopListing(listingId: string) {
  return db.shopListing.delete({
    where: { id: listingId },
  });
}

// ── Dashboard stats ──────────────────────────
export async function getDashboardStats() {
  const [totalUsers, liveMatches, totalMatches, pendingReports] = await Promise.all([
    db.user.count(),
    db.match.count({ where: { status: 'IN_PROGRESS' } }),
    db.match.count(),
    db.report.count({ where: { status: 'PENDING' } }),
  ]);

  return { totalUsers, liveMatches, totalMatches, pendingReports };
}
