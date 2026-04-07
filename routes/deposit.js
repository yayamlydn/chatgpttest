const express = require('express');
const router = express.Router();
const pool = require('../db');
const { createQrisTransaction } = require('../services/pakasir');

router.post('/create-deposit', async (req, res) => {
  try {
    const { user_id, amount, order_id } = req.body;
    if (!user_id || !amount || !order_id) return res.json({ error: true });

    const payment = await createQrisTransaction(amount, order_id);

    await pool.query(
      'INSERT INTO transactions(order_id,user_id,amount,status,expired_at) VALUES($1,$2,$3,$4,$5)',
      [order_id, user_id, amount, 'pending', payment.expired_at]
    );

    res.json(payment);
  } catch {
    res.json({ error: true });
  }
});

module.exports = router;
