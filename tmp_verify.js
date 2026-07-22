const express = require('express');
const app = express();
const port = 8000;

app.get('/api/users', (req, res) => {
  res.json({ message: '/api/users route is ready' });
});

app.get('/api/activities', (req, res) => {
  res.json({ message: '/api/activities route is ready' });
});

app.listen(port, () => {
  console.log('ready');
});
