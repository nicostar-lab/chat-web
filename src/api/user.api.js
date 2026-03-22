// c:/Users/DG/Desktop/chat-web/src/api/user.api.js
import api from './axios';

export const getMe = async () => {
  const response = await api.get('/users/me');
  return response.data;
};

export const searchUsers = async (searchQuery) => {
  const response = await api.get(`/users/search?search=${encodeURIComponent(searchQuery)}`);
  return response.data;
};
