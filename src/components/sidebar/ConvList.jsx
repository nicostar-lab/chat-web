// c:/Users/DG/Desktop/chat-web/src/components/sidebar/ConvList.jsx
import React, { useEffect, useMemo } from 'react';
import useChatStore from '../../store/useChatStore';
import useAuthStore from '../../store/useAuthStore';
import ConvItem from './ConvItem';
import { MessageCircle } from 'lucide-react';

const ConvList = ({ searchQuery }) => {
  const { conversations, fetchConversations, isLoadingConversations } = useChatStore();
  const { user } = useAuthStore();

  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  const filteredConversations = useMemo(() => {
    if (!searchQuery.trim()) return conversations;
    
    return conversations.filter(conv => {
      // Find the other participant's name
      const otherUser = conv.participants?.find(p => p._id !== user?._id);
      return otherUser?.username?.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [conversations, searchQuery, user]);

  if (isLoadingConversations) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <span className="loading loading-spinner loading-md"></span>
      </div>
    );
  }

  if (filteredConversations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-6 text-center text-gray-500 h-full">
        <MessageCircle size={32} className="mb-2 opacity-20" />
        <p className="text-sm">
          {searchQuery ? 'No conversations found.' : 'No conversations yet.'}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {filteredConversations.map((conv) => (
        <ConvItem key={conv._id} conversation={conv} currentUserId={user?._id} />
      ))}
    </div>
  );
};

export default ConvList;
