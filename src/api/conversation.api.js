// c:/Users/DG/Desktop/chat-web/src/api/conversation.api.js
import api from './axios';

export const createConversation = async (userId) => {
  const response = await api.post('/conversations', { userId });
  return response.data;
};

export const getConversations = async () => {
  const response = await api.get('/conversations');
  return response.data;
};

export const getMessages = async (conversationId, page = 1) => {
  const response = await api.get(`/conversations/${conversationId}/messages?page=${page}`);
  return response.data;
};
