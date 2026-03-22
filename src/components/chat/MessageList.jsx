// c:/Users/DG/Desktop/chat-web/src/components/chat/MessageList.jsx
import React, { useEffect, useMemo } from 'react';
import useChatStore from '../../store/useChatStore';
import useAuthStore from '../../store/useAuthStore';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import { formatChatSeparatorDate } from '../../utils/date.utils';

const MessageList = ({ scrollContainerRef, messagesEndRef, onLoadMore }) => {
  const { messages, isLoadingMessages, hasMoreMessages, activeConvId, typingUsers } = useChatStore();
  const { user } = useAuthStore();

  const handleScroll = (e) => {
    if (e.target.scrollTop === 0 && hasMoreMessages && !isLoadingMessages) {
      onLoadMore();
    }
  };

  // Scroll to bottom when new messages arrive or loading finishes
  useEffect(() => {
    if (messagesEndRef.current && messages.length > 0) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages.length, messagesEndRef]);

  // Group messages by date
  const groupedMessages = useMemo(() => {
    const groups = [];
    let currentGroup = null;

    // Messages are usually fetched newest first or oldest first. 
    // Assuming the store keeps them oldest first (because 'push' on incoming).
    // Let's ensure they are sorted by date
    const sortedMessages = [...messages].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

    sortedMessages.forEach((msg, index) => {
      const dateStr = new Date(msg.createdAt).toDateString();
      
      // Check if previous message was from the same sender
      const prevMsg = index > 0 ? sortedMessages[index - 1] : null;
      const isConsecutive = prevMsg && prevMsg.sender === msg.sender && new Date(prevMsg.createdAt).toDateString() === dateStr;

      if (!currentGroup || currentGroup.dateStr !== dateStr) {
        if (currentGroup) groups.push(currentGroup);
        currentGroup = { dateStr, dateLabel: formatChatSeparatorDate(msg.createdAt), items: [] };
      }

      currentGroup.items.push({ ...msg, isConsecutive });
    });

    if (currentGroup) groups.push(currentGroup);
    return groups;
  }, [messages]);

  const conversationTypingUsers = typingUsers[activeConvId] || [];
  const otherParticipantIsTyping = conversationTypingUsers.length > 0;

  return (
    <div 
      className="flex-1 overflow-y-auto w-full p-4 flex flex-col scroll-smooth relative"
      onScroll={handleScroll}
      ref={scrollContainerRef}
    >
      {hasMoreMessages && (
        <div className="flex justify-center w-full py-4">
          <button 
            onClick={onLoadMore}
            disabled={isLoadingMessages}
            className="text-xs bg-gray-800 text-gray-300 hover:text-white px-4 py-2 rounded-full transition-colors disabled:opacity-50"
          >
            {isLoadingMessages ? 'Chargement...' : 'Charger plus'}
          </button>
        </div>
      )}

      {groupedMessages.length === 0 && !isLoadingMessages ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500 text-sm">Say hi to start the conversation!</p>
        </div>
      ) : null}

      {groupedMessages.map((group) => (
        <div key={group.dateStr} className="flex flex-col">
          <div className="flex justify-center my-4 sticky top-2 z-10">
            <span className="text-[10px] font-medium px-3 py-1 bg-gray-800/80 backdrop-blur-sm text-gray-400 rounded-full shadow-sm">
              {group.dateLabel}
            </span>
          </div>
          
          {group.items.map((msg) => (
            <MessageBubble 
              key={msg._id} 
              message={msg} 
              isOwn={msg.sender === user?._id}
              isConsecutive={msg.isConsecutive}
              currentUserId={user?._id}
            />
          ))}
        </div>
      ))}

      {otherParticipantIsTyping && (
        <TypingIndicator />
      )}

      <div ref={messagesEndRef} className="h-1" />
    </div>
  );
};

export default MessageList;
