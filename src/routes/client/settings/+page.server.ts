import { getPlayerProfile, updateProfile } from '$lib/server/queries/player';
import { fail, type Actions, type ServerLoadEvent } from '@sveltejs/kit';

export const load = async ({ locals }: ServerLoadEvent) => {
  const userId = locals.user?.id;
  if (!userId) return { profile: null, user: null };

  const profile = await getPlayerProfile(userId);
  return { profile, user: locals.user };
};

export const actions: Actions = {
  updateProfile: async ({ request, locals }) => {
    const userId = locals.user?.id;
    if (!userId) return fail(401, { error: 'Not authenticated' });

    const formData = await request.formData();
    const callsign = formData.get('callsign') as string | null;
    const region = formData.get('region') as string | null;

    const data: { callsign?: string; region?: string } = {};
    if (callsign) data.callsign = callsign;
    if (region) data.region = region;

    try {
      await updateProfile(userId, data);
      return { success: true };
    } catch (e) {
      return fail(400, { error: (e as Error).message });
    }
  },
};
