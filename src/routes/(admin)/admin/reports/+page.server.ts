import { getPendingReports, getResolvedReports, resolveReport } from '$lib/server/queries/admin';
import { banUser } from '$lib/server/queries/admin';
import { fail, type Actions, type ServerLoadEvent } from '@sveltejs/kit';

export const load = async (_event: ServerLoadEvent) => {
  const [pending, resolved] = await Promise.all([
    getPendingReports(),
    getResolvedReports(20),
  ]);

  return { pending, resolved };
};

export const actions: Actions = {
  resolve: async ({ request, locals }) => {
    const userId = locals.user?.id;
    if (!userId) return fail(401, { error: 'Not authenticated' });

    const formData = await request.formData();
    const reportId = formData.get('reportId') as string;
    const status = formData.get('status') as 'RESOLVED' | 'DISMISSED';
    if (!reportId || !status) return fail(400, { error: 'Missing reportId or status' });

    await resolveReport(reportId, userId, status);
    return { success: true };
  },
  ban: async ({ request }) => {
    const formData = await request.formData();
    const targetUserId = formData.get('userId') as string;
    const reason = formData.get('reason') as string;
    const duration = formData.get('duration') as string;

    if (!targetUserId) return fail(400, { error: 'Missing userId' });

    let expiresAt: Date | undefined;
    if (duration === '24h') expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
    else if (duration === '7d') expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    else if (duration === '30d') expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    await banUser(targetUserId, reason || 'Report action', expiresAt);
    return { success: true };
  },
};
