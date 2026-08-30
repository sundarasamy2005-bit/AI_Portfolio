import api from './api';

// Fetch all achievements from Express API
export const getAchievements = async () => {
  const response = await api.get('/achievements');
  return response.data;
};
