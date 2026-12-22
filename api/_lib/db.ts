import { neon } from '@neondatabase/serverless';
import { createHash, timingSafeEqual } from 'node:crypto';

/** DATABASE_URL is added by Vercel when the Neon database is connected. */
export const sql = neon(process.env['DATABASE_URL'] ?? '');

let ready: Promise<unknown> | null = null;

/** Creates the table on first use, so there is no separate setup step. */
export function ensureSchema() {
  ready ??= (async () => {
    await sql`
      create table if not exists posts (
        id uuid primary key default gen_random_uuid(),
        kind text not null check (kind in ('request', 'offer')),
        category text not null,
        title text not null,
        details text not null default '',
        area text not null,
        name text not null,
        phone text not null,
        status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
        ip_hash text not null,
        created_at timestamptz not null default now(),
        reviewed_at timestamptz
      )`;
    await sql`create index if not exists posts_board on posts (status, kind, created_at desc)`;
  })();
  return ready;
}

/** Stores a one-way hash of the IP, only to limit posts per person. */
export function hashIp(request: Request): string {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  const salt = process.env['IP_SALT'] ?? 'cherukunnu';
  return createHash('sha256').update(salt + ip).digest('hex').slice(0, 32);
}

export function isAdmin(request: Request): boolean {
  const expected = process.env['ADMIN_PASSWORD'];
  const given = request.headers.get('authorization')?.replace(/^Bearer /, '') ?? '';
  if (!expected || !given) return false;
  const a = createHash('sha256').update(expected).digest();
  const b = createHash('sha256').update(given).digest();
  return timingSafeEqual(a, b);
}

export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

/** Posts stay up for 30 days. */
export const LIVE_DAYS = 30;
/** At most this many posts per person per day. */
export const DAILY_LIMIT = 3;
