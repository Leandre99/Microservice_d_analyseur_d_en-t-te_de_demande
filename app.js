const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Request Header Parser Microservice');
});

app.get('/api/whoami', (req, res) => {
  const ip = req.ip || req.connection.remoteAddress;
  const language = req.headers['accept-language'];
  const software = req.headers['user-agent'];

  res.json({
    ipaddress: ip,
    language: language,
    software: software
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
