import apiClient from './apiClient';

export const askMentor = async (question, topic) => {
  const response = await apiClient.post('/mentor', { question, topic });
  return response.data;
};
