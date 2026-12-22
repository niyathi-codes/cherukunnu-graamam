/** Rules for a new help board post. Shared by the API and its tests. */

export const KINDS = ['request', 'offer'] as const;
export const CATEGORIES = ['repairs', 'transport', 'health', 'home', 'food', 'farming', 'lost-found', 'other'] as const;

export interface CleanPost {
  kind: (typeof KINDS)[number];
  category: (typeof CATEGORIES)[number];
  title: string;
  details: string;
  area: string;
  name: string;
  phone: string;
}

export type Checked = { ok: true; post: CleanPost } | { ok: false; reason: string; bot?: boolean };

const text = (value: unknown, max: number): string =>
  typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '';

/** Indian mobile number, with or without +91. Returns the 10 digits or null. */
export function cleanPhone(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const digits = value.replace(/\D/g, '');
  const ten = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(ten) ? ten : null;
}

/** Links are the usual spam payload; real posts here never need one. */
const hasLink = (s: string) => /https?:\/\/|www\.|\.(com|net|xyz|ru)\b/i.test(s);

export function checkPost(body: unknown): Checked {
  if (!body || typeof body !== 'object') return { ok: false, reason: 'bad body' };
  const b = body as Record<string, unknown>;

  // The form has a hidden "website" field. People never see it; bots fill it.
  if (typeof b['website'] === 'string' && b['website'].trim() !== '') {
    return { ok: false, reason: 'honeypot', bot: true };
  }
  if (b['consent'] !== true) return { ok: false, reason: 'consent' };

  const kind = KINDS.find((k) => k === b['kind']);
  const category = CATEGORIES.find((c) => c === b['category']);
  if (!kind || !category) return { ok: false, reason: 'kind or category' };

  const post: CleanPost = {
    kind,
    category,
    title: text(b['title'], 80),
    details: text(b['details'], 500),
    area: text(b['area'], 40),
    name: text(b['name'], 40),
    phone: cleanPhone(b['phone']) ?? '',
  };

  if (!post.title || !post.area || !post.name) return { ok: false, reason: 'missing field' };
  if (!post.phone) return { ok: false, reason: 'phone' };
  if ([post.title, post.details, post.area, post.name].some(hasLink)) {
    return { ok: false, reason: 'link', bot: true };
  }
  return { ok: true, post };
}
