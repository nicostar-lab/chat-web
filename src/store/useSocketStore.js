// c:/Users/DG/Desktop/chat-web/src/store/useSocketStore.js
import { create } from 'zustand';

const useSocketStore = create((set) => ({
  isConnected: false,
  onlineUsers: [],
  setConnected: (status) => set({ isConnected: status }),
  setOnlineUsers: (users) => set({ onlineUsers: users }),
  addOnlineUser: (userId) => set((state) => ({ 
    onlineUsers: state.onlineUsers.includes(userId) ? state.onlineUsers : [...state.onlineUsers, userId] 
  })),
  removeOnlineUser: (userId) => set((state) => ({
    onlineUsers: state.onlineUsers.filter(id => id !== userId)
  })),
}));

export default useSocketStore;
