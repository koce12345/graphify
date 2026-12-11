const stock = new Map([['apple', 10], ['pear', 5]]);

function hasStock(item, qty) {
  return (stock.get(item) ?? 0) >= qty;
}

function reserve(item, qty) {
  if (!hasStock(item, qty)) throw new Error(`Not enough ${item}`);
  stock.set(item, stock.get(item) - qty);
}

module.exports = { hasStock, reserve };
