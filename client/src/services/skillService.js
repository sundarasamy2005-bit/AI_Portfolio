import api from './api';

// Fetch all skill categories from Express API
export const getSkills = async () => {
  const response = await api.get('/skills');
  return response.data;
};
