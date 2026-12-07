import test from 'node:test';
import assert from 'node:assert/strict';
import { SITE } from '../src/lib/site.ts';

test('canonical business facts match the owner-approved details', () => {
  assert.match(SITE.address, /Metro Pillar No\. 125, No\. 38/);
  assert.match(SITE.address, /next to Vignesh Dresses/i);
  assert.match(SITE.address, /opposite Bhadra Landmark/i);
  assert.match(SITE.hours, /10 AM.*12 AM midnight/);
  assert.equal(SITE.rating, '4.9');
  assert.equal(SITE.ratingCount, '1,107');
  assert.match(SITE.warrantyNote, /6 Months/i);
  assert.match(SITE.warrantyNote, /motherboard repairs are excluded/i);
});
