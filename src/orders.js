const { reserve } = require('./inventory');
const { total } = require('./pricing');
const { sendReceipt } = require('./notify');

function createOrder(customer, lines) {
  lines.forEach(({ item, qty }) => reserve(item, qty));
  const order = { customer, lines, total: total(lines) };
  sendReceipt(order);
  return order;
}

module.exports = { createOrder };
