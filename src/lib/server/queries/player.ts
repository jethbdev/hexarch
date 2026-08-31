import { db } from '$lib/server/db';

export async function getPlayerProfile(userId: string) {
  return db.playerProfile.findUnique({
    where: { userId },
    include: { rankTier: true },
  });
}

export async function getPlayerStats(userId: string) {
  const profile = await db.playerProfile.findUnique({ where: { userId } });
  if (!profile) return null;
  return {
    wins: profile.wins,
    losses: profile.losses,
    totalMatches: profile.totalMatches,
    winStreak: profile.winStreak,
    avgTurns: profile.avgTurns,
    rr: profile.rr,
  };
}

export async function getPlayerWithNav(userId: string) {
  const profile = await db.playerProfile.findUnique({
    where: { userId },
    include: { rankTier: true },
  });
  if (!profile) return null;

  const unreadCount = await db.inboxMessage.count({
    where: { toUserId: userId, read: false },
  });

  return {
    userId,
    callsign: profile.callsign,
    level: profile.level,
    rank: profile.rankTier?.name ?? 'Ensign',
    xpCurrent: profile.xpCurrent,
    xpMax: profile.xpToNext,
    credits: profile.credits,
    inboxUnread: unreadCount,
    region: profile.region,
    rr: profile.rr,
  };
}

export async function getLeaderboard(limit = 50) {
  const profiles = await db.playerProfile.findMany({
    orderBy: { rr: 'desc' },
    take: limit,
    include: { rankTier: true, user: { select: { id: true, name: true, image: true } } },
  });

  return profiles.map((p, i) => ({
    rank: i + 1,
    name: p.callsign,
    rr: p.rr,
    tier: p.rankTier?.name ?? 'Ensign',
    tierColor: p.rankTier?.colorHex ?? '#94a3b8',
    wins: p.wins,
    losses: p.losses,
    userId: p.userId,
  }));
}

export async function updateProfile(userId: string, data: { callsign?: string; region?: string }) {
  return db.playerProfile.update({
    where: { userId },
    data,
  });
}

export async function ensureProfile(userId: string, callsign: string) {
  return db.playerProfile.upsert({
    where: { userId },
    update: {},
    create: {
      userId,
      callsign,
    },
  });
}
