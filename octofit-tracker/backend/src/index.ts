import express from 'express';
import './config/database';
import { getApiBaseUrl } from './utils/api';

const app = express();
const port = process.env.PORT || 8000;

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'OctoFit Tracker API is running' });
});

app.get('/api/base-url', (_req, res) => {
  res.json({ baseUrl: getApiBaseUrl() });
});

const routes = [
  { path: '/api/users', name: 'users' },
  { path: '/api/teams', name: 'teams' },
  { path: '/api/activities', name: 'activities' },
  { path: '/api/leaderboard', name: 'leaderboard' },
  { path: '/api/workouts', name: 'workouts' },
] as const;

routes.forEach(({ path }) => {
  app.get(path, (_req, res) => {
    res.json({ message: `${path} route is ready`, endpoint: `${getApiBaseUrl()}${path}` });
  });

  app.post(path, (_req, res) => {
    res.status(201).json({ message: `${path} route is ready`, endpoint: `${getApiBaseUrl()}${path}` });
  });
});

app.listen(port, () => {
  console.log(`OctoFit Tracker API listening on port ${port}`);
  console.log(`Base URL: ${getApiBaseUrl()}`);
});
