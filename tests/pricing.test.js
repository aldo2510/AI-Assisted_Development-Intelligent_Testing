import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateTotal, applyDiscount } from '../src/pricing.js';

test('calculates a normal line total', () => assert.equal(calculateTotal(12.5, 4), 50));
test('supports zero quantity', () => assert.equal(calculateTotal(10, 0), 0));
test('rejects invalid price and quantity', () => {
  assert.throws(() => calculateTotal(-1, 2), /unitPrice/);
  assert.throws(() => calculateTotal(10, 1.5), /quantity/);
  assert.throws(() => calculateTotal(Number.NaN, 2), /unitPrice/);
});
test('applies a percentage discount', () => assert.equal(applyDiscount(100, 15), 85));
test('supports boundary discount values', () => {
  assert.equal(applyDiscount(99.99, 0), 99.99);
  assert.equal(applyDiscount(99.99, 100), 0);
});
test('rejects out-of-range discounts', () => {
  assert.throws(() => applyDiscount(100, -1), /percent/);
  assert.throws(() => applyDiscount(100, 101), /percent/);
});
