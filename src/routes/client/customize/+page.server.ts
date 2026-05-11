import { getUnits, getAllSkins, getOwnedSkins, getEquippedSkins, equipSkin } from '$lib/server/queries/shop';
import { fail, type Actions, type ServerLoadEvent } from '@sveltejs/kit';

export const load = async ({ locals }: ServerLoadEvent) => {
  const userId = locals.user?.id;
  if (!userId) return { units: [], skins: [], owned: [], equipped: [] };

  const [units, skins, owned, equipped] = await Promise.all([
    getUnits(),
    getAllSkins(),
    getOwnedSkins(userId),
    getEquippedSkins(userId),
  ]);

  return { units, skins, owned, equipped };
};

export const actions: Actions = {
  equip: async ({ request, locals }) => {
    const userId = locals.user?.id;
    if (!userId) return fail(401, { error: 'Not authenticated' });

    const formData = await request.formData();
    const unitId = formData.get('unitId') as string;
    const skinId = formData.get('skinId') as string;
    if (!unitId || !skinId) return fail(400, { error: 'Missing unitId or skinId' });

    await equipSkin(userId, unitId, skinId);
    return { success: true };
  },
};
