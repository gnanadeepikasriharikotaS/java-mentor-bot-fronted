import apiClient from './apiClient';

export const fetchInterviewQuestion = async (level) => {
  const response = await apiClient.get('/interview/question', { params: { level } });
  return response.data;
};

export const evaluateInterviewAnswer = async (level, question, userAnswer) => {
  const response = await apiClient.post('/interview/evaluate', { level, question, userAnswer });
  return response.data;
};
