import { getLeaderboard, getPlayerProfile } from '$lib/server/queries/player';
import type { ServerLoadEvent } from '@sveltejs/kit';

export const load = async ({ locals }: ServerLoadEvent) => {
  const userId = locals.user?.id;
  const [leaderboard, profile] = await Promise.all([
    getLeaderboard(50),
    userId ? getPlayerProfile(userId) : null,
  ]);

  return { leaderboard, profile, userId };
};
