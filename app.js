const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// CORS pour FCC
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  next();
});

// Racine
app.get('/', (req, res) => {
  res.send('Request Header Parser Microservice');
});

// Endpoint FCC
app.get('/api/whoami', (req, res) => {
  const ipaddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  const language = req.headers['accept-language'];
  const software = req.headers['user-agent'];

  res.json({
    ipaddress,
    language,
    software
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
