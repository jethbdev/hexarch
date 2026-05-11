import { db } from '$lib/server/db';

export async function getMessages(userId: string) {
  return db.inboxMessage.findMany({
    where: { toUserId: userId },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getUnreadCount(userId: string) {
  return db.inboxMessage.count({
    where: { toUserId: userId, read: false },
  });
}

export async function markAsRead(messageId: string, userId: string) {
  return db.inboxMessage.updateMany({
    where: { id: messageId, toUserId: userId },
    data: { read: true },
  });
}

export async function markAllRead(userId: string) {
  return db.inboxMessage.updateMany({
    where: { toUserId: userId, read: false },
    data: { read: true },
  });
}
