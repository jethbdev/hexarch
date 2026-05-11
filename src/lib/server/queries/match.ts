import { db } from '$lib/server/db';

export async function getRecentMatches(userId: string, limit = 10) {
  const matchPlayers = await db.matchPlayer.findMany({
    where: { userId },
    include: {
      match: {
        include: {
          players: {
            include: {
              user: { select: { name: true } },
            },
          },
        },
      },
    },
    orderBy: { match: { startedAt: 'desc' } },
    take: limit,
  });

  return matchPlayers.map((mp) => {
    const opponent = mp.match.players.find((p) => p.userId !== userId);
    return {
      id: mp.match.id,
      mode: mp.match.mode,
      map: mp.match.mapName,
      result: mp.result,
      rrDelta: mp.rrDelta,
      opponent: opponent?.user?.name ?? 'Unknown',
      turns: mp.match.totalTurns,
      date: mp.match.startedAt,
      status: mp.match.status,
    };
  });
}

export async function getLiveMatches() {
  return db.match.findMany({
    where: { status: 'IN_PROGRESS' },
    include: {
      players: {
        include: { user: { select: { id: true, name: true } } },
      },
    },
    orderBy: { startedAt: 'desc' },
  });
}

export async function getRecentMatchesAdmin(limit = 20) {
  return db.match.findMany({
    where: { status: 'COMPLETED' },
    include: {
      players: {
        include: { user: { select: { id: true, name: true } } },
      },
    },
    orderBy: { endedAt: 'desc' },
    take: limit,
  });
}

export async function getFlaggedMatches() {
  return db.match.findMany({
    where: { status: 'FLAGGED' },
    include: {
      players: {
        include: { user: { select: { id: true, name: true } } },
      },
    },
    orderBy: { startedAt: 'desc' },
  });
}

export async function endMatch(matchId: string) {
  return db.match.update({
    where: { id: matchId },
    data: { status: 'COMPLETED', endedAt: new Date() },
  });
}

export async function getLiveMatchCount() {
  return db.match.count({ where: { status: 'IN_PROGRESS' } });
}
