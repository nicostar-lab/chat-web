// c:/Users/DG/Desktop/chat-web/src/api/auth.api.js
import api from './axios';

export const register = async (data) => {
  const response = await api.post('/auth/register', data);
  return response.data;
};

export const login = async (data) => {
  const response = await api.post('/auth/login', data);
  return response.data;
};

export const refresh = async (token) => {
  const response = await api.post('/auth/refresh', { token });
  return response.data;
};
