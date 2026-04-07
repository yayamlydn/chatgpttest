const axios = require('axios');

async function sendTelegram(token, chat_id, text) {
  if (!token) return;
  try {
    await axios.post(`https://api.telegram.org/bot${token}/sendMessage`, {
      chat_id,
      text
    });
  } catch {}
}

module.exports = { sendTelegram };
