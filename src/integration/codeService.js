import apiClient from './apiClient';

export const reviewCode = async (code) => {
  const response = await apiClient.post('/codereview', { code });
  return response.data;
};
