const express = require('express');
const app = express();

app.use(express.json());

app.use(require('./routes/deposit'));
app.use(require('./routes/webhook'));

app.listen(process.env.PORT || 3000, '0.0.0.0');
