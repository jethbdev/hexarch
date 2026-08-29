import { betterAuth } from 'better-auth';
import { prismaAdapter } from '@better-auth/prisma-adapter';
import { admin } from 'better-auth/plugins';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { env } from '$env/dynamic/private';
import { db } from './db';

export const auth = betterAuth({
  database: prismaAdapter(db, { provider: 'sqlite' }),
  baseURL: env.BETTER_AUTH_URL || process.env.BETTER_AUTH_URL || 'http://localhost:5173',
  secret: env.BETTER_AUTH_SECRET || process.env.BETTER_AUTH_SECRET,
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
  plugins: [
    admin({
      adminRole: 'admin',
      defaultRole: 'user',
    }),
    sveltekitCookies(getRequestEvent),
  ],
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5,
    },
  },
  user: {
    additionalFields: {
      role: { type: 'string', defaultValue: 'user' },
      banned: { type: 'boolean', defaultValue: false },
      banReason: { type: 'string', required: false },
    },
  },
});

export type Auth = typeof auth;
