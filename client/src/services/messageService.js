import api from './api';

// Save a contact message to MongoDB via Express API
export const createMessage = async (data) => {
  const response = await api.post('/messages', {
    name: data.name,
    email: data.email,
    subject: data.subject || '',
    message: data.message || '',
  });
  return response.data;
};
