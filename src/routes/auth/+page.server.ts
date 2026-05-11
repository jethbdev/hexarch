import { auth } from '$lib/server/auth';
import { destinationAfterAuth, sanitizeRelativeRedirect, type RoleUser } from '$lib/server/auth-redirect';
import { ensureProfile } from '$lib/server/queries/player';
import { fail, isRedirect, redirect, type Actions, type ServerLoadEvent } from '@sveltejs/kit';

export const load = async ({ locals, url }: ServerLoadEvent) => {
  const redirectParam = sanitizeRelativeRedirect(url.searchParams.get('redirect'));

  if (locals.user) {
    throw redirect(303, destinationAfterAuth(locals.user as RoleUser, redirectParam));
  }

  return { redirectParam };
};

export const actions: Actions = {
  signin: async ({ request }) => {
    const formData = await request.formData();
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const requested = sanitizeRelativeRedirect(formData.get('redirect') as string | null);

    if (!email || !password) return fail(400, { error: 'Email and password are required' });

    try {
      const result = await auth.api.signInEmail({
        body: { email, password },
        headers: request.headers,
      });
      if (!result?.user) return fail(401, { error: 'Invalid credentials' });
      throw redirect(303, destinationAfterAuth(result.user as RoleUser, requested));
    } catch (e) {
      if (isRedirect(e)) throw e;
      return fail(401, { error: (e as Error).message || 'Invalid credentials' });
    }
  },

  signup: async ({ request }) => {
    const formData = await request.formData();
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const callsign = formData.get('callsign') as string;
    const requested = sanitizeRelativeRedirect(formData.get('redirect') as string | null);

    if (!email || !password || !callsign) return fail(400, { error: 'All fields are required' });

    try {
      const result = await auth.api.signUpEmail({
        body: { email, password, name: callsign },
        headers: request.headers,
      });
      if (!result?.user) return fail(400, { error: 'Registration failed' });

      await ensureProfile(result.user.id, callsign).catch(() => null);

      throw redirect(303, destinationAfterAuth(result.user as RoleUser, requested));
    } catch (e) {
      if (isRedirect(e)) throw e;
      return fail(400, { error: (e as Error).message || 'Registration failed' });
    }
  },
};
