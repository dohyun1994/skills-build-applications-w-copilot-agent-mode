const http = require('http');

const port = process.env.PORT || 8000;
const host = '0.0.0.0';

function getApiBaseUrl() {
  const codespaceName = process.env.CODESPACE_NAME;
  return codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
}

const server = http.createServer((req, res) => {
  const url = req.url || '/';

  if (url === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', baseUrl: getApiBaseUrl() }));
    return;
  }

  if (url === '/api/base-url') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ baseUrl: getApiBaseUrl() }));
    return;
  }

  if (url === '/api/users') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: '/api/users route is ready', baseUrl: getApiBaseUrl() }));
    return;
  }

  if (url === '/api/activities') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: '/api/activities route is ready', baseUrl: getApiBaseUrl() }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, host, () => {
  console.log(`OctoFit API listening on ${host}:${port}`);
  console.log(`Base URL: ${getApiBaseUrl()}`);
});
