import { configured, notSetUp, DAILY_LIMIT, LIVE_DAYS, ensureSchema, hashIp, json, sql } from './_lib/db.js';
import { checkPost } from './_lib/validate.js';

/** GET /api/posts?kind=request|offer → approved posts from the last 30 days. */
export async function GET(request: Request) {
  if (!configured) return notSetUp();
  const kind = new URL(request.url).searchParams.get('kind') === 'offer' ? 'offer' : 'request';
  await ensureSchema();
  const posts = await sql`
    select id, kind, category, title, details, area, name, phone, created_at as "createdAt"
    from posts
    where status = 'approved' and kind = ${kind}
      and created_at > now() - make_interval(days => ${LIVE_DAYS})
    order by created_at desc
    limit 100`;
  return json({ posts });
}

/** POST /api/posts → saves a post as pending, for a volunteer to review. */
export async function POST(request: Request) {
  if (!configured) return notSetUp();
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'bad body' }, 400);
  }

  const checked = checkPost(body);
  // Bots get a normal-looking "accepted" so they don't learn what tripped them.
  if (!checked.ok) return checked.bot ? json({ ok: true }, 202) : json({ error: checked.reason }, 400);

  await ensureSchema();
  const ipHash = hashIp(request);
  const [{ count }] = (await sql`
    select count(*)::int as count from posts
    where ip_hash = ${ipHash} and created_at > now() - interval '1 day'`) as { count: number }[];
  if (count >= DAILY_LIMIT) return json({ error: 'too many posts today' }, 429);

  const p = checked.post;
  await sql`
    insert into posts (kind, category, title, details, area, name, phone, ip_hash)
    values (${p.kind}, ${p.category}, ${p.title}, ${p.details}, ${p.area}, ${p.name}, ${p.phone}, ${ipHash})`;
  return json({ ok: true }, 202);
}
