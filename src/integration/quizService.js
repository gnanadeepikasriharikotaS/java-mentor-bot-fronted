import apiClient from './apiClient';

export const generateQuiz = async (topic, difficulty) => {
  const response = await apiClient.post('/quiz', { topic, difficulty });
  return response.data.questions;
};
