// c:/Users/DG/Desktop/chat-web/src/store/useChatStore.js
import { create } from 'zustand';
import * as conversationApi from '../api/conversation.api';

const useChatStore = create((set, get) => ({
  conversations: [],
  activeConvId: null,
  messages: [],
  isLoadingConversations: false,
  isLoadingMessages: false,
  error: null,
  hasMoreMessages: false,
  messagesPage: 1,
  typingUsers: {}, // { conversationId: [userId1, userId2] }

  setActiveConvId: (id) => set({ activeConvId: id }),

  fetchConversations: async () => {
    set({ isLoadingConversations: true, error: null });
    try {
      const data = await conversationApi.getConversations();
      set({ conversations: data, isLoadingConversations: false });
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to load conversations', isLoadingConversations: false });
    }
  },

  addConversation: (conversation) => set((state) => {
    const exists = state.conversations.find(c => c._id === conversation._id);
    if (exists) return state;
    return { conversations: [conversation, ...state.conversations] };
  }),

  updateConversationLastMessage: (conversationId, message) => set((state) => {
    const updatedConversations = state.conversations.map(conv => {
      if (conv._id === conversationId) {
        return {
          ...conv,
          lastMessage: message,
          lastMessageAt: message.createdAt,
          updatedAt: new Date().toISOString()
        };
      }
      return conv;
    });
    // Sort array by lastMessageAt descending
    updatedConversations.sort((a, b) => new Date(b.lastMessageAt || b.updatedAt) - new Date(a.lastMessageAt || a.updatedAt));
    return { conversations: updatedConversations };
  }),

  fetchMessages: async (conversationId, page = 1) => {
    set({ isLoadingMessages: true, error: null });
    try {
      const data = await conversationApi.getMessages(conversationId, page);
      set((state) => {
        const fetchedMessages = data.messages || (Array.isArray(data) ? data : []);
        const currentPage = data.currentPage || page;
        const totalPages = data.totalPages || 1;
        
        return {
          messages: page === 1 ? fetchedMessages : [...fetchedMessages, ...state.messages],
          hasMoreMessages: currentPage < totalPages,
          messagesPage: page,
          isLoadingMessages: false,
        };
      });
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to load messages', isLoadingMessages: false });
    }
  },

  addMessage: (message) => set((state) => {
    // Check if message already exists
    if (state.messages.some(m => m._id === message._id)) return state;
    return { messages: [...state.messages, message] };
  }),

  markMessageAsRead: (messageId, userId) => set((state) => ({
    messages: state.messages.map(msg => 
      msg._id === messageId && !msg.readBy.includes(userId)
        ? { ...msg, readBy: [...msg.readBy, userId] }
        : msg
    )
  })),

  setTypingUser: (conversationId, userId, isTyping) => set((state) => {
    const prevTyping = state.typingUsers[conversationId] || [];
    let newTyping;
    if (isTyping) {
      newTyping = prevTyping.includes(userId) ? prevTyping : [...prevTyping, userId];
    } else {
      newTyping = prevTyping.filter(id => id !== userId);
    }
    return {
      typingUsers: {
        ...state.typingUsers,
        [conversationId]: newTyping
      }
    };
  }),
}));

export default useChatStore;
