import api from './api';

// Fetch all internships from Express API
export const getInternships = async () => {
  const response = await api.get('/internships');
  return response.data;
};
