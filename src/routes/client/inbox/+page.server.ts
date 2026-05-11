import { getMessages, markAsRead, markAllRead } from '$lib/server/queries/inbox';
import { fail, type Actions, type ServerLoadEvent } from '@sveltejs/kit';

export const load = async ({ locals }: ServerLoadEvent) => {
  const userId = locals.user?.id;
  if (!userId) return { messages: [] };

  const messages = await getMessages(userId);
  return { messages };
};

export const actions: Actions = {
  markRead: async ({ request, locals }) => {
    const userId = locals.user?.id;
    if (!userId) return fail(401, { error: 'Not authenticated' });

    const formData = await request.formData();
    const messageId = formData.get('messageId') as string;
    if (!messageId) return fail(400, { error: 'Missing messageId' });

    await markAsRead(messageId, userId);
    return { success: true };
  },
  markAllRead: async ({ locals }) => {
    const userId = locals.user?.id;
    if (!userId) return fail(401, { error: 'Not authenticated' });

    await markAllRead(userId);
    return { success: true };
  },
};
