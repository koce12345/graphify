function sendReceipt(order) {
  console.log(`Receipt for ${order.customer}: $${order.total.toFixed(2)}`);
}

module.exports = { sendReceipt };
