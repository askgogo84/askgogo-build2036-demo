import test from 'node:test';
import assert from 'node:assert/strict';
import { propose, makeCalendar, complete } from './calendar.mjs';

const sample = 'Schedule Design review on 2026-12-03 at 10:00 for 30 minutes';

test('valid preview contains exactly the requested calendar details', () => {
  assert.deepEqual(propose(sample), { title: 'Design review', date: '2026-12-03', time: '10:00', minutes: 30, timezone: 'Asia/Kolkata' });
});

test('incomplete or invalid requests fail before any calendar operation', () => {
  for (const request of ['Set up a meeting', sample.replace('12-03', '02-30'), sample.replace('30 minutes', '0 minutes')]) {
    assert.throws(() => propose(request));
  }
});

test('rejection makes zero writes', () => {
  const calendar = makeCalendar('normal');
  assert.deepEqual(complete(propose(sample), 'reject', calendar), { status: 'rejected', id: null });
  assert.equal(calendar.writes, 0);
});

test('no explicit approval makes zero writes', () => {
  const calendar = makeCalendar('normal');
  assert.throws(() => complete(propose(sample), 'pending', calendar));
  assert.equal(calendar.writes, 0);
});

test('approval reports verified only after matching read-back', () => {
  const calendar = makeCalendar('normal');
  assert.equal(complete(propose(sample), 'approve', calendar).status, 'verified');
  assert.equal(calendar.writes, 1);
});

test('unavailable and mismatched read-back remain unverified', () => {
  for (const mode of ['unavailable', 'mismatch']) {
    const calendar = makeCalendar(mode);
    assert.equal(complete(propose(sample), 'approve', calendar).status, 'unverified');
    assert.equal(calendar.writes, 1);
  }
});
