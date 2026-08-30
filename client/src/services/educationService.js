import api from './api';

// Fetch all education entries from Express API
export const getEducation = async () => {
  const response = await api.get('/education');
  return response.data;
};
