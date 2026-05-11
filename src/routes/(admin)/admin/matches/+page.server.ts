import { getLiveMatches, getRecentMatchesAdmin, getFlaggedMatches, endMatch } from '$lib/server/queries/match';
import { fail, type Actions, type ServerLoadEvent } from '@sveltejs/kit';

export const load = async (_event: ServerLoadEvent) => {
  const [live, recent, flagged] = await Promise.all([
    getLiveMatches(),
    getRecentMatchesAdmin(20),
    getFlaggedMatches(),
  ]);

  return { live, recent, flagged };
};

export const actions: Actions = {
  endMatch: async ({ request }) => {
    const formData = await request.formData();
    const matchId = formData.get('matchId') as string;
    if (!matchId) return fail(400, { error: 'Missing matchId' });

    await endMatch(matchId);
    return { success: true };
  },
};
