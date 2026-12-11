const test = require('node:test');
const assert = require('node:assert');
const { createOrder } = require('../src/orders');

test('createOrder totals the lines', () => {
  assert.strictEqual(createOrder('Bo', [{ item: 'apple', qty: 2 }]).total, 1);
});

test('createOrder rejects when out of stock', () => {
  assert.throws(() => createOrder('Bo', [{ item: 'pear', qty: 99 }]), /Not enough pear/);
});
