import axios from 'axios';

const resolveBaseUrl = () => {
  const raw = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
  if (!raw) return '/api';
  return raw.endsWith('/api') ? raw : `${raw}/api`;
};

const api = axios.create({
  baseURL: resolveBaseUrl(),
  timeout: 35000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
