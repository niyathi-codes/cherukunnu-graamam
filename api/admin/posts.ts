import { configured, notSetUp, LIVE_DAYS, ensureSchema, isAdmin, json, sql } from '../_lib/db.js';

/** GET /api/admin/posts?status=pending|approved → posts for volunteers to review. */
export async function GET(request: Request) {
  if (!configured) return notSetUp();
  if (!isAdmin(request)) return json({ error: 'wrong password' }, 401);
  const status = new URL(request.url).searchParams.get('status') === 'approved' ? 'approved' : 'pending';
  await ensureSchema();
  // Pending: oldest first, so nothing waits too long. Approved: newest first.
  const posts =
    status === 'pending'
      ? await sql`
          select id, kind, category, title, details, area, name, phone, status, created_at as "createdAt"
          from posts where status = 'pending'
          order by created_at asc limit 200`
      : await sql`
          select id, kind, category, title, details, area, name, phone, status, created_at as "createdAt"
          from posts where status = 'approved' and created_at > now() - make_interval(days => ${LIVE_DAYS})
          order by created_at desc limit 200`;
  return json({ posts });
}

/** POST /api/admin/posts { id, action: 'approve' | 'reject' } */
export async function POST(request: Request) {
  if (!configured) return notSetUp();
  if (!isAdmin(request)) return json({ error: 'wrong password' }, 401);
  let body: { id?: unknown; action?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: 'bad body' }, 400);
  }
  const id = typeof body.id === 'string' && /^[0-9a-f-]{36}$/i.test(body.id) ? body.id : null;
  const status = body.action === 'approve' ? 'approved' : body.action === 'reject' ? 'rejected' : null;
  if (!id || !status) return json({ error: 'bad request' }, 400);

  await ensureSchema();
  await sql`update posts set status = ${status}, reviewed_at = now() where id = ${id}`;
  return json({ ok: true });
}
