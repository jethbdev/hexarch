import type { User } from 'better-auth';

export type RoleUser = User & { role?: string };

/** Allow only same-site relative URLs (blocks `//evil` and `javascript:` payloads). */
export function sanitizeRelativeRedirect(raw: string | null | undefined): string | null {
  if (raw === null || raw === undefined || raw.trim() === '') return null;
  let path: string;
  try {
    path = decodeURIComponent(raw.trim());
  } catch {
    return null;
  }
  if (!path.startsWith('/') || path.startsWith('//')) return null;
  if (path.includes('://')) return null;
  // Avoid bouncing back to `/auth` (loops / odd UX).
  if (path === '/auth' || path.startsWith('/auth/')) return null;
  return path;
}

/**
 * Pick where to send a user after sign-in / when visiting /auth already logged in.
 * Admins requesting `/admin/...` are sent there; plain users requesting admin go to `/`.
 */
export function destinationAfterAuth(user: RoleUser | null | undefined, requested: string | null): string {
  if (!user) return '/auth';

  const path = sanitizeRelativeRedirect(requested);
  const isAdmin = user.role === 'admin';

  if (path?.startsWith('/admin')) {
    return isAdmin ? path : '/';
  }
  if (path === '/' || path?.startsWith('/client')) return path ?? '/client';

  return isAdmin ? '/admin' : '/client';
}
