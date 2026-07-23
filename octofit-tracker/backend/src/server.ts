import express from 'express';

const app = express();
const port = process.env.PORT || 8000;

const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : 'http://localhost:8000';

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'OctoFit Tracker API is running', baseUrl });
});

app.get('/api/base-url', (_req, res) => {
  res.json({ baseUrl });
});

app.get('/api/users', (_req, res) => {
  res.json({ message: '/api/users route is ready', endpoint: `${baseUrl}/api/users` });
});

app.get('/api/activities', (_req, res) => {
  res.json({ message: '/api/activities route is ready', endpoint: `${baseUrl}/api/activities` });
});

app.listen(port, () => {
  console.log(`OctoFit Tracker API listening on port ${port}`);
  console.log(`Base URL: ${baseUrl}`);
});
