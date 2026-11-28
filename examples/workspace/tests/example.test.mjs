import assert from 'node:assert/strict';
import { test } from 'node:test';

test('the fictional badge has a title', () => {
  const badge = { title: 'Orbit' };
  assert.equal(badge.title, 'Orbit');
});
