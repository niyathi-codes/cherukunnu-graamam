import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkPost, cleanPhone } from './validate.ts';

const good = {
  kind: 'request',
  category: 'repairs',
  title: '  Electrician needed  ',
  details: 'Wiring fault in the kitchen',
  area: 'Thavam',
  name: 'Ravi',
  phone: '+91 98470 12345',
  consent: true,
  website: '',
};

test('accepts a normal post and tidies it', () => {
  const result = checkPost(good);
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.post.title, 'Electrician needed');
    assert.equal(result.post.phone, '9847012345');
  }
});

test('reads Indian mobile numbers in common formats', () => {
  assert.equal(cleanPhone('9847012345'), '9847012345');
  assert.equal(cleanPhone('+91-98470-12345'), '9847012345');
  assert.equal(cleanPhone('919847012345'), '9847012345');
  assert.equal(cleanPhone('04972860244'), null); // landline
  assert.equal(cleanPhone('12345'), null);
});

test('rejects posts without consent or a valid phone', () => {
  assert.deepEqual(checkPost({ ...good, consent: false }), { ok: false, reason: 'consent' });
  assert.equal(checkPost({ ...good, phone: '123' }).ok, false);
  assert.equal(checkPost({ ...good, title: '   ' }).ok, false);
  assert.equal(checkPost({ ...good, kind: 'sell' }).ok, false);
});

test('flags bots: honeypot filled or links in the text', () => {
  assert.deepEqual(checkPost({ ...good, website: 'spam.example' }), { ok: false, reason: 'honeypot', bot: true });
  const linked = checkPost({ ...good, details: 'cheap loans at https://x.example' });
  assert.equal(linked.ok, false);
  assert.equal(!linked.ok && linked.bot, true);
});

test('cuts over-long text instead of failing', () => {
  const result = checkPost({ ...good, details: 'a'.repeat(900) });
  assert.equal(result.ok && result.post.details.length, 500);
});
