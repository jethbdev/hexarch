import { fail, type Actions } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { getBundles } from '$lib/server/queries/shop';

export const load = async () => {
	const bundles = await getBundles();
	return { bundles };
};

export const actions: Actions = {
	create: async ({ request }) => {
		const formData = await request.formData();
		const name = formData.get('name') as string;
		const rarity = formData.get('rarity') as string;
		const basePrice = parseInt(formData.get('basePrice') as string) || 0;
		const colorHex = formData.get('colorHex') as string;
		const description = (formData.get('description') as string) || '';
		const emoji = (formData.get('emoji') as string) || '📦';

		if (!name) return fail(400, { error: 'Name is required' });

		await db.bundle.create({
			data: {
				name,
				rarity: (rarity || 'RARE').toUpperCase(),
				basePrice,
				colorHex: colorHex || '#3b82f6',
				bgGradient: colorHex || '#3b82f6',
				description,
				emoji
			}
		});
		return { success: true };
	},

	archive: async ({ request }) => {
		const formData = await request.formData();
		const bundleId = formData.get('bundleId') as string;
		if (!bundleId) return fail(400, { error: 'Missing bundleId' });

		const bundle = await db.bundle.findUnique({ where: { id: bundleId } });
		if (!bundle) return fail(404, { error: 'Bundle not found' });

		await db.bundle.update({
			where: { id: bundleId },
			data: { archived: !bundle.archived }
		});
		return { success: true };
	}
};
