import { getAllUsers, banUser, unbanUser } from '$lib/server/queries/admin';
import { db } from '$lib/server/db';
import { fail, type Actions, type ServerLoadEvent } from '@sveltejs/kit';

export const load = async (_event: ServerLoadEvent) => {
	const users = await getAllUsers();
	return { users };
};

export const actions: Actions = {
	ban: async ({ request }) => {
		const formData = await request.formData();
		const userId = formData.get('userId') as string;
		const reason = formData.get('reason') as string;
		const duration = formData.get('duration') as string;

		if (!userId) return fail(400, { error: 'Missing userId' });

		let expiresAt: Date | undefined;
		if (duration === '24h') expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
		else if (duration === '7d') expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
		else if (duration === '30d') expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

		await banUser(userId, reason || 'No reason provided', expiresAt);
		return { success: true };
	},
	unban: async ({ request }) => {
		const formData = await request.formData();
		const userId = formData.get('userId') as string;
		if (!userId) return fail(400, { error: 'Missing userId' });

		await unbanUser(userId);
		return { success: true };
	},
	create: async ({ request }) => {
		const formData = await request.formData();
		const name = formData.get('name') as string;
		const email = formData.get('email') as string;
		const region = formData.get('region') as string;

		if (!name || !email) return fail(400, { error: 'Name and email are required' });

		// Create user with profile
		await db.user.create({
			data: {
				email,
				name,
				profile: {
					create: {
						region: region || 'APAC'
					}
				}
			}
		});
		return { success: true };
	}
};
