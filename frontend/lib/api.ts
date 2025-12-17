import axios from 'axios';

const API_URL = 'http://localhost:8000/api/v1';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const uploadMedia = async (email: string, files: File[]) => {
  const formData = new FormData();
  formData.append('email', email);
  files.forEach((file) => {
    formData.append('files', file);
  });

  const response = await api.post('/onboarding/upload-media', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const startSession = async (userId: string) => {
  const response = await api.post('/session/start', { user_id: userId });
  return response.data;
};

export const queryKnowledge = async (userId: string, question: string) => {
  const response = await api.post('/knowledge/query', { user_id: userId, question });
  return response.data;
};
