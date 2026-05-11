import { auth } from '$lib/server/auth';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { building } from '$app/environment';
import { redirect, type Handle } from '@sveltejs/kit';
import type { RoleUser } from '$lib/server/auth-redirect';

const PUBLIC_PATHS = ['/auth', '/api/auth'];

export const handle: Handle = async ({ event, resolve }) => {
  /** Prefer DB/session store over JWT cookie-cache on full reload — avoids flaky null sessions. */
  const session = await auth.api.getSession({
    headers: event.request.headers,
    query: { disableCookieCache: true },
  });

  event.locals.session = session?.session ?? null;
  event.locals.user = session?.user ?? null;

  const path = event.url.pathname;
  const isAdminRoute = path.startsWith('/admin');
  const isPublicRoute = PUBLIC_PATHS.some((p) => path.startsWith(p));
  if (isAdminRoute) {
    const user = event.locals.user as RoleUser | null;
    if (!user) {
      throw redirect(303, `/auth?redirect=${encodeURIComponent(path)}`);
    }
    if (user.role !== 'admin') {
      throw redirect(303, '/');
    }
  } else if (!isPublicRoute && !event.locals.user) {
    throw redirect(303, `/auth?redirect=${encodeURIComponent(path)}`);
  }

  return svelteKitHandler({ event, resolve, auth, building });
};
