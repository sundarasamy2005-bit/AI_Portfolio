import api from './api';

// Fetch all projects from Express API
export const getProjects = async () => {
  const response = await api.get('/projects');
  const projects = response.data;

  // Sort featured projects first, then by year
  return projects.sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return (b.year || 0) - (a.year || 0);
  });
};

// Fetch a single project by ID
export const getProjectById = async (id) => {
  const response = await api.get(`/projects/${id}`);
  return response.data;
};
