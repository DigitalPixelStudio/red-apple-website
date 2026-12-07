import test from 'node:test';
import assert from 'node:assert/strict';
import { digitsOnly, phoneNumbersMatch } from '../src/lib/phone.ts';

test('digitsOnly removes punctuation and preserves digits', () => {
  assert.equal(digitsOnly('+91 86606-63776'), '918660663776');
  assert.equal(digitsOnly('(86606) 63776'), '8660663776');
});

test('phoneNumbersMatch compares the last ten digits across country-code formats', () => {
  assert.equal(phoneNumbersMatch('+91 86606 63776', '8660663776'), true);
  assert.equal(phoneNumbersMatch('0091-86606-63776', '+91 (86606) 63776'), true);
  assert.equal(phoneNumbersMatch('12345', '12345'), false);
  assert.equal(phoneNumbersMatch('+91 86606 63776', '+91 86606 63775'), false);
});
