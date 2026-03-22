// c:/Users/DG/Desktop/chat-web/src/pages/ChatPage.jsx
import React, { useEffect } from 'react';
import AppLayout from '../components/layout/AppLayout';
import ChatWindow from '../components/chat/ChatWindow';
import useAuthStore from '../store/useAuthStore';
import useSocket from '../hooks/useSocket';

const ChatPage = () => {
  const { fetchUser, user } = useAuthStore();
  
  // Initialize socket connection and global listeners
  useSocket();

  useEffect(() => {
    if (!user) {
      fetchUser();
    }
  }, [fetchUser, user]);

  return (
    <AppLayout>
      <ChatWindow />
    </AppLayout>
  );
};

export default ChatPage;
