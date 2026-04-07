const express = require('express');
const router = express.Router();
const pool = require('../db');
const { sendTelegram } = require('../utils/telegram');

router.post('/webhook/pakasir', async (req, res) => {
  try {
    const { order_id, status, amount } = req.body;
    if (!order_id || typeof amount !== 'number') return res.send('ok');

    const { rows } = await pool.query(
      'SELECT * FROM transactions WHERE order_id = $1',
      [order_id]
    );

    const trx = rows[0];
    if (!trx) return res.send('ok');
    if (trx.status !== 'pending') return res.send('ok');
    if (trx.amount !== amount) return res.send('ok');
    if (new Date(trx.expired_at) < new Date()) return res.send('ok');
    if (status !== 'completed') return res.send('ok');

    await pool.query('BEGIN');

    await pool.query(
      'UPDATE transactions SET status = $1 WHERE order_id = $2',
      ['success', order_id]
    );

    await pool.query(
      'UPDATE users SET balance = balance + $1 WHERE id = $2',
      [amount, trx.user_id]
    );

    await pool.query('COMMIT');

    let token = null;
    if (order_id.startsWith('BOTA')) token = process.env.BOT_TOKEN_A;
    if (order_id.startsWith('BOTB')) token = process.env.BOT_TOKEN_B;

    await sendTelegram(token, trx.user_id, `Deposit berhasil Rp${amount}`);

    res.send('ok');
  } catch {
    await pool.query('ROLLBACK');
    res.send('ok');
  }
});

module.exports = router;
