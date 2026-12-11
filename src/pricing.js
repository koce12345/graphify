const prices = { apple: 0.5, pear: 0.8 };

function priceOf(item) {
  if (!(item in prices)) throw new Error(`Unknown item ${item}`);
  return prices[item];
}

function total(lines) {
  return lines.reduce((sum, { item, qty }) => sum + priceOf(item) * qty, 0);
}

module.exports = { priceOf, total };
