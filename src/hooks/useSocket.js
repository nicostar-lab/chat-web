// c:/Users/DG/Desktop/chat-web/src/hooks/useSocket.js
import { useEffect } from 'react';
import { socket } from '../socket/socket';
import useAuthStore from '../store/useAuthStore';
import useSocketStore from '../store/useSocketStore';
import useChatStore from '../store/useChatStore';

const useSocket = () => {
  const { token, isAuthenticated } = useAuthStore();
  const { setConnected, addOnlineUser, removeOnlineUser } = useSocketStore();
  const { addMessage, updateConversationLastMessage, markMessageAsRead, setTypingUser, activeConvId } = useChatStore();

  useEffect(() => {
    if (isAuthenticated && token) {
      socket.auth = { token };
      socket.connect();

      const onConnect = () => setConnected(true);
      const onDisconnect = () => setConnected(false);

      const onNewMessage = ({ message, conversationId }) => {
        // If message belongs to active chat, add it
        if (useChatStore.getState().activeConvId === conversationId) {
          addMessage(message);
          // Mark as read immediately if window is active
          socket.emit('mark_as_read', { conversationId, messageId: message._id });
        }
        updateConversationLastMessage(conversationId, message);
      };

      const onUserTyping = ({ userId, conversationId }) => {
        setTypingUser(conversationId, userId, true);
      };

      const onUserStopTyping = ({ userId, conversationId }) => {
        setTypingUser(conversationId, userId, false);
      };

      const onMessageRead = ({ messageId, userId, conversationId }) => {
        if (useChatStore.getState().activeConvId === conversationId) {
          markMessageAsRead(messageId, userId);
        }
      };

      const onUserOnline = ({ userId }) => {
        addOnlineUser(userId);
      };

      const onUserOffline = ({ userId, lastSeen }) => {
        removeOnlineUser(userId);
        // Note: we can store lastSeen in a specific user store or update conversation if needed
      };

      socket.on('connect', onConnect);
      socket.on('disconnect', onDisconnect);
      socket.on('new_message', onNewMessage);
      socket.on('user_typing', onUserTyping);
      socket.on('user_stop_typing', onUserStopTyping);
      socket.on('message_read', onMessageRead);
      socket.on('user_online', onUserOnline);
      socket.on('user_offline', onUserOffline);

      return () => {
        socket.off('connect', onConnect);
        socket.off('disconnect', onDisconnect);
        socket.off('new_message', onNewMessage);
        socket.off('user_typing', onUserTyping);
        socket.off('user_stop_typing', onUserStopTyping);
        socket.off('message_read', onMessageRead);
        socket.off('user_online', onUserOnline);
        socket.off('user_offline', onUserOffline);
        socket.disconnect();
      };
    } else {
      socket.disconnect();
      setConnected(false);
    }
  }, [isAuthenticated, token, setConnected, addOnlineUser, removeOnlineUser, addMessage, updateConversationLastMessage, markMessageAsRead, setTypingUser]);

  return { socket };
};

export default useSocket;
