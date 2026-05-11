import { getSeasons, getActiveSeason, updateSeason } from '$lib/server/queries/admin';
import { fail, type Actions, type ServerLoadEvent } from '@sveltejs/kit';

export const load = async (_event: ServerLoadEvent) => {
  const [seasons, activeSeason] = await Promise.all([
    getSeasons(),
    getActiveSeason(),
  ]);

  return { seasons, activeSeason };
};

export const actions: Actions = {
  updateSeason: async ({ request }) => {
    const formData = await request.formData();
    const seasonId = formData.get('seasonId') as string;
    const name = formData.get('name') as string | null;
    const startDate = formData.get('startDate') as string | null;
    const endDate = formData.get('endDate') as string | null;

    if (!seasonId) return fail(400, { error: 'Missing seasonId' });

    const data: { name?: string; startDate?: Date; endDate?: Date } = {};
    if (name) data.name = name;
    if (startDate) data.startDate = new Date(startDate);
    if (endDate) data.endDate = new Date(endDate);

    await updateSeason(seasonId, data);
    return { success: true };
  },
};
