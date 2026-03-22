// c:/Users/DG/Desktop/chat-web/src/components/sidebar/ConvItem.jsx
import React from 'react';
import useChatStore from '../../store/useChatStore';
import useSocketStore from '../../store/useSocketStore';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import { formatMessageDate } from '../../utils/date.utils';

const ConvItem = ({ conversation, currentUserId }) => {
  const { activeConvId, setActiveConvId, typingUsers } = useChatStore();
  const { onlineUsers } = useSocketStore();

  const otherParticipant = conversation.participants?.find(p => p._id !== currentUserId);
  const isOnline = onlineUsers.includes(otherParticipant?._id);
  const isActive = activeConvId === conversation._id;
  
  // Check typing status
  const typingList = typingUsers[conversation._id] || [];
  const isTyping = typingList.includes(otherParticipant?._id);

  const lastMessage = conversation.lastMessage;
  const unreadCount = conversation.unreadCount || 0; // Note: normally computed on backend or derived

  const handleClick = () => {
    setActiveConvId(conversation._id);
  };

  return (
    <button
      onClick={handleClick}
      className={`w-full flex items-center gap-3 p-3 transition-colors border-b border-gray-800/50 hover:bg-gray-800/80 ${
        isActive ? 'bg-gray-800/80' : 'bg-transparent'
      }`}
    >
      <div className="relative">
        <Avatar name={otherParticipant?.username} isOnline={isOnline} />
      </div>

      <div className="flex-1 flex flex-col items-start overflow-hidden">
        <div className="w-full flex justify-between items-center mb-1">
          <span className="font-medium text-sm text-gray-200 truncate">
            {otherParticipant?.username || 'Unknown User'}
          </span>
          {lastMessage && (
            <span className="text-[10px] text-gray-500 whitespace-nowrap ml-2">
              {formatMessageDate(conversation.lastMessageAt || lastMessage.createdAt)}
            </span>
          )}
        </div>

        <div className="w-full flex justify-between items-center">
          <p className={`text-xs truncate max-w-[180px] ${unreadCount > 0 ? 'text-gray-300 font-medium' : 'text-gray-500'}`}>
            {isTyping ? (
              <span className="text-indigo-400 italic">typing...</span>
            ) : (
              lastMessage ? (
                <span>
                  {lastMessage.sender === currentUserId ? 'You: ' : ''}
                  {lastMessage.content}
                </span>
              ) : (
                <span className="italic">No messages yet</span>
              )
            )}
          </p>
          
          <Badge count={unreadCount} />
        </div>
      </div>
    </button>
  );
};

export default ConvItem;
