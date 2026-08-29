import { PrismaLibSql } from '@prisma/adapter-libsql';
import { PrismaClient } from '../../../generated/prisma/client';
import { env } from '$env/dynamic/private';

const adapter = new PrismaLibSql({
  url: env.DATABASE_URL || process.env.DATABASE_URL || 'file:./dev.db',
});

export const db = new PrismaClient({ adapter });
