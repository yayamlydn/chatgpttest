const axios = require('axios');

async function createQrisTransaction(amount, order_id) {
  const res = await axios.post('https://app.pakasir.com/api/transactioncreate/qris', {
    project: process.env.PAKASIR_PROJECT,
    order_id,
    amount,
    api_key: process.env.PAKASIR_API_KEY
  });
  return res.data.payment;
}

module.exports = { createQrisTransaction };
