// c:/Users/DG/Desktop/chat-web/src/hooks/useMessages.js
import { useEffect, useRef, useCallback } from 'react';
import useChatStore from '../store/useChatStore';
import { socket } from '../socket/socket';

const useMessages = () => {
  const { activeConvId, fetchMessages, messagesPage, hasMoreMessages, isLoadingMessages } = useChatStore();
  const messagesEndRef = useRef(null);
  const scrollContainerRef = useRef(null);

  // Initialize and join conversation
  useEffect(() => {
    if (activeConvId) {
      socket.emit('join_conversation', { conversationId: activeConvId });
      fetchMessages(activeConvId, 1);
    }
  }, [activeConvId, fetchMessages]);

  const loadMore = useCallback(() => {
    if (!isLoadingMessages && hasMoreMessages && activeConvId) {
      fetchMessages(activeConvId, messagesPage + 1);
    }
  }, [isLoadingMessages, hasMoreMessages, activeConvId, fetchMessages, messagesPage]);

  // Scroll to bottom helper
  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return { scrollContainerRef, messagesEndRef, loadMore, scrollToBottom };
};

export default useMessages;
