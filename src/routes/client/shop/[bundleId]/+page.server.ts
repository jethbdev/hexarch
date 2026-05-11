import { getBundleById, purchaseBundle, getOwnedSkins } from '$lib/server/queries/shop';
import { error, fail, type Actions, type ServerLoadEvent } from '@sveltejs/kit';

export const load = async ({ params, locals }: ServerLoadEvent) => {
  const bundleId = params.bundleId as string;
  const userId = locals.user?.id;

  const bundle = await getBundleById(bundleId);
  if (!bundle) throw error(404, 'Bundle not found');

  const owned = userId ? await getOwnedSkins(userId) : [];

  return { bundle, owned };
};

export const actions: Actions = {
  purchase: async ({ params, locals }) => {
    const userId = locals.user?.id;
    if (!userId) return fail(401, { error: 'Not authenticated' });

    const bundleId = params.bundleId as string;
    try {
      const result = await purchaseBundle(userId, bundleId);
      return { success: true, spent: result.spent };
    } catch (e) {
      return fail(400, { error: (e as Error).message });
    }
  },
};
