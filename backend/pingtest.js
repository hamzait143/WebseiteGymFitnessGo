const express = require('express');
const app = express();

app.get('/ping', (req, res) => {
  res.json({ msg: 'pong' });
});

const PORT = 10060;
app.listen(PORT, () => console.log('Test Express running on port', PORT));
